# Hợp Đồng Điều Hướng — TravelAI 2.0 (Navigation Contract)

**Mã phạm vi**: UX-FR002/003/010 | **Chủ sở hữu**: Client Router (Expo Router)

---

## 1. Nguyên Tắc Điều Hướng Cốt Lõi

Router làm chủ trạng thái route và lịch sử điều hướng; `AuthProvider` và `SafeAreaProvider` duy trì ở cấp cao nhất (root-level). Không thêm mới vai trò xác thực hoặc schema API. 5 tab chính và các ràng buộc metadata tuân thủ theo `data-model.md`. Thanh điều hướng tab native xuất hiện duy nhất một lần, tự động ẩn khi bàn phím ảo xuất hiện, trạng thái màn hình được lưu giữ. Điểm ngắt Web 900px: chỉ hiển thị header desktop trên màn hình lớn và chỉ hiển thị thanh compact bar trên màn hình nhỏ; thương hiệu và hành động trên header mang tính thứ cấp, không lặp lại các tab chính. Trạng thái và tên trợ năng của các tab được chọn/bị vô hiệu hóa luôn hiển thị rõ ràng. Các liên kết sâu (deep links) trực tiếp hiện có không bao giờ đòi hỏi người dùng phải truy cập một tab trước.

---

## 2. Ánh Xạ Tuyến Đường (Route Mapping)

| Đường Dẫn Public | Module Làm Chủ Thực Tế | Tính Tương Thích & Hành Vi |
| :--- | :--- | :--- |
| `/` | `(tabs)/index` | Cùng màn hình Trang chủ (Home), URL giữ nguyên. |
| `/explore` *(mới)* | `(tabs)/explore` | Trung tâm khám phá sử dụng dữ liệu địa danh/tour/khách sạn thực tế và giao thức hiện có. |
| `/detection` | `(tabs)/detection` | Màn hình nhận diện địa danh; camera tự động dừng khi chuyển tab (on blur). |
| `/feed` | `(tabs)/feed` | Giữ nguyên trạng thái cộng đồng được bảo vệ và số liệu từ máy chủ. |
| `/profile` | `(tabs)/profile` | Cùng điểm vào hồ sơ/đăng nhập, không tạo pathname hồ sơ trùng lặp. |
| `/ai-detection` | root alias | Tiếp tục render cùng module nhận diện; không import tệp route tương đối đã di chuyển. |
| `/login` | root Stack | Bảo tồn đường dẫn trả về sau khi xác thực, hành vi khi phiên hết hạn. |
| `/destination/[id]` | root Stack | Bảo tồn tham số ID, giải quyết dữ liệu dịch vụ liên quan và điều hướng. |
| `/booking/tours` & `.../[id]` | root Stack | Danh sách và chi tiết tour hiện có; không hiển thị thanh tab bar trên route đặt chỗ. |
| `/booking/hotels` & `.../[id]` | root Stack | Danh sách, chi tiết khách sạn và chọn ngày; không hiển thị thanh tab bar. |
| `/booking/payment` | root Stack | Lưu giữ bản review và idempotency key; không gửi lại yêu cầu khi ấn nút Back/khôi phục. |
| `/bookings/[id]` & `/reschedule` | root Stack | Hành vi phiên bản/lịch sử/hạn chót/thử lại hiện có không thay đổi. |
| `/people/[id]` | root Stack | Cùng tham số hồ sơ người dùng. |
| `/messages` & `/notifications` | root Stack | Phiên làm việc hiện có, WebSocket và cơ chế polling; liên kết tiếp cận qua header/tài khoản. |
| `/settings` & `/admin` | root Stack | Kiểm tra phân quyền USER/ADMIN hiện có; không suy diễn vai trò từ metadata của tab. |
| `/ai-chat` & `/policy` | root Stack | Duy trì các điểm vào trực quan qua Tài khoản / Khám phá / Header. |

---

## 3. Quy Tắc Vòng Đời Phase B (Phase B Lifecycle)

1. Không để lộ tên nhóm route (route groups như `(tabs)`) trên các URL công khai.
2. Trên ứng dụng native, thuộc tính `backBehavior="history"` áp dụng cho các tab; cử chỉ vuốt quay lại và lịch sử của root stack duy trì hành vi tương thích mặc định. Fallback của deep link khởi động nguội (cold deep link) tuyệt đối không được tạo ra màn hình giả mạo trước đó hoặc tự ý submit thao tác.
3. Vùng an toàn (Safe area) do một bên duy nhất làm chủ; các nút điều khiển ở đáy màn hình không bị bàn phím ảo hoặc thanh tab che khuất.
4. Chuyển đổi tab bảo tồn vị trí cuộn của tìm kiếm và bảng tin, nhưng ngắt luồng thu hình của camera.
5. Đăng nhập, đăng xuất, tài khoản bị khóa và phiên hết hạn tiếp tục do tầng xác thực hiện tại quản lý và không thể bị vượt qua bằng liên kết sâu.
