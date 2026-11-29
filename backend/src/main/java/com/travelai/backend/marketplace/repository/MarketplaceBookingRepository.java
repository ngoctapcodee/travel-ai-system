package com.travelai.backend.marketplace.repository;

import com.travelai.backend.marketplace.entity.MarketplaceBooking;
import com.travelai.backend.marketplace.entity.MarketplaceEnums;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface MarketplaceBookingRepository extends JpaRepository<MarketplaceBooking, Long> {
    Optional<MarketplaceBooking> findByBookingCode(String bookingCode);
    List<MarketplaceBooking> findByCustomerIdOrderByIdDesc(Long customerId);
    List<MarketplaceBooking> findAllByOrderByIdDesc();
    List<MarketplaceBooking> findByStatusAndExpiresAtBefore(MarketplaceEnums.BookingStatus status, Instant cutoff);
}
