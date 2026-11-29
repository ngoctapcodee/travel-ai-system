package com.travelai.backend.marketplace.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity
@Table(name = "ad_events")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AdEvent {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "banner_id", nullable = false)
    private Long bannerId;

    @Column(name = "user_id")
    private Long userId;

    @Column(name = "session_id", length = 128)
    private String sessionId;

    @Enumerated(EnumType.STRING)
    @Column(name = "event_type", nullable = false, length = 32)
    private MarketplaceEnums.AdEventType eventType;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;
}
