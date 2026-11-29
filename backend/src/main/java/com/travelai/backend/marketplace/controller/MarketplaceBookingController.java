package com.travelai.backend.marketplace.controller;

import com.travelai.backend.marketplace.service.MarketplaceBookingService;
import com.travelai.backend.security.ApiSecurity;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/marketplace/bookings")
public class MarketplaceBookingController {
    private final MarketplaceBookingService bookings;

    public MarketplaceBookingController(MarketplaceBookingService bookings) {
        this.bookings = bookings;
    }

    @PostMapping
    public Map<String, Object> create(HttpServletRequest request, @RequestBody MarketplaceBookingService.CreateBookingRequest body) {
        return bookings.createBooking(ApiSecurity.actor(request), body);
    }

    @GetMapping
    public List<Map<String, Object>> listMine(HttpServletRequest request) {
        return bookings.myBookings(ApiSecurity.actor(request));
    }

    @GetMapping("/{id}")
    public Map<String, Object> getOne(HttpServletRequest request, @PathVariable Long id) {
        return bookings.getBooking(ApiSecurity.actor(request), id);
    }

    @PostMapping("/{id}/checkout")
    public Map<String, Object> checkout(HttpServletRequest request, @PathVariable Long id,
                                        @RequestBody(required = false) MarketplaceBookingService.CheckoutRequest body) {
        return bookings.checkout(ApiSecurity.actor(request), id, body, resolveClientIp(request));
    }

    private static String resolveClientIp(HttpServletRequest request) {
        String forwarded = request.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            return forwarded.split(",")[0].trim();
        }
        return request.getRemoteAddr() != null ? request.getRemoteAddr() : "127.0.0.1";
    }
}
