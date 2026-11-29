# Nghiên Cứu Khả Năng Tương Thích & Tài Nguyên 3D — TravelAI 2.0 (Research)

Ghi nhận: 2026-11-21 (Cập nhật Web POC & M2 Motion: 2026-11-22)

---

## 1. Ma Trận Tương Thích Thư Viện Đã Cài Đặt (Installed Compatibility Matrix)

Các phiên bản dưới đây được đọc trực tiếp từ `apps/mobile/package.json` và `package-lock.json`:

| Thành Phần | Phiên Bản Lock | Giới Hạn Đề Xuất & Bằng Chứng |
| :--- | :--- | :--- |
| **React / ReactDOM** | `19.3.0` / `19.3.0` | Giữ nguyên; kiểm tra độc lập các thư viện peer chính xác trước khi thêm renderer. |
| **Expo / Router** | `58.0.22` / `58.0.29` | Giữ nguyên Expo SDK 58; đã đối chiếu tài liệu đánh phiên bản chính thức. |
| **React Native / Web** | `0.88.1` / `0.21.4` | Tách biệt hoàn toàn việc render trên Native và trên DOM Web. |
| **Reanimated / Morphicons**| `4.7.1` / `2.0.2` | Tái sử dụng animation giao diện phù hợp; bảo toàn chế độ reduced-motion. |
| **Three.js** | `0.187.0` | Cài đặt chính xác bản 0.187.0 (giấy phép MIT, không xung đột React peer) cho Web 3D POC. |
| **R3F / Drei** | Chưa cài đặt | Đã loại trừ ở giai đoạn hiện tại để tránh xung đột peer React 19 và giữ ứng dụng nhẹ. |
| **Expo GL** | Chưa cài đặt | Hỗ trợ GLView trên SDK 58; chỉ triển khai khi có yêu cầu native 3D chính thức. |

---

## 2. Đánh Giá Bản Quyền Mô Hình 3D Sketchfab

* Liên kết rút gọn `https://skfb.ly/o7pvI` chuyển hướng đến mô hình *Tu Duc's Tomb Stele Building (CyArk Dataset)* trên Sketchfab. Tuy nhiên trang trả về HTTP 403 khi truy cập công khai.
* Để đảm bảo tuân thủ nghiêm ngặt nguyên tắc bản quyền và bảo vệ mã nguồn, **quyết định kỹ thuật**: Không tải hoặc nhúng bất kỳ tệp 3D chưa rõ bản quyền nào từ Sketchfab. Thay vào đó, xây dựng mô hình thủ công dạng hình học chuẩn (procedural low-poly geometry) mô phỏng kiến trúc đình chùa truyền thống Việt Nam bằng Three.js thuần.

---

## 3. Các Quyết Định Thiết Kế UX & Motion (R1–R5)

### R1. Điều Hướng (Navigation)
* Sử dụng `expo-router` Tabs (v58.0.29) tích hợp sẵn, duy nhất 1 danh sách định nghĩa tab dùng chung, root Stack cho các route giao dịch và thứ cấp.
* Hành vi Back theo lịch sử (`backBehavior="history"`), không reset màn hình khi blur. Không cài đặt thêm các thư viện navigation bên ngoài gây phình bundle.

### R2. Tối Ưu Chuyển Động (Motion Refinement - M2)
* Loại bỏ toàn bộ các hiệu ứng nghiêng màn hình (tilt), xoay phối cảnh hoặc thị sai bám theo tiến độ cuộn chuột.
* Giữ lại hiệu ứng xuất hiện (reveal) trên Web với độ dịch chuyển nhẹ `<= 12px` chạy 1 lần duy nhất bằng `IntersectionObserver`.
* Nút bấm sử dụng token chuyển động mờ màu 150ms chuẩn; tự động bỏ qua toàn bộ animation khi bật `reduced-motion`.

### R3. Menu Thả Xuống (Dropdown Primitives)
* Trên Web: Sử dụng phần tử DOM chuẩn, menu render qua portal nổi trên header, hỗ trợ đầy đủ phím mũi tên và phím Escape.
* Trên Native: Sử dụng `Modal` với thời gian mở/đóng 150ms có kiểm soát, phím Back phần cứng đóng menu trước khi kích hoạt điều hướng màn hình.

### R4. Bộ Khung Kiểm Thử (Test Harness)
* Duy trì các bài test Node `.mjs` cho các hàm tiện ích portable; bổ sung `jest-expo` và `Playwright` cho kiểm thử thành phần và E2E sau khi rà soát phiên bản tương thích.

### R5. Bảo Tồn Dịch Vụ & Đo Đạc (Services & Measurement)
* Bảo toàn 100% các API, schema cơ sở dữ liệu, logic thanh toán và xác thực hiện hữu.
* Mọi tuyên bố về cải thiện hiệu năng đều phải dựa trên các bản trace đo đạc thực tế trên thiết bị mục tiêu, ghi rõ `NOT MEASURED` nếu thiếu thiết bị đo đạc, không tự ý suy diễn kết quả.

---

## 4. Triển Khai Web 3D POC (2026-11-22)

* POC được triển khai thành công tại route `/destination/14`:
  * Tải lười (lazy loading) Three.js `0.187.0` và `OrbitControls`.
  * Mô hình đình truyền thống Việt Nam dựng bằng hình học thủ công (procedural geometry), không phụ thuộc Sketchfab.
  * Chỉ render theo nhu cầu (On-demand RAF), tự động giải phóng toàn bộ tài nguyên (dispose geometry, material, WebGL context) khi đóng hoặc chuyển trang.
  * Tự động tạm dừng render khi tab trình duyệt bị ẩn hoặc khi phần tử cuộn khỏi khung nhìn.
