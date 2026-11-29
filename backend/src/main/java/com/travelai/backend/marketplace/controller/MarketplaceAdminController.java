package com.travelai.backend.marketplace.controller;

import com.travelai.backend.marketplace.entity.*;
import com.travelai.backend.marketplace.entity.MarketplaceEnums.*;
import com.travelai.backend.marketplace.repository.*;
import com.travelai.backend.marketplace.service.AdService;
import com.travelai.backend.marketplace.service.SubscriptionService;
import com.travelai.backend.security.ApiSecurity;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Clock;
import java.util.*;

@RestController
@RequestMapping("/api/marketplace/admin")
public class MarketplaceAdminController {
    private final PaymentTransactionRepository transactions;
    private final MarketplaceBookingRepository bookings;
    private final UserSubscriptionRepository subscriptions;
    private final ShopLedgerEntryRepository ledger;
    private final ShopPayoutRequestRepository payouts;
    private final SubscriptionService subscriptionService;
    private final AdService adService;
    private final Clock clock;

    public MarketplaceAdminController(PaymentTransactionRepository transactions,
                                      MarketplaceBookingRepository bookings,
                                      UserSubscriptionRepository subscriptions,
                                      ShopLedgerEntryRepository ledger,
                                      ShopPayoutRequestRepository payouts,
                                      SubscriptionService subscriptionService,
                                      AdService adService,
                                      Clock clock) {
        this.transactions = transactions;
        this.bookings = bookings;
        this.subscriptions = subscriptions;
        this.ledger = ledger;
        this.payouts = payouts;
        this.subscriptionService = subscriptionService;
        this.adService = adService;
        this.clock = clock;
    }

    @GetMapping("/transactions")
    public List<PaymentTransaction> listTransactions(@RequestParam(required = false) String status,
                                                     @RequestParam(required = false) String q) {
        return transactions.findAllByOrderByIdDesc().stream()
                .filter(t -> status == null || status.isBlank() || t.getStatus().name().equalsIgnoreCase(status))
                .filter(t -> q == null || q.isBlank() || t.getOrderRef().toLowerCase(Locale.ROOT).contains(q.toLowerCase(Locale.ROOT)))
                .toList();
    }

    @GetMapping("/subscriptions")
    public List<UserSubscription> listSubscriptions() {
        return subscriptions.findAllByOrderByIdDesc();
    }

    @PostMapping("/subscriptions/adjust")
    public UserSubscription adjustSubscription(HttpServletRequest request, @RequestBody SubscriptionService.AdminAdjustRequest body) {
        return subscriptionService.adminAdjust(ApiSecurity.actor(request), body);
    }

    @GetMapping("/ads/campaigns")
    public List<AdCampaign> listCampaigns() {
        return adService.listCampaigns();
    }

    @PostMapping("/ads/campaigns")
    public AdCampaign createCampaign(@RequestBody AdService.CampaignRequest body) {
        return adService.createCampaign(body);
    }

    @PutMapping("/ads/campaigns/{id}")
    public AdCampaign updateCampaign(@PathVariable Long id, @RequestBody AdService.CampaignRequest body) {
        return adService.updateCampaign(id, body);
    }

    @GetMapping("/ads/banners")
    public List<Map<String, Object>> listBanners() {
        return adService.listBannersWithStats();
    }

    @PostMapping("/ads/banners")
    public AdBanner createBanner(@RequestBody AdService.BannerRequest body) {
        return adService.createBanner(body);
    }

    @PutMapping("/ads/banners/{id}")
    public AdBanner updateBanner(@PathVariable Long id, @RequestBody AdService.BannerRequest body) {
        return adService.updateBanner(id, body);
    }

    @DeleteMapping("/ads/banners/{id}")
    public Map<String, String> deleteBanner(@PathVariable Long id) {
        adService.deleteBanner(id);
        return Map.of("message", "Banner deleted");
    }

    @GetMapping("/reconciliation")
    public Map<String, Object> reconciliation() {
        List<MarketplaceBooking> allBookings = bookings.findAllByOrderByIdDesc();
        List<PaymentTransaction> allTxs = transactions.findAllByOrderByIdDesc();
        List<ShopLedgerEntry> allLedger = ledger.findAllByOrderByIdDesc();

        BigDecimal confirmedBookingTotal = allBookings.stream()
                .filter(b -> b.getStatus() == BookingStatus.CONFIRMED)
                .map(MarketplaceBooking::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);

        BigDecimal succeededBookingPaymentTotal = allTxs.stream()
                .filter(t -> t.getOrderType() == OrderType.BOOKING && t.getStatus() == PaymentStatus.SUCCEEDED)
                .map(PaymentTransaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);

        BigDecimal shopLedgerTotal = allLedger.stream()
                .filter(e -> e.getStatus() != LedgerStatus.REVERSED)
                .map(ShopLedgerEntry::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);

        Map<String, Object> res = new LinkedHashMap<>();
        res.put("confirmedBookingsCount", allBookings.stream().filter(b -> b.getStatus() == BookingStatus.CONFIRMED).count());
        res.put("confirmedBookingTotal", confirmedBookingTotal);
        res.put("succeededBookingPaymentTotal", succeededBookingPaymentTotal);
        res.put("shopLedgerTotal", shopLedgerTotal);
        res.put("paymentBookingBalanced", confirmedBookingTotal.compareTo(succeededBookingPaymentTotal) == 0);
        res.put("ledgerEntries", allLedger);
        res.put("payoutRequests", payouts.findAllByOrderByIdDesc());
        return res;
    }

    public record PayoutReviewRequest(PayoutStatus status, String adminNote) {}

    @PutMapping("/payout-requests/{id}")
    public ShopPayoutRequest reviewPayout(HttpServletRequest request, @PathVariable Long id, @RequestBody PayoutReviewRequest body) {
        var admin = ApiSecurity.actor(request);
        admin.requireAdmin();
        ShopPayoutRequest req = payouts.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Payout request not found"));
        if (body == null || body.status() == null) {
            throw new IllegalArgumentException("status is required");
        }
        req.setStatus(body.status());
        req.setAdminNote(body.adminNote());
        req.setReviewedByUserId(admin.id());
        req.setReviewedAt(clock.instant());
        return payouts.save(req);
    }
}
