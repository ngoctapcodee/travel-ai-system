# Nghiên Cứu Kỹ Thuật — TravelAI 2.0 (Research)

Ngày ghi nhận: 2026-11-06 (Cập nhật cải tiến UI & Motion: 2026-11-21)

---

## 1. Ranh Giới Hệ Thống Hiện Hữu (Existing Boundaries)

* **Quyết định**: Bảo toàn Spring Boot 3.5.14 / JPA / PostgreSQL. Các controller `TourBookingController` và `HotelBookingController` hiện tại có thể tái sử dụng làm API adapter, nhưng trước đây chấp nhận thông tin định danh/giá từ phía client gửi lên, chỉnh sửa số lượng trực tiếp và phê duyệt mà không thông qua thanh lý/giao dịch. Cần đưa vào các service nghiệp vụ và phân quyền máy chủ trước khi kích hoạt các thao tác liên quan đến tiền tệ và tồn kho mới.
* **Lý do**: Cơ sở dữ liệu và toàn bộ client hiện tại đều phụ thuộc vào các ranh giới này. Các bảng mới bảo tồn các bản ghi lịch sử cũ và các hợp đồng hiển thị hiện có.
* **Giải pháp thay thế**: Sử dụng cổng thanh toán bên ngoài sẽ vi phạm phạm vi "chỉ mô phỏng" (synthetic-only). Sổ cái chỉ nằm trên client hoặc khóa cục bộ theo tiến trình sẽ thất bại trong việc đảm bảo tính toàn vẹn giao dịch và môi trường đa máy chủ (multi-instance).

---

## 2. Môi Trường Kiểm Thử (Test Environment)

* **Quyết định**: Sử dụng JUnit/Mockito đã có trong cache và một cụm PostgreSQL cục bộ dùng một lần (disposable). Máy host có sẵn các lệnh `initdb`, `pg_ctl`, `postgres`. H2, Testcontainers và Spring Security không nằm trong cache sẵn có. Các bài kiểm thử cung cấp dữ liệu giả lập về người dùng, ưu đãi, tài khoản và vô hiệu hóa các seeder dữ liệu cũng như scheduler nhắc lịch production.
* **Lý do**: PostgreSQL chứng minh chính xác hành vi khóa hàng thực tế (row-lock), rollback giao dịch và các giao dịch đồng thời mà không làm ảnh hưởng đến cơ sở dữ liệu chính.

---

## 3. Xác Thực & Quản Lý Phiên (Authentication)

* **Quyết định**: Sử dụng phiên bearer ngẫu nhiên dạng mờ (opaque random bearer sessions), chỉ lưu trữ dưới dạng bản băm (digest) trên máy chủ. Thời hạn phiên tuyệt đối 7 ngày và tự động hết hạn sau 24 giờ không hoạt động. Mật khẩu được băm bằng PBKDF2 tích hợp sẵn của JDK kèm muối ngẫu nhiên (salt). Các hàng mật khẩu dạng plain-text cũ chỉ được nâng cấp sau khi người dùng xác thực thành công thông tin đăng nhập. Tuyệt đối không để lộ thuộc tính mật khẩu ra ngoài. Bảo vệ quyền sở hữu và hành động quản trị hoàn toàn ở phía máy chủ.

---

## 4. Kiểm Tra & Định Kiểu Mobile (Mobile Typing & Checks)

* **Quyết định**: Ghi đè kiểu dữ liệu `TabTriggerSlotProps` không tương thích thành `ComponentProps<typeof Pressable>['ref']` trong khi vẫn giữ nguyên khả năng chuyển tiếp ref (ref forwarding) lúc runtime. Cài đặt các thư viện ESLint tương thích với Expo và sử dụng cấu hình flat config (`eslint.config.js`). Duy trì Expo 58 và các route hiện có.
* **Bằng chứng**: Thư viện `expo-router` đã cài đặt khai báo `RefAttributes<View>`, trong khi component `Pressable` của React Native 0.88 sử dụng kiểu phần tử host native. Đã đối chiếu tài liệu chính thức của Expo cho SDK 58 về cấu trúc tab tùy chỉnh và thiết lập lint.
* **Tài liệu tham khảo**:
  * https://docs.expo.dev/versions/v58.0.0/
  * https://docs.expo.dev/router/advanced/custom-tabs/
  * https://docs.expo.dev/guides/using-eslint/

---

## 5. Tiền Tệ & Lịch Sử Giao Dịch (Currency & History)

* **Quyết định**: Sử dụng số nguyên cho số dư sổ cái theo đơn vị VND và làm tròn nửa lên cho tỷ lệ phần trăm (decimal half-up). Khi hoàn tiền, hoàn theo tổng số tiền thực tế tài khoản nguồn đã thanh toán, và tính phí giữ lại bằng phần còn lại. Lịch sử bất biến lưu trữ bản chụp dữ liệu, bằng chứng yêu cầu và tham chiếu thao tác. Tuyệt đối không lưu trữ payload chứa thông tin thẻ thật hoặc mã CVV, và không sử dụng mạng thẻ thực tế.

---

## 6. Phạm Vi Triển Khai (Scope of Execution)

* **Quyết định**: Ưu tiên bàn giao trước phần việc liên quan đến mobile và đặt chỗ/ngân hàng mô phỏng đã được phê duyệt. Mọi yêu cầu đặc tả khác tiếp tục được theo dõi tường minh. Độ chính xác của mô hình AI và hiệu năng ứng dụng native đòi hỏi bằng chứng đo đạc thực tế trên thiết bị/fixture đại diện, không thể đánh giá là hoàn thành chỉ qua việc build mã nguồn thành công.

---

## 7. Giao Diện Chiều Sâu Đại Dương — Ocean Depth UI (2026-11-21)

* **Khảo sát tài liệu**: R3F (React Three Fiber), Three.js examples, Drei, Spline, bộ sưu tập animation Awwwards.
* **Định hướng**: R3F là renderer Three.js cho React; Drei cung cấp các tiện ích hỗ trợ. Các công cụ này cho phép xây dựng không gian 3D thực tế, tuy nhiên yêu cầu nghiệp vụ được làm rõ là tập trung vào **hiệu ứng chuyển động giao diện có chiều sâu (UI motion depth)** thay vì dựng mô hình địa danh 3D nặng nề. Lựa chọn kỹ thuật sử dụng Reanimated (phối cảnh perspective, scroll và gesture) với ngưỡng chặn: không thêm phụ thuộc WebGL mới, không nhúng iframe từ xa, không phát sinh chi phí bản quyền mô hình 3D, và không chạy vòng lặp render liên tục gây tốn pin. Hình ảnh địa danh có bản quyền đã được kiểm chứng sẽ được ưu tiên hiển thị trên thẻ deck. Chế độ reduced-motion sẽ tự động tắt các biến đổi phối cảnh và hiệu ứng xuất hiện; các nút điều khiển chuyển slide vẫn hoạt động bình thường.

---

## 8. Tích Hợp Morphicons & Chuyển Động Viewport FR-017 (2026-11-21)

* **Tham khảo Morphicons**: Hỗ trợ React/React Native, sử dụng đường dẫn SVG thuần (raw SVG path), thiết lập `reducedMotion` thành `user` hoặc `always` (vì mặc định là `never`). Cài đặt `morphicons@2.0.2` qua Expo install. Sử dụng đường dẫn icon viền (outline path) do TravelAI tự định nghĩa, không cần tải bộ icon từ xa.
* **Tối ưu Web Runtime**: Binding React Native không cập nhật thuộc tính `d` qua `react-native-svg.setNativeProps`; do đó tách biệt `morph-renderer` bản native và bản `.web` sử dụng DOM binding trực tiếp.
* **Cấu trúc DepthStage**: `DepthStage` chỉ áp dụng biến đổi phối cảnh lên viewport của Stack thay vì toàn bộ container cuộn dài; tín hiệu cuộn (scroll signal) được chia sẻ chung giữa Home và Screen; lớp backdrop thiết lập `pointerEvents="none"`. Giới hạn góc cuộn tối đa 4.5°, góc chạm 4°, thu nhỏ tối đa 1.8%; tự động đưa về vị trí cân bằng khi dừng cuộn và reset khi chuyển route.
