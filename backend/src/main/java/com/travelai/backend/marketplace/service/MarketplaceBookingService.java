package com.travelai.backend.marketplace.service;

import com.travelai.backend.entity.Tour;
import com.travelai.backend.marketplace.entity.*;
import com.travelai.backend.marketplace.entity.MarketplaceEnums.*;
import com.travelai.backend.marketplace.repository.*;
import com.travelai.backend.repository.TourRepository;
import com.travelai.backend.security.SessionService.Actor;
import org.springframework.http.HttpStatus;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.*;

@Service
@Transactional
public class MarketplaceBookingService {
    private final MarketplaceBookingRepository bookings;
    private final BookingItemRepository items;
    private final TourRepository tours;
    private final PaymentTransactionRepository transactions;
    private final MarketplacePaymentService paymentService;
    private final Clock clock;

    public MarketplaceBookingService(MarketplaceBookingRepository bookings,
                                     BookingItemRepository items,
                                     TourRepository tours,
                                     PaymentTransactionRepository transactions,
                                     MarketplacePaymentService paymentService,
                                     Clock clock) {
        this.bookings = bookings;
        this.items = items;
        this.tours = tours;
        this.transactions = transactions;
        this.paymentService = paymentService;
        this.clock = clock;
    }

    public record BookingLineRequest(Long tourId, Integer quantity) {}
    public record CreateBookingRequest(List<BookingLineRequest> items, LocalDate travelDate, String contactName, String contactPhone, String note) {}
    public record CheckoutRequest(PaymentProviderType provider, String returnUrl) {}

    public Map<String, Object> createBooking(Actor actor, CreateBookingRequest req) {
        if (req == null || req.items() == null || req.items().isEmpty()) {
            throw new IllegalArgumentException("At least one tour item is required");
        }
        Instant now = clock.instant();
        List<BookingItem> computedLines = new ArrayList<>();
        BigDecimal total = BigDecimal.ZERO;

        for (BookingLineRequest line : req.items()) {
            if (line.tourId() == null || line.quantity() == null || line.quantity() <= 0) {
                throw new IllegalArgumentException("Valid tourId and positive quantity are required");
            }
            Tour tour = tours.findById(line.tourId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Tour not found: " + line.tourId()));
            if (!"active".equalsIgnoreCase(tour.getStatus())) {
                throw new IllegalArgumentException("Tour is not active: " + tour.getName());
            }
            if (tour.getMaxGuests() != null && line.quantity() > tour.getMaxGuests()) {
                throw new IllegalArgumentException("Quantity exceeds max guests for tour: " + tour.getName());
            }
            if (tour.getPrice() == null || tour.getPrice() <= 0) {
                throw new IllegalArgumentException("Tour has invalid server-side price: " + tour.getName());
            }
            BigDecimal unitPrice = BigDecimal.valueOf(tour.getPrice()).setScale(2, RoundingMode.HALF_UP);
            BigDecimal lineTotal = unitPrice.multiply(BigDecimal.valueOf(line.quantity())).setScale(2, RoundingMode.HALF_UP);
            total = total.add(lineTotal);

            computedLines.add(BookingItem.builder()
                    .tourId(tour.getId())
                    .shopId(tour.getShopId())
                    .tourNameSnapshot(tour.getName())
                    .quantity(line.quantity())
                    .unitPrice(unitPrice)
                    .lineTotal(lineTotal)
                    .createdAt(now)
                    .build());
        }

        String code = "BK" + now.toEpochMilli() + String.format("%04d", Math.abs(UUID.randomUUID().hashCode() % 10000));
        MarketplaceBooking booking = bookings.saveAndFlush(MarketplaceBooking.builder()
                .bookingCode(code)
                .customerId(actor.id())
                .totalAmount(total.setScale(2, RoundingMode.HALF_UP))
                .currency("VND")
                .status(BookingStatus.PENDING_PAYMENT)
                .travelDate(req.travelDate())
                .contactName(req.contactName())
                .contactPhone(req.contactPhone())
                .note(req.note())
                .expiresAt(now.plus(15, ChronoUnit.MINUTES))
                .createdAt(now)
                .updatedAt(now)
                .build());

        List<BookingItem> savedLines = new ArrayList<>();
        for (BookingItem line : computedLines) {
            line.setBookingId(booking.getId());
            savedLines.add(items.saveAndFlush(line));
        }
        return bookingView(booking, savedLines, List.of());
    }

    public Map<String, Object> checkout(Actor actor, Long bookingId, CheckoutRequest req, String clientIp) {
        MarketplaceBooking booking = bookings.findById(bookingId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found"));
        if (!Objects.equals(booking.getCustomerId(), actor.id()) && !actor.admin()) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Booking belongs to another customer");
        }
        if (booking.getStatus() == BookingStatus.CONFIRMED) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Booking is already confirmed");
        }
        if (booking.getStatus() == BookingStatus.CANCELLED || booking.getStatus() == BookingStatus.EXPIRED) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Booking is no longer payable: " + booking.getStatus());
        }
        if (booking.getExpiresAt() != null && clock.instant().isAfter(booking.getExpiresAt())) {
            booking.setStatus(BookingStatus.EXPIRED);
            booking.setUpdatedAt(clock.instant());
            bookings.save(booking);
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Booking payment window has expired");
        }
        PaymentProviderType provider = (req != null && req.provider() != null) ? req.provider() : PaymentProviderType.VNPAY;
        String returnUrl = req != null ? req.returnUrl() : null;
        PaymentTransaction tx = paymentService.initiatePayment(
                actor,
                OrderType.BOOKING,
                booking.getId(),
                booking.getBookingCode(),
                booking.getTotalAmount(),
                "TravelAI Tour Booking " + booking.getBookingCode(),
                provider,
                clientIp,
                returnUrl
        );
        Map<String, Object> res = new LinkedHashMap<>();
        res.put("bookingId", booking.getId());
        res.put("bookingCode", booking.getBookingCode());
        res.put("bookingStatus", booking.getStatus().name());
        res.put("orderRef", tx.getOrderRef());
        res.put("amount", tx.getAmount());
        res.put("provider", tx.getProvider().name());
        res.put("paymentUrl", tx.getPaymentUrl());
        res.put("paymentStatus", tx.getStatus().name());
        return res;
    }

    public Map<String, Object> getBooking(Actor actor, Long bookingId) {
        MarketplaceBooking booking = bookings.findById(bookingId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found"));
        if (!Objects.equals(booking.getCustomerId(), actor.id()) && !actor.admin()) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Booking belongs to another customer");
        }
        return bookingView(
                booking,
                items.findByBookingIdOrderByIdAsc(booking.getId()),
                transactions.findByOrderTypeAndTargetIdOrderByIdDesc(OrderType.BOOKING, booking.getId())
        );
    }

    public List<Map<String, Object>> myBookings(Actor actor) {
        return bookings.findByCustomerIdOrderByIdDesc(actor.id()).stream()
                .map(b -> bookingView(
                        b,
                        items.findByBookingIdOrderByIdAsc(b.getId()),
                        transactions.findByOrderTypeAndTargetIdOrderByIdDesc(OrderType.BOOKING, b.getId())
                ))
                .toList();
    }

    @Scheduled(fixedDelay = 60_000)
    public int expirePendingBookings() {
        Instant now = clock.instant();
        List<MarketplaceBooking> expired = bookings.findByStatusAndExpiresAtBefore(BookingStatus.PENDING_PAYMENT, now);
        for (MarketplaceBooking b : expired) {
            b.setStatus(BookingStatus.EXPIRED);
            b.setUpdatedAt(now);
            bookings.save(b);
        }
        return expired.size();
    }

    private Map<String, Object> bookingView(MarketplaceBooking booking, List<BookingItem> lines, List<PaymentTransaction> txs) {
        Map<String, Object> res = new LinkedHashMap<>();
        res.put("booking", booking);
        res.put("items", lines);
        res.put("transactions", txs);
        return res;
    }
}
