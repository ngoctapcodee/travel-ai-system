# Gói Đặc Tả Kỹ Thuật 001: Phát Triển Đa Nền Tảng TravelAI 2.0
## (Feature Spec 001: TravelAI 2.0 Cross-Platform Development)

> **Mã gói**: `001-travelai-cross-platform`  
> **Trạng thái**: Quyết định nghiệp vụ đã được phê duyệt (2026-11-06) | Cập nhật chuyển động UI & Ngân hàng: 2026-11-22  
> **Phạm vi nền tảng**: Web (React/Vite), Android & iOS (React Native/Expo), Backend (Spring Boot 3.5), AI Service (FastAPI)

---

## 📌 Tổng Quan Gói Đặc Tả

Gói đặc tả `001-travelai-cross-platform` định nghĩa toàn bộ kiến trúc, yêu cầu nghiệp vụ và kỹ thuật cho giai đoạn chuyển đổi TravelAI sang nền tảng hợp nhất đa thiết bị. Trọng tâm của gói bao gồm:
1. **Quản lý tài khoản & phân quyền (US1)**: Bảo mật phiên mờ (opaque sessions), mã hóa băm mật khẩu PBKDF2/BCrypt, RBAC (`USER` / `ADMIN`).
2. **Khám phá điểm đến & danh mục dịch vụ (US2)**: Điểm đến, tour du lịch, phòng khách sạn, quản lý tồn kho vật lý.
3. **Nhận diện địa danh & văn hóa AI (US3)**: Google Cloud Vision API cho địa danh, YOLO cho đối tượng văn hóa thời gian thực, cơ chế xin quyền camera và sự đồng ý (consent).
4. **Hệ thống đặt chỗ & Ngân hàng mô phỏng (US4)**: Quy trình xem lại (Review) có digest, trừ tiền nguyên tử, giữ chỗ có thời hạn (`hold timeout`), chính sách hoàn tiền 65%/100%, đổi lịch trình (phí 20% + chênh lệch ngày lễ), xử lý vắng mặt (`no-show`).
5. **Mạng xã hội du lịch & Bảng tin (US5)**: Đăng bài viết, tương tác thả tim, bình luận, chia sẻ, theo dõi và kiểm duyệt nội dung.
6. **Kênh trao đổi & Thông báo (US6)**: Chat P2P thời gian thực qua WebSocket STOMP, thông báo đẩy, nhắc nhở lịch trình trước 24h và 1h.
7. **Quản trị hệ thống CMS (US7)**: Dashboard phân tích đặt chỗ bằng biểu đồ SVG, quản lý danh mục, cấu hình chính sách và đối soát ngân hàng mô phỏng.
8. **Hợp nhất Universal Client (US8)**: Đưa toàn bộ giao diện khách hàng và quản trị về một ứng dụng duy nhất trên `apps/mobile` chạy trên cả Web, Android và iOS.

---

## 📂 Danh Mục Tài Liệu Trong Thư Mục

| Tệp tin | Vai trò & Nội dung chính |
| :--- | :--- |
| **[`spec.md`](spec.md)** | **Tài liệu đặc tả yêu cầu cốt lõi**: Chứa toàn bộ các câu hỏi làm rõ (Clarifications Q1–Q3), User Stories (US1–US8), ma trận 30 yêu cầu chức năng (FR-001 đến FR-030) và các ca kiểm thử chấp nhận. |
| **[`plan.md`](plan.md)** | **Kế hoạch triển khai kỹ thuật**: Bối cảnh kỹ thuật, kiến trúc giao dịch nguyên tử (row lock barrier), thiết kế chuyển đổi dữ liệu và thứ tự xác minh. |
| **[`tasks.md`](tasks.md)** | **Phân rã công việc & Danh sách nhiệm vụ**: 39 nhiệm vụ kỹ thuật chi tiết (T001–T039) kèm các giai đoạn mở rộng Phase 12–15 (UI Workshop, Ocean Depth, Morphicons, Heart Reaction). |
| **[`data-model.md`](data-model.md)** | **Mô hình thực thể & Dữ liệu**: Chi tiết các bảng JPA/PostgreSQL, chuyển đổi trạng thái giao dịch (`PENDING` → `CONFIRMED` → `CANCELLED` / `NO_SHOW`) và chính sách lưu giữ dữ liệu. |
| **[`research.md`](research.md)** | **Nghiên cứu kỹ thuật & Quyết định kiến trúc**: Phân tích ranh giới hệ thống hiện có, giải pháp kiểm thử PostgreSQL cô lập, Reanimated perspective và Morphicons. |
| **[`quickstart.md`](quickstart.md)** | **Hướng dẫn kiểm thử & Xác minh**: Điều kiện tiên quyết, chuỗi các bước chạy test tự động, quy trình kiểm thử đổi lịch/hủy chỗ/no-show và hướng dẫn chạy UI motion. |
| **[`contracts/booking-api.md`](contracts/booking-api.md)** | **Hợp đồng API Đặt chỗ & Ngân hàng**: Đặc tả chi tiết các endpoint REST API đặt tour, đặt phòng, xác nhận digest trước thanh toán và mã lỗi HTTP. |
| **[`contracts/storage.md`](contracts/storage.md)** | **Hợp đồng Lưu trữ & Dữ liệu**: Ranh giới lưu trữ, khóa hàng `booking_barrier`, mã hóa AES-GCM cho định danh ngân hàng và bảo mật dữ liệu trên client. |
| **[`checklists/requirements.md`](checklists/requirements.md)** | **Bảng kiểm tra chất lượng đặc tả**: Kiểm tra tính đầy đủ, khả năng kiểm thử, độ bao phủ yêu cầu và cổng kiểm soát hiến chương (đạt 21/23 tiêu chí). |

---

## 🎯 Ma Trận Yêu Cầu Chức Năng (FR-001 đến FR-030)

* **Nhóm 1: Tài khoản & Phiên làm việc**: FR-001 (Đăng ký/Đăng nhập), FR-002 (Hồ sơ người dùng), FR-013 (Kiểm tra phân quyền server-side).
* **Nhóm 2: Danh mục & Khám phá**: FR-003 (Danh lam thắng cảnh), FR-004 (Tour & Khách sạn), FR-015 (Quản lý danh mục Admin).
* **Nhóm 3: Trí tuệ nhân tạo (AI)**: FR-005 (Nhận diện ảnh Google Vision), FR-006 (Nhận diện vật thể văn hóa YOLO), FR-007 (Huấn luyện mô hình Kaggle), FR-014 (Quyền riêng tư & Thu hồi dữ liệu AI).
* **Nhóm 4: Đặt chỗ & Ngân hàng**: FR-008 (Đặt tour), FR-009 (Đặt khách sạn), FR-020 (Tài khoản ngân hàng mô phỏng), FR-021 (Thẻ SIMULATED & Mã 3 số verifier), FR-022 (Sổ cái giao dịch), FR-023 (Chính sách giữ chỗ tạm thời), FR-024 (Xác nhận Digest), FR-025 (Hủy chỗ & Hoàn tiền 65%/100%), FR-026 (Nguyên tử hóa giao dịch), FR-027 (Xử lý vắng mặt No-show), FR-028 (Đổi lịch trình), FR-029 (Chênh lệch giá ngày lễ), FR-030 (Lịch sử bất biến).
* **Nhóm 5: Tương tác cộng đồng**: FR-010 (Bảng tin Travel Feed & Thả tim), FR-011 (Nhắn tin thời gian thực WebSocket), FR-012 (Thông báo & Nhắc lịch trình).
* **Nhóm 6: Nền tảng & Quản trị**: FR-016 (Báo cáo & Thống kê Admin), FR-017 (Giao diện đa nền tảng & UI Motion), FR-018 (Tính tương thích ngược), FR-019 (Quy chuẩn kiểm thử & Bằng chứng bàn giao).
