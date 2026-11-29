package com.travelai.backend.marketplace.controller;

import com.travelai.backend.marketplace.entity.SubscriptionPlan;
import com.travelai.backend.marketplace.service.SubscriptionService;
import com.travelai.backend.security.ApiSecurity;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/marketplace/subscriptions")
public class SubscriptionController {
    private final SubscriptionService subscriptions;

    public SubscriptionController(SubscriptionService subscriptions) {
        this.subscriptions = subscriptions;
    }

    @GetMapping("/plans")
    public List<SubscriptionPlan> plans() {
        return subscriptions.listActivePlans();
    }

    @GetMapping("/me")
    public Map<String, Object> me(HttpServletRequest request) {
        return subscriptions.myStatus(ApiSecurity.actor(request));
    }

    @PostMapping("/checkout")
    public Map<String, Object> checkout(HttpServletRequest request,
                                        @RequestBody SubscriptionService.SubscribeCheckoutRequest body) {
        String forwarded = request.getHeader("X-Forwarded-For");
        String ip = (forwarded != null && !forwarded.isBlank()) ? forwarded.split(",")[0].trim()
                : (request.getRemoteAddr() != null ? request.getRemoteAddr() : "127.0.0.1");
        return subscriptions.createSubscriptionCheckout(ApiSecurity.actor(request), body, ip);
    }
}
