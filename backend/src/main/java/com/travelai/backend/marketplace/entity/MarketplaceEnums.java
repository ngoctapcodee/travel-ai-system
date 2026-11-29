package com.travelai.backend.marketplace.entity;

public final class MarketplaceEnums {
    private MarketplaceEnums() {}

    public enum BookingStatus {
        PENDING_PAYMENT, CONFIRMED, PAYMENT_FAILED, CANCELLED, EXPIRED
    }

    public enum PaymentStatus {
        INITIATED, PENDING, SUCCEEDED, FAILED, CANCELLED, REFUNDED
    }

    public enum PaymentProviderType {
        VNPAY, MOMO
    }

    public enum OrderType {
        BOOKING, SUBSCRIPTION
    }

    public enum SubscriptionStatus {
        PENDING_PAYMENT, ACTIVE, EXPIRED, CANCELLED
    }

    public enum LedgerStatus {
        PENDING, AVAILABLE, ON_HOLD, PAID_OUT, REVERSED
    }

    public enum PayoutStatus {
        PENDING_REVIEW, APPROVED_MANUAL, REJECTED
    }

    public enum AdEventType {
        IMPRESSION, CLICK
    }
}
