package com.travelai.backend.marketplace.repository;

import com.travelai.backend.marketplace.entity.AdBanner;
import com.travelai.backend.marketplace.entity.AdCampaign;
import com.travelai.backend.marketplace.entity.AdEvent;
import com.travelai.backend.marketplace.entity.MarketplaceEnums;
import com.travelai.backend.marketplace.entity.ShopLedgerEntry;
import com.travelai.backend.marketplace.entity.ShopPayoutRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AdCampaignRepository extends JpaRepository<AdCampaign, Long> {
    List<AdCampaign> findAllByOrderByIdDesc();
}
