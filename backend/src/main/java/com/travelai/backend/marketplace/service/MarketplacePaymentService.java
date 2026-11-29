package com.travelai.backend.marketplace.service;

import com.travelai.backend.marketplace.entity.*;
import com.travelai.backend.marketplace.entity.MarketplaceEnums.*;
import com.travelai.backend.marketplace.payment.PaymentProvider;
import com.travelai.backend.marketplace.payment.PaymentProviderRegistry;
import com.travelai.backend.marketplace.repository.*;
import com.travelai.backend.security.SessionService.Actor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Clock;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;

@Service
@Transactional
public class MarketplacePaymentService {
    private static final Logger log = LoggerFactory.getLogger(MarketplacePaymentService.class);

    private final PaymentProviderRegistry registry;
    private final PaymentTransactionRepository transactions;
    private final WebhookEventRepository webhooks;
    private final MarketplaceBookingRepository bookings;
    private final BookingItemRepository bookingItems;
    private final UserSubscriptionRepository subscriptions;
    private final SubscriptionPlanRepository plans;
    private final ShopService shopService;
    private final Clock clock;

    public MarketplacePaymentService(PaymentProviderRegistry registry,
                                     PaymentTransactionRepository transactions,
                                     WebhookEventRepository webhooks,
                                     MarketplaceBookingRepository bookings,
                                     BookingItemRepository bookingItems,
                                     UserSubscriptionRepository subscriptions,
                                     SubscriptionPlanRepository plans,
                                     ShopService shopService,
                                     Clock clock) {
        this.registry = registry;
        this.transactions = transactions;
        this.webhooks = webhooks;
        this.bookings = bookings;
        this.bookingItems = bookingItems;
        this.subscriptions = subscriptions;
        this.plans = plans;
        this.shopService = shopService;
        this.clock = clock;
    }

    public record IpnResponse(String rspCode, String message, boolean accepted) {
        public Map<String, String> toVnPayMap() {
            return Map.of("RspCode", rspCode, "Message", message);
        }
    }

    public PaymentTransaction initiatePayment(Actor actor, OrderType orderType, Long targetId,
                                              String orderRef, BigDecimal amount, String orderInfo,
                                              PaymentProviderType providerType, String clientIp,
                                              String returnUrlOverride) {
        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Payment amount must be positive");
        }
        PaymentProvider provider = registry.get(providerType);
        Instant now = clock.instant();
        PaymentProvider.CreatePaymentResult created = provider.createPayment(
                new PaymentProvider.CreatePaymentRequest(orderRef, amount, orderInfo, clientIp, returnUrlOverride, now)
        );
        PaymentTransaction tx = transactions.findByOrderRef(orderRef).orElseGet(() -> PaymentTransaction.builder()
                .orderRef(orderRef)
                .orderType(orderType)
                .targetId(targetId)
                .userId(actor.id())
                .amount(amount.setScale(2, RoundingMode.HALF_UP))
                .currency("VND")
                .createdAt(now)
                .build());
        tx.setProvider(providerType);
        tx.setStatus(PaymentStatus.PENDING);
        tx.setPaymentUrl(created.paymentUrl());
        tx.setUpdatedAt(now);
        return transactions.saveAndFlush(tx);
    }

    public IpnResponse handleIpn(PaymentProviderType providerType, Map<String, String> params) {
        PaymentProvider provider = registry.get(providerType);
        PaymentProvider.VerifiedCallback cb = provider.verifyCallback(params);
        Instant now = clock.instant();
        String payloadHash = sha256(canonicalPayload(params));

        if (!cb.signatureValid()) {
            log.warn("Rejected {} IPN with invalid signature for orderRef={}", providerType, cb.orderRef());
            recordWebhookIfNew(providerType.name(), "INVALID:" + payloadHash, cb.orderRef(), payloadHash, "INVALID_SIGNATURE", cb.message(), now);
            return new IpnResponse("97", "Invalid Checksum", false);
        }

        Optional<PaymentTransaction> optTx = transactions.findByOrderRef(cb.orderRef());
        if (optTx.isEmpty()) {
            log.warn("Rejected {} IPN: order not found orderRef={}", providerType, cb.orderRef());
            recordWebhookIfNew(providerType.name(), cb.eventId(), cb.orderRef(), payloadHash, "ORDER_NOT_FOUND", "Order not found", now);
            return new IpnResponse("01", "Order not Found", false);
        }

        PaymentTransaction tx = optTx.get();
        if (cb.amount().setScale(2, RoundingMode.HALF_UP).compareTo(tx.getAmount().setScale(2, RoundingMode.HALF_UP)) != 0) {
            log.warn("Rejected {} IPN: amount mismatch orderRef={} expected={} received={}", providerType, cb.orderRef(), tx.getAmount(), cb.amount());
            recordWebhookIfNew(providerType.name(), cb.eventId() + ":AMT", cb.orderRef(), payloadHash, "AMOUNT_MISMATCH", "Amount mismatch", now);
            return new IpnResponse("04", "Invalid Amount", false);
        }

        if (tx.getStatus() == PaymentStatus.SUCCEEDED || webhooks.existsByProviderAndEventId(providerType.name(), cb.eventId())) {
            log.info("Idempotent duplicate {} IPN ignored for orderRef={} eventId={}", providerType, cb.orderRef(), cb.eventId());
            return new IpnResponse("02", "Order already confirmed", true);
        }

        recordWebhookIfNew(providerType.name(), cb.eventId(), cb.orderRef(), payloadHash,
                cb.paymentSuccess() ? "PROCESSED_SUCCESS" : "PROCESSED_FAILED", cb.message(), now);

        tx.setProviderTransactionId(cb.providerTransactionId());
        tx.setResponseCode(cb.responseCode());
        tx.setRawPayload(sanitizeRawPayload(params));
        tx.setVerifiedAt(now);
        tx.setUpdatedAt(now);

        if (cb.paymentSuccess()) {
            tx.setStatus(PaymentStatus.SUCCEEDED);
            transactions.saveAndFlush(tx);
            fulfillOrder(tx, now);
        } else {
            tx.setStatus(PaymentStatus.FAILED);
            transactions.saveAndFlush(tx);
            failOrder(tx, now);
        }

        return new IpnResponse("00", "Confirm Success", true);
    }

    public Map<String, Object> inspectReturnUrl(PaymentProviderType providerType, Map<String, String> params) {
        PaymentProvider provider = registry.get(providerType);
        PaymentProvider.VerifiedCallback cb = provider.verifyCallback(params);
        Optional<PaymentTransaction> optTx = cb.orderRef().isBlank() ? Optional.empty() : transactions.findByOrderRef(cb.orderRef());

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("provider", providerType.name());
        result.put("signatureValid", cb.signatureValid());
        result.put("orderRef", cb.orderRef());
        result.put("gatewayResponseCode", cb.responseCode());
        result.put("confirmedByServer", optTx.map(t -> t.getStatus() == PaymentStatus.SUCCEEDED).orElse(false));
        result.put("paymentStatus", optTx.map(t -> t.getStatus().name()).orElse("UNKNOWN"));
        result.put("orderType", optTx.map(t -> t.getOrderType().name()).orElse(null));
        result.put("targetId", optTx.map(PaymentTransaction::getTargetId).orElse(null));
        result.put("note", "Return URL is for display only. Final confirmation is processed exclusively via verified server IPN.");
        return result;
    }

    public Map<String, Object> getTransactionStatus(Actor actor, String orderRef) {
        PaymentTransaction tx = transactions.findByOrderRef(orderRef)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Payment transaction not found"));
        if (!Objects.equals(tx.getUserId(), actor.id()) && !actor.admin()) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Transaction belongs to another user");
        }
        Map<String, Object> res = new LinkedHashMap<>();
        res.put("transaction", tx);
        if (tx.getOrderType() == OrderType.BOOKING) {
            bookings.findById(tx.getTargetId()).ifPresent(b -> res.put("bookingStatus", b.getStatus().name()));
        } else if (tx.getOrderType() == OrderType.SUBSCRIPTION) {
            subscriptions.findById(tx.getTargetId()).ifPresent(s -> res.put("subscriptionStatus", s.getStatus().name()));
        }
        return res;
    }

    private void fulfillOrder(PaymentTransaction tx, Instant now) {
        if (tx.getOrderType() == OrderType.BOOKING) {
            MarketplaceBooking booking = bookings.findById(tx.getTargetId())
                    .orElseThrow(() -> new IllegalStateException("Booking missing for tx " + tx.getOrderRef()));
            if (booking.getStatus() != BookingStatus.CONFIRMED) {
                booking.setStatus(BookingStatus.CONFIRMED);
                booking.setConfirmedAt(now);
                booking.setUpdatedAt(now);
                bookings.saveAndFlush(booking);
                List<BookingItem> items = bookingItems.findByBookingIdOrderByIdAsc(booking.getId());
                shopService.creditBookingRevenue(booking, items, tx.getId());
            }
        } else if (tx.getOrderType() == OrderType.SUBSCRIPTION) {
            UserSubscription sub = subscriptions.findById(tx.getTargetId())
                    .orElseThrow(() -> new IllegalStateException("Subscription missing for tx " + tx.getOrderRef()));
            if (sub.getStatus() != SubscriptionStatus.ACTIVE) {
                SubscriptionPlan plan = plans.findById(sub.getPlanId())
                        .orElseThrow(() -> new IllegalStateException("Plan missing for subscription " + sub.getId()));
                Instant baseStart = subscriptions.findByUserIdAndStatusAndEndAtAfterOrderByEndAtDesc(
                        sub.getUserId(), SubscriptionStatus.ACTIVE, now)
                        .stream().findFirst().map(UserSubscription::getEndAt).orElse(now);
                sub.setStartAt(now);
                sub.setEndAt(baseStart.plus(plan.getDurationDays(), ChronoUnit.DAYS));
                sub.setStatus(SubscriptionStatus.ACTIVE);
                sub.setUpdatedAt(now);
                subscriptions.saveAndFlush(sub);
            }
        }
    }

    private void failOrder(PaymentTransaction tx, Instant now) {
        if (tx.getOrderType() == OrderType.BOOKING) {
            bookings.findById(tx.getTargetId()).ifPresent(booking -> {
                if (booking.getStatus() == BookingStatus.PENDING_PAYMENT) {
                    booking.setStatus(BookingStatus.PAYMENT_FAILED);
                    booking.setUpdatedAt(now);
                    bookings.save(booking);
                }
            });
        } else if (tx.getOrderType() == OrderType.SUBSCRIPTION) {
            subscriptions.findById(tx.getTargetId()).ifPresent(sub -> {
                if (sub.getStatus() == SubscriptionStatus.PENDING_PAYMENT) {
                    sub.setStatus(SubscriptionStatus.CANCELLED);
                    sub.setUpdatedAt(now);
                    subscriptions.save(sub);
                }
            });
        }
    }

    private void recordWebhookIfNew(String provider, String eventId, String orderRef, String payloadHash,
                                    String status, String detail, Instant now) {
        if (webhooks.existsByProviderAndEventId(provider, eventId)) return;
        webhooks.saveAndFlush(WebhookEvent.builder()
                .provider(provider)
                .eventId(eventId)
                .orderRef(orderRef)
                .payloadHash(payloadHash)
                .processedAt(now)
                .processingStatus(status)
                .detail(detail)
                .build());
    }

    private static String canonicalPayload(Map<String, String> params) {
        if (params == null) return "";
        TreeMap<String, String> sorted = new TreeMap<>(params);
        StringBuilder sb = new StringBuilder();
        sorted.forEach((k, v) -> sb.append(k).append('=').append(v).append('&'));
        return sb.toString();
    }

    private static String sanitizeRawPayload(Map<String, String> params) {
        if (params == null) return "{}";
        Map<String, String> copy = new TreeMap<>();
        params.forEach((k, v) -> {
            if (k != null && !k.toLowerCase(Locale.ROOT).contains("secret") && !k.toLowerCase(Locale.ROOT).contains("card")) {
                copy.put(k, v);
            }
        });
        return copy.toString();
    }

    private static String sha256(String input) {
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256").digest(input.getBytes(StandardCharsets.UTF_8));
            StringBuilder hex = new StringBuilder(digest.length * 2);
            for (byte b : digest) hex.append(String.format("%02x", b & 0xff));
            return hex.toString();
        } catch (Exception e) {
            throw new IllegalStateException("SHA-256 unavailable", e);
        }
    }
}
