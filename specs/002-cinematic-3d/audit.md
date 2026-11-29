# Báo Cáo Kiểm Định Repository — TravelAI 2.0 (Repository Audit)

Ngày ghi nhận: 2026-11-21 | Phạm vi: Khảo sát hiện trạng repository phục vụ tính năng Cinematic 3D

---

## 1. Đường Cơ Sở & Bảo Toàn Mã Nguồn (Baseline & Preservation)

* **Repository chuẩn**: `/home/ngoc49/WorkSpace/travel-ai-system-public`, được người dùng chỉ định rõ ràng. Nhánh ban đầu `main`, tạo nhánh làm việc `feature/travelai-v2` bảo tồn toàn bộ working tree.
* **Hiện trạng working tree**: Chứa các thay đổi về tài liệu Spec Kit tiếng Việt, kỹ năng agents, UI/motion client, catalog/banking, cấu hình mã hóa backend, SQL và các artifact của gói 001. Tuyệt đối không reset, stash hoặc ghi đè lên các thay đổi này.

---

## 2. Quản Trị & Cấu Trúc Thực Tế (Governance & Structure)

* Đã rà soát `AGENTS.md`, quy tắc vai trò BA/Dev/QC, Hiến chương 2.0.0, các hướng dẫn specify và các hợp đồng của gói 001.
* Bản sửa đổi hợp nhất Universal Client của gói 001 đã chính thức cho nghỉ hưu hai ứng dụng frontend và admin riêng biệt cũ. Client thực tế hiện tại là **`apps/mobile`** với Expo Router (`src/app`), phần Admin nằm trong `src/components/admin`.
* Backend là Spring Boot 3.5.14, JPA / PostgreSQL, Java 25.
* Dịch vụ AI là FastAPI đặt tại `ai-service/ai/main.py`. Danh mục dùng chung đặt tại `shared/`.

---

## 3. Khảo Sát Giao Diện & Thiết Kế (Client & Design Evidence)

* Trang chủ `src/app/index.tsx`, chi tiết điểm đến `[id].tsx`, màn hình nhận diện camera trực tiếp `live-scan`, các component `depth-stage`/`depth-surface` hiện đang phụ trách trải nghiệm thị giác.
* Thư viện Reanimated đã hỗ trợ `reduced-motion`, cuộn trang và cử chỉ.
* Component `DepthStage` cũ áp dụng biến đổi phối cảnh lên toàn bộ viewport (xoay X 4.5°, xoay Y 4°) và các vòng trang trí; `DepthSurface` có độ nghiêng bề mặt. Đây là giao diện phối cảnh chuyển động (perspective UI), chưa phải mô hình 3D thực tế. Cần trung hòa các biến đổi toàn cục này thay vì xếp chồng thêm ảo ảnh camera.
* Thư viện Morphicons 2.0.2 đã có sẵn; bảng màu hiện tại chủ đạo là xanh dương sáng (light blue).

---

## 4. Khảo Sát Nghiệp Vụ & Dữ Liệu (Domain & Data Evidence)

* Thực thể `Place` chứa `landmarkCode`, tỉnh thành, tọa độ, mô tả, bản quyền ảnh và bộ sưu tập `scenes` (ảnh toàn cảnh panorama, không phải hợp đồng mô hình 3D glTF).
* `PlaceController` cung cấp các endpoint `/api/places`, `/resolve?landmarkCode=...`, `/{id}`, `/{id}/services`. Tệp `shared/landmarks.json` đã chứa mã `lang_tu_duc`. Cần giải quyết ID lúc runtime, không hardcode khóa chính database.
* `BookingService` tiếp tục là chủ sở hữu giao dịch; các chính sách đặt chỗ, idempotency, mã hóa thẻ/tin nhắn hoàn toàn nằm ngoài phạm vi thay đổi giao diện này.
* Adapter nhận diện gọi FastAPI `/detect` kèm sự đồng ý (consent). `LiveScan` chụp ảnh định kỳ mỗi 8 giây có xử lý hủy yêu cầu và vòng đời.

---

## 5. Hiện Trạng Kiểm Thử (Tests & CI)

* Baseline hiện tại của repository: Lệnh `npm run check` **PASSED** (gồm lint, typecheck và 26/26 bài test Node portable).
* Các bộ test Spring Boot backend, FastAPI AI, bundle xuất bản production, kiểm thử thiết bị thật và runtime camera chưa chạy trong giai đoạn tài liệu này.

---

## 6. Đánh Giá Tuân Thủ Hiến Chương (Compliance)

Toàn bộ 11 nguyên tắc của Hiến chương 2.0.0 được tôn trọng nghiêm ngặt: bảo toàn mã nguồn/dữ liệu và các cổng kiểm soát mở; không thay đổi schema, không tải mô hình chưa rõ bản quyền, không truyền dữ liệu cá nhân, không viết lại ứng dụng phá hủy.
