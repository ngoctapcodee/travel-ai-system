package com.travelai.backend.marketplace.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "shop_ledger_entries", uniqueConstraints = @UniqueConstraint(name = "uk_ledger_shop_booking_type", columnNames = {"shop_id", "booking_id", "entry_type"}))
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ShopLedgerEntry {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "shop_id", nullable = false)
    private Long shopId;

    @Column(name = "booking_id", nullable = false)
    private Long bookingId;

    @Column(name = "payment_transaction_id")
    private Long paymentTransactionId;

    @Column(nullable = false, precision = 18, scale = 2)
    private BigDecimal amount;

    @Builder.Default
    @Column(name = "entry_type", nullable = false, length = 32)
    private String entryType = "BOOKING_REVENUE";

    @Enumerated(EnumType.STRING)
    @Builder.Default
    @Column(nullable = false, length = 32)
    private MarketplaceEnums.LedgerStatus status = MarketplaceEnums.LedgerStatus.AVAILABLE;

    @Column(columnDefinition = "TEXT")
    private String note;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;
}
