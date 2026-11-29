# API đặt chỗ và ngân hàng mô phỏng

## Tài liệu này dùng để làm gì?

Đây là hợp đồng giao tiếp giữa ứng dụng và backend cho việc đặt tour/phòng, thanh toán
mô phỏng, hủy hoặc đổi lịch. BA đối chiếu quy tắc nghiệp vụ; Dev triển khai client/backend
thống nhất; QC dùng làm cơ sở viết test. Tài liệu mô tả hành vi yêu cầu, không xác nhận
mọi endpoint đã được kiểm thử thành công trên source hiện tại.

Mỗi dòng dưới đây gồm phương thức HTTP, đường dẫn API và hành vi cần bảo đảm. `GET` để đọc;
`POST` để gửi yêu cầu tạo hoặc thay đổi. `{id}` là ID của bản ghi cần thao tác.

## Quy tắc chung

Endpoint được bảo vệ yêu cầu header `Authorization: Bearer <opaque-session>` — token phiên
không chứa thông tin mà client được phép tự suy diễn thành quyền. Thao tác thay đổi dùng
`Idempotency-Key`: khi gửi lại cùng yêu cầu, backend không được lặp hiệu ứng như trừ tiền.
Danh tính chủ sở hữu lấy từ phiên trên server, không tin ID người dùng do client tự gửi.

Chỉ `ADMIN` được thay danh mục/chính sách/lịch lễ, hủy vì dịch vụ không thể cung cấp và xử lý
khách không đến (`no-show`). Tiền tệ và mọi phản hồi số tiền đều là **SIMULATED VND**.

## Danh sách API

| Phương thức / đường dẫn | Hành vi yêu cầu |
| --- | --- |
| POST /api/auth/register, /login | Giữ cấu trúc phản hồi người dùng hiện có; thêm token phiên khi đăng nhập hợp lệ. Đăng ký không được tự chọn vai trò. |
| POST /api/auth/logout | Thu hồi phiên bearer hiện tại. |
| GET /api/booking/offers | Công khai các dịch vụ đang hoạt động và đã cấu hình, kèm tóm tắt tồn chỗ không chứa dữ liệu cá nhân. |
| POST /api/booking/offers | ADMIN tạo/cập nhật lịch khởi hành, phòng vật lý và đủ bốn chính sách. |
| POST /api/booking/calendars | ADMIN công bố lịch lễ đã phê duyệt gồm năm, phiên bản, tập ngày và nguồn chính thức. |
| POST /api/booking/bank/accounts | ADMIN cấp tài khoản/thẻ tổng hợp cho người dùng fixture. Không chấp nhận số thẻ thật tùy ý. |
| GET /api/booking/bank | Đọc số dư, thẻ mô phỏng của chính mình và lịch sử bất biến. |
| POST /api/booking/reviews | Kiểm tra báo giá, lựa chọn, hạn chót; tạo lượt giữ chỗ có thời hạn và bản xem lại chính xác để thanh toán. Body gồm dịch vụ, lịch trình, lựa chọn, phân bổ khách; khi đổi lịch có thêm booking/revision hiện tại. |
| POST /api/booking/reviews/{id}/pay | Xác nhận rõ digest của bản xem lại, thẻ/CVV mô phỏng trong danh sách cho phép và Idempotency-Key. Trừ tiền thành công trong một giao dịch nguyên tử sẽ xác nhận hoặc thay thế đặt chỗ. |
| GET /api/booking/bookings | Đọc đặt chỗ của chính mình; ADMIN được xem toàn bộ trong phạm vi được cấp quyền. |
| GET /api/booking/bookings/{id}/history | Đọc lịch sử của đặt chỗ thuộc sở hữu hoặc được phép truy cập. |
| POST /api/booking/bookings/{id}/cancel | Chủ sở hữu hủy khi đủ điều kiện, hoặc ADMIN hủy với lý do dịch vụ không thể cung cấp. Hoàn tiền theo tổng đã thanh toán về tài khoản nguồn. |
| POST /api/booking/bookings/{id}/no-show | ADMIN ghi nhận khách không đến tại/sau khi hết thời gian ân hạn đã lưu, chọn rõ phần tồn chỗ được phép bán lại. |
| POST /api/booking/bookings/{id}/correct-no-show | ADMIN sửa trạng thái no-show khi khôi phục đủ tồn chỗ gốc; nếu không đủ thì trả xung đột và không gây hiệu ứng thay đổi. |

## Nội dung bản xem lại trước thanh toán

Phản hồi review phải có thời gian gốc/đề xuất chính xác; người đi/số khách giữ nguyên;
ID phòng/ghế và cách phân bổ; thành phần giá từng đêm; phân loại ngày lễ và phiên bản lịch;
số tiền gốc; phí 20%; chênh lệch ngày lễ/khoản cộng thêm; tổng tiền; snapshot bốn chính sách;
tài khoản nguồn; thời điểm hết hạn được cấp và digest.

`Digest` là giá trị ràng buộc nội dung bản xem lại để backend xác nhận người dùng đang đồng ý
đúng báo giá đó. `Revision` là phiên bản đặt chỗ nhằm phát hiện dữ liệu đã thay đổi.
Giá trị thẻ/CVV trong request không được đưa vào lịch sử hoặc payload idempotency được lưu.

## Lỗi và gửi lại yêu cầu

Phản hồi lỗi dùng `message`, `code` và có thể thêm `fields`.

| HTTP | Ý nghĩa |
| --- | --- |
| 400 | Dữ liệu hoặc điều kiện đầu vào không hợp lệ. |
| 401 | Thiếu phiên hoặc phiên hết hạn. |
| 403 | Không đủ vai trò hoặc quyền sở hữu. |
| 404 | Không có bản ghi khả dụng. |
| 409 | Bản xem lại đã cũ, tồn chỗ thay đổi, hết hạn hoặc xung đột idempotency. |

Thanh toán thất bại đã xác định phải không trừ tiền và giữ lượt giữ chỗ còn hợp lệ đến
đúng thời điểm hết hạn ban đầu. Nếu chưa biết kết quả (ví dụ mất kết nối), gửi lại **cùng key**
để lấy kết quả đã commit; không tự đổi key rồi thanh toán lần nữa.

## Tương thích dữ liệu và API cũ

`/api/tour-bookings` và `/api/hotel-bookings` tiếp tục làm adapter, giữ các trường phản hồi cũ.
Không được dùng approve khi chưa thanh toán hoặc sửa ngày/số lượng không kiểm tra để vượt
quy trình đặt chỗ chuẩn. Lỗi xung đột migration phải chỉ ra endpoint review mới.
Các bản ghi cũ vẫn phải đọc được.

## Mã kiểm tra SIMULATED ngày 2026-11-21

Thẻ cấp mới trả testCvv 3 chữ số đúng một lần. Link gửi bankName, accountNumber dạng SIM-MC-…
và testCvv dạng string để giữ số 0 đầu. Backend phải đối chiếu ngân hàng, identifier, owner,
verifier và tình trạng thẻ trước LINKED; sai bất kỳ điều kiện nào không được linked. Mã TEST-…
legacy vẫn được hỗ trợ; không tự đặt lại mã cũ. Thay đổi source đã test trên QA riêng, chưa rollout
schema/data migration vào database hiện tại. Không nhận thông tin thẻ hoặc CVV thật.

## Rollout xác nhận ngày 2026-11-21

Đã được người dùng duyệt và chuyển đổi 5 identifier legacy. Cột cũ giữ marker SIM-MC-ENC-
để thỏa CHECK cũ; backend không chấp nhận marker làm số tài khoản. Owner API tiếp tục trả
số gốc sau giải mã. Mã cũ/số dư/booking không đổi; kết quả kiểm tra và backup/restore tại
output/reviews/bank-rollout-20261121.md (từ gốc repository). Camera và các gate UI còn mở.
