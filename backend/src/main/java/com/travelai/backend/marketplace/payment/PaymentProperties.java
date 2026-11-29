package com.travelai.backend.marketplace.payment;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Component
@ConfigurationProperties(prefix = "travelai.payment")
@Getter
@Setter
public class PaymentProperties {
    private VnPay vnpay = new VnPay();
    private MoMo momo = new MoMo();

    @Getter @Setter
    public static class VnPay {
        private String tmnCode = "";
        private String hashSecret = "";
        private String payUrl = "https://sandbox.vnpayment.vn/paymentv2/vpcpay.html";
        private String returnUrl = "http://localhost:8080/api/marketplace/payments/vnpay/return";
        private String version = "2.1.0";
        private String command = "pay";
        private String orderType = "other";
        private String locale = "vn";
        private int expireMinutes = 15;
    }

    @Getter @Setter
    public static class MoMo {
        private boolean enabled = false;
        private String partnerCode = "";
        private String accessKey = "";
        private String secretKey = "";
        private String endpoint = "https://test-payment.momo.vn/v2/gateway/api/create";
        private String redirectUrl = "http://localhost:8081/marketplace/payment-result";
        private String ipnUrl = "http://localhost:8080/api/marketplace/payments/momo/ipn";
    }
}
