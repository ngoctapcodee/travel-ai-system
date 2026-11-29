package com.travelai.backend.marketplace.service;

import com.travelai.backend.marketplace.entity.AdBanner;
import com.travelai.backend.marketplace.entity.AdCampaign;
import com.travelai.backend.marketplace.entity.AdEvent;
import com.travelai.backend.marketplace.entity.MarketplaceEnums.AdEventType;
import com.travelai.backend.marketplace.repository.AdBannerRepository;
import com.travelai.backend.marketplace.repository.AdCampaignRepository;
import com.travelai.backend.marketplace.repository.AdEventRepository;
import com.travelai.backend.security.SessionService.Actor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.Clock;
import java.time.Instant;
import java.util.*;

@Service
@Transactional
public class AdService {
    private final AdCampaignRepository campaigns;
    private final AdBannerRepository banners;
    private final AdEventRepository events;
    private final SubscriptionService subscriptions;
    private final Clock clock;

    public AdService(AdCampaignRepository campaigns,
                     AdBannerRepository banners,
                     AdEventRepository events,
                     SubscriptionService subscriptions,
                     Clock clock) {
        this.campaigns = campaigns;
        this.banners = banners;
        this.events = events;
        this.subscriptions = subscriptions;
        this.clock = clock;
    }

    public record CampaignRequest(String advertiser, String name, Instant startAt, Instant endAt, String status) {}
    public record BannerRequest(Long campaignId, String title, String subtitle, String imageUrl, String targetUrl, String placement, String label, String status) {}
    public record AdEventRequest(Long bannerId, AdEventType eventType, String sessionId) {}

    public Map<String, Object> getPlacementAds(Actor optionalActor, String placement) {
        boolean premium = optionalActor != null && subscriptions.isPremiumActive(optionalActor.id());
        if (premium) {
            return Map.of("premium", true, "adsDisabled", true, "banners", List.of());
        }
        Instant now = clock.instant();
        Map<Long, AdCampaign> activeCampaigns = new HashMap<>();
        for (AdCampaign c : campaigns.findAllByOrderByIdDesc()) {
            if ("ACTIVE".equalsIgnoreCase(c.getStatus())
                    && !now.isBefore(c.getStartAt())
                    && !now.isAfter(c.getEndAt())) {
                activeCampaigns.put(c.getId(), c);
            }
        }
        List<AdBanner> candidates = (placement != null && !placement.isBlank())
                ? banners.findByPlacementAndStatusOrderByIdDesc(placement.trim().toUpperCase(Locale.ROOT), "ACTIVE")
                : banners.findAllByOrderByIdDesc().stream().filter(b -> "ACTIVE".equalsIgnoreCase(b.getStatus())).toList();

        List<Map<String, Object>> activeBanners = new ArrayList<>();
        for (AdBanner b : candidates) {
            AdCampaign campaign = activeCampaigns.get(b.getCampaignId());
            if (campaign == null) continue;
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("id", b.getId());
            item.put("campaignId", b.getCampaignId());
            item.put("advertiser", campaign.getAdvertiser());
            item.put("title", b.getTitle());
            item.put("subtitle", b.getSubtitle());
            item.put("imageUrl", b.getImageUrl());
            item.put("targetUrl", b.getTargetUrl());
            item.put("placement", b.getPlacement());
            item.put("label", b.getLabel() == null || b.getLabel().isBlank() ? "Quảng cáo" : b.getLabel());
            activeBanners.add(item);
        }
        return Map.of("premium", false, "adsDisabled", false, "banners", activeBanners);
    }

    public void recordEvent(Actor optionalActor, AdEventRequest req) {
        if (req == null || req.bannerId() == null || req.eventType() == null) {
            throw new IllegalArgumentException("bannerId and eventType are required");
        }
        if (!banners.existsById(req.bannerId())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Banner not found");
        }
        events.saveAndFlush(AdEvent.builder()
                .bannerId(req.bannerId())
                .userId(optionalActor != null ? optionalActor.id() : null)
                .sessionId(req.sessionId())
                .eventType(req.eventType())
                .createdAt(clock.instant())
                .build());
    }

    public List<AdCampaign> listCampaigns() {
        return campaigns.findAllByOrderByIdDesc();
    }

    public AdCampaign createCampaign(CampaignRequest req) {
        if (req == null || req.advertiser() == null || req.advertiser().isBlank() || req.name() == null || req.name().isBlank()) {
            throw new IllegalArgumentException("advertiser and name are required");
        }
        Instant now = clock.instant();
        Instant start = req.startAt() != null ? req.startAt() : now;
        Instant end = req.endAt() != null ? req.endAt() : start.plusSeconds(30L * 86400);
        if (end.isBefore(start)) {
            throw new IllegalArgumentException("Campaign endAt must be after startAt");
        }
        return campaigns.saveAndFlush(AdCampaign.builder()
                .advertiser(req.advertiser().trim())
                .name(req.name().trim())
                .startAt(start)
                .endAt(end)
                .status(req.status() == null || req.status().isBlank() ? "ACTIVE" : req.status().trim().toUpperCase(Locale.ROOT))
                .createdAt(now)
                .updatedAt(now)
                .build());
    }

    public AdCampaign updateCampaign(Long id, CampaignRequest req) {
        AdCampaign c = campaigns.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Campaign not found"));
        if (req.advertiser() != null && !req.advertiser().isBlank()) c.setAdvertiser(req.advertiser().trim());
        if (req.name() != null && !req.name().isBlank()) c.setName(req.name().trim());
        if (req.startAt() != null) c.setStartAt(req.startAt());
        if (req.endAt() != null) c.setEndAt(req.endAt());
        if (req.status() != null && !req.status().isBlank()) c.setStatus(req.status().trim().toUpperCase(Locale.ROOT));
        c.setUpdatedAt(clock.instant());
        return campaigns.save(c);
    }

    public List<Map<String, Object>> listBannersWithStats() {
        return banners.findAllByOrderByIdDesc().stream().map(b -> {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("banner", b);
            m.put("impressions", events.countByBannerIdAndEventType(b.getId(), AdEventType.IMPRESSION));
            m.put("clicks", events.countByBannerIdAndEventType(b.getId(), AdEventType.CLICK));
            return m;
        }).toList();
    }

    public AdBanner createBanner(BannerRequest req) {
        if (req == null || req.campaignId() == null || req.title() == null || req.title().isBlank()
                || req.imageUrl() == null || req.imageUrl().isBlank() || req.targetUrl() == null || req.targetUrl().isBlank()) {
            throw new IllegalArgumentException("campaignId, title, imageUrl, and targetUrl are required");
        }
        if (!campaigns.existsById(req.campaignId())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Campaign not found");
        }
        Instant now = clock.instant();
        return banners.saveAndFlush(AdBanner.builder()
                .campaignId(req.campaignId())
                .title(req.title().trim())
                .subtitle(req.subtitle())
                .imageUrl(req.imageUrl().trim())
                .targetUrl(req.targetUrl().trim())
                .placement(req.placement() == null || req.placement().isBlank() ? "HOME_TOP" : req.placement().trim().toUpperCase(Locale.ROOT))
                .label(req.label() == null || req.label().isBlank() ? "Quảng cáo" : req.label().trim())
                .status(req.status() == null || req.status().isBlank() ? "ACTIVE" : req.status().trim().toUpperCase(Locale.ROOT))
                .createdAt(now)
                .updatedAt(now)
                .build());
    }

    public AdBanner updateBanner(Long id, BannerRequest req) {
        AdBanner b = banners.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Banner not found"));
        if (req.title() != null && !req.title().isBlank()) b.setTitle(req.title().trim());
        if (req.subtitle() != null) b.setSubtitle(req.subtitle());
        if (req.imageUrl() != null && !req.imageUrl().isBlank()) b.setImageUrl(req.imageUrl().trim());
        if (req.targetUrl() != null && !req.targetUrl().isBlank()) b.setTargetUrl(req.targetUrl().trim());
        if (req.placement() != null && !req.placement().isBlank()) b.setPlacement(req.placement().trim().toUpperCase(Locale.ROOT));
        if (req.label() != null && !req.label().isBlank()) b.setLabel(req.label().trim());
        if (req.status() != null && !req.status().isBlank()) b.setStatus(req.status().trim().toUpperCase(Locale.ROOT));
        b.setUpdatedAt(clock.instant());
        return banners.save(b);
    }

    public void deleteBanner(Long id) {
        if (!banners.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Banner not found");
        }
        banners.deleteById(id);
    }
}
