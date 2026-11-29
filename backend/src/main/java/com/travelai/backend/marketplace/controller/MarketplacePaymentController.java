package com.travelai.backend.marketplace.controller;

import com.travelai.backend.marketplace.entity.MarketplaceEnums.PaymentProviderType;
import com.travelai.backend.marketplace.service.MarketplacePaymentService;
import com.travelai.backend.security.ApiSecurity;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/marketplace/payments")
public class MarketplacePaymentController {
    private final MarketplacePaymentService payments;

    public MarketplacePaymentController(MarketplacePaymentService payments) {
        this.payments = payments;
    }

    @GetMapping("/vnpay/ipn")
    public Map<String, String> vnpayIpn(@RequestParam Map<String, String> params) {
        return payments.handleIpn(PaymentProviderType.VNPAY, params).toVnPayMap();
    }

    @GetMapping("/vnpay/return")
    public Map<String, Object> vnpayReturn(@RequestParam Map<String, String> params) {
        return payments.inspectReturnUrl(PaymentProviderType.VNPAY, params);
    }

    @PostMapping("/momo/ipn")
    public Map<String, Object> momoIpn(@RequestBody Map<String, String> params) {
        var res = payments.handleIpn(PaymentProviderType.MOMO, params);
        return Map.of("resultCode", res.accepted() ? 0 : 97, "message", res.message());
    }

    @GetMapping("/status/{orderRef}")
    public Map<String, Object> status(HttpServletRequest request, @PathVariable String orderRef) {
        return payments.getTransactionStatus(ApiSecurity.actor(request), orderRef);
    }
}
