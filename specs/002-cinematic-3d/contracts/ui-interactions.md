# Hợp Đồng Tương Tác Giao Diện — UX 3D (UI Interaction Contract)

**Mã phạm vi**: UX-FR001/004–009 | **Trọng tâm**: Tương tác ổn định, cử chỉ và phản hồi thị giác

---

## 1. Ranh Giới Cuộn Trang & Không Gian 3D

1. Tuyệt đối không áp dụng hiệu ứng nghiêng, xoay, thị sai (parallax) toàn trang bám theo tiến độ cuộn chuột, hoặc làm icon thay đổi trạng thái theo vị trí cuộn.
2. Trải nghiệm cuộn trang native hoàn toàn không bị can thiệp bởi trạng thái render theo từng khung hình (per-frame state).
3. Bản sửa đổi M2 cho phép hiệu ứng xuất hiện (reveal) trên Web với độ mờ và dịch chuyển trục Y nhẹ (`<= 12px`) duy nhất 1 lần khi phần tử đi vào khung nhìn (viewport entry), chuyển cảnh hero/page cinematic và hiệu ứng ánh sáng môi trường (ambient) có điều kiện hiển thị; không thay đổi kích thước scale, xoay hoặc nhảy bố cục (layout shift).
4. Sử dụng `IntersectionObserver` thay vì các trình xử lý tiến độ cuộn liên tục.
5. Việc chọn thẻ ngang trên deck phải được cách ly hoàn toàn, không chiếm quyền cử chỉ vuốt dọc (vertical responder).
6. Camera của trình xem 3D tương lai tuyệt đối không được gắn với việc cuộn trang; chính sách tạm dừng khi ra ngoài màn hình / chạy nền / bật camera là bắt buộc.

---

## 2. Phản Hồi Tương Tác Nút Bấm (`ButtonFeedback` / `Action`)

1. Duy trì tính tương thích ngược với các thuộc tính hiện có: `title`, `onPress`, `disabled`, `secondary`.
2. Trạng thái nhấn 120ms và nhả 150ms bằng hiệu ứng mờ màu (color-opacity với `ease-out`); không dịch chuyển, không phóng to thu nhỏ, không nảy lò xo hoặc xoay tròn.
3. Khi bị vô hiệu hóa (`disabled`), chặn toàn bộ callback và thông báo trạng thái bận; khi đang tải (`loading`), hiển thị vòng quay chỉ báo và trạng thái trợ năng (spinner là chỉ báo tải, không xoay toàn bộ nút).
4. Controller hiện có làm chủ việc ngăn chặn gửi yêu cầu trùng lặp; UI tuyệt đối không tự ý trừ tiền, xác nhận đặt chỗ hay tăng số đếm.
5. Khi người dùng bật chế độ giảm chuyển động (`reduced-motion`), toàn bộ hiệu ứng chuyển động sẽ bị bỏ qua. Các token chuyển động được chia sẻ trong `services/motion-tokens.ts`.

---

## 3. Menu Thả Xuống (`Dropdown`)

1. Giao diện có kiểm soát: `open`, `onOpenChange`, `items`, `label`, `trigger`. Thời gian mở/đóng 150ms với độ mờ và dịch chuyển Y `0..4px`, tỷ lệ scale 1; chế độ reduced-motion hiển thị ngay lập tức.
2. **Trên Web**: Sử dụng phần tử DOM chuẩn, thuộc tính `aria-expanded`, `aria-haspopup`, `aria-controls` và tên trợ năng. Hỗ trợ đầy đủ phím mũi tên `ArrowDown`/`ArrowUp`/`Home`/`End`, phím `Enter`/`Space` để chọn; phím `Escape` đóng menu và trả lại focus cho nút kích hoạt; click bên ngoài đóng menu.
3. **Trên Native**: Sử dụng `Modal` với `onRequestClose`, ngữ nghĩa trợ năng màn hình và focus trả về rõ ràng; phím Back phần cứng đóng menu trước khi kích hoạt điều hướng màn hình.
4. Component dropdown tuyệt đối không lưu token, không tải ảnh, không gửi tin nhắn và không xử lý nghiệp vụ tài chính.

---

## 4. Bề Mặt & Ngôn Ngữ Thiết Kế

Bề mặt giao diện tông xanh đại dương (ocean-blue) ổn định bố cục, độ tương phản văn bản thường đạt chuẩn tối thiểu 4.5:1, văn bản lớn 3:1, đường viền focus rõ ràng. Quá trình đo đạc hiệu năng ghi nhận chính xác bộ đếm thô, đơn vị và phiên bản thiết bị; số liệu GPU không khả dụng sẽ ghi rõ là không khả dụng, không suy diễn từ việc xóa mã CSS.
