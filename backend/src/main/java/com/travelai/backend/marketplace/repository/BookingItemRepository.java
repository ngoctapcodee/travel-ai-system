package com.travelai.backend.marketplace.repository;

import com.travelai.backend.marketplace.entity.BookingItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BookingItemRepository extends JpaRepository<BookingItem, Long> {
    List<BookingItem> findByBookingIdOrderByIdAsc(Long bookingId);
    List<BookingItem> findByShopIdOrderByIdDesc(Long shopId);
}
