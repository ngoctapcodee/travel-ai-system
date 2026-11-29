package com.travelai.backend.marketplace.controller;

import com.travelai.backend.marketplace.service.AdService;
import com.travelai.backend.security.SessionService.Actor;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/marketplace/ads")
public class AdController {
    private final AdService ads;

    public AdController(AdService ads) {
        this.ads = ads;
    }

    @GetMapping
    public Map<String, Object> list(HttpServletRequest request, @RequestParam(required = false) String placement) {
        Actor optionalActor = request.getAttribute("travelai.actor") instanceof Actor a ? a : null;
        return ads.getPlacementAds(optionalActor, placement);
    }

    @PostMapping("/events")
    public Map<String, String> track(HttpServletRequest request, @RequestBody AdService.AdEventRequest body) {
        Actor optionalActor = request.getAttribute("travelai.actor") instanceof Actor a ? a : null;
        ads.recordEvent(optionalActor, body);
        return Map.of("status", "recorded");
    }
}
