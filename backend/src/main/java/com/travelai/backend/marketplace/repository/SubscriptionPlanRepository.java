package com.travelai.backend.marketplace.repository;

import com.travelai.backend.marketplace.entity.SubscriptionPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface SubscriptionPlanRepository extends JpaRepository<SubscriptionPlan, Long> {
    Optional<SubscriptionPlan> findByCode(String code);
    List<SubscriptionPlan> findByActiveTrueOrderByPriceAsc();
    List<SubscriptionPlan> findAllByOrderByPriceAsc();
}
