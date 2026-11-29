package com.travelai.backend.marketplace.repository;

import com.travelai.backend.marketplace.entity.AdBanner;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AdBannerRepository extends JpaRepository<AdBanner, Long> {
    List<AdBanner> findByPlacementAndStatusOrderByIdDesc(String placement, String status);
    List<AdBanner> findAllByOrderByIdDesc();
}
