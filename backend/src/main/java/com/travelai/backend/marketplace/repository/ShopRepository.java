package com.travelai.backend.marketplace.repository;

import com.travelai.backend.marketplace.entity.Shop;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ShopRepository extends JpaRepository<Shop, Long> {
    Optional<Shop> findByOwnerUserId(Long ownerUserId);
    Optional<Shop> findBySlug(String slug);
    List<Shop> findAllByOrderByIdDesc();
}
