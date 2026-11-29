package com.travelai.backend.marketplace.repository;

import com.travelai.backend.marketplace.entity.AdEvent;
import com.travelai.backend.marketplace.entity.MarketplaceEnums;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdEventRepository extends JpaRepository<AdEvent, Long> {
    long countByBannerIdAndEventType(Long bannerId, MarketplaceEnums.AdEventType eventType);
}
