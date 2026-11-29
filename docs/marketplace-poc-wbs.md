# TravelAI Marketplace PoC — Work Breakdown Structure (WBS)

**Phiên bản:** 1.0  
**Stack:** Spring Boot 3.5, Expo React Native, PostgreSQL  
**Mục tiêu:** PoC đặt tour, thanh toán VNPay/MoMo, quản lý shop, Premium subscription và quảng cáo.  
**Nguyên tắc:** YAGNI; ưu tiên luồng demo chạy end-to-end, bảo mật giao dịch, không xây dựng hệ thống payout marketplace thật khi chưa có hợp đồng/provider hỗ trợ.

## 1. Phạm vi và giả định

### Trong phạm vi PoC
- Khách xem tour, tạo booking và thanh toán qua VNPay.
- Thiết kế Payment Provider abstraction để có thể bổ sung MoMo.
- Backend xác minh callback/IPN và cập nhật booking idempotently.
- Shop quản lý tour và xem doanh thu phát sinh từ booking.
- Nền tảng ghi nhận ledger nội bộ theo shop; payout có thể ở trạng thái `PENDING`/`MANUAL_REVIEW`.
- Người dùng mua Premium theo tháng/năm.
- Người dùng Free thấy quảng cáo; Premium không thấy quảng cáo.
- Admin quản lý gói Premium, banner và trạng thái giao dịch.

### Ngoài phạm vi PoC
- Không lưu thông tin thẻ ngân hàng.
- Không tự động chia tiền/split settlement cho shop nếu VNPay/MoMo chưa cấp sản phẩm và hợp đồng tương ứng.
- Không tự động chuyển tiền/rút tiền thật cho shop.
- Không cam kết quảng cáo tạo doanh thu; PoC chỉ quản lý và hiển thị banner do admin/đối tác cung cấp.
- Không coi redirect Return URL từ app là bằng chứng thanh toán thành công; chỉ IPN/callback hợp lệ phía server mới được dùng để xác nhận.

## 2. WBS phân cấp

| WBS ID | Hạng mục / Công việc | Kết quả bàn giao | Ưu tiên |
|---|---|---|---|
| 1.0 | Khởi tạo và chốt yêu cầu | PoC scope được thống nhất | P0 |
| 1.1 | Chốt luồng booking và trạng thái | State diagram booking/payment | P0 |
| 1.2 | Chốt mô hình shop và quyền | Role matrix CUSTOMER/SHOP/ADMIN | P0 |
| 1.3 | Chốt chính sách Premium và quảng cáo | Bảng quyền lợi, vị trí quảng cáo | P0 |
| 1.4 | Chốt nhà cung cấp thanh toán | VNPay primary; MoMo optional | P0 |
| 2.0 | Thiết kế dữ liệu và backend | Database migration + API contract | P0 |
| 2.1 | Thiết kế ERD | ERD users, shops, tours, bookings, payments | P0 |
| 2.2 | Tạo entities/repositories | Entity và repository cơ bản | P0 |
| 2.3 | Tạo migration/schema | SQL migrations (`014_marketplace_poc.sql`) | P0 |
| 2.4 | Phân quyền API | CUSTOMER/SHOP/ADMIN authorization | P0 |
| 2.5 | Chuẩn hóa lỗi và logging | Error response, audit log | P1 |
| 3.0 | Booking và thanh toán | Đặt tour và xác nhận giao dịch | P0 |
| 3.1 | Tạo booking | Booking `PENDING_PAYMENT` | P0 |
| 3.2 | Tính giá phía server | Giá tour, số lượng, tổng tiền được xác thực server-side | P0 |
| 3.3 | Thiết kế PaymentProvider | Interface dùng chung cho gateway | P0 |
| 3.4 | Tích hợp VNPay create payment | URL thanh toán có chữ ký hợp lệ | P0 |
| 3.5 | Tích hợp VNPay IPN | Xác minh chữ ký, amount, order reference, response code | P0 |
| 3.6 | Xử lý Return URL | Màn hình kết quả; không tự xác nhận chỉ dựa vào redirect | P0 |
| 3.7 | Idempotency giao dịch | Không ghi nhận trùng callback/transaction | P0 |
| 3.8 | Lưu payment transaction | Lịch sử giao dịch và trạng thái | P0 |
| 3.9 | Tích hợp MoMo (tùy chọn) | Adapter MoMo theo tài liệu chính thức | P2 |
| 3.10 | Test thanh toán sandbox | Bộ test thành công/thất bại/hết hạn/callback lặp | P0 |
| 4.0 | Shop và doanh thu | Shop quản lý tour, xem doanh thu | P0 |
| 4.1 | CRUD shop/profile | Hồ sơ shop | P0 |
| 4.2 | CRUD tour theo shop | Shop chỉ sửa tour thuộc quyền sở hữu | P0 |
| 4.3 | Gắn booking với shop | Booking line lưu shop/tour/giá tại thời điểm mua | P0 |
| 4.4 | Shop revenue ledger | Ledger ghi có doanh thu sau khi booking được xác nhận | P0 |
| 4.5 | Màn hình doanh thu shop | Tổng booking, doanh thu, giao dịch | P1 |
| 4.6 | Yêu cầu rút tiền dạng PoC | Tạo yêu cầu `PENDING_REVIEW`, admin xử lý thủ công | P2 |
| 4.7 | QR riêng cho shop (chỉ nghiên cứu) | ADR nêu rõ yêu cầu sub-merchant/split settlement | P2 |
| 5.0 | Premium subscription | Mua gói và quản lý hạn sử dụng | P0 |
| 5.1 | Bảng subscription plans | Gói tháng/năm và giá cấu hình | P0 |
| 5.2 | Tạo subscription order | Order chờ thanh toán | P0 |
| 5.3 | Thanh toán Premium qua VNPay | Tái sử dụng PaymentProvider | P0 |
| 5.4 | Kích hoạt Premium | Chỉ kích hoạt sau IPN hợp lệ | P0 |
| 5.5 | Hết hạn gói | Job cập nhật trạng thái hết hạn | P1 |
| 5.6 | Trang quản lý Premium | Hiển thị gói, ngày hết hạn, lịch sử | P1 |
| 6.0 | Quảng cáo | Hiển thị quảng cáo cho Free, ẩn với Premium | P0 |
| 6.1 | Mô hình quảng cáo | Campaign, banner, placement, start/end date | P0 |
| 6.2 | Admin CRUD banner | Upload/đặt lịch/ẩn hiện banner | P1 |
| 6.3 | API lấy quảng cáo | Lọc theo placement và thời gian hiệu lực | P0 |
| 6.4 | Quy tắc entitlement | Premium không nhận ad placements | P0 |
| 6.5 | Expo ad components | Banner trang chủ và danh sách tour | P1 |
| 6.6 | Gắn nhãn quảng cáo | Hiển thị rõ “Quảng cáo”/“Được tài trợ” | P0 |
| 6.7 | Thống kê impression/click cơ bản | Số lượt hiển thị và click | P2 |
| 7.0 | Realtime và mobile app | App cập nhật trạng thái booking | P1 |
| 7.1 | Expo auth/session | Đăng nhập và lấy entitlement | P0 |
| 7.2 | Màn hình checkout | Chọn gateway và mở trang thanh toán | P0 |
| 7.3 | Deep link/return handling | Quay lại app từ gateway | P1 |
| 7.4 | Booking status screen | Đang chờ/đã thanh toán/thất bại | P0 |
| 7.5 | Realtime update | Polling có giới hạn (3–5s) trong lúc chờ xác nhận | P1 |
| 7.6 | Premium screens | Bảng giá, xác nhận mua, trạng thái gói | P1 |
| 7.7 | Ad placements | Banner cho Free, ẩn cho Premium | P1 |
| 7.8 | Shop dashboard | Tour, booking, doanh thu | P1 |
| 8.0 | Admin và vận hành | Công cụ kiểm soát PoC | P1 |
| 8.1 | Quản lý giao dịch | Tìm kiếm và xem chi tiết payment | P1 |
| 8.2 | Quản lý subscription | Tra cứu/kích hoạt điều chỉnh có audit | P1 |
| 8.3 | Quản lý quảng cáo | Campaign và banner | P1 |
| 8.4 | Đối soát ledger | So sánh booking/payment/shop ledger | P1 |
| 9.0 | Kiểm thử và demo | Kịch bản demo end-to-end | P0 |
| 9.1 | Unit test payment rules | Chữ ký, amount, trạng thái, idempotency | P0 |
| 9.2 | Integration test IPN | Callback hợp lệ/không hợp lệ/lặp | P0 |
| 9.3 | Authorization tests | Shop không truy cập dữ liệu shop khác | P0 |
| 9.4 | Premium entitlement tests | Free thấy ads, Premium không thấy ads | P0 |
| 9.5 | Booking end-to-end | Tạo booking → sandbox payment → xác nhận | P0 |
| 9.6 | Premium end-to-end | Chọn gói → thanh toán → ẩn ads | P0 |
| 9.7 | Demo script và seed data | Tài khoản, shop, tour, banner mẫu | P0 |
| 9.8 | README/deployment guide | Hướng dẫn chạy local và cấu hình sandbox | P0 |

## 3. Phân chia sprint gợi ý

| Sprint | Mục tiêu | Phạm vi hoàn thành |
|---|---|---|
| Sprint 0 | Nền tảng | ERD, migration, API contract, secrets/config, role model |
| Sprint 1 | Booking + VNPay | Tạo booking, checkout, IPN, idempotency, test sandbox |
| Sprint 2 | Shop + ledger | CRUD tour, booking theo shop, doanh thu nội bộ |
| Sprint 3 | Premium + quảng cáo | Gói tháng/năm, entitlement, admin banner, ẩn quảng cáo |
| Sprint 4 | Expo + realtime + demo | Checkout mobile, status realtime, dashboard, E2E, README |

## 4. State Diagrams & Role Matrix

### Booking & Payment State Flow
```
Booking:      PENDING_PAYMENT --(IPN SUCCEEDED)--> CONFIRMED
                              --(IPN FAILED)-----> PAYMENT_FAILED
                              --(User/Admin)-----> CANCELLED
                              --(Timeout)--------> EXPIRED

Payment:      INITIATED -> PENDING -> SUCCEEDED | FAILED | CANCELLED | REFUNDED
Subscription: PENDING_PAYMENT --(IPN SUCCEEDED)--> ACTIVE --(Scheduler)--> EXPIRED | CANCELLED
Shop Ledger:  PENDING -> AVAILABLE | ON_HOLD | PAID_OUT | REVERSED
```

### Role Matrix (`CUSTOMER`/`USER`, `SHOP`, `ADMIN`)

| Tài nguyên / Hành động | CUSTOMER (`USER`) | SHOP | ADMIN |
|---|---|---|---|
| Xem tour công khai & đặt booking | Có | Có | Có |
| Xem trạng thái booking/payment của mình | Có | Có | Có (tất cả) |
| Tạo/sửa hồ sơ shop của mình | Đăng ký shop | Chỉ shop của mình | Tất cả |
| Tạo/sửa/xóa tour thuộc shop | Không | Chỉ tour thuộc shop mình | Tất cả |
| Xem doanh thu & gửi yêu cầu rút tiền (`PENDING_REVIEW`) | Không | Chỉ shop của mình | Tất cả + duyệt thủ công |
| Mua gói Premium & xem trạng thái subscription | Có | Có | Tất cả + điều chỉnh có audit |
| Nhận banner quảng cáo theo placement | Có (nếu Free), Ẩn (nếu Premium) | Có (nếu Free), Ẩn (nếu Premium) | Quản lý CRUD campaign/banner |
| Đối soát ledger & xem toàn bộ payment transactions | Không | Không | Có |

## 5. Các bảng dữ liệu triển khai (`014_marketplace_poc.sql`)

- `shops`: hồ sơ shop, `owner_user_id`, `status`.
- `tours`: bổ sung cột `shop_id` (nullable để tương thích ngược tour cũ).
- `marketplace_bookings`: `customer_id`, `booking_code`, `total_amount NUMERIC(18,2)`, `status`.
- `booking_items`: `booking_id`, `tour_id`, `shop_id`, `quantity`, `unit_price NUMERIC(18,2)`, `line_total NUMERIC(18,2)`.
- `payment_transactions`: `provider`, `provider_transaction_id`, `order_ref`, `order_type` (`BOOKING`/`SUBSCRIPTION`), `target_id`, `amount NUMERIC(18,2)`, `status`, `raw_payload`, `verified_at`.
- `subscription_plans`: `code`, `name`, `duration_days`, `price NUMERIC(18,2)`, `active`.
- `user_subscriptions`: `user_id`, `plan_id`, `start_at`, `end_at`, `status`.
- `ad_campaigns`: `advertiser`, `name`, `start_at`, `end_at`, `status`.
- `ad_banners`: `campaign_id`, `title`, `image_url`, `target_url`, `placement`, `label`, `status`.
- `ad_events`: `banner_id`, `user_id`, `session_id`, `event_type` (`IMPRESSION`/`CLICK`), `created_at`.
- `shop_ledger_entries`: `shop_id`, `booking_id`, `payment_transaction_id`, `amount NUMERIC(18,2)`, `entry_type`, `status`, `note`.
- `shop_payout_requests`: `shop_id`, `amount NUMERIC(18,2)`, `status` (`PENDING_REVIEW`/`APPROVED_MANUAL`/`REJECTED`), `note`.
- `webhook_events`: `provider`, `event_id`, `payload_hash`, `processed_at`, `processing_status`.

## 6. Tiêu chí nghiệm thu PoC

1. Khách tạo booking và được chuyển đến VNPay sandbox.
2. Callback/IPN hợp lệ cập nhật payment và booking đúng một lần.
3. Callback sai chữ ký, sai số tiền hoặc giao dịch không khớp không được xác nhận.
4. Shop chỉ xem/sửa dữ liệu của shop mình.
5. Doanh thu shop được ghi nhận trong ledger nội bộ, không tuyên bố đã chuyển tiền thật.
6. Người dùng mua Premium qua sandbox và được kích hoạt sau xác nhận server.
7. Tài khoản Free thấy banner quảng cáo đang hiệu lực.
8. Tài khoản Premium không nhận banner quảng cáo từ API.
9. Admin tạo/sửa/ẩn banner và xem giao dịch.
10. README có hướng dẫn cấu hình sandbox; không commit secret, merchant key hoặc tài khoản ngân hàng.

## 7. GitHub issue checklist

- [x] `feat(booking): create booking and server-side price calculation`
- [x] `feat(payment): add payment provider abstraction`
- [x] `feat(vnpay): create sandbox payment URL`
- [x] `feat(vnpay): verify IPN signature and transaction`
- [x] `feat(payment): add idempotent webhook processing`
- [x] `feat(shop): add shop and tour ownership`
- [x] `feat(shop): record internal revenue ledger`
- [x] `feat(subscription): add monthly and yearly plans`
- [x] `feat(subscription): activate premium after verified payment`
- [x] `feat(ads): add campaign and banner management`
- [x] `feat(ads): hide ad placements for premium users`
- [x] `feat(mobile): add checkout and payment result screens`
- [x] `feat(mobile): add premium and ad placements`
- [x] `test(payment): cover signature, amount and duplicate callbacks`
- [x] `test(e2e): cover booking and premium purchase`
- [x] `docs: add setup, sandbox and demo guide`

## 8. Rủi ro và quyết định kiến trúc

- **VNPay/MoMo onboarding:** cần merchant credentials và môi trường sandbox theo tài liệu chính thức; không hardcode secret.
- **QR riêng từng shop:** xem chi tiết tại [docs/adr-shop-qr-settlement.md](adr-shop-qr-settlement.md).
- **Thanh toán thật:** trước khi production phải kiểm tra hợp đồng, phí, hoàn tiền, đối soát, bảo mật và nghĩa vụ pháp lý.
- **Quảng cáo:** PoC dùng banner do admin quản lý; tích hợp mạng quảng cáo bên thứ ba sau khi có yêu cầu và chính sách phù hợp.
- **Realtime:** PoC dùng polling 3–5 giây có giới hạn trong thời gian checkout.
