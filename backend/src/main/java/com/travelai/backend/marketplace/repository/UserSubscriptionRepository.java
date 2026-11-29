package com.travelai.backend.marketplace.repository;

import com.travelai.backend.marketplace.entity.MarketplaceEnums;
import com.travelai.backend.marketplace.entity.UserSubscription;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface UserSubscriptionRepository extends JpaRepository<UserSubscription, Long> {
    Optional<UserSubscription> findByOrderCode(String orderCode);
    List<UserSubscription> findByUserIdOrderByIdDesc(Long userId);
    List<UserSubscription> findByUserIdAndStatusAndEndAtAfterOrderByEndAtDesc(Long userId, MarketplaceEnums.SubscriptionStatus status, Instant now);
    List<UserSubscription> findByStatusAndEndAtBefore(MarketplaceEnums.SubscriptionStatus status, Instant now);
    List<UserSubscription> findAllByOrderByIdDesc();
}
