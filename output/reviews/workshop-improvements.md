# Cải thiện giao diện và kiểm tra SIMULATED

Ngày 21/11/2026. BA/Dev/QC trong lượt này do cùng agent thực hiện; đây là self-review.

| Phản hồi | Thay đổi hoặc kết luận | Bằng chứng và phần còn mở |
| --- | --- | --- |
| Gọi giao diện chuyển động là 360 | Người dùng xác nhận cần hiệu ứng chiều sâu, không phải mô hình. Thêm perspective khi cuộn, chuyển nội dung và hover card, tôn trọng reduced motion. Panorama thật là tính năng riêng. | Không cần tải mô hình 3D; UI cuối chưa xác minh trực tiếp trên thiết bị. |
| Tour thiếu ảnh địa điểm | Ảnh lỗi/thiếu có placeholder; tour dùng ảnh địa điểm nếu tên vị trí khớp chính xác sau chuẩn hóa. Có nhãn minh họa. Không dùng ảnh khách sạn khác. | Test khớp địa điểm không đoán theo tỉnh PASS; chưa xác nhận mọi URL ảnh hiện có. |
| Lịch khách sạn nhập tay | DateField mở lịch tháng, có ngày/tháng, chặn ngày trước min; validation ngày thật và checkout sau checkin. Bỏ ngày trả phòng cũ khi đổi ngày nhận không còn phù hợp. | Test năm nhuận, ngày không tồn tại, qua năm và thứ tự ngày PASS; UI calendar chưa kiểm tra trực tiếp do trình duyệt QA không gửi được request login. |
| Khách sạn không ảnh không đặt được | BookingForm không phụ thuộc ảnh. Giữ placeholder với nội dung rõ vẫn có thể đặt. Dịch vụ thiếu offer/policy vẫn phải được ADMIN cấu hình, không tự tạo chính sách. | QA tạo khách sạn không ảnh có offer/room hợp lệ: review và pay thành công, không sửa dữ liệu thật. |
| Chưa xác thực SIMULATED | Kiểm tra mã sai không debit, mã đúng CONFIRMED, retry cùng key không charge thêm. | Full backend 62/62 PASS; luồng hotel QA qua API PASS; không có thanh toán thật. |
| Thông báo, tin nhắn, cộng đồng | Thông báo có filter unread/count, icon, thời gian và actions gọn; tin nhắn có timestamp, bỏ minWidth gây tràn; form chia sẻ có avatar, mô tả kiểm duyệt, ô nội dung rộng hơn. | Lint/typecheck PASS; kiểm tra bố cục trực quan và native còn mở. |
| Avatar đầu trang không đổi | Thay icon cố định bằng Image lấy trực tiếp từ AuthContext user.avatar, có fallback khi chưa có avatar. | Source trước đây không render avatar; sau sửa đã nối với state updateUser. Chưa kiểm thử chọn ảnh thật trên native. |
| Chọn ngân hàng, nhập STK và mã 3 số | Giữ mã tài khoản SIM-MC-, kiểm tra đúng bank + owner + CVV trước linked. Cấp mới có mã số 000–999 giữ leading zero; mã TEST cũ vẫn tương thích. | Integration tests sai mã/bank/owner, đúng mã PASS. Chỉ tài khoản test được cấp; không nhập số thẻ/CVV thật. |
| Mã hóa dữ liệu ngân hàng | Identifier thẻ mới dùng AES-256-GCM + keyed lookup; CVV mới dùng HMAC gắn record, không lưu mã gốc. Số dư/ID quan hệ vẫn dùng transaction. | Dữ liệu hiện tại chưa đổi. SQL013 và kế hoạch cho 5 thẻ cũ đã soạn; migration test trên một legacy card QA PASS. Chờ phê duyệt trước rollout. |
| Camera mobile và nhận diện văn hóa chưa test | Không đánh dấu xong. Có checklist kiểm thử thiết bị riêng. | NOT RUN: iPhone/Android thật, FPS, latency, accuracy và bộ ảnh văn hóa. |

## Kết quả kiểm tra

- Client: 22/22 test PASS, gồm calendar và matching ảnh; lint/typecheck PASS.
- Backend: 62/62 test PASS trên PostgreSQL tạm; không dùng travel_ai để test.
- QA API: khách sạn không ảnh có lịch bán hợp lệ; sai CVV không trừ tiền; đúng CVV xác nhận;
  trả cùng booking cho retry, tổng charge 1.000.000 SIMULATED VND cho 2 đêm fixture.
- Trình duyệt tự động QA bị timeout login mặc dù API trực tiếp hoạt động; chưa có bằng chứng
  calendar/avatar/bố cục hiển thị đúng. Không gọi đây là UI PASS.
- Không có chuyển đổi ngân hàng lúc startup. Bản SQL riêng được chuẩn bị để review, chưa apply.

## Phê duyệt rollout ngân hàng

Kế hoạch riêng: thêm encrypted_synthetic_id và identifier_lookup, mã hóa 5 identifier cũ,
đặt marker thay plaintext trong cột cũ, xóa bản sao identifier/CVV trong kết quả PROVISION.
Giữ nguyên số dư, chủ sở hữu, booking và lịch sử giao dịch. Giữ verifier mã TEST cũ, không
đoán hoặc đặt lại mã của thẻ cũ. Nếu cần mã 3 chữ số mới, ADMIN cấp thẻ thử nghiệm mới theo
quy tắc hiện tại, không tự thay số dư. Mã CVV chỉ trả một lần, không đưa vào báo cáo.

Trước apply: dừng writer, backup được bảo vệ và kiểm tra restore; giữ đúng khóa gốc.
File SQL có điều kiện chống áp dụng trên row đã đổi. Lỗi phải rollback transaction.
Rollback bằng backup + phiên bản app/schema phù hợp, không xóa cột hoặc tạo khóa mới.
Bộ duyệt tự động đã từ chối phương án tự đổi hàng loạt khi startup vì ảnh hưởng dữ liệu;
phương án tự động đó đã bị loại bỏ, thay bằng kế hoạch riêng chờ duyệt.

Backup database hiện tại đã được tạo dạng mã hóa và kiểm tra parse archive trước khi xin duyệt.
File SQL quyền600 được chuẩn bị trong thư mục travelai-data-sync-private, chưa chạy.
Môi trường QA đã kiểm thử migration legacy riêng: lookup/decrypt/link giữ đúng hành vi cũ.
Phiên này chưa xác nhận camera thật, avatar chọn ảnh thật hoặc visual calendar qua browser;
không đóng các mục đó chỉ vì typecheck/test/API đã PASS.

## Trạng thái mới nhất sau phê duyệt

Người dùng đã duyệt và migration 5 identifier đã hoàn tất. Xem
[biên bản rollout](bank-rollout-20261121.md). Các mô tả “chưa apply/chờ duyệt” ở phần trên
là trạng thái trước rollout; không còn áp dụng cho bước mã hóa legacy. Camera/visual review
vẫn mở. Backup restore và API owner được xác nhận theo biên bản, không suy ra toàn bộ app CONVERGED.
