# Mô Hình Dữ Liệu — TravelAI 2.0 (Data Model)

Tất cả các bổ sung đều là các bảng JPA/PostgreSQL mang tính mở rộng thêm (additive). ID được tạo từ phía máy chủ. Thời gian được lưu trữ dưới dạng thời điểm tức thời (instants / UTC) và hiển thị theo múi giờ `Asia/Ho_Chi_Minh`. Tham chiếu người dùng trỏ tới bảng người dùng hiện có. Các giá trị số tiền đều là số nguyên **SIMULATED VND** (VND mô phỏng).

---

## Danh Mục Thực Thể & Ràng Buộc Bất Biến (Entities & Invariants)

| Thực Thể (Entity) | Các Trường Dữ Liệu & Ràng Buộc Bất Biến (Invariants) |
| :--- | :--- |
| **AuthSession** | Bản băm token (token digest) là duy nhất, user ID, `issuedAt`, `lastActivityAt`, `expiresAt`, `revoked`. Hạn tuyệt đối 7 ngày và hết hạn sau 24 giờ không hoạt động. Token bearer thô tuyệt đối không được lưu trữ. |
| **SimulatedAccount** | ID, `ownerId`, số dư không âm (`balance >= 0`), đơn vị tiền tệ VND. Duy nhất một tài khoản nguồn có thẩm quyền cho mỗi đặt chỗ. |
| **SimulatedCard** | ID hoàn toàn mô phỏng (synthetic-only), `accountId`, mã xác thực CVV mô phỏng, tháng/năm hết hạn, trạng thái (`status`). Chỉ thẻ `ACTIVE` và chưa hết hạn mới được phép trừ tiền. Việc hoàn tiền không phụ thuộc vào trạng thái thẻ. |
| **BookingOffering** | Loại dịch vụ (`type`), `legacy offeringId`, giờ khởi hành/check-in/check-out, sức chứa / sơ đồ ghế / phòng, giá bán, trạng thái hoạt động, 4 chính sách bắt buộc và phiên bản chính sách. Sức chứa tối đa của phòng (`maxGuests`) là số nguyên dương. Giờ hạn chót (`cutoff hours`) là số nguyên `>= 0`, thời gian ân hạn (`grace minutes`) `>= 0`, thời gian giữ chỗ (`hold minutes`) `>= 1`. |
| **HolidayCalendar** | Năm, phiên bản bất biến, tài liệu tham chiếu nguồn chính thức, người duyệt / thời gian duyệt, danh sách ngày lễ đã phê duyệt. Các phiên bản nháp (draft) không thể dùng để tính giá đặt chỗ. |
| **Booking** | `ownerId`, `offeringId`, các trạng thái `CONFIRMED` / `PENDING` / `CANCELLED` / `NO_SHOW` / `EXPIRED`, lịch trình bất biến hiện tại, số tiền gốc, `sourceAccountId`, tổng số tiền đã thanh toán, phiên bản sửa đổi (`revision`) và các mốc thời gian. Đổi lịch thành công phải bảo tồn số lượng người đi tour / tổng số khách khách sạn. |
| **BookingReview** | Người sở hữu, đặt chỗ / phiên bản, lịch trình mục tiêu và các lựa chọn, bản băm chuẩn (canonical digest), bản chụp chính sách/thời gian/giá, phiên bản lịch ngày lễ đã xem xét, phí / chênh lệch / tổng cộng, thời điểm gửi yêu cầu, thời hạn giữ chỗ và bằng chứng xác nhận rõ ràng của người dùng. |
| **InventoryAllocation** | Đơn đặt chỗ / bản review, phòng/ghế cụ thể hoặc đơn vị số lượng, ngày/giờ bắt đầu dịch vụ, trạng thái `HOLD` / `CONFIRMED` / `RELEASED`, thời điểm cấp / hết hạn và tham chiếu chính sách. Tổng số lượng giữ chỗ + xác nhận (`Held + Confirmed`) không bao giờ được vượt quá sức chứa. Đêm khách sạn tính theo khoảng nửa mở `[checkInDate, checkOutDate)`. |
| **SimulatedTransaction** | Bản ghi đặt chỗ / tài khoản / tham chiếu bất biến, loại giao dịch `CHARGE` / `REFUND` / `FEE`, số tiền chính xác, đơn vị tiền tệ, thời điểm và loại thao tác. Đại diện cho một thao tác logic thành công duy nhất. |
| **BookingHistory** | Tác nhân thực hiện, hành động, thời gian yêu cầu, bản chụp trước/sau, phiên bản lịch/chính sách, các thành phần số tiền, kết quả / lý do. Tuyệt đối không chứa dữ liệu thẻ thật hoặc CVV thô. |
| **BookingOperation** | Khóa duy nhất (caller / action / idempotency key), bản băm yêu cầu chuẩn không bí mật, tham chiếu kết quả đã commit. Yêu cầu giống nhau trả về cùng kết quả; payload xung đột sẽ bị từ chối. |
| **TransactionBarrier** | Khóa hàng đơn lẻ (singleton lock row) được lấy trước bất kỳ sửa đổi nào đối với tồn kho hoặc ngân hàng. Đọc lại toàn bộ bản ghi sau khi nhận được khóa. |

---

## Chuyển Đổi Trạng Thái (State Transitions)

* **`PENDING` (Giữ chỗ) → `CONFIRMED` (Xác nhận)**: Đòi hỏi bản review chính xác rõ ràng, giữ chỗ còn hiệu lực, trừ tiền mô phỏng thành công và phân bổ tồn kho trong cùng một giao dịch nguyên tử. Giữ chỗ hết hạn sẽ giải phóng `HOLD` một lần duy nhất. Trừ tiền thất bại vẫn giữ lượt giữ chỗ cho đến thời điểm hết hạn đã cấp ban đầu.
* **`CONFIRMED` → `CONFIRMED` (Cập nhật sau đổi lịch)**: Đòi hỏi thỏa mãn cả hai hạn chót nghiêm ngặt (strict cutoffs), tồn kho còn trống và thanh toán bổ sung 20% số tiền gốc cộng với các khoản chênh lệch ngày lễ (nếu có). Phân bổ cũ chỉ được thay thế khi giao dịch commit thành công.
* **`CONFIRMED` → `CANCELLED` (Hủy chỗ)**: Hoàn lại 65% tổng số tiền đã thanh toán cho khách hàng đủ điều kiện, hoặc 100% nếu quản trị viên hủy do dịch vụ không thể cung cấp. Ghi nhận phí giữ lại và giải phóng nguyên tử phần tồn kho có thể bán lại.
* **`CONFIRMED` → `NO_SHOW` (Vắng mặt không báo trước)**: Đòi hỏi quản trị viên được ủy quyền xác nhận tại hoặc sau thời điểm kết thúc ân hạn đã lưu. Không phát sinh hiệu ứng tài chính (hoàn tiền hoặc phạt thêm). Quản trị viên chỉ định rõ phần tồn kho còn bán lại được để giải phóng. Việc sửa lỗi no-show chỉ khôi phục về `CONFIRMED` khi có thể tái phân bổ đầy đủ toàn bộ tồn kho gốc ban đầu.

---

## Lưu Giữ & Xóa Bỏ Dữ Liệu (Retention & Deletion)

Quy định FR-014 quản trị việc xóa và ẩn danh tài khoản, nội dung bài viết, tin nhắn, nhận diện AI, đặt chỗ, kiểm toán và bản sao lưu. Tính chất bất biến của sổ cái được áp dụng trong suốt thời gian lưu giữ đã được chấp thuận. Các tham chiếu cá nhân có thể được ẩn danh trong khi vẫn bảo toàn tổng số liệu và liên kết kế toán.
