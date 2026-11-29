package com.travelai.backend.marketplace.repository;

import com.travelai.backend.marketplace.entity.ShopLedgerEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ShopLedgerEntryRepository extends JpaRepository<ShopLedgerEntry, Long> {
    List<ShopLedgerEntry> findByShopIdOrderByIdDesc(Long shopId);
    List<ShopLedgerEntry> findAllByOrderByIdDesc();
    boolean existsByShopIdAndBookingIdAndEntryType(Long shopId, Long bookingId, String entryType);
}
