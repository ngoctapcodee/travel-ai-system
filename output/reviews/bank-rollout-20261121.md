# Chuyển đổi số tài khoản SIMULATED ngày 21 tháng 11 năm 2026

## Phê duyệt và phạm vi

Người dùng đã duyệt bằng câu “chuyển đổi đi” sau khi nhận kế hoạch cho 5 tài khoản.
Đã áp dụng thủ công trên database local travel_ai. Không có routine tự chuyển đổi khi startup.

## Kết quả

- 5/5 identifier cũ đã mã hóa AES-256-GCM với AAD gắn card ID.
- identifier_lookup là HMAC; cột synthetic_id cũ giữ marker SIM-MC-ENC- + record ID,
  tương thích CHECK bắt buộc prefix SIM-MC- của database cũ.
- Marker nội bộ bị từ chối khi dùng làm số tài khoản trong API; client vẫn nhận identifier
  gốc sau khi backend giải mã và kiểm tra quyền.
- Giữ nguyên chủ sở hữu, số dư, trạng thái, hạn thẻ và verifier mã cũ. Mã TEST cũ không bị
  đổi sang mã 3 số hoặc reset. Thẻ cấp mới dùng mã 3 số và verifier HMAC, không lưu mã thô.
- Bỏ cardId/testCvv khỏi bản sao kết quả PROVISION trong booking_operations.
- Transaction kiểm tra bất biến trước COMMIT cho tài khoản/số dư, ledger, booking,
  allocations, history, reviews, users, chat và các trường thẻ ngoài biểu diễn identifier.
- Đối chiếu sau COMMIT: giải mã 5/5 đúng dữ liệu trước đó, keyed lookup đúng; lập kế hoạch
  lại có 0 record cần chuyển đổi, không mã hóa chồng marker.

## Sao lưu và kiểm tra

Backup mã hóa trước chuyển đổi: /home/ngoc49/WorkSpace/travelai-data-sync-private/bank-rollout-20261121/travelai-before-migration-20261121T135958Z-b7adab0f.dump.gpg

Đã phục hồi backup vào PostgreSQL tạm riêng: đủ 5 record thẻ giống hệt trước chuyển đổi,
số dư khớp và khóa gốc giải mã được 11 tin nhắn. Môi trường restore thử đã được dọn.
Không restore đè lên travel_ai trong lượt này.

Bản v1 gặp CHECK prefix cũ và tự rollback toàn bộ. Bản v2 giữ nguyên CHECK, đổi marker cho
phù hợp; không bỏ hoặc làm yếu ràng buộc. Đã thêm regression constraint và từ chối marker.

- Toàn bộ backend: 62/62 PASS sau đổi marker.
- Bộ ngân hàng/giao dịch + crypto chạy thêm với CHECK legacy: 31/31 PASS; là tập con,
  không cộng thành 93 test khác nhau.
- API database sau chuyển đổi: 4 USER demo đăng nhập, thấy đúng identifier cũ/số dư và
  đọc booking; ADMIN đăng nhập và đọc danh sách offer thành công. Phiên kiểm thử đã logout.
- Backend chạy validate schema; Web đã chạy lại bằng demo:web, nhận IP LAN hiện tại.

## Giới hạn và vận hành

Số dư, khóa liên kết và bank name không được mã hóa bởi cơ chế này. Đây là mã hóa identifier
nhạy cảm, không phải tuyên bố toàn bộ bảng/database đã mã hóa.
Giữ nguyên backend/.secrets/message.key hoặc khóa ngân hàng được cấu hình tương ứng.
Không chạy backend cũ đọc database mới; rollback cần phối hợp backup/schema/app và khóa gốc.
Không tạo khóa mới thay khóa hiện có. Mật khẩu đăng nhập người dùng không đổi.
Camera/văn hóa native và visual review chưa đạt trước đó vẫn còn mở, không liên quan tới
việc xác nhận migration hoàn thành.
