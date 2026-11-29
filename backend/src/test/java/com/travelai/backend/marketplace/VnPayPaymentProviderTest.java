package com.travelai.backend.marketplace;

import com.travelai.backend.marketplace.payment.MomoPaymentProvider;
import com.travelai.backend.marketplace.payment.PaymentProperties;
import com.travelai.backend.marketplace.payment.PaymentProvider;
import com.travelai.backend.marketplace.payment.VnPayPaymentProvider;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

class VnPayPaymentProviderTest {
    private PaymentProperties properties;
    private VnPayPaymentProvider vnpay;

    @BeforeEach
    void setUp() {
        properties = new PaymentProperties();
        properties.getVnpay().setTmnCode("TESTTMN01");
        properties.getVnpay().setHashSecret("SYNTHETIC_TEST_HASH_SECRET_ONLY_FOR_UNIT_TESTS");
        properties.getVnpay().setPayUrl("https://sandbox.vnpayment.vn/paymentv2/vpcpay.html");
        properties.getVnpay().setReturnUrl("http://localhost:8080/api/marketplace/payments/vnpay/return");
        vnpay = new VnPayPaymentProvider(properties);
    }

    @Test
    void createPaymentGeneratesSignedSandboxUrlWithExactAmount() {
        var result = vnpay.createPayment(new PaymentProvider.CreatePaymentRequest(
                "BK10001",
                new BigDecimal("1500000.00"),
                "TravelAI Tour Booking BK10001",
                "127.0.0.1",
                null,
                Instant.parse("2026-11-27T10:00:00Z")
        ));

        assertTrue(result.paymentUrl().startsWith("https://sandbox.vnpayment.vn/paymentv2/vpcpay.html?"));
        assertTrue(result.paymentUrl().contains("vnp_Amount=150000000"));
        assertTrue(result.paymentUrl().contains("vnp_TxnRef=BK10001"));
        assertTrue(result.paymentUrl().contains("vnp_SecureHash="));
    }

    @Test
    void verifyCallbackAcceptsValidSignatureAndRejectsTampering() {
        Map<String, String> params = new LinkedHashMap<>();
        params.put("vnp_TmnCode", "TESTTMN01");
        params.put("vnp_TxnRef", "BK10001");
        params.put("vnp_Amount", "150000000");
        params.put("vnp_ResponseCode", "00");
        params.put("vnp_TransactionStatus", "00");
        params.put("vnp_TransactionNo", "14567890");
        String sig = VnPayPaymentProvider.signParams(params, properties.getVnpay().getHashSecret());
        params.put("vnp_SecureHash", sig);

        var ok = vnpay.verifyCallback(params);
        assertTrue(ok.signatureValid());
        assertTrue(ok.paymentSuccess());
        assertEquals(new BigDecimal("1500000.00"), ok.amount());
        assertEquals("BK10001", ok.orderRef());

        // Tamper with amount after signing
        params.put("vnp_Amount", "100");
        var tampered = vnpay.verifyCallback(params);
        assertFalse(tampered.signatureValid());
        assertFalse(tampered.paymentSuccess());
    }

    @Test
    void verifyCallbackMarksNonZeroResponseCodeAsFailedPayment() {
        Map<String, String> params = new LinkedHashMap<>();
        params.put("vnp_TmnCode", "TESTTMN01");
        params.put("vnp_TxnRef", "BK10002");
        params.put("vnp_Amount", "7900000");
        params.put("vnp_ResponseCode", "24");
        params.put("vnp_TransactionStatus", "02");
        params.put("vnp_TransactionNo", "14567891");
        params.put("vnp_SecureHash", VnPayPaymentProvider.signParams(params, properties.getVnpay().getHashSecret()));

        var failed = vnpay.verifyCallback(params);
        assertTrue(failed.signatureValid());
        assertFalse(failed.paymentSuccess());
        assertEquals("24", failed.responseCode());
    }

    @Test
    void missingCredentialsFailsClosedWithoutHardcodedFallback() {
        properties.getVnpay().setHashSecret("");
        assertThrows(ResponseStatusException.class, () -> vnpay.createPayment(
                new PaymentProvider.CreatePaymentRequest("BK1", new BigDecimal("100000"), "Order", "127.0.0.1", null, Instant.now())
        ));
    }

    @Test
    void momoAdapterVerifiesHmacSha256Signature() {
        properties.getMomo().setEnabled(true);
        properties.getMomo().setPartnerCode("MOMO_TEST");
        properties.getMomo().setAccessKey("ACCESS_TEST");
        properties.getMomo().setSecretKey("SECRET_TEST");
        var momo = new MomoPaymentProvider(properties);

        Map<String, String> payload = new LinkedHashMap<>();
        payload.put("amount", "79000");
        payload.put("extraData", "");
        payload.put("message", "Success");
        payload.put("orderId", "SUB123");
        payload.put("orderInfo", "Premium");
        payload.put("orderType", "momo_wallet");
        payload.put("partnerCode", "MOMO_TEST");
        payload.put("payType", "qr");
        payload.put("requestId", "REQ123");
        payload.put("responseTime", "1700000000");
        payload.put("resultCode", "0");
        payload.put("transId", "99999");

        String raw = "accessKey=ACCESS_TEST&amount=79000&extraData=&message=Success&orderId=SUB123&orderInfo=Premium"
                + "&orderType=momo_wallet&partnerCode=MOMO_TEST&payType=qr&requestId=REQ123&responseTime=1700000000&resultCode=0&transId=99999";
        payload.put("signature", MomoPaymentProvider.hmacSha256("SECRET_TEST", raw));

        var verified = momo.verifyCallback(payload);
        assertTrue(verified.signatureValid());
        assertTrue(verified.paymentSuccess());
        assertEquals(new BigDecimal("79000.00"), verified.amount());
    }
}
