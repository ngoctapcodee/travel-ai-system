package com.travelai.backend.marketplace.controller;

import com.travelai.backend.entity.Tour;
import com.travelai.backend.marketplace.entity.Shop;
import com.travelai.backend.marketplace.entity.ShopPayoutRequest;
import com.travelai.backend.marketplace.service.ShopService;
import com.travelai.backend.security.ApiSecurity;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/marketplace/shops")
public class ShopController {
    private final ShopService shops;

    public ShopController(ShopService shops) {
        this.shops = shops;
    }

    @GetMapping
    public List<Shop> listPublic() {
        return shops.listPublicShops();
    }

    @GetMapping("/{id}")
    public Shop getPublic(@PathVariable Long id) {
        return shops.getShop(id);
    }

    @GetMapping("/me")
    public Shop myShop(HttpServletRequest request) {
        return shops.getMyShop(ApiSecurity.actor(request));
    }

    @PostMapping
    public Shop create(HttpServletRequest request, @RequestBody ShopService.ShopRequest body) {
        return shops.createShop(ApiSecurity.actor(request), body);
    }

    @PutMapping("/{id}")
    public Shop update(HttpServletRequest request, @PathVariable Long id, @RequestBody ShopService.ShopRequest body) {
        return shops.updateShop(ApiSecurity.actor(request), id, body);
    }

    @GetMapping("/{id}/tours")
    public List<Tour> listTours(HttpServletRequest request, @PathVariable Long id) {
        return shops.listShopTours(ApiSecurity.actor(request), id);
    }

    @PostMapping("/{id}/tours")
    public Tour createTour(HttpServletRequest request, @PathVariable Long id, @RequestBody ShopService.ShopTourRequest body) {
        return shops.createShopTour(ApiSecurity.actor(request), id, body);
    }

    @PutMapping("/{id}/tours/{tourId}")
    public Tour updateTour(HttpServletRequest request, @PathVariable Long id, @PathVariable Long tourId,
                           @RequestBody ShopService.ShopTourRequest body) {
        return shops.updateShopTour(ApiSecurity.actor(request), id, tourId, body);
    }

    @DeleteMapping("/{id}/tours/{tourId}")
    public Map<String, String> deleteTour(HttpServletRequest request, @PathVariable Long id, @PathVariable Long tourId) {
        shops.deleteShopTour(ApiSecurity.actor(request), id, tourId);
        return Map.of("message", "Tour deleted");
    }

    @GetMapping("/{id}/revenue")
    public Map<String, Object> revenue(HttpServletRequest request, @PathVariable Long id) {
        return shops.getShopRevenue(ApiSecurity.actor(request), id);
    }

    @PostMapping("/{id}/payout-requests")
    public ShopPayoutRequest requestPayout(HttpServletRequest request, @PathVariable Long id,
                                           @RequestBody ShopService.PayoutCreateRequest body) {
        return shops.requestPayout(ApiSecurity.actor(request), id, body);
    }
}
