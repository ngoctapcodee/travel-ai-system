# Kế Hoạch Triển Khai: Hiệu Năng UX & Điều Hướng 3D — TravelAI 2.0 (Plan)

**Nhánh**: `feature/travelai-v2` | **Ngày**: 2026-11-22 | **Đặc tả**: [Bản sửa đổi UX được phê duyệt](spec.md)  
**Trạng thái**: Bản sửa đổi M2 cho Web và các thư viện phụ thuộc trực tiếp đã được phê duyệt. Triển khai theo phạm vi có báo cáo đầy đủ; các bản phát hành native diện rộng và Phase B–F có cổng kiểm soát.

---

## 1. Tóm Tắt (Summary)

Triển khai các yêu cầu đã được phê duyệt từ **UX-FR-001 đến UX-FR-010** theo các giai đoạn tăng dần (Phase A đến F):
* **Phase A**: Trải nghiệm cuộn trang native ổn định, loại bỏ hiệu ứng nghiêng màn hình/thị sai toàn cục, giữ lại chuyển động cinematic và hiệu ứng xuất hiện (reveal) 1 lần duy nhất trên Web.
* **Phase B**: Thanh điều hướng hợp nhất 5 tab chuẩn native (`expo-router` Tabs).
* **Phase C**: Phản hồi tương tác nút bấm có chủ đích (intentional button feedback) với thời gian 150ms chuẩn.
* **Phase D**: Menu thả xuống (`Dropdown`) chuẩn khả năng tiếp cận (Accessibility APG) mở/đóng trong 150ms.
* **Phase E**: Bề mặt giao diện tông xanh đại dương tĩnh, dễ đọc, độ tương phản cao và bảo tồn các tương tác 3D tường minh.
* **Phase F**: Kiểm thử hồi quy đa nền tảng và đo đạc hiệu năng thực tế.

Toàn bộ các tầng nghiệp vụ, service, lưu trữ cơ sở dữ liệu và API hiện hữu giữ nguyên không đổi.

---

## 2. Bối Cảnh Kỹ Thuật (Technical Context)

* **Ngôn ngữ & Phiên bản**: TypeScript 6.0; React / ReactDOM 19.3.0; React Native 0.88.1; Expo SDK 58.0.22 / Router 58.0.29; React Native Web 0.21.4.
* **Thư viện chính**: Router Tabs / Stack, `react-native-safe-area-context`, Reanimated 4.7.1, Morphicons 2.0.2, `react-native-gesture-handler`, Expo Image; Three.js 0.187.0 (Web POC). Không thêm thư viện runtime mới ngoài Three.js đã được duyệt.
* **Lưu trữ**: PostgreSQL tiếp tục do Spring Boot backend làm chủ; không thay đổi schema, migration hay logic phân quyền.
* **Kiểm thử**: Giữ nguyên các bài test Node `.mjs` portable; tích hợp `jest-expo` và `Playwright` cho kiểm thử thành phần và E2E.
* **Mục tiêu hiệu năng**: Triệt tiêu các hoạt động render trang trí lãng phí tài nguyên; hướng tới mục tiêu 60/30 FPS trên các thiết bị mục tiêu.
* **Ràng buộc tương tác**: Menu dropdown mở trong 150ms, dịch chuyển `<= 4px`, scale 1; triệt tiêu nảy lò xo/bay lượn quá mức; chế độ reduced-motion dịch chuyển = 0; không dùng thư viện cuộn mượt toàn cục gây xung đột.

---

## 3. Kiểm Tra Tuân Thủ Hiến Chương (Constitution Check)

| Nguyên Tắc | Đánh Giá Trước & Sau Thiết Kế |
| :--- | :--- |
| **I. Test-first** | Mỗi giai đoạn đều có test đỏ trước, sau đó triển khai mã nguồn và chạy các bài kiểm tra liên quan. Đo đạc baseline và bằng chứng thiết bị được tách biệt rõ ràng. |
| **II. Bảo mật & Riêng tư** | Dữ liệu giả lập, service test cục bộ, không gọi AI đám mây bên ngoài khi chạy test, không tải dữ liệu người dùng thật lên mạng. |
| **III. Đặc tả yêu cầu** | 10 mã yêu cầu và 13 ca kiểm thử ánh xạ trực tiếp tới các task và contract; chính sách chuyển động mới thay thế hiệu ứng cũ. |
| **IV. Bắt buộc làm rõ** | 5 tab và chính sách không nảy lò xo đã được xác nhận dứt điểm. |
| **V. Cổng kế hoạch** | Kế hoạch là đề xuất rà soát, không tự ý phê duyệt. |
| **VI. Phụ thuộc nhiệm vụ** | Mã định danh test-first và phụ thuộc rõ ràng; không chỉnh sửa mã song song trên cùng một file. |
| **VII. Phân tích chéo** | Rà soát chéo giữa đặc tả, kế hoạch, checklist và danh sách nhiệm vụ. |
| **VIII. Triển khai kiểm soát** | Thực hiện nghiêm ngặt theo chỉ đạo của người dùng; checklist do Reviewer làm chủ. |
| **IX. Vòng lặp hội tụ** | Báo cáo minh bạch trạng thái; các bằng chứng runtime chưa đo đạc được ghi nhận rõ ràng là chưa chạy (NOT RUN). |
| **X. Ranh giới kiến trúc** | Giữ nguyên Expo Router, Spring Boot, PostgreSQL, FastAPI; không tái tạo logic backend trên client. |
| **XI. Quản trị từng bước** | Mọi bước đi đều tuân thủ hiến chương; không tự ý miễn trừ quy tắc. |

---

## 4. Kiến Trúc & Tái Sử Dụng Mã Nguồn Theo Giai Đoạn

### Giai đoạn A — Cuộn Trang Ổn Định & Chuyển Động Cinematic (M2 Correction)
* Duy trì việc gỡ bỏ hiệu ứng nghiêng phối cảnh của `DepthStage` gốc, thị sai xoay theo tiến độ cuộn chuột.
* Khắc phục việc gỡ bỏ quá mức: Trên Web, giữ lại hiệu ứng xuất hiện hero cinematic, chuyển cảnh route và hiệu ứng reveal 1 lần nhẹ nhàng (`<= 12px`).
* Cuộn trang native của ScrollView giữ nguyên bản chất native, không kích hoạt tính toán trang trí theo từng frame.
* Tự động tắt toàn bộ chuyển động khi hệ điều hành bật chế độ giảm chuyển động (`reduced-motion`).

### Giai đoạn B — Thanh Điều Hướng Hợp Nhất (Unified Navigation)
* Root Stack làm chủ việc xác thực và các màn hình giao dịch/thứ cấp.
* Bổ sung `(tabs)/_layout.tsx` sử dụng Expo Router Tabs và file cấu hình dùng chung `navigation/tabs.ts`.
* 5 tab chuẩn: Trang chủ `/`, Khám phá `/explore`, Nhận diện AI `/detection`, Bảng tin `/feed`, Tài khoản `/profile`.
* Màn hình chính được giữ trong bộ nhớ (mounted) sau khi lazy mount lần đầu; không unmount khi chuyển tab để giữ trạng thái tìm kiếm/cuộn bảng tin.
* Camera nhận diện tự động dừng luồng thu hình khi chuyển sang tab khác (on blur).
* Ẩn thanh tab bar khi bàn phím ảo xuất hiện; trên Desktop (>= 900px) chỉ hiển thị Header, trên Mobile (< 900px) hiển thị Bottom Tab Bar.

### Giai đoạn C — Phản Hồi Trạng Thái Nút Bấm (`ButtonFeedback`)
* Nút bấm phản hồi bằng chuyển đổi độ mờ màu sắc (color-opacity) trong 150ms với đường cong `ease-out`; không nảy, không xoay, không phóng to thu nhỏ.
* Khi đang xử lý (`loading`), hiển thị vòng xoay spinner chỉ báo; khi bị vô hiệu hóa (`disabled`), chặn mọi sự kiện click và thể hiện ngữ nghĩa trợ năng.

### Giai đoạn D — Menu Thả Xuống Trợ Năng (`Dropdown`)
* Giao diện menu được điều khiển mở/đóng trong 150ms, độ dịch chuyển trục Y `<= 4px`.
* Hỗ trợ đầy đủ điều hướng bằng bàn phím (mũi tên lên/xuống, Escape, Tab) và đóng khi click ra ngoài.

### Giai đoạn E — Trực Quan Hóa 3D & Bề Mặt Xanh Đại Dương
* Bề mặt giao diện tông màu xanh đại dương (ocean-blue) nhất quán, độ tương phản chuẩn WCAG 2.1 AA.
* Trình xem 3D Three.js chỉ khởi chạy khi người dùng chủ động mở (explicit open), render theo nhu cầu (demand rendering), và tự động giải phóng toàn bộ tài nguyên WebGL khi đóng hoặc chuyển trang.
