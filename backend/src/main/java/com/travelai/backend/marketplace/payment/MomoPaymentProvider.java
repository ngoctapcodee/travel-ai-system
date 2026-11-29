package com.travelai.backend.marketplace.payment;

import com.travelai.backend.marketplace.entity.MarketplaceEnums.PaymentProviderType;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Locale;
import java.util.Map;

@Component
public class MomoPaymentProvider implements PaymentProvider {
    private final PaymentProperties properties;

    public MomoPaymentProvider(PaymentProperties properties) {
        this.properties = properties;
    }

    @Override
    public PaymentProviderType providerType() {
        return PaymentProviderType.MOMO;
    }

    @Override
    public CreatePaymentResult createPayment(CreatePaymentRequest request) {
        PaymentProperties.MoMo cfg = properties.getMomo();
        if (!cfg.isEnabled() || cfg.getPartnerCode().isBlank() || cfg.getAccessKey().isBlank() || cfg.getSecretKey().isBlank()) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "MoMo sandbox adapter is not enabled (set MOMO_ENABLED=true and MoMo sandbox credentials)");
        }
        Instant created = request.createdAt() != null ? request.createdAt() : Instant.now();
        long amountLong = request.amount().setScale(0, RoundingMode.HALF_UP).longValueExact();
        String requestId = request.orderRef() + "-" + created.toEpochMilli();
        String redirectUrl = request.returnUrlOverride() != null && !request.returnUrlOverride().isBlank()
                ? request.returnUrlOverride() : cfg.getRedirectUrl();
        String rawSignature = "accessKey=" + cfg.getAccessKey()
                + "&amount=" + amountLong
                + "&extraData="
                + "&ipnUrl=" + cfg.getIpnUrl()
                + "&orderId=" + request.orderRef()
                + "&orderInfo=" + request.orderInfo()
                + "&partnerCode=" + cfg.getPartnerCode()
                + "&redirectUrl=" + redirectUrl
                + "&requestId=" + requestId
                + "&requestType=captureWallet";
        String signature = hmacSha256(cfg.getSecretKey(), rawSignature);
        String url = cfg.getEndpoint()
                + "?partnerCode=" + URLEncoder.encode(cfg.getPartnerCode(), StandardCharsets.UTF_8)
                + "&orderId=" + URLEncoder.encode(request.orderRef(), StandardCharsets.UTF_8)
                + "&requestId=" + URLEncoder.encode(requestId, StandardCharsets.UTF_8)
                + "&amount=" + amountLong
                + "&signature=" + signature;
        return new CreatePaymentResult(PaymentProviderType.MOMO, request.orderRef(), url, created.plus(15, ChronoUnit.MINUTES));
    }

    @Override
    public VerifiedCallback verifyCallback(Map<String, String> params) {
        PaymentProperties.MoMo cfg = properties.getMomo();
        if (params == null || cfg.getSecretKey().isBlank()) {
            return new VerifiedCallback(false, "", "", "", BigDecimal.ZERO, "97", false, "Missing MoMo configuration");
        }
        String received = params.getOrDefault("signature", "");
        String raw = "accessKey=" + cfg.getAccessKey()
                + "&amount=" + params.getOrDefault("amount", "")
                + "&extraData=" + params.getOrDefault("extraData", "")
                + "&message=" + params.getOrDefault("message", "")
                + "&orderId=" + params.getOrDefault("orderId", "")
                + "&orderInfo=" + params.getOrDefault("orderInfo", "")
                + "&orderType=" + params.getOrDefault("orderType", "")
                + "&partnerCode=" + params.getOrDefault("partnerCode", "")
                + "&payType=" + params.getOrDefault("payType", "")
                + "&requestId=" + params.getOrDefault("requestId", "")
                + "&responseTime=" + params.getOrDefault("responseTime", "")
                + "&resultCode=" + params.getOrDefault("resultCode", "")
                + "&transId=" + params.getOrDefault("transId", "");
        String expected = hmacSha256(cfg.getSecretKey(), raw);
        boolean valid = !received.isBlank() && MessageDigest.isEqual(
                expected.toLowerCase(Locale.ROOT).getBytes(StandardCharsets.UTF_8),
                received.toLowerCase(Locale.ROOT).getBytes(StandardCharsets.UTF_8)
        );
        String orderRef = params.getOrDefault("orderId", "");
        String transId = params.getOrDefault("transId", "");
        String resultCode = params.getOrDefault("resultCode", "");
        BigDecimal amount = BigDecimal.ZERO;
        try {
            if (!params.getOrDefault("amount", "").isBlank()) {
                amount = new BigDecimal(params.get("amount")).setScale(2, RoundingMode.HALF_UP);
            }
        } catch (NumberFormatException ignored) {}
        String eventId = orderRef + ":" + (transId.isBlank() ? resultCode : transId) + ":" + resultCode;
        return new VerifiedCallback(valid, eventId, orderRef, transId, amount, resultCode,
                valid && "0".equals(resultCode), valid ? "Signature verified" : "Invalid signature");
    }

    public static String hmacSha256(String key, String data) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(key.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
            byte[] bytes = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
            StringBuilder hex = new StringBuilder(bytes.length * 2);
            for (byte b : bytes) hex.append(String.format("%02x", b & 0xff));
            return hex.toString();
        } catch (Exception e) {
            throw new IllegalStateException("Failed to compute HMAC-SHA256", e);
        }
    }
}
