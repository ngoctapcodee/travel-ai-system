# Storage Contract — TravelAI

Ngày: 2026-11-21. Chủ trì: Dev; review: BA (nghiệp vụ), QC (bằng chứng).
Phạm vi: lưu trữ của feature `001-travelai-cross-platform`, không tạo database mới.
Tuân thủ constitution; tài liệu này không xác nhận migration hoặc acceptance đã chạy.

## Nguồn và trạng thái

- [Spec](../spec.md), [data model](../data-model.md), [plan](../plan.md),
  [booking API](booking-api.md), [quickstart](../quickstart.md).
- Schema gốc: `backend/src/main/resources/db/001_simulated_booking.sql`;
  các script `002`–`011` trong cùng thư mục là thay đổi bổ sung cần review theo dependency.
- Hiện trạng nhóm bảng: [database-hien-tai.md](../../../docs/database-hien-tai.md).
- Transaction: `backend/src/main/java/com/travelai/backend/booking/BookingService.java`.
- Session: `backend/src/main/java/com/travelai/backend/security/SessionService.java`.
- Tin nhắn: `backend/src/main/java/com/travelai/backend/security/MessageEncryption.java`.

Đây là contract yêu cầu kèm bằng chứng source, không phải chứng nhận runtime. SQL gốc có
CHECK/UNIQUE cho một số trường nhưng không khai báo mọi foreign key hay ràng buộc nghiệp vụ.
Dev/QC phải đối chiếu entity, script bổ sung và schema test trước khi khẳng định DB bảo vệ invariant.

## Ownership và nơi lưu

Spring Boot là chủ sở hữu dữ liệu nghiệp vụ trong PostgreSQL qua JPA. Client dùng API và
không kết nối DB trực tiếp. FastAPI phụ trách inference; không tự nhận quyền ghi booking/bank.

| Nhóm | Bảng/biểu diễn | Contract |
| --- | --- | --- |
| Identity | `users`, `auth_sessions`, `password_reset_requests` | Kiểm tra phiên/quyền server-side; lưu digest/verifier thay token/code thô. |
| Catalog | `places`, `hotels`, `tours`, `booking_offerings`, `booking_holiday_calendars` | Giá/chính sách/lịch được backend kiểm tra và snapshot khi review. |
| Booking | `booking_reviews`, `booking_reservations`, `booking_allocations` | Owner từ phiên; revision và hold expiry được kiểm tra trước commit. |
| SIMULATED bank | `simulated_accounts`, `simulated_cards`, `simulated_transactions`, `simulated_payment_attempts` | Tiền nguyên VND, số dư không âm; không lưu thẻ thật/CVV thô. |
| Audit/retry | `booking_operations`, `booking_history`, `booking_barrier` | Retry đúng request trả kết quả cũ; mutation có transaction và lịch sử. |
| Social | `posts`, `comments`, `likes`, `shares`, `follows`, `chat_messages`, `notifications`, `service_ratings` | Áp dụng ownership/moderation, privacy và retention theo spec. |
| Legacy/config | `hotel_bookings`, `tour_bookings`, `system_settings` | Giữ khả năng đọc dữ liệu cũ; migration không tự suy diễn đã thanh toán. |

`definition`, `quote`, `itinerary`, `details` là snapshot/payload dạng text trong SQL gốc;
không coi đó là JSONB hoặc schema đã được DB validate. Thay đổi format phải xác định reader cũ,
version/adapter cần thiết và regression trước khi ghi format mới.

## Transaction và retry

- Mutation tồn chỗ/ngân hàng phải cùng transaction: lấy row lock `booking_barrier(id=1)`,
  đọc lại trạng thái sau lock, validate rồi ghi booking/allocation/ledger/history/operation.
- Không để held + confirmed vượt capacity, debit hai lần, refund hai lần hoặc số dư âm.
- Cùng caller/action/idempotency key và payload phải trả cùng kết quả; payload khác phải bị từ chối.
  Kiểm chứng cách tạo operation ID trong service; SQL gốc dùng primary key `id`, không có
  composite unique constraint tự khai báo cho caller/action/key.
- Hold hết hạn không được charge; thay lịch chỉ release inventory cũ khi commit thành công.
- Lỗi giữa chừng phải rollback mọi ghi liên quan. Lỗi DB không được trả thanh toán thành công.
  Error HTTP cụ thể theo booking API và implementation; không tự đặt mã lỗi mới trong storage.

## Bảo mật và dữ liệu trên thiết bị

`apps/mobile/src/context/auth.tsx` hiện lưu `travelai_token` bằng localStorage trên Web và
Expo SecureStore trên native. Không lưu password/CVV vào client storage. Web localStorage
có rủi ro khi XSS; cần review kiểm soát script và vòng đời token, không coi nó tương đương
SecureStore hoặc coi việc tồn tại source là bằng chứng đã qua security test.

Backend tin nhắn dùng MessageEncryption, khóa từ cấu hình/file riêng ngoài Git. Khi thiếu
khóa, đường encrypt trả service unavailable. Nhánh đọc legacy chưa có marker mã hóa hiện
trả nội dung cũ; không khẳng định toàn bộ lịch sử đã được mã hóa. Migration và backup phải
bảo toàn khả năng giải mã nhưng không ghi khóa/nội dung riêng tư vào log hoặc tài liệu.

## Retention và phục hồi

Áp dụng thời hạn/xóa/ẩn danh của FR-014 trong spec; không tự đặt thời hạn mới ở đây. Ledger
và audit bất biến trong retention được chấp nhận; việc ẩn danh phải giữ tổng tiền và liên kết
cần thiết. QC cần bằng chứng cả dữ liệu active và backup theo FR-014, không chỉ UI xóa thành công.

Trước migration: kiểm tra schema/version, backup được phép và thử restore trên DB test.
Ưu tiên additive, review script và dependency, đối chiếu row count/invariant trước/sau.
Rollback phải có kế hoạch tương thích app/schema và phục hồi dữ liệu; không DROP/TRUNCATE
để đưa test về xanh. Không tự áp dụng migration lên production.

Cấu hình hiện có `spring.jpa.hibernate.ddl-auto=update`, `spring.sql.init.mode=never` trong
`application.properties`: sự hiện diện của SQL không chứng minh đã apply, và Hibernate update
không thay thế quy trình migration có review/rollback. Mỗi môi trường phải ghi schema thực tế.

## QC acceptance cần thực thi

1. Chạy unit/transaction tests với fixture tổng hợp và PostgreSQL cô lập theo quickstart.
2. Hai request tranh chỗ cuối: tối đa một booking thành công; request lỗi không debit.
3. Retry payment/cancel: một hiệu ứng tài chính; payload khác cùng key bị từ chối.
4. Lỗi giữa debit và ghi booking: rollback; hold expiry không tạo ledger mới.
5. Caller khác không đọc/sửa dữ liệu private; session/code/token thô không xuất hiện trong DB/log.
6. Kiểm tra đọc legacy, migration/restore, dữ liệu tin nhắn cũ và retention theo FR-014.
7. Ghi source state, schema, lệnh, actual/expected và PASS/FAIL/BLOCKED/NOT RUN vào task/evidence.

Trạng thái khi thêm tài liệu: các acceptance trên **NOT RUN** trong thay đổi chỉ tài liệu này.
Các gate delivery đang mở được giữ nguyên; không tuyên bố CONVERGED.

## Bản sửa ngân hàng chờ rollout ngày 2026-11-21

Thẻ cấp mới có encrypted_synthetic_id (AES-256-GCM), identifier_lookup (HMAC) và cvv_hash
(HMAC gắn card ID). Cột synthetic_id cũ giữ marker SIM-MC-ENC- thay vì plaintext với record mới.
CVV mới gồm 3 chữ số, không lưu thô hoặc trong kết quả PROVISION idempotency. Có đường đọc
legacy cho thẻ chưa chuyển đổi. Bank name, số dư và khóa quan hệ không được mã hóa bằng cơ chế này.
SQL013 chỉ là draft schema; kế hoạch cho 5 record hiện có chưa áp dụng. Không tuyên bố toàn
bảng đã mã hóa. Khóa gốc phải được bảo toàn; backup/restore và duyệt trước chuyển đổi dữ liệu.

## Rollout xác nhận ngày 2026-11-21

Đã được người dùng duyệt và chuyển đổi 5 identifier legacy. Cột cũ giữ marker SIM-MC-ENC-
để thỏa CHECK cũ; backend không chấp nhận marker làm số tài khoản. Owner API tiếp tục trả
số gốc sau giải mã. Mã cũ/số dư/booking không đổi; kết quả kiểm tra và backup/restore tại
output/reviews/bank-rollout-20261121.md (từ gốc repository). Camera và các gate UI còn mở.
