# Hướng Dẫn Kiểm Thử & Xác Minh — TravelAI 2.0 (Validation Guide)

---

## 1. Điều Kiện Tiên Quyết (Preconditions)

Sử dụng các fixture dữ liệu giả lập (synthetic fixtures) và các thư viện phụ thuộc cục bộ. Bảo toàn các công việc cục bộ không liên quan. Cụm kiểm thử PostgreSQL phải sử dụng thư mục `/tmp` mới và cổng loopback (127.0.0.1). Cung cấp cấu hình kiểm thử rõ ràng, tắt các seeder và scheduler tự động của môi trường production, tuyệt đối không sử dụng thông tin đăng nhập production.

---

## 2. Các Bước Kiểm Tra (Checks)

1. **Kiểm tra kiểu dữ liệu & cú pháp Mobile**: Chạy `npm run typecheck` và `npm run lint` trong thư mục `apps/mobile` sau khi cài đặt các phụ thuộc lint tương thích với Expo.
2. **Kiểm tra chính sách / unit test & database cô lập**: Chạy script `scripts/test-backend.sh` từ thư mục gốc của repository. Kết quả đầu ra ghi lại kết quả của các ca kiểm thử unit, rollback giao dịch, phân quyền và các giao dịch đồng thời.
3. **Kiểm thử portable phía client**: Chạy các bài test client portable thông qua lệnh kiểm thử Node tích hợp. Quá trình build production Web/Admin sử dụng thư mục đầu ra `/tmp` cô lập để bảo toàn các artifact hiện có.
4. **Khởi động backend cục bộ với dữ liệu mô phỏng**: Khởi động backend cục bộ được cấu hình riêng với dữ liệu tổng hợp. Tạo người dùng/quản trị viên mô phỏng, dịch vụ và 4 chính sách bắt buộc, lịch ngày lễ đã phê duyệt và thẻ/tài khoản SIMULATED đã đăng ký. Xem lại chi tiết đơn đặt chỗ trước khi thanh toán.
5. **Thanh toán & thử lại review**: Thanh toán/thử lại một bản review và xác minh trạng thái trừ tiền duy nhất, đặt chỗ `CONFIRMED`, tồn kho hữu hạn và không có thanh lý tự động dựa trên timer. Thử nghiệm thanh toán thất bại sau đó thử lại trước khi hết hạn giữ chỗ (`hold expiry`). Hết hạn giữ chỗ sẽ từ chối các khoản trừ tiền tiếp theo và hoàn trả lại số lượng tồn kho đã giữ.
6. **Đổi lịch trình (Reschedule)**: Đổi lịch trình qua cả hai mốc hạn chót nghiêm ngặt (strict cutoffs) và chọn tồn kho thay thế sẵn có. Xác minh phí 20% trên số tiền gốc, phần chênh lệch giá chỉ áp dụng cho ngày lễ chính thức, tài khoản nguồn bất biến, thêm một bản ghi trừ tiền/lịch sử và giải phóng tồn kho cũ khi commit thành công.
7. **Hủy đặt chỗ (Cancel)**: Kiểm tra hoàn tiền 65% tổng số tiền đã thanh toán cho khách hàng tự hủy hoặc 100% khi quản trị viên hủy do dịch vụ không thể cung cấp. Xác minh việc hoàn tiền vào thẻ đã hết hạn/bị khóa, kiểm tra chống hủy trùng lặp/đồng thời và đảm bảo số dư không bị âm.
8. **Vắng mặt (No-show)**: Quản trị viên (ADMIN) xác nhận khách không đến tại hoặc sau thời điểm hết ân hạn đã lưu, chỉ định rõ ràng chỉ giải phóng phần tồn kho còn có thể bán lại, và chỉ sửa trạng thái khi có đầy đủ toàn bộ tồn kho gốc. Không phát sinh thêm hiệu ứng tài chính.
9. **Độ bao phủ toàn trình**: Hoàn thành độ bao phủ hành trình trên Web/Android/iOS/Admin, việc lưu giữ/xóa/đồng ý dữ liệu, đánh giá tập kiểm thử AI độc lập và các cổng hiệu năng 50 người dùng / thiết bị tham chiếu trước khi nghiệm thu bàn giao.

> **Lưu ý**: Việc build thành công đơn thuần không đủ để thỏa mãn cổng kết quả tính năng cuối cùng. Ghi nhận chính xác mã nguồn đã rà soát, phiên bản fixture/mô hình/thiết bị, các câu lệnh, lỗi phát sinh và các nhiệm vụ còn lại trong `tasks.md`.

---

## 3. Cập Nhật UI Motion (2026-11-21)

Sau khi lấy mã nguồn mới nhất:
1. Chạy `npm ci` trong `apps/mobile` và khởi động lại Metro để nhận thư viện Morphicons mới (tránh giữ cache bundle/module cũ).
2. Từ thư mục gốc chạy `npm run demo:web` hoặc các lệnh demo mobile/tunnel.
3. Kiểm tra icon camera/la bàn biến đổi hình dạng khi cuộn hoặc chạm; nút hỗ trợ chuyển đổi biểu tượng tai nghe ↔ đóng khi mở panel.
4. Viewport nghiêng nhẹ rồi tự động đưa về vị trí trung tính; hệ điều hành bật chế độ reduced-motion sẽ tự động tắt các hiệu ứng chuyển động này.
