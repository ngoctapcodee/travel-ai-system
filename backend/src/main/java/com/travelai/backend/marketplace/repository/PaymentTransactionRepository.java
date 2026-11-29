package com.travelai.backend.marketplace.repository;

import com.travelai.backend.marketplace.entity.MarketplaceEnums;
import com.travelai.backend.marketplace.entity.PaymentTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface PaymentTransactionRepository extends JpaRepository<PaymentTransaction, Long> {
    Optional<PaymentTransaction> findByOrderRef(String orderRef);
    List<PaymentTransaction> findByUserIdOrderByIdDesc(Long userId);
    List<PaymentTransaction> findByOrderTypeAndTargetIdOrderByIdDesc(MarketplaceEnums.OrderType orderType, Long targetId);
    List<PaymentTransaction> findAllByOrderByIdDesc();
}
