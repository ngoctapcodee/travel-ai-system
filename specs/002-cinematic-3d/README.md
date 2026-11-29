# Gói Đặc Tả Kỹ Thuật 002: Trải Nghiệm 3D Cinematic & Tối Ưu UX
## (Feature Spec 002: Cinematic 3D & UX Performance Refinement)

> **Mã gói**: `002-cinematic-3d`  
> **Trạng thái**: Bản sửa đổi M2 Web đã được phê duyệt (2026-11-22) | Web 3D POC & Khắc phục Hydration đã hoàn tất  
> **Phạm vi nền tảng**: Web (Three.js WebGL / React Native Web), Android & iOS (React Native / Expo SDK 58)

---

## 📌 Tổng Quan Gói Đặc Tả

Gói đặc tả `002-cinematic-3d` tập trung vào việc nâng cấp trải nghiệm thị giác và tối ưu hóa hiệu năng giao diện người dùng (UI/UX) của nền tảng TravelAI:
1. **Trực quan hóa di tích lịch sử 3D (C3D)**: Xây dựng trình xem 3D tương tác với mô hình kiến trúc truyền thống Việt Nam bằng Three.js (WebGL), hỗ trợ xoay quanh quỹ đạo (orbit), phóng to/thu nhỏ (zoom), đặt lại góc nhìn (reset) và các điểm tương tác (hotspots) có nguồn gốc.
2. **Tối ưu hóa chuyển động giao diện (UX M2 Motion)**: Loại bỏ các chuyển động nghiêng màn hình (tilt), xoay phối cảnh hoặc thị sai bám theo tiến độ cuộn chuột gây mỏi mắt và tốn GPU; chuẩn hóa hiệu ứng xuất hiện Web (reveal) nhẹ nhàng (`<= 12px`) chạy duy nhất một lần bằng `IntersectionObserver`.
3. **Thanh điều hướng 5 Tab Native (Unified Navigation)**: Tích hợp Expo Router Tabs cho ứng dụng mobile với 5 tab chuẩn: Trang chủ (`/`), Khám phá (`/explore`), Nhận diện AI (`/detection`), Bảng tin (`/feed`), Tài khoản (`/profile`).
4. **Phản hồi tương tác chuẩn (Button & Dropdown Feedback)**: Chuẩn hóa thời gian phản hồi nút bấm 150ms bằng độ mờ màu sắc; menu thả xuống chuẩn WAI-ARIA mở/đóng trong 150ms (`<= 4px`).
5. **Hỗ trợ toàn diện chế độ giảm chuyển động (`reduced-motion`)**: Tự động vô hiệu hóa toàn bộ chuyển động trang trí khi người dùng hoặc hệ điều hành bật chế độ trợ năng này.
6. **Khắc phục lỗi React Hydration #418**: Giải quyết triệt để sự không khớp SSR giữa client và server thông qua component `HydrationSafeIonicon` và hook `useHydrated()`.

---

## 📂 Danh Mục Tài Liệu Trong Thư Mục

| Tệp tin | Vai trò & Nội dung chính |
| :--- | :--- |
| **[`spec.md`](spec.md)** | **Đặc tả yêu cầu cốt lõi**: User Stories (US1–US3), 14 yêu cầu 3D (C3D-FR-001–014) và 10 yêu cầu tối ưu UX (UX-FR-001–010), cùng các tiêu chí nghiệm thu. |
| **[`plan.md`](plan.md)** | **Kế hoạch triển khai kỹ thuật**: Lộ trình 6 giai đoạn A–F (Cuộn trang ổn định, Điều hướng 5 tab, Phản hồi nút, Dropdown, Bề mặt xanh đại dương, Đo đạc hiệu năng). |
| **[`tasks.md`](tasks.md)** | **Phân rã công việc & Nhiệm vụ**: Danh sách chi tiết các nhiệm vụ T001–T030, bổ sung M2 (T031–T036), Gap Fix G1 (T037–T042), Web 3D POC (T043–T045), Sửa lỗi Hydration (T046–T048) và UI Polish (UI-P1–P5). |
| **[`data-model.md`](data-model.md)** | **Mô hình trạng thái UX & 3D**: Cấu trúc định nghĩa 5 tab, trạng thái phản hồi nút bấm, menu dropdown, bản ghi bằng chứng kiểm thử `EvidenceRecord` và `RevealState`. |
| **[`research.md`](research.md)** | **Nghiên cứu kỹ thuật & Khảo sát tương thích**: Ma trận tương thích React 19/Expo 58, khảo sát bản quyền Sketchfab, lựa chọn Three.js 0.187.0 thuần thay vì R3F/Drei, và giải pháp on-demand rendering. |
| **[`quickstart.md`](quickstart.md)** | **Hướng dẫn kiểm thử & Nghiệm thu UX**: Điều kiện tiên quyết, lệnh kiểm tra bundle, chuỗi 10 ca kiểm thử nghiệm thu UX-TC01 đến UX-TC10. |
| **[`audit.md`](audit.md)** | **Báo cáo kiểm định repository**: Khảo sát hiện trạng working tree, ranh giới dịch vụ Spring Boot/FastAPI, các component phối cảnh cũ và đường cơ sở test. |
| **[`review-package.md`](review-package.md)** | **Hồ sơ đề xuất đánh giá**: Đề xuất sơ bộ về kiến trúc component 3D, token màu xanh đại dương (ocean tokens) và so sánh 2 giải pháp Native PoC (Native GL vs WebView). |
| **[`ux-review.md`](ux-review.md)** | **Báo cáo đánh giá & Cải tiến UX**: Rà soát chi phí cuộn trang, đề xuất phân bổ tuyến đường 5 tab và thiết kế menu dropdown. |
| **[`contracts/navigation.md`](contracts/navigation.md)** | **Hợp đồng Điều hướng**: Ánh xạ toàn bộ tuyến đường công khai, bảo toàn URL, deep link và phân quyền. |
| **[`contracts/storage.md`](contracts/storage.md)** | **Hợp đồng Lưu trữ & Dữ liệu**: Bảo toàn cơ sở dữ liệu PostgreSQL, schema và dữ liệu người dùng; không lưu trạng thái UI vào database. |
| **[`contracts/ui-interactions.md`](contracts/ui-interactions.md)** | **Hợp đồng Tương tác Giao diện**: Ranh giới cuộn trang native, quy chuẩn thời gian 150ms cho nút bấm và menu dropdown. |
| **[`checklists/requirements.md`](checklists/requirements.md)** | **Bảng kiểm tra chất lượng đặc tả**: Kiểm tra tính đầy đủ của tài liệu và các cổng kiểm soát hiến chương. |
| **[`checklists/ux-quality.md`](checklists/ux-quality.md)** | **Bảng kiểm tra chất lượng UX**: 30 tiêu chí chi tiết (CHK001–CHK030) rà soát điều hướng, chuyển động và khả năng tiếp cận. |
