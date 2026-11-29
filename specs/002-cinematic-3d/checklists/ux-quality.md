# Bảng Kiểm Tra Chất Lượng Yêu Cầu UX: Cinematic 3D (UX Quality Checklist)

* **Ngày tạo**: 2026-11-22 | **Tính năng**: [spec.md](../spec.md)
* **Mục đích**: Rà soát trước triển khai về điều hướng, chuyển động, khả năng tiếp cận và bằng chứng; độ sâu tiêu chuẩn cho đối tượng reviewer. Tổng cộng 30 tiêu chí (CHK001–CHK030).
* **Quyền đánh giá**: Thuộc quyền của Reviewer. Đánh dấu `[x]` biểu thị chất lượng yêu cầu được chấp thuận, không phải tính năng đã hoàn thành lúc runtime.

---

## 1. 20 Tiêu Chí Đường Cơ Sở Ban Đầu

- [ ] **CHK001**: Yêu cầu có phân biệt cuộn trang tự nhiên với tương tác chọn thẻ ngang / điều khiển 3D hay không?
- [ ] **CHK002**: Phạm vi loại bỏ hiệu ứng nghiêng (tilt), thị sai (parallax), icon biến đổi theo cuộn trang có được nêu đầy đủ không?
- [ ] **CHK003**: Đúng 5 tab điều hướng, nhãn tiếng Việt / URL và nguyên tắc một nguồn metadata duy nhất có được xác định không?
- [ ] **CHK004**: Yêu cầu lưu giữ trạng thái tab (tab state) và ngắt camera khi chuyển tab (on blur) có được phân biệt không?
- [ ] **CHK005**: Bản đồ tuyến đường (route map) có bảo toàn URL, tham số, deep link và đặt chỗ/thanh toán nằm ngoài tab bar không?
- [ ] **CHK006**: Hết hạn phiên xác thực, đường dẫn quay lại sau đăng nhập, phân quyền và lịch sử quay lại Back cold/warm có được nêu không?
- [ ] **CHK007**: Yêu cầu Web desktop/compact, vùng an toàn Safe Area và bàn phím ảo có tránh bị trùng lặp navbar/inset không?
- [ ] **CHK008**: Chính sách không nảy lò xo/bay lượn quá mức có được ghi rõ là thay thế cho yêu cầu hiệu ứng tim trước đó không?
- [ ] **CHK009**: Trạng thái loading / success / error / disabled có nguồn dữ liệu thực tế và phản hồi không chỉ dựa vào màu sắc hay không?
- [ ] **CHK010**: Thời lượng 120–180ms, chọn chuẩn 150ms, dịch chuyển `<= 4px` và tỷ lệ scale 1 có nhất quán không?
- [ ] **CHK011**: Focus ban đầu / trả về, click bên ngoài / Escape / Tab / phím Back native, unmount route và các item bị vô hiệu hóa có được mô tả không?
- [ ] **CHK012**: Mở lại nhanh menu đang đóng và hỗ trợ chế độ giảm chuyển động (reduced-motion) có tiêu chí nghiệm thu rõ ràng không?
- [ ] **CHK013**: Menu hành động và hộp thoại lịch có duy trì ngữ nghĩa trợ năng khác nhau không?
- [ ] **CHK014**: Sự phân biệt giữa trình xem 3D chưa triển khai với kiến trúc cần bảo toàn có rõ ràng không?
- [ ] **CHK015**: Thao tác xoay quỹ đạo / phóng to / điểm tương tác (hotspots) và tạm dừng khi ra ngoài màn hình / chạy nền / bật camera có được nêu mà không gắn với cuộn trang toàn cục không?
- [ ] **CHK016**: Bề mặt giao diện xanh đại dương ổn định, độ tương phản và giới hạn hiệu ứng làm mờ (blur) có được nêu mà không giả định blur hiện hữu không?
- [ ] **CHK017**: Các chỉ số FPS, frame drops, thời gian phản hồi JS/UI, GPU, bộ nhớ, độ trễ điều hướng có đơn vị / trace thô và giao thức tái lập trước/sau không?
- [ ] **CHK018**: Việc thiếu thiết bị đo / bộ đếm GPU và sự khác biệt về cấu trúc điều hướng trước/sau có cách báo cáo giới hạn rõ ràng không?
- [ ] **CHK019**: Các bất biến về nghiệp vụ, schema, quyền riêng tư, mật mã, xác thực, AI và LAN/tunnel có được bảo toàn nguyên vẹn không?
- [ ] **CHK020**: 10 yêu cầu chức năng và 13 ca kiểm thử có ánh xạ nhiệm vụ test-first và tách biệt với phạm vi 3D hoãn lại hay không?

---

## 2. 10 Tiêu Chí Sửa Đổi Chuyển Động M2 (M2 Cinematic Motion)

- [ ] **CHK021**: Ma trận Giữ lại / Tối ưu / Loại bỏ có bảo toàn hero cinematic, chuyển trang / nút bấm / dropdown / navbar / loading thay vì cấm đoán mọi animation không?
- [ ] **CHK022**: Hiệu ứng xuất hiện Web (reveal) có quy định độ mờ + dịch chuyển Y `<= 12px`, chạy 1 lần duy nhất trên mỗi lần mount và không làm dịch chuyển bố cục không?
- [ ] **CHK023**: Cơ chế `IntersectionObserver` dùng chung, dọn dẹp listener và không cập nhật React state theo từng frame cuộn có được nêu rõ không?
- [ ] **CHK024**: Xử lý SSR khi không có observer, focus bàn phím và cây trợ năng (accessibility tree) có quy tắc tránh làm ẩn nội dung không?
- [ ] **CHK025**: Chế độ reduced-motion thay đổi lúc runtime có điểm đến hiển thị rõ ràng và không vô hiệu hóa nút điều khiển/trạng thái không?
- [ ] **CHK026**: Chuyển cảnh trang/navbar có giữ nguyên trạng thái route / xác thực / thanh toán và không remount lại để phát lại animation không?
- [ ] **CHK027**: Ánh sáng môi trường (ambient) tùy chọn có giới hạn layer, ngắt khi ra ngoài màn hình / ẩn tab và ưu tiên tài nguyên cho camera không?
- [ ] **CHK028**: Ứng dụng mobile có giữ điều khiển màn hình và 3D rõ ràng nhưng tránh animation nặng nề trên danh sách dài không?
- [ ] **CHK029**: Nhãn nguồn trước/sau (bản hoạt họa gốc / bản tĩnh hiện tại / bản M2 chuẩn hóa) và các giới hạn giả lập có rõ ràng không?
- [ ] **CHK030**: Các nhiệm vụ T031–T036 và ca kiểm thử UX-TC14–18 có được phân biệt NOT STARTED / NOT RUN khỏi lịch sử PASS cũ và có cổng kiểm soát trước khi triển khai không?
