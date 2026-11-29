package com.travelai.backend.marketplace.payment;

import com.travelai.backend.marketplace.entity.MarketplaceEnums.PaymentProviderType;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.Map;

public interface PaymentProvider {
    PaymentProviderType providerType();

    CreatePaymentResult createPayment(CreatePaymentRequest request);

    VerifiedCallback verifyCallback(Map<String, String> params);

    record CreatePaymentRequest(
            String orderRef,
            BigDecimal amount,
            String orderInfo,
            String clientIp,
            String returnUrlOverride,
            Instant createdAt
    ) {}

    record CreatePaymentResult(
            PaymentProviderType provider,
            String orderRef,
            String paymentUrl,
            Instant expiresAt
    ) {}

    record VerifiedCallback(
            boolean signatureValid,
            String eventId,
            String orderRef,
            String providerTransactionId,
            BigDecimal amount,
            String responseCode,
            boolean paymentSuccess,
            String message
    ) {}
}
