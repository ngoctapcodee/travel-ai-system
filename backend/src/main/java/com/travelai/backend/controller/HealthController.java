package com.travelai.backend.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class HealthController {

    private final boolean geminiConfigured;

    public HealthController(@Value("${GEMINI_API_KEY:}") String geminiKey) {
        this.geminiConfigured = geminiKey != null && !geminiKey.trim().isEmpty();
    }

    @GetMapping("/api/health")
    public Map<String, Object> health() {
        return Map.of(
                "status", "UP",
                "service", "travelai-backend",
                "geminiConfigured", geminiConfigured
        );
    }
}
