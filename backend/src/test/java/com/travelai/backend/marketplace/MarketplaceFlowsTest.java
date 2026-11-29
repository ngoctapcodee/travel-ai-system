package com.travelai.backend.marketplace;

import com.travelai.backend.entity.Tour;
import com.travelai.backend.marketplace.entity.*;
import com.travelai.backend.marketplace.entity.MarketplaceEnums.*;
import com.travelai.backend.marketplace.payment.*;
import com.travelai.backend.marketplace.repository.*;
import com.travelai.backend.marketplace.service.*;
import com.travelai.backend.repository.TourRepository;
import com.travelai.backend.repository.UserRepository;
import com.travelai.backend.security.SessionService.Actor;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.concurrent.atomic.AtomicLong;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

class MarketplaceFlowsTest {
    private static final String TEST_SECRET = "SYNTHETIC_IPN_TEST_SECRET_KEY";

    private Instant now = Instant.parse("2026-11-27T10:00:00Z");
    private Clock clock;
    private PaymentProperties props;

    private ShopRepository shopRepo;
    private TourRepository tourRepo;
    private UserRepository userRepo;
    private MarketplaceBookingRepository bookingRepo;
    private BookingItemRepository itemRepo;
    private PaymentTransactionRepository txRepo;
    private WebhookEventRepository webhookRepo;
    private SubscriptionPlanRepository planRepo;
    private UserSubscriptionRepository subRepo;
    private AdCampaignRepository campaignRepo;
    private AdBannerRepository bannerRepo;
    private AdEventRepository adEventRepo;
    private ShopLedgerEntryRepository ledgerRepo;
    private ShopPayoutRequestRepository payoutRepo;

    private ShopService shopService;
    private MarketplacePaymentService paymentService;
    private MarketplaceBookingService bookingService;
    private SubscriptionService subscriptionService;
    private AdService adService;

    private final Map<Long, Shop> shops = new LinkedHashMap<>();
    private final Map<Long, Tour> tours = new LinkedHashMap<>();
    private final Map<Long, MarketplaceBooking> bookings = new LinkedHashMap<>();
    private final List<BookingItem> items = new ArrayList<>();
    private final Map<String, PaymentTransaction> txsByRef = new LinkedHashMap<>();
    private final Set<String> webhookKeys = new HashSet<>();
    private final Map<Long, SubscriptionPlan> plans = new LinkedHashMap<>();
    private final Map<Long, UserSubscription> subs = new LinkedHashMap<>();
    private final List<ShopLedgerEntry> ledgerEntries = new ArrayList<>();
    private final List<AdCampaign> campaigns = new ArrayList<>();
    private final List<AdBanner> banners = new ArrayList<>();
    private final AtomicLong seq = new AtomicLong(100);

    @BeforeEach
    void setUp() {
        clock = new Clock() {
            @Override public java.time.ZoneId getZone() { return ZoneOffset.UTC; }
            @Override public Clock withZone(java.time.ZoneId zone) { return this; }
            @Override public Instant instant() { return now; }
        };
        props = new PaymentProperties();
        props.getVnpay().setTmnCode("TESTTMN");
        props.getVnpay().setHashSecret(TEST_SECRET);

        shopRepo = mock(ShopRepository.class);
        tourRepo = mock(TourRepository.class);
        userRepo = mock(UserRepository.class);
        bookingRepo = mock(MarketplaceBookingRepository.class);
        itemRepo = mock(BookingItemRepository.class);
        txRepo = mock(PaymentTransactionRepository.class);
        webhookRepo = mock(WebhookEventRepository.class);
        planRepo = mock(SubscriptionPlanRepository.class);
        subRepo = mock(UserSubscriptionRepository.class);
        campaignRepo = mock(AdCampaignRepository.class);
        bannerRepo = mock(AdBannerRepository.class);
        adEventRepo = mock(AdEventRepository.class);
        ledgerRepo = mock(ShopLedgerEntryRepository.class);
        payoutRepo = mock(ShopPayoutRequestRepository.class);

        wireInMemoryRepos();

        var registry = new PaymentProviderRegistry(List.of(new VnPayPaymentProvider(props), new MomoPaymentProvider(props)));
        shopService = new ShopService(shopRepo, tourRepo, userRepo, itemRepo, ledgerRepo, payoutRepo, clock);
        paymentService = new MarketplacePaymentService(registry, txRepo, webhookRepo, bookingRepo, itemRepo, subRepo, planRepo, shopService, clock);
        bookingService = new MarketplaceBookingService(bookingRepo, itemRepo, tourRepo, txRepo, paymentService, clock);
        subscriptionService = new SubscriptionService(planRepo, subRepo, paymentService, clock);
        adService = new AdService(campaignRepo, bannerRepo, adEventRepo, subscriptionService, clock);
    }

    @Test
    void bookingEndToEndRequiresVerifiedIpnAndIsIdempotent() {
        Actor shopOwner = new Actor(10L, "SHOP");
        Actor customer = new Actor(20L, "USER");
        Shop shop = shopService.createShop(shopOwner, new ShopService.ShopRequest("Da Nang Tours", null, "Desc", null, null, null, null));
        Tour tour = shopService.createShopTour(shopOwner, shop.getId(),
                new ShopService.ShopTourRequest("Ba Na Hills", "Da Nang", "Da Nang", 1200000.0, 1, 10, "active", "Tour", null));

        // 1. Create booking -> server calculates 2 * 1,200,000 = 2,400,000
        Map<String, Object> created = bookingService.createBooking(customer,
                new MarketplaceBookingService.CreateBookingRequest(List.of(new MarketplaceBookingService.BookingLineRequest(tour.getId(), 2)), null, "Nam", "0901234567", null));
        MarketplaceBooking booking = (MarketplaceBooking) created.get("booking");
        assertEquals(BookingStatus.PENDING_PAYMENT, booking.getStatus());
        assertEquals(new BigDecimal("2400000.00"), booking.getTotalAmount());

        // 2. Initiate VNPay checkout
        Map<String, Object> checkout = bookingService.checkout(customer, booking.getId(),
                new MarketplaceBookingService.CheckoutRequest(PaymentProviderType.VNPAY, null), "127.0.0.1");
        String orderRef = (String) checkout.get("orderRef");
        assertNotNull(checkout.get("paymentUrl"));

        // 3. Return URL MUST NOT confirm booking
        Map<String, String> validParams = signedVnPayParams(orderRef, "240000000", "00", "TXN9001");
        Map<String, Object> returnView = paymentService.inspectReturnUrl(PaymentProviderType.VNPAY, validParams);
        assertEquals(false, returnView.get("confirmedByServer"));
        assertEquals(BookingStatus.PENDING_PAYMENT, bookings.get(booking.getId()).getStatus());

        // 4. Invalid signature IPN rejected (RspCode 97)
        Map<String, String> badSig = new LinkedHashMap<>(validParams);
        badSig.put("vnp_SecureHash", "deadbeef");
        assertEquals("97", paymentService.handleIpn(PaymentProviderType.VNPAY, badSig).rspCode());
        assertEquals(BookingStatus.PENDING_PAYMENT, bookings.get(booking.getId()).getStatus());

        // 5. Wrong amount IPN rejected (RspCode 04)
        Map<String, String> wrongAmt = signedVnPayParams(orderRef, "100000", "00", "TXN9002");
        assertEquals("04", paymentService.handleIpn(PaymentProviderType.VNPAY, wrongAmt).rspCode());
        assertEquals(BookingStatus.PENDING_PAYMENT, bookings.get(booking.getId()).getStatus());

        // 6. Valid IPN confirms booking and credits shop ledger ONCE
        assertEquals("00", paymentService.handleIpn(PaymentProviderType.VNPAY, validParams).rspCode());
        assertEquals(BookingStatus.CONFIRMED, bookings.get(booking.getId()).getStatus());
        assertEquals(1, ledgerEntries.size());
        assertEquals(new BigDecimal("2400000.00"), ledgerEntries.get(0).getAmount());

        // 7. Duplicate IPN is idempotent (RspCode 02) and does NOT double-credit ledger
        assertEquals("02", paymentService.handleIpn(PaymentProviderType.VNPAY, validParams).rspCode());
        assertEquals(1, ledgerEntries.size());
    }

    @Test
    void shopCannotAccessOrModifyAnotherShopsToursOrRevenue() {
        Actor ownerA = new Actor(11L, "SHOP");
        Actor ownerB = new Actor(12L, "SHOP");
        Shop shopA = shopService.createShop(ownerA, new ShopService.ShopRequest("Shop A", null, null, null, null, null, null));
        Shop shopB = shopService.createShop(ownerB, new ShopService.ShopRequest("Shop B", null, null, null, null, null, null));
        Tour tourA = shopService.createShopTour(ownerA, shopA.getId(),
                new ShopService.ShopTourRequest("Tour A", "Hue", "Hue", 500000.0, 1, 8, "active", null, null));

        // Owner B blocked from Shop A's revenue and tours
        assertThrows(ResponseStatusException.class, () -> shopService.getShopRevenue(ownerB, shopA.getId()));
        assertThrows(ResponseStatusException.class, () -> shopService.updateShopTour(ownerB, shopA.getId(), tourA.getId(),
                new ShopService.ShopTourRequest("Hacked", null, null, 1.0, null, null, null, null, null)));
        assertThrows(ResponseStatusException.class, () -> shopService.updateShopTour(ownerB, shopB.getId(), tourA.getId(),
                new ShopService.ShopTourRequest("Cross-shop hijack", null, null, 1.0, null, null, null, null, null)));
        assertThrows(ResponseStatusException.class, () -> shopService.deleteShopTour(ownerB, shopA.getId(), tourA.getId()));
    }

    @Test
    void freeUserSeesAdsAndPremiumUserHidesAdsAfterVerifiedIpnUntilExpiry() {
        Actor user = new Actor(30L, "USER");
        AdCampaign camp = adService.createCampaign(new AdService.CampaignRequest("Partner", "Summer", now.minus(1, ChronoUnit.DAYS), now.plus(60, ChronoUnit.DAYS), "ACTIVE"));
        adService.createBanner(new AdService.BannerRequest(camp.getId(), "Ưu đãi hè", "Sub", "https://img.test/a.jpg", "/booking/tours", "HOME_TOP", "Quảng cáo", "ACTIVE"));

        // 1. Free user receives banner
        Map<String, Object> before = adService.getPlacementAds(user, "HOME_TOP");
        assertEquals(false, before.get("premium"));
        assertEquals(1, ((List<?>) before.get("banners")).size());

        // 2. User creates Premium checkout (PENDING_PAYMENT) -> still sees ads until IPN
        Map<String, Object> subCheckout = subscriptionService.createSubscriptionCheckout(
                user, new SubscriptionService.SubscribeCheckoutRequest("PREMIUM_MONTHLY", PaymentProviderType.VNPAY, null), "127.0.0.1");
        assertFalse(subscriptionService.isPremiumActive(user.id()));
        assertEquals(1, ((List<?>) adService.getPlacementAds(user, "HOME_TOP").get("banners")).size());

        // 3. Valid VNPay IPN activates Premium -> API hides ads completely
        String orderCode = (String) subCheckout.get("orderCode");
        Map<String, String> ipn = signedVnPayParams(orderCode, "7900000", "00", "SUBTXN1");
        assertEquals("00", paymentService.handleIpn(PaymentProviderType.VNPAY, ipn).rspCode());
        assertTrue(subscriptionService.isPremiumActive(user.id()));

        Map<String, Object> afterPremium = adService.getPlacementAds(user, "HOME_TOP");
        assertEquals(true, afterPremium.get("premium"));
        assertEquals(true, afterPremium.get("adsDisabled"));
        assertTrue(((List<?>) afterPremium.get("banners")).isEmpty());

        // 4. Advance clock past 30 days & run expiration job -> user returns to Free and sees ads again
        now = now.plus(31, ChronoUnit.DAYS);
        assertEquals(1, subscriptionService.expireSubscriptions());
        assertFalse(subscriptionService.isPremiumActive(user.id()));
        assertEquals(1, ((List<?>) adService.getPlacementAds(user, "HOME_TOP").get("banners")).size());
    }

    private Map<String, String> signedVnPayParams(String orderRef, String vnpAmount, String rspCode, String txnNo) {
        Map<String, String> p = new LinkedHashMap<>();
        p.put("vnp_TmnCode", "TESTTMN");
        p.put("vnp_TxnRef", orderRef);
        p.put("vnp_Amount", vnpAmount);
        p.put("vnp_ResponseCode", rspCode);
        p.put("vnp_TransactionStatus", rspCode);
        p.put("vnp_TransactionNo", txnNo);
        p.put("vnp_SecureHash", VnPayPaymentProvider.signParams(p, TEST_SECRET));
        return p;
    }

    private void wireInMemoryRepos() {
        when(shopRepo.saveAndFlush(any(Shop.class))).thenAnswer(inv -> {
            Shop s = inv.getArgument(0);
            if (s.getId() == null) s.setId(seq.incrementAndGet());
            shops.put(s.getId(), s);
            return s;
        });
        when(shopRepo.findById(anyLong())).thenAnswer(inv -> Optional.ofNullable(shops.get(inv.getArgument(0))));
        when(shopRepo.findByOwnerUserId(anyLong())).thenAnswer(inv -> shops.values().stream()
                .filter(s -> Objects.equals(s.getOwnerUserId(), inv.getArgument(0))).findFirst());
        when(shopRepo.findBySlug(anyString())).thenAnswer(inv -> shops.values().stream()
                .filter(s -> Objects.equals(s.getSlug(), inv.getArgument(0))).findFirst());
        when(userRepo.findById(anyLong())).thenReturn(Optional.empty());

        when(tourRepo.saveAndFlush(any(Tour.class))).thenAnswer(inv -> {
            Tour t = inv.getArgument(0);
            if (t.getId() == null) t.setId(seq.incrementAndGet());
            tours.put(t.getId(), t);
            return t;
        });
        when(tourRepo.save(any(Tour.class))).thenAnswer(inv -> {
            Tour t = inv.getArgument(0);
            tours.put(t.getId(), t);
            return t;
        });
        when(tourRepo.findById(anyLong())).thenAnswer(inv -> Optional.ofNullable(tours.get(inv.getArgument(0))));

        when(bookingRepo.saveAndFlush(any(MarketplaceBooking.class))).thenAnswer(inv -> {
            MarketplaceBooking b = inv.getArgument(0);
            if (b.getId() == null) b.setId(seq.incrementAndGet());
            bookings.put(b.getId(), b);
            return b;
        });
        when(bookingRepo.save(any(MarketplaceBooking.class))).thenAnswer(inv -> {
            MarketplaceBooking b = inv.getArgument(0);
            bookings.put(b.getId(), b);
            return b;
        });
        when(bookingRepo.findById(anyLong())).thenAnswer(inv -> Optional.ofNullable(bookings.get(inv.getArgument(0))));

        when(itemRepo.saveAndFlush(any(BookingItem.class))).thenAnswer(inv -> {
            BookingItem i = inv.getArgument(0);
            if (i.getId() == null) i.setId(seq.incrementAndGet());
            items.add(i);
            return i;
        });
        when(itemRepo.findByBookingIdOrderByIdAsc(anyLong())).thenAnswer(inv -> items.stream()
                .filter(i -> Objects.equals(i.getBookingId(), inv.getArgument(0))).toList());

        when(txRepo.saveAndFlush(any(PaymentTransaction.class))).thenAnswer(inv -> {
            PaymentTransaction tx = inv.getArgument(0);
            if (tx.getId() == null) tx.setId(seq.incrementAndGet());
            txsByRef.put(tx.getOrderRef(), tx);
            return tx;
        });
        when(txRepo.findByOrderRef(anyString())).thenAnswer(inv -> Optional.ofNullable(txsByRef.get(inv.getArgument(0))));

        when(webhookRepo.existsByProviderAndEventId(anyString(), anyString())).thenAnswer(inv ->
                webhookKeys.contains(inv.getArgument(0) + "|" + inv.getArgument(1)));
        when(webhookRepo.saveAndFlush(any(WebhookEvent.class))).thenAnswer(inv -> {
            WebhookEvent e = inv.getArgument(0);
            webhookKeys.add(e.getProvider() + "|" + e.getEventId());
            return e;
        });

        when(ledgerRepo.existsByShopIdAndBookingIdAndEntryType(anyLong(), anyLong(), anyString())).thenAnswer(inv ->
                ledgerEntries.stream().anyMatch(e -> Objects.equals(e.getShopId(), inv.getArgument(0))
                        && Objects.equals(e.getBookingId(), inv.getArgument(1))
                        && Objects.equals(e.getEntryType(), inv.getArgument(2))));
        when(ledgerRepo.saveAndFlush(any(ShopLedgerEntry.class))).thenAnswer(inv -> {
            ShopLedgerEntry e = inv.getArgument(0);
            if (e.getId() == null) e.setId(seq.incrementAndGet());
            ledgerEntries.add(e);
            return e;
        });

        when(planRepo.saveAndFlush(any(SubscriptionPlan.class))).thenAnswer(inv -> {
            SubscriptionPlan p = inv.getArgument(0);
            if (p.getId() == null) p.setId(seq.incrementAndGet());
            plans.put(p.getId(), p);
            return p;
        });
        when(planRepo.findByCode(anyString())).thenAnswer(inv -> plans.values().stream()
                .filter(p -> Objects.equals(p.getCode(), inv.getArgument(0))).findFirst());
        when(planRepo.findById(anyLong())).thenAnswer(inv -> Optional.ofNullable(plans.get(inv.getArgument(0))));

        when(subRepo.saveAndFlush(any(UserSubscription.class))).thenAnswer(inv -> {
            UserSubscription s = inv.getArgument(0);
            if (s.getId() == null) s.setId(seq.incrementAndGet());
            subs.put(s.getId(), s);
            return s;
        });
        when(subRepo.save(any(UserSubscription.class))).thenAnswer(inv -> {
            UserSubscription s = inv.getArgument(0);
            subs.put(s.getId(), s);
            return s;
        });
        when(subRepo.findById(anyLong())).thenAnswer(inv -> Optional.ofNullable(subs.get(inv.getArgument(0))));
        when(subRepo.findByUserIdAndStatusAndEndAtAfterOrderByEndAtDesc(anyLong(), any(), any())).thenAnswer(inv -> {
            Long uid = inv.getArgument(0);
            SubscriptionStatus st = inv.getArgument(1);
            Instant cutoff = inv.getArgument(2);
            return subs.values().stream()
                    .filter(s -> Objects.equals(s.getUserId(), uid) && s.getStatus() == st && s.getEndAt() != null && s.getEndAt().isAfter(cutoff))
                    .toList();
        });
        when(subRepo.findByStatusAndEndAtBefore(any(), any())).thenAnswer(inv -> {
            SubscriptionStatus st = inv.getArgument(0);
            Instant cutoff = inv.getArgument(1);
            return subs.values().stream()
                    .filter(s -> s.getStatus() == st && s.getEndAt() != null && s.getEndAt().isBefore(cutoff))
                    .toList();
        });

        when(campaignRepo.saveAndFlush(any(AdCampaign.class))).thenAnswer(inv -> {
            AdCampaign c = inv.getArgument(0);
            if (c.getId() == null) c.setId(seq.incrementAndGet());
            campaigns.add(c);
            return c;
        });
        when(campaignRepo.existsById(anyLong())).thenAnswer(inv -> campaigns.stream().anyMatch(c -> Objects.equals(c.getId(), inv.getArgument(0))));
        when(campaignRepo.findAllByOrderByIdDesc()).thenAnswer(inv -> campaigns);

        when(bannerRepo.saveAndFlush(any(AdBanner.class))).thenAnswer(inv -> {
            AdBanner b = inv.getArgument(0);
            if (b.getId() == null) b.setId(seq.incrementAndGet());
            banners.add(b);
            return b;
        });
        when(bannerRepo.findByPlacementAndStatusOrderByIdDesc(anyString(), anyString())).thenAnswer(inv -> banners.stream()
                .filter(b -> Objects.equals(b.getPlacement(), inv.getArgument(0)) && Objects.equals(b.getStatus(), inv.getArgument(1)))
                .toList());
    }
}
