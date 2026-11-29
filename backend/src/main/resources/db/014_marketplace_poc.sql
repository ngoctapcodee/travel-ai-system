-- TravelAI Marketplace PoC Schema (WBS 2.3)
-- Monetary amounts use NUMERIC(18,2); never floating point.

CREATE TABLE IF NOT EXISTS shops (
    id BIGSERIAL PRIMARY KEY,
    owner_user_id BIGINT NOT NULL REFERENCES users(id),
    name VARCHAR(160) NOT NULL,
    slug VARCHAR(160) NOT NULL UNIQUE,
    description TEXT,
    contact_email VARCHAR(254),
    contact_phone VARCHAR(40),
    logo_url TEXT,
    status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE tours ADD COLUMN IF NOT EXISTS shop_id BIGINT REFERENCES shops(id);
CREATE INDEX IF NOT EXISTS idx_tours_shop_id ON tours(shop_id);

CREATE TABLE IF NOT EXISTS marketplace_bookings (
    id BIGSERIAL PRIMARY KEY,
    booking_code VARCHAR(64) NOT NULL UNIQUE,
    customer_id BIGINT NOT NULL REFERENCES users(id),
    total_amount NUMERIC(18, 2) NOT NULL CHECK (total_amount >= 0),
    currency VARCHAR(8) NOT NULL DEFAULT 'VND',
    status VARCHAR(32) NOT NULL DEFAULT 'PENDING_PAYMENT',
    travel_date DATE,
    contact_name VARCHAR(160),
    contact_phone VARCHAR(40),
    note TEXT,
    expires_at TIMESTAMPTZ,
    confirmed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_mp_bookings_customer ON marketplace_bookings(customer_id);
CREATE INDEX IF NOT EXISTS idx_mp_bookings_status ON marketplace_bookings(status);

CREATE TABLE IF NOT EXISTS booking_items (
    id BIGSERIAL PRIMARY KEY,
    booking_id BIGINT NOT NULL REFERENCES marketplace_bookings(id) ON DELETE CASCADE,
    tour_id BIGINT NOT NULL REFERENCES tours(id),
    shop_id BIGINT REFERENCES shops(id),
    tour_name_snapshot VARCHAR(255) NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price NUMERIC(18, 2) NOT NULL CHECK (unit_price >= 0),
    line_total NUMERIC(18, 2) NOT NULL CHECK (line_total >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_booking_items_booking ON booking_items(booking_id);
CREATE INDEX IF NOT EXISTS idx_booking_items_shop ON booking_items(shop_id);

CREATE TABLE IF NOT EXISTS payment_transactions (
    id BIGSERIAL PRIMARY KEY,
    provider VARCHAR(32) NOT NULL,
    provider_transaction_id VARCHAR(128),
    order_ref VARCHAR(64) NOT NULL UNIQUE,
    order_type VARCHAR(32) NOT NULL,
    target_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL REFERENCES users(id),
    amount NUMERIC(18, 2) NOT NULL CHECK (amount >= 0),
    currency VARCHAR(8) NOT NULL DEFAULT 'VND',
    status VARCHAR(32) NOT NULL DEFAULT 'INITIATED',
    response_code VARCHAR(32),
    payment_url TEXT,
    raw_payload TEXT,
    verified_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_payment_tx_user ON payment_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_payment_tx_target ON payment_transactions(order_type, target_id);

CREATE TABLE IF NOT EXISTS webhook_events (
    id BIGSERIAL PRIMARY KEY,
    provider VARCHAR(32) NOT NULL,
    event_id VARCHAR(160) NOT NULL,
    order_ref VARCHAR(64),
    payload_hash VARCHAR(128) NOT NULL,
    processed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    processing_status VARCHAR(32) NOT NULL,
    detail TEXT,
    CONSTRAINT uk_webhook_provider_event UNIQUE (provider, event_id)
);

CREATE TABLE IF NOT EXISTS subscription_plans (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(64) NOT NULL UNIQUE,
    name VARCHAR(160) NOT NULL,
    billing_cycle VARCHAR(32) NOT NULL,
    duration_days INTEGER NOT NULL CHECK (duration_days > 0),
    price NUMERIC(18, 2) NOT NULL CHECK (price >= 0),
    description TEXT,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_subscriptions (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id),
    plan_id BIGINT NOT NULL REFERENCES subscription_plans(id),
    order_code VARCHAR(64) NOT NULL UNIQUE,
    amount NUMERIC(18, 2) NOT NULL CHECK (amount >= 0),
    start_at TIMESTAMPTZ,
    end_at TIMESTAMPTZ,
    status VARCHAR(32) NOT NULL DEFAULT 'PENDING_PAYMENT',
    audit_note TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_user_subs_user_status ON user_subscriptions(user_id, status);

CREATE TABLE IF NOT EXISTS ad_campaigns (
    id BIGSERIAL PRIMARY KEY,
    advertiser VARCHAR(160) NOT NULL,
    name VARCHAR(160) NOT NULL,
    start_at TIMESTAMPTZ NOT NULL,
    end_at TIMESTAMPTZ NOT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ad_banners (
    id BIGSERIAL PRIMARY KEY,
    campaign_id BIGINT NOT NULL REFERENCES ad_campaigns(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    subtitle VARCHAR(300),
    image_url TEXT NOT NULL,
    target_url TEXT NOT NULL,
    placement VARCHAR(64) NOT NULL,
    label VARCHAR(64) NOT NULL DEFAULT 'Quảng cáo',
    status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_ad_banners_placement_status ON ad_banners(placement, status);

CREATE TABLE IF NOT EXISTS ad_events (
    id BIGSERIAL PRIMARY KEY,
    banner_id BIGINT NOT NULL REFERENCES ad_banners(id) ON DELETE CASCADE,
    user_id BIGINT REFERENCES users(id),
    session_id VARCHAR(128),
    event_type VARCHAR(32) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_ad_events_banner_type ON ad_events(banner_id, event_type);

CREATE TABLE IF NOT EXISTS shop_ledger_entries (
    id BIGSERIAL PRIMARY KEY,
    shop_id BIGINT NOT NULL REFERENCES shops(id),
    booking_id BIGINT NOT NULL REFERENCES marketplace_bookings(id),
    payment_transaction_id BIGINT REFERENCES payment_transactions(id),
    amount NUMERIC(18, 2) NOT NULL,
    entry_type VARCHAR(32) NOT NULL DEFAULT 'BOOKING_REVENUE',
    status VARCHAR(32) NOT NULL DEFAULT 'AVAILABLE',
    note TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uk_ledger_shop_booking_type UNIQUE (shop_id, booking_id, entry_type)
);
CREATE INDEX IF NOT EXISTS idx_shop_ledger_shop ON shop_ledger_entries(shop_id);

CREATE TABLE IF NOT EXISTS shop_payout_requests (
    id BIGSERIAL PRIMARY KEY,
    shop_id BIGINT NOT NULL REFERENCES shops(id),
    requested_by_user_id BIGINT NOT NULL REFERENCES users(id),
    amount NUMERIC(18, 2) NOT NULL CHECK (amount > 0),
    status VARCHAR(32) NOT NULL DEFAULT 'PENDING_REVIEW',
    bank_summary VARCHAR(255),
    admin_note TEXT,
    reviewed_by_user_id BIGINT REFERENCES users(id),
    reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_shop_payout_shop ON shop_payout_requests(shop_id);
