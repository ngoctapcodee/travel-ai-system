# TravelAI — tổng quan và kiến trúc

Ngày audit: 22/11/2026, Asia/Ho_Chi_Minh. Chuẩn bị theo yêu cầu cho 23/11/2026.

## Tóm tắt một trang

TravelAI nối hành trình **ảnh → hiểu địa danh → dịch vụ cùng tỉnh → đặt chỗ/thanh toán mô phỏng → quản lý chuyến đi và cộng đồng**. Đối tượng demo là sinh viên/bạn bè, dữ liệu seed không phải khách hàng thương mại. Sáu nhóm FR trong hồ sơ quản trị: AI, tài khoản, khám phá/booking, cộng đồng, quản trị, hạ tầng. Các FR-001…030 của Spec Kit là bộ ID khác, rộng hơn hồ sơ bản nộp; phải nói rõ namespace. [Study: common-pitch, common-scope; PDF p2–6, p24–25.]

Bản main nhóm hiện có Expo Router/React Native Web (`apps/mobile`), Java/Spring Boot/JPA (`backend`), FastAPI (`ai-service`), PostgreSQL; Caddy định tuyến `/api`, `/ws`, `/ai`, Cloudflare Tunnel công khai dịch vụ từ PC nhóm. Phần nghiệp vụ là một backend dùng chung DB; không phải mỗi module có microservice/database riêng.

[`T:docs/architecture/system_architecture.md:1`](https://github.com/AtelierMizumi/TravelAI/blob/1810727e2a31370655c138ddfdaea14c010ab6f2/docs/architecture/system_architecture.md#L1); [`T:deploy/Caddyfile:25`](https://github.com/AtelierMizumi/TravelAI/blob/1810727e2a31370655c138ddfdaea14c010ab6f2/deploy/Caddyfile#L25); `L:backend/pom.xml:30`.

V1 React/Vite `client`, Spring Security/JWT `services/core`, FastAPI `services/ai` được giữ làm lịch sử; v2 dùng **opaque Bearer token** tra digest session phía server, không phải JWT. AuthSession có absolute expiry 7 ngày và idle expiry 24 giờ. Ưu điểm thu hồi/khóa tài khoản ngay; đánh đổi là lookup DB và trạng thái session phải được vận hành. `L:backend/src/main/java/com/travelai/backend/security/SessionService.java:57`.

Ngọc có tám WBS baseline frontend/QA: 1.2.2, 1.3.3, 1.4.1, 1.5.2, 1.6.2, 1.7.1, 1.7.6, 1.8.1; sau CR có catalog 1.4.4 và loader/hợp nhất ONNX 1.3.4. Study/biên bản trích dẫn ghi Ngọc viết lại stack v2; Đức làm backend v1/model; Thuận làm AI/tích hợp/hardening/hạ tầng và admin mới. Không nhận toàn bộ source cuối cùng là cá nhân. [Study: common-roles, ngoc-contribution; GitHub #58/#59/#72; commit f6071c7 → port 20f94229fb.]

Booking có review/quote digest, HOLD hết hạn trước trả tiền, thanh toán SIMULATED, reservation CONFIRMED, ledger và history; retry dùng Idempotency-Key. Server kiểm actor/ownership, tồn chỗ và quote lại trong transaction. Global DB barrier đơn giản hóa tính đúng nhưng hạn chế throughput. `L:backend/src/main/java/com/travelai/backend/booking/BookingService.java:41`; `L:backend/src/main/java/com/travelai/backend/booking/BookingService.java:293`.

AI dùng Google Vision, Wikipedia bổ sung nguồn; model ONNX tùy chọn có 17 output, 14 lớp được enable trong catalog, checksum và confidence/margin gate. Không có bằng chứng accuracy hiệu chỉnh; model-only là prediction, không tự gắn dịch vụ. Không gọi lọc cùng tỉnh là nearest-neighbor. `L:ai-service/ai/landmark_model.py:23`; `L:backend/src/main/java/com/travelai/backend/catalog/LandmarkCatalog.java:80`.

Chất lượng: slide/study báo backend 88, app 14, AI 18, smoke 15 tại 15/11; audit hôm nay chỉ chạy portable app local 30/30. APK thiết bị/public E2E còn mở theo snapshot; không dùng các số này thay nhau. UI 5 tab/hydration/3D POC thuộc L/issue #72, chưa phải main. PDF p5 nói Android chạy thật quá rộng so với p17. Lịch study mới: 23/11 video, 30/11 bảo vệ; cần Ngọc xác nhận.

## Sơ đồ đường đi dữ liệu

```mermaid
flowchart LR
  User[Web hoặc Android] --> UI[Expo Router / React Native]
  UI --> Edge[Caddy qua Cloudflare Tunnel]
  Edge -->|/api và /ws| BE[Spring Boot backend]
  Edge -->|/ai| AI[FastAPI]
  BE --> DB[(PostgreSQL)]
  AI --> Vision[Google Cloud Vision]
  AI --> Wiki[Wikipedia]
  AI --> Model[ONNX tùy chọn]
```

Sơ đồ là thiết kế đọc từ T, không phải xác nhận container đang chạy. Native có thể dùng URL cấu hình riêng; không có cơ sở nói AI luôn đi qua controller backend. [`T:deploy/Caddyfile:33`](https://github.com/AtelierMizumi/TravelAI/blob/1810727e2a31370655c138ddfdaea14c010ab6f2/deploy/Caddyfile#L33).

## Thuật ngữ cần nói đúng

| Từ | Nghĩa trong TravelAI | Giới hạn |
|---|---|---|
| Bearer / opaque session | Token ngẫu nhiên gửi trong Authorization; server tra digest | Bearer không đồng nghĩa JWT |
| Hydration | React nối client với HTML render trước | Markup đầu phải tương đồng; không chỉ là tải dữ liệu |
| Hook/state | Quản lý dữ liệu, lifecycle, trạng thái UI | Không thay transaction hay authorization |
| Idempotency | Cùng actor/action/key/payload trả lại kết quả đã lưu | Không tự bảo đảm exactly-once cho mọi mạng/hệ thống |
| HOLD / CONFIRMED | Giữ tạm có deadline / phân bổ đã xác nhận | Có HOLD trước pay, khác câu đơn giản trên p12 |
| Ledger | Dòng biến động tiền mô phỏng | Không có ngân hàng hay tiền thật |
| STOMP/WebSocket | Kênh thông báo thay đổi | REST/polling phục hồi state, không có replay bảo đảm mọi event |
| Confidence / accuracy | Điểm một dự đoán / metric tập đánh giá độc lập | Không đổi confidence thành accuracy |
| Same province | Khớp quan hệ tỉnh có alias | Không đo khoảng cách hay xếp hạng tối ưu |
| At-rest / E2EE | Server mã hóa lưu trữ / chỉ thiết bị giữ khóa giải mã | TravelAI cho server giải mã, không có cơ sở gọi E2EE |
| WBS / CR / DoD | Gói deliverable / thay đổi baseline / tiêu chí hoàn thành | Closed issue hay file spec không thay bằng chứng nghiệm thu |

Nguồn thuật ngữ: 03-code-deep-dive và 04-speckit-traceability cung cấp file:line tương ứng; PDF p19–32; Study common-done, common-ai-limits, ngoc-crypto.
