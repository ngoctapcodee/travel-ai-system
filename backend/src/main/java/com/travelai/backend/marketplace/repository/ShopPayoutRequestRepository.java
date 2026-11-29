package com.travelai.backend.marketplace.repository;

import com.travelai.backend.marketplace.entity.ShopPayoutRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ShopPayoutRequestRepository extends JpaRepository<ShopPayoutRequest, Long> {
    List<ShopPayoutRequest> findByShopIdOrderByIdDesc(Long shopId);
    List<ShopPayoutRequest> findAllByOrderByIdDesc();
}
