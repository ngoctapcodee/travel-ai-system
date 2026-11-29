package com.travelai.backend.marketplace.service;

import com.travelai.backend.marketplace.entity.MarketplaceEnums.*;
import com.travelai.backend.marketplace.entity.PaymentTransaction;
import com.travelai.backend.marketplace.entity.SubscriptionPlan;
import com.travelai.backend.marketplace.entity.UserSubscription;
import com.travelai.backend.marketplace.repository.SubscriptionPlanRepository;
import com.travelai.backend.marketplace.repository.UserSubscriptionRepository;
import com.travelai.backend.security.SessionService.Actor;
import org.springframework.http.HttpStatus;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.Clock;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;

@Service
@Transactional
public class SubscriptionService {
    private final SubscriptionPlanRepository plans;
    private final UserSubscriptionRepository subscriptions;
    private final MarketplacePaymentService payments;
    private final Clock clock;

    public SubscriptionService(SubscriptionPlanRepository plans,
                               UserSubscriptionRepository subscriptions,
                               MarketplacePaymentService payments,
                               Clock clock) {
        this.plans = plans;
        this.subscriptions = subscriptions;
        this.payments = payments;
        this.clock = clock;
    }

    public record SubscribeCheckoutRequest(String planCode, PaymentProviderType provider, String returnUrl) {}
    public record AdminAdjustRequest(Long userId, String planCode, Integer durationDays, String status, String auditNote) {}

    public List<SubscriptionPlan> listActivePlans() {
        ensureDefaultPlans();
        return plans.findByActiveTrueOrderByPriceAsc();
    }

    public boolean isPremiumActive(Long userId) {
        if (userId == null) return false;
        return !subscriptions.findByUserIdAndStatusAndEndAtAfterOrderByEndAtDesc(
                userId, SubscriptionStatus.ACTIVE, clock.instant()).isEmpty();
    }

    public Map<String, Object> myStatus(Actor actor) {
        Instant now = clock.instant();
        List<UserSubscription> activeList = subscriptions.findByUserIdAndStatusAndEndAtAfterOrderByEndAtDesc(
                actor.id(), SubscriptionStatus.ACTIVE, now);
        UserSubscription active = activeList.isEmpty() ? null : activeList.get(0);
        SubscriptionPlan activePlan = active == null ? null : plans.findById(active.getPlanId()).orElse(null);

        Map<String, Object> res = new LinkedHashMap<>();
        res.put("userId", actor.id());
        res.put("premium", active != null);
        res.put("adsDisabled", active != null);
        res.put("activeSubscription", active);
        res.put("activePlan", activePlan);
        res.put("expiresAt", active != null ? active.getEndAt() : null);
        res.put("history", subscriptions.findByUserIdOrderByIdDesc(actor.id()));
        return res;
    }

    public Map<String, Object> createSubscriptionCheckout(Actor actor, SubscribeCheckoutRequest req, String clientIp) {
        ensureDefaultPlans();
        if (req == null || req.planCode() == null || req.planCode().isBlank()) {
            throw new IllegalArgumentException("planCode is required");
        }
        SubscriptionPlan plan = plans.findByCode(req.planCode().trim().toUpperCase(Locale.ROOT))
                .filter(p -> Boolean.TRUE.equals(p.getActive()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Subscription plan not found or inactive"));

        Instant now = clock.instant();
        String orderCode = "SUB" + now.toEpochMilli() + String.format("%04d", Math.abs(UUID.randomUUID().hashCode() % 10000));
        UserSubscription sub = subscriptions.saveAndFlush(UserSubscription.builder()
                .userId(actor.id())
                .planId(plan.getId())
                .orderCode(orderCode)
                .amount(plan.getPrice())
                .status(SubscriptionStatus.PENDING_PAYMENT)
                .createdAt(now)
                .updatedAt(now)
                .build());

        PaymentProviderType provider = req.provider() != null ? req.provider() : PaymentProviderType.VNPAY;
        PaymentTransaction tx = payments.initiatePayment(
                actor,
                OrderType.SUBSCRIPTION,
                sub.getId(),
                orderCode,
                plan.getPrice(),
                "TravelAI Premium " + plan.getCode(),
                provider,
                clientIp,
                req.returnUrl()
        );

        Map<String, Object> res = new LinkedHashMap<>();
        res.put("subscriptionId", sub.getId());
        res.put("orderCode", orderCode);
        res.put("planCode", plan.getCode());
        res.put("amount", plan.getPrice());
        res.put("subscriptionStatus", sub.getStatus().name());
        res.put("provider", tx.getProvider().name());
        res.put("paymentUrl", tx.getPaymentUrl());
        return res;
    }

    @Scheduled(fixedDelay = 60_000)
    public int expireSubscriptions() {
        Instant now = clock.instant();
        List<UserSubscription> expired = subscriptions.findByStatusAndEndAtBefore(SubscriptionStatus.ACTIVE, now);
        for (UserSubscription sub : expired) {
            sub.setStatus(SubscriptionStatus.EXPIRED);
            sub.setUpdatedAt(now);
            subscriptions.save(sub);
        }
        return expired.size();
    }

    public UserSubscription adminAdjust(Actor admin, AdminAdjustRequest req) {
        admin.requireAdmin();
        ensureDefaultPlans();
        if (req == null || req.userId() == null || req.auditNote() == null || req.auditNote().isBlank()) {
            throw new IllegalArgumentException("userId and auditNote are required for admin subscription adjustments");
        }
        SubscriptionPlan plan = plans.findByCode(
                req.planCode() == null || req.planCode().isBlank() ? "PREMIUM_MONTHLY" : req.planCode().trim().toUpperCase(Locale.ROOT)
        ).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Plan not found"));

        Instant now = clock.instant();
        int days = req.durationDays() != null && req.durationDays() > 0 ? req.durationDays() : plan.getDurationDays();
        SubscriptionStatus status = req.status() != null && !req.status().isBlank()
                ? SubscriptionStatus.valueOf(req.status().trim().toUpperCase(Locale.ROOT))
                : SubscriptionStatus.ACTIVE;

        String orderCode = "ADM" + now.toEpochMilli() + String.format("%04d", Math.abs(UUID.randomUUID().hashCode() % 10000));
        return subscriptions.saveAndFlush(UserSubscription.builder()
                .userId(req.userId())
                .planId(plan.getId())
                .orderCode(orderCode)
                .amount(BigDecimal.ZERO.setScale(2))
                .startAt(now)
                .endAt(now.plus(days, ChronoUnit.DAYS))
                .status(status)
                .auditNote("Admin #" + admin.id() + ": " + req.auditNote().trim())
                .createdAt(now)
                .updatedAt(now)
                .build());
    }

    public void ensureDefaultPlans() {
        Instant now = clock.instant();
        if (plans.findByCode("PREMIUM_MONTHLY").isEmpty()) {
            plans.saveAndFlush(SubscriptionPlan.builder()
                    .code("PREMIUM_MONTHLY")
                    .name("TravelAI Premium Tháng")
                    .billingCycle("MONTHLY")
                    .durationDays(30)
                    .price(new BigDecimal("79000.00"))
                    .description("Ẩn toàn bộ quảng cáo, ưu tiên hỗ trợ đặt tour.")
                    .active(true)
                    .createdAt(now)
                    .updatedAt(now)
                    .build());
        }
        if (plans.findByCode("PREMIUM_YEARLY").isEmpty()) {
            plans.saveAndFlush(SubscriptionPlan.builder()
                    .code("PREMIUM_YEARLY")
                    .name("TravelAI Premium Năm")
                    .billingCycle("YEARLY")
                    .durationDays(365)
                    .price(new BigDecimal("790000.00"))
                    .description("Tiết kiệm 2 tháng, ẩn toàn bộ quảng cáo suốt năm.")
                    .active(true)
                    .createdAt(now)
                    .updatedAt(now)
                    .build());
        }
    }
}
