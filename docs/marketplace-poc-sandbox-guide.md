# TravelAI Marketplace PoC — Hướng dẫn chạy Local, Cấu hình Sandbox & Demo (WBS 9.7 & 9.8)

## 1. Tài liệu liên quan
- WBS đầy đủ: [docs/marketplace-poc-wbs.md](marketplace-poc-wbs.md)
- ADR về QR riêng cho từng shop & Split Settlement: [docs/adr-shop-qr-settlement.md](adr-shop-qr-settlement.md)
- SQL Migration: [014_marketplace_poc.sql](../backend/src/main/resources/db/014_marketplace_poc.sql)
- Seed Data mẫu: [015_marketplace_poc_seed.sql](../backend/src/main/resources/db/015_marketplace_poc_seed.sql)

## 2. Cấu hình biến môi trường Sandbox (Tuyệt đối không commit secret)

Thiết lập các biến môi trường sau trước khi khởi động Spring Boot backend:

```bash
export SPRING_DATASOURCE_USERNAME=postgres
export SPRING_DATASOURCE_PASSWORD=<your_local_db_password>

# VNPay Sandbox (đăng ký tại https://sandbox.vnpayment.vn)
export VNPAY_TMN_CODE=<your_vnpay_sandbox_tmn_code>
export VNPAY_HASH_SECRET=<your_vnpay_sandbox_hash_secret>
export VNPAY_PAY_URL=https://sandbox.vnpayment.vn/paymentv2/vpcpay.html
export VNPAY_RETURN_URL=http://localhost:8080/api/marketplace/payments/vnpay/return

# MoMo Sandbox (tùy chọn)
export MOMO_ENABLED=false
export MOMO_PARTNER_CODE=
export MOMO_ACCESS_KEY=
export MOMO_SECRET_KEY=
```

## 3. Khởi tạo schema & dữ liệu mẫu PostgreSQL

```bash
psql -U "$SPRING_DATASOURCE_USERNAME" -d travel_ai -f backend/src/main/resources/db/014_marketplace_poc.sql
psql -U "$SPRING_DATASOURCE_USERNAME" -d travel_ai -f backend/src/main/resources/db/015_marketplace_poc_seed.sql
```

## 4. Chạy Backend & Expo App

```bash
# Backend (Spring Boot 3.5)
cd backend && mvn spring-boot:run

# Expo App (Web / Android / iOS)
npm run web
```

## 5. Kịch bản Demo End-to-End

1. **Shop tạo tour:** Đăng nhập -> vào **Hồ sơ → Shop Dashboard** (`/marketplace/shop`) -> tạo shop -> đăng tour mới.
2. **Khách đặt tour & VNPay Sandbox:** Đăng nhập tài khoản khác -> vào **Đặt tour VNPay** (`/marketplace/checkout`) -> chọn tour & số lượng -> tạo booking `PENDING_PAYMENT` -> chuyển sang VNPay Sandbox.
3. **Xác nhận IPN phía server:** VNPay gọi `GET /api/marketplace/payments/vnpay/ipn?...` với chữ ký HMAC-SHA512 hợp lệ -> backend cập nhật `PaymentTransaction=SUCCEEDED`, `MarketplaceBooking=CONFIRMED`, và ghi có `ShopLedgerEntry` nội bộ đúng 1 lần (idempotent). Return URL không tự xác nhận giao dịch.
4. **Doanh thu Shop & Payout PoC:** Shop mở `/marketplace/shop` xem doanh thu nội bộ và gửi yêu cầu rút tiền trạng thái `PENDING_REVIEW`.
5. **Premium & Ẩn Quảng Cáo:**
   - Tài khoản Free thấy banner gắn nhãn `"Quảng cáo"` / `"Được tài trợ"` tại Trang chủ (`HOME_TOP`) và Danh sách Tour (`TOUR_LIST`).
   - Mua gói `PREMIUM_MONTHLY` hoặc `PREMIUM_YEARLY` tại `/marketplace/premium` -> sau khi IPN xác nhận thành công -> API `/api/marketplace/ads` trả về `adsDisabled: true, banners: []` và banner tự động ẩn.
6. **Admin vận hành:** Tài khoản `ADMIN` vào `/admin` → mục **Marketplace PoC** để xem giao dịch, điều chỉnh subscription có audit, quản lý campaign/banner và đối soát ledger + duyệt payout thủ công.

## 6. Chạy bộ kiểm thử tự động

```bash
# Backend unit & flow tests (VNPay/MoMo signature, amount, idempotency, shop RBAC, Premium/Ads entitlement)
cd backend && mvn test -Dtest=VnPayPaymentProviderTest,MarketplaceFlowsTest

# Expo TypeScript check & unit tests
npm --prefix apps/mobile run typecheck && npm --prefix apps/mobile test
```
