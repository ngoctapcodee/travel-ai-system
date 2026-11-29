package com.travelai.backend.marketplace.service;

import com.travelai.backend.entity.Tour;
import com.travelai.backend.entity.User;
import com.travelai.backend.marketplace.entity.*;
import com.travelai.backend.marketplace.entity.MarketplaceEnums.LedgerStatus;
import com.travelai.backend.marketplace.entity.MarketplaceEnums.PayoutStatus;
import com.travelai.backend.marketplace.repository.*;
import com.travelai.backend.repository.TourRepository;
import com.travelai.backend.repository.UserRepository;
import com.travelai.backend.security.SessionService.Actor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Clock;
import java.time.Instant;
import java.util.*;

@Service
@Transactional
public class ShopService {
    private final ShopRepository shops;
    private final TourRepository tours;
    private final UserRepository users;
    private final BookingItemRepository bookingItems;
    private final ShopLedgerEntryRepository ledger;
    private final ShopPayoutRequestRepository payouts;
    private final Clock clock;

    public ShopService(ShopRepository shops, TourRepository tours, UserRepository users,
                       BookingItemRepository bookingItems, ShopLedgerEntryRepository ledger,
                       ShopPayoutRequestRepository payouts, Clock clock) {
        this.shops = shops;
        this.tours = tours;
        this.users = users;
        this.bookingItems = bookingItems;
        this.ledger = ledger;
        this.payouts = payouts;
        this.clock = clock;
    }

    public record ShopRequest(String name, String slug, String description, String contactEmail, String contactPhone, String logoUrl, String status) {}
    public record ShopTourRequest(String name, String location, String province, Double price, Integer durationDays, Integer maxGuests, String status, String description, String image) {}
    public record PayoutCreateRequest(BigDecimal amount, String bankSummary) {}

    public List<Shop> listPublicShops() {
        return shops.findAllByOrderByIdDesc().stream()
                .filter(s -> "ACTIVE".equalsIgnoreCase(s.getStatus()))
                .toList();
    }

    public Shop getShop(Long shopId) {
        return shops.findById(shopId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Shop not found"));
    }

    public Shop getMyShop(Actor actor) {
        return shops.findByOwnerUserId(actor.id())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "You do not own a shop yet"));
    }

    public Shop createShop(Actor actor, ShopRequest req) {
        if (req == null || req.name() == null || req.name().isBlank()) {
            throw new IllegalArgumentException("Shop name is required");
        }
        if (shops.findByOwnerUserId(actor.id()).isPresent() && !actor.admin()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "User already owns a shop");
        }
        String baseSlug = (req.slug() != null && !req.slug().isBlank() ? req.slug() : req.name())
                .toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9]+", "-").replaceAll("(^-|-$)", "");
        String slug = baseSlug.isBlank() ? "shop-" + actor.id() : baseSlug;
        if (shops.findBySlug(slug).isPresent()) {
            slug = slug + "-" + Math.abs(UUID.randomUUID().hashCode() % 10000);
        }
        Instant now = clock.instant();
        Shop shop = Shop.builder()
                .ownerUserId(actor.id())
                .name(req.name().trim())
                .slug(slug)
                .description(req.description())
                .contactEmail(req.contactEmail())
                .contactPhone(req.contactPhone())
                .logoUrl(req.logoUrl())
                .status("ACTIVE")
                .createdAt(now)
                .updatedAt(now)
                .build();
        Shop saved = shops.saveAndFlush(shop);

        User owner = users.findById(actor.id()).orElse(null);
        if (owner != null && !"ADMIN".equalsIgnoreCase(owner.getRole())) {
            owner.setRole("SHOP");
            users.save(owner);
        }
        return saved;
    }

    public Shop updateShop(Actor actor, Long shopId, ShopRequest req) {
        Shop shop = requireShopAccess(actor, shopId);
        if (req.name() != null && !req.name().isBlank()) shop.setName(req.name().trim());
        if (req.description() != null) shop.setDescription(req.description());
        if (req.contactEmail() != null) shop.setContactEmail(req.contactEmail());
        if (req.contactPhone() != null) shop.setContactPhone(req.contactPhone());
        if (req.logoUrl() != null) shop.setLogoUrl(req.logoUrl());
        if (req.status() != null && actor.admin()) shop.setStatus(req.status());
        shop.setUpdatedAt(clock.instant());
        return shops.save(shop);
    }

    public List<Tour> listShopTours(Actor actor, Long shopId) {
        requireShopAccess(actor, shopId);
        return tours.findByShopIdOrderByIdDesc(shopId);
    }

    public Tour createShopTour(Actor actor, Long shopId, ShopTourRequest req) {
        requireShopAccess(actor, shopId);
        if (req == null || req.name() == null || req.name().isBlank()) {
            throw new IllegalArgumentException("Tour name is required");
        }
        if (req.price() == null || req.price() <= 0) {
            throw new IllegalArgumentException("Tour price must be positive");
        }
        Tour tour = Tour.builder()
                .name(req.name().trim())
                .location(req.location())
                .province(req.province())
                .rating(5.0)
                .price(req.price())
                .durationDays(req.durationDays() == null ? 1 : req.durationDays())
                .maxGuests(req.maxGuests() == null ? 10 : req.maxGuests())
                .status(req.status() == null || req.status().isBlank() ? "active" : req.status())
                .description(req.description())
                .image(req.image())
                .shopId(shopId)
                .build();
        return tours.saveAndFlush(tour);
    }

    public Tour updateShopTour(Actor actor, Long shopId, Long tourId, ShopTourRequest req) {
        requireShopAccess(actor, shopId);
        Tour tour = tours.findById(tourId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Tour not found"));
        if (!Objects.equals(tour.getShopId(), shopId) && !actor.admin()) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Tour belongs to another shop");
        }
        if (req.name() != null && !req.name().isBlank()) tour.setName(req.name().trim());
        if (req.location() != null) tour.setLocation(req.location());
        if (req.province() != null) tour.setProvince(req.province());
        if (req.price() != null) {
            if (req.price() <= 0) throw new IllegalArgumentException("Tour price must be positive");
            tour.setPrice(req.price());
        }
        if (req.durationDays() != null) tour.setDurationDays(req.durationDays());
        if (req.maxGuests() != null) tour.setMaxGuests(req.maxGuests());
        if (req.status() != null && !req.status().isBlank()) tour.setStatus(req.status());
        if (req.description() != null) tour.setDescription(req.description());
        if (req.image() != null) tour.setImage(req.image());
        return tours.save(tour);
    }

    public void deleteShopTour(Actor actor, Long shopId, Long tourId) {
        requireShopAccess(actor, shopId);
        Tour tour = tours.findById(tourId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Tour not found"));
        if (!Objects.equals(tour.getShopId(), shopId) && !actor.admin()) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Tour belongs to another shop");
        }
        tours.delete(tour);
    }

    public Map<String, Object> getShopRevenue(Actor actor, Long shopId) {
        Shop shop = requireShopAccess(actor, shopId);
        List<ShopLedgerEntry> entries = ledger.findByShopIdOrderByIdDesc(shopId);
        List<ShopPayoutRequest> payoutList = payouts.findByShopIdOrderByIdDesc(shopId);
        List<BookingItem> items = bookingItems.findByShopIdOrderByIdDesc(shopId);

        BigDecimal totalRevenue = entries.stream()
                .filter(e -> e.getStatus() == LedgerStatus.AVAILABLE || e.getStatus() == LedgerStatus.PENDING || e.getStatus() == LedgerStatus.PAID_OUT)
                .map(ShopLedgerEntry::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);

        BigDecimal reservedPayouts = payoutList.stream()
                .filter(p -> p.getStatus() == PayoutStatus.PENDING_REVIEW || p.getStatus() == PayoutStatus.APPROVED_MANUAL)
                .map(ShopPayoutRequest::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);

        BigDecimal availableBalance = totalRevenue.subtract(reservedPayouts).max(BigDecimal.ZERO).setScale(2, RoundingMode.HALF_UP);

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("shop", shop);
        result.put("totalBookings", items.stream().map(BookingItem::getBookingId).distinct().count());
        result.put("totalLedgerEntries", entries.size());
        result.put("totalRevenue", totalRevenue);
        result.put("reservedPayouts", reservedPayouts);
        result.put("availableBalance", availableBalance);
        result.put("payoutDisclaimer", "PoC internal ledger only — payouts require manual admin review; no automated bank transfer.");
        result.put("ledgerEntries", entries);
        result.put("payoutRequests", payoutList);
        return result;
    }

    public ShopPayoutRequest requestPayout(Actor actor, Long shopId, PayoutCreateRequest req) {
        requireShopAccess(actor, shopId);
        if (req == null || req.amount() == null || req.amount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Payout amount must be positive");
        }
        BigDecimal available = (BigDecimal) getShopRevenue(actor, shopId).get("availableBalance");
        if (req.amount().compareTo(available) > 0) {
            throw new IllegalArgumentException("Requested amount exceeds available internal ledger balance");
        }
        ShopPayoutRequest payout = ShopPayoutRequest.builder()
                .shopId(shopId)
                .requestedByUserId(actor.id())
                .amount(req.amount().setScale(2, RoundingMode.HALF_UP))
                .status(PayoutStatus.PENDING_REVIEW)
                .bankSummary(req.bankSummary() == null ? "" : req.bankSummary().trim())
                .createdAt(clock.instant())
                .build();
        return payouts.saveAndFlush(payout);
    }

    public void creditBookingRevenue(MarketplaceBooking booking, List<BookingItem> items, Long paymentTransactionId) {
        Map<Long, BigDecimal> perShop = new LinkedHashMap<>();
        for (BookingItem item : items) {
            if (item.getShopId() == null) continue;
            perShop.merge(item.getShopId(), item.getLineTotal(), BigDecimal::add);
        }
        Instant now = clock.instant();
        for (Map.Entry<Long, BigDecimal> entry : perShop.entrySet()) {
            Long shopId = entry.getKey();
            if (ledger.existsByShopIdAndBookingIdAndEntryType(shopId, booking.getId(), "BOOKING_REVENUE")) {
                continue;
            }
            ledger.saveAndFlush(ShopLedgerEntry.builder()
                    .shopId(shopId)
                    .bookingId(booking.getId())
                    .paymentTransactionId(paymentTransactionId)
                    .amount(entry.getValue().setScale(2, RoundingMode.HALF_UP))
                    .entryType("BOOKING_REVENUE")
                    .status(LedgerStatus.AVAILABLE)
                    .note("Verified booking " + booking.getBookingCode() + " (internal PoC ledger)")
                    .createdAt(now)
                    .build());
        }
    }

    public Shop requireShopAccess(Actor actor, Long shopId) {
        Shop shop = getShop(shopId);
        if (!Objects.equals(shop.getOwnerUserId(), actor.id()) && !actor.admin()) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Shop belongs to another owner");
        }
        return shop;
    }
}
