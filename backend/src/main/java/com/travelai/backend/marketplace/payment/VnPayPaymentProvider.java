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
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.*;

@Component
public class VnPayPaymentProvider implements PaymentProvider {
    private static final DateTimeFormatter VNP_TIME = DateTimeFormatter.ofPattern("yyyyMMddHHmmss")
            .withZone(ZoneId.of("Asia/Ho_Chi_Minh"));

    private final PaymentProperties properties;

    public VnPayPaymentProvider(PaymentProperties properties) {
        this.properties = properties;
    }

    @Override
    public PaymentProviderType providerType() {
        return PaymentProviderType.VNPAY;
    }

    @Override
    public CreatePaymentResult createPayment(CreatePaymentRequest request) {
        PaymentProperties.VnPay cfg = properties.getVnpay();
        if (cfg.getTmnCode() == null || cfg.getTmnCode().isBlank()
                || cfg.getHashSecret() == null || cfg.getHashSecret().isBlank()) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "VNPay sandbox credentials are not configured (set VNPAY_TMN_CODE and VNPAY_HASH_SECRET)");
        }
        if (request.amount() == null || request.amount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Payment amount must be positive");
        }
        Instant created = request.createdAt() != null ? request.createdAt() : Instant.now();
        Instant expires = created.plus(cfg.getExpireMinutes(), ChronoUnit.MINUTES);
        long vnpAmount = request.amount().multiply(BigDecimal.valueOf(100))
                .setScale(0, RoundingMode.HALF_UP).longValueExact();

        TreeMap<String, String> params = new TreeMap<>();
        params.put("vnp_Version", cfg.getVersion());
        params.put("vnp_Command", cfg.getCommand());
        params.put("vnp_TmnCode", cfg.getTmnCode());
        params.put("vnp_Amount", String.valueOf(vnpAmount));
        params.put("vnp_CurrCode", "VND");
        params.put("vnp_TxnRef", request.orderRef());
        params.put("vnp_OrderInfo", sanitizeOrderInfo(request.orderInfo()));
        params.put("vnp_OrderType", cfg.getOrderType());
        params.put("vnp_Locale", cfg.getLocale());
        params.put("vnp_ReturnUrl", request.returnUrlOverride() != null && !request.returnUrlOverride().isBlank()
                ? request.returnUrlOverride() : cfg.getReturnUrl());
        params.put("vnp_IpAddr", request.clientIp() != null && !request.clientIp().isBlank() ? request.clientIp() : "127.0.0.1");
        params.put("vnp_CreateDate", VNP_TIME.format(created));
        params.put("vnp_ExpireDate", VNP_TIME.format(expires));

        String hashData = buildHashData(params);
        String secureHash = hmacSha512(cfg.getHashSecret(), hashData);
        String paymentUrl = cfg.getPayUrl() + "?" + hashData + "&vnp_SecureHash=" + secureHash;
        return new CreatePaymentResult(PaymentProviderType.VNPAY, request.orderRef(), paymentUrl, expires);
    }

    @Override
    public VerifiedCallback verifyCallback(Map<String, String> params) {
        PaymentProperties.VnPay cfg = properties.getVnpay();
        String receivedHash = params == null ? null : params.get("vnp_SecureHash");
        if (receivedHash == null || receivedHash.isBlank() || cfg.getHashSecret() == null || cfg.getHashSecret().isBlank()) {
            return new VerifiedCallback(false, "", "", "", BigDecimal.ZERO, "97", false, "Missing checksum or secret");
        }
        TreeMap<String, String> filtered = new TreeMap<>();
        for (Map.Entry<String, String> entry : params.entrySet()) {
            String key = entry.getKey();
            String val = entry.getValue();
            if (key == null || val == null || val.isBlank()) continue;
            if ("vnp_SecureHash".equals(key) || "vnp_SecureHashType".equals(key)) continue;
            if (key.startsWith("vnp_")) filtered.put(key, val);
        }
        String expectedHash = hmacSha512(cfg.getHashSecret(), buildHashData(filtered));
        boolean valid = MessageDigest.isEqual(
                expectedHash.toLowerCase(Locale.ROOT).getBytes(StandardCharsets.UTF_8),
                receivedHash.toLowerCase(Locale.ROOT).getBytes(StandardCharsets.UTF_8)
        );
        String orderRef = filtered.getOrDefault("vnp_TxnRef", "");
        String providerTxId = filtered.getOrDefault("vnp_TransactionNo", "");
        String responseCode = filtered.getOrDefault("vnp_ResponseCode", "");
        String txStatus = filtered.getOrDefault("vnp_TransactionStatus", responseCode);
        BigDecimal amount = parseVnpAmount(filtered.get("vnp_Amount"));
        String eventId = orderRef + ":" + (providerTxId.isBlank() ? responseCode : providerTxId) + ":" + responseCode;
        boolean success = valid && "00".equals(responseCode) && ("00".equals(txStatus) || txStatus.isBlank());
        return new VerifiedCallback(valid, eventId, orderRef, providerTxId, amount, responseCode, success,
                valid ? "Signature verified" : "Invalid checksum");
    }

    public static String signParams(Map<String, String> params, String secret) {
        TreeMap<String, String> sorted = new TreeMap<>();
        params.forEach((k, v) -> {
            if (k != null && v != null && !v.isBlank() && !"vnp_SecureHash".equals(k) && !"vnp_SecureHashType".equals(k)) {
                sorted.put(k, v);
            }
        });
        return hmacSha512(secret, buildHashData(sorted));
    }

    static String buildHashData(TreeMap<String, String> sorted) {
        StringBuilder sb = new StringBuilder();
        for (Map.Entry<String, String> entry : sorted.entrySet()) {
            if (!sb.isEmpty()) sb.append('&');
            sb.append(URLEncoder.encode(entry.getKey(), StandardCharsets.US_ASCII));
            sb.append('=');
            sb.append(URLEncoder.encode(entry.getValue(), StandardCharsets.US_ASCII));
        }
        return sb.toString();
    }

    static String hmacSha512(String key, String data) {
        try {
            Mac mac = Mac.getInstance("HmacSHA512");
            mac.init(new SecretKeySpec(key.getBytes(StandardCharsets.UTF_8), "HmacSHA512"));
            byte[] bytes = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
            StringBuilder hex = new StringBuilder(bytes.length * 2);
            for (byte b : bytes) hex.append(String.format("%02x", b & 0xff));
            return hex.toString();
        } catch (Exception e) {
            throw new IllegalStateException("Failed to compute HMAC-SHA512", e);
        }
    }

    private static BigDecimal parseVnpAmount(String raw) {
        if (raw == null || raw.isBlank()) return BigDecimal.ZERO;
        try {
            return new BigDecimal(raw).divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);
        } catch (NumberFormatException e) {
            return BigDecimal.ZERO;
        }
    }

    private static String sanitizeOrderInfo(String raw) {
        if (raw == null || raw.isBlank()) return "TravelAI Marketplace Order";
        return raw.replaceAll("[^A-Za-z0-9 _\\-:]", "").trim();
    }
}
