# Kế Hoạch Triển Khai — TravelAI 2.0 (Implementation Plan)

Nhánh: `001-travelai-cross-platform` | Đặc tả được chấp thuận: `spec.md` | Ngày cập nhật: 2026-11-22

---

## Tóm Tắt (Summary)

Mở rộng tăng dần ứng dụng React web/Admin, Expo mobile và Spring Boot/FastAPI. Đầu tiên, thiết lập các kiểm tra thực thi được trên mobile, sau đó là quy trình đặt chỗ có xác thực với ngân hàng mô phỏng (synthetic banking), bản xem lại có thẩm quyền (authoritative review), giữ chỗ tồn kho có thời hạn (expiring inventory holds), đổi lịch trình (rescheduling), hủy chỗ (cancellation) và xử lý vắng mặt (no-show). Bảo toàn các bản ghi cũ và tính tương thích của các route thông qua các adapter tường minh. Toàn bộ các yêu cầu từ FR-001 đến FR-030 tiếp tục được theo dõi trong `tasks.md`.

---

## Bối Cảnh Kỹ Thuật (Technical Context)

Java 25 với Spring Boot 3.5.14, Spring Data JPA và PostgreSQL đóng vai trò là ranh giới nghiệp vụ chính. Java trên máy host là 27. Client sử dụng phiên bản React/Vite hiện có và Expo SDK 58 / React Native 0.88. Giá trị tiền tệ sử dụng số nguyên VND và tỷ lệ phần trăm làm tròn nửa lên (BigDecimal half-up). Các quy tắc thời gian sử dụng `Clock` được inject và múi giờ `Asia/Ho_Chi_Minh`. Các thư viện phụ thuộc JUnit/Mockito hiện có và một cụm PostgreSQL tạm thời cô lập cung cấp khả năng kiểm thử đơn vị và giao dịch ngoại tuyến (offline-capable). Kiểm thử chính sách client sử dụng trình chạy test tích hợp của Node.js ở các phần portable. Cấu hình ESLint tương thích với Expo được cài đặt thông qua `expo install`.

Cổng kiểm thử hiệu năng 50 người dùng / 10 phút và cổng thiết bị tham chiếu AI đã được phê duyệt vẫn là các nhiệm vụ bàn giao. Không sử dụng kết nối production cho các bài kiểm thử phát triển. Việc triển khai thực tế và truyền dữ liệu cá nhân ra bên ngoài đòi hỏi phạm vi phê duyệt riêng biệt.

---

## Kiểm Tra Tuân Thủ Hiến Chương (Constitution Check)

| Nguyên Tắc | Thiết Kế và Xác Minh |
| :--- | :--- |
| **I. Test-First & Chất lượng** | Các bài test chính sách/giao dịch đi trước hành vi; ghi nhận bằng chứng thực thi cho từng nhiệm vụ. |
| **II. Bảo mật & Riêng tư** | Phiên máy chủ bảo mật (opaque server sessions), băm mật khẩu PBKDF2/BCrypt, kiểm tra quyền sở hữu/vai trò, định danh ngân hàng hoàn toàn mô phỏng và database test cô lập. |
| **III. Chất lượng đặc tả** | Các mã định danh FR/US ổn định ánh xạ trực tiếp tới contracts, tasks và tests. |
| **IV. Bắt buộc làm rõ** | Các quyết định Q1–Q3 đã được chấp thuận chi phối hành vi hệ thống. Cấu hình cung cấp giá trị phê duyệt cho từng dịch vụ. |
| **V. Đánh giá kế hoạch** | Các quyết định đặc tả được chấp thuận, thiết kế được rà soát trước khi triển khai. |
| **VI. Phụ thuộc nhiệm vụ** | Các mã định danh phụ thuộc tuần tự và tiêu chí hoàn thành rõ ràng cho từng nhiệm vụ. |
| **VII. Phân tích chéo** | Đối chiếu chéo giữa đặc tả, kế hoạch, thực thể, hợp đồng, danh sách nhiệm vụ và checklist. |
| **VIII. Triển khai kiểm soát** | Bảo toàn công việc cục bộ. Người dùng đã phê duyệt đề xuất triển khai 6 bước sau khi xem xét cổng 21/23 đã biết. Điều này ủy quyền triển khai cần thiết để thu thập bằng chứng bàn giao trong khi hai checkbox kết quả vẫn mở. |
| **IX. Vòng lặp hội tụ** | Kết quả runtime / mô hình / thiết bị tiếp tục được yêu cầu để đạt trạng thái hội tụ (CONVERGED). |
| **X. Kiến trúc đa nền tảng** | Tái sử dụng Spring Boot/JPA/PostgreSQL, các controller hiện có, client React và Expo Router. |
| **XI. Quản trị từng bước** | Sự ủy quyền là sự đồng ý cuối cùng của người dùng đối với đề xuất 6 bước cụ thể. Không được suy diễn việc hoàn thành bàn giao chỉ từ sự ủy quyền. |

Ủy quyền cổng có phạm vi bao gồm lập kế hoạch cục bộ, sửa lỗi mã nguồn và kiểm thử có kiểm soát. Nhiệm vụ này là chủ sở hữu. Nó hết hạn khi hoàn thành hoặc khi có hạn chế mới từ người dùng. Biện pháp khắc phục bắt buộc là cung cấp bằng chứng bàn giao đạt trước khi đánh dấu hoàn thành các cổng còn lại. Các bản ghi hiện có tiếp tục đọc được và bất kỳ sửa đổi không tương thích/không an toàn nào sẽ trả về xung đột có thể hành động được cho đến khi được di chuyển xong.

---

## Cấu Trúc Dự Án (Project Structure)

Tài liệu sử dụng `plan.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md` và `tasks.md` trong thư mục tính năng này.

Phần bổ sung backend nằm dưới `backend/src/main/java/com/travelai/backend/{booking,security}`. Các controller/entity/repository hiện có được giữ nguyên. Test fixture nằm trong `backend/src/test` và `scripts/test-backend.sh`. Mã chính sách/API client portable dùng chung nằm trong `shared/`. Quá trình di chuyển hợp nhất đã được phê duyệt gộp cả hai client Vite cũ vào `apps/mobile/src/services` và `apps/mobile/src/components/admin`. Mobile giữ các route trong `src/app` và các component trong `src/components`.

---

## Thiết Kế Giao Dịch (Transaction Design)

Các bảng chuẩn hóa lưu trữ tài khoản/thẻ mô phỏng, chính sách dịch vụ, phòng/chuyến đi vật lý, đặt chỗ, phân bổ tồn kho, sổ cái/lịch sử bất biến, bản xem lại (reviews) và các thao tác idempotent. Một hàng rào giao dịch (transaction barrier row) tuần tự hóa các sửa đổi tồn kho/ngân hàng ban đầu. Đó là khóa hàng database (row lock) được chia sẻ bởi tất cả các instance, với mọi trạng thái được đọc lại sau khi nhận được khóa. Nó giúp việc phân bổ đơn vị cuối cùng, trừ số dư, hoàn tiền khi hủy và thử lại trở nên nguyên tử mà không cần khóa phân tán. Mức độ chi tiết ban đầu thận trọng này phải vượt qua cổng tải đã được chấp nhận. Khóa chi tiết hơn sau này đòi hỏi các bài kiểm tra bất biến tương đương.

Bản chụp review (review snapshots) ràng buộc số tiền, lịch trình, các lựa chọn và các chính sách hạn chót/hủy/vắng mặt/giờ bất biến. Lịch ngày lễ được xác thực lại ngay trước khi thực hiện thanh toán. Một thay đổi về phân loại/số tiền đòi hỏi một bản review mới rõ ràng. Khóa Idempotency ràng buộc bên gọi / hành động / đặt chỗ và một bản tóm tắt (digest) yêu cầu chuẩn không bí mật. Đầu vào thẻ thô và CVV bị loại trừ khỏi payload lưu trữ. Chỉ các định danh tổng hợp nằm trong danh sách trắng mới được chấp nhận.

---

## Tính Tương Thích & Chuyển Đổi Dữ Liệu (Compatibility and Migration)

Các bảng chuẩn hóa mới mang tính bổ sung (additive). Các thực thể đặt chỗ cũ chỉ nhận tham chiếu đặt chỗ chuẩn khi cần thiết. Các trường hiển thị và ID hiện có được giữ nguyên. Các adapter đọc bảo tồn lịch sử. Các endpoint tạo/cập nhật cũ yêu cầu ý định thanh toán đã được xem xét hoặc trả về xung đột di chuyển cụ thể thay vì tự ý tạo ra trạng thái đã thanh toán. Chức năng phê duyệt cũ không thể xác nhận các đặt chỗ chưa thanh toán. Việc tạo schema kiểm thử là dùng một lần (disposable). Các thay đổi schema trên production đòi hỏi quy trình di chuyển SQL bổ sung được xem xét và quy trình rollback, tuyệt đối không thiết lập lại phá hủy.

---

## Thứ Tự Xác Minh (Validation Order)

Chạy typecheck/lint mobile, kiểm thử chính sách thuần túy, kiểm thử service/đồng thời trên PostgreSQL cô lập, kiểm thử phân quyền và thử lại API, build web/Admin và hành trình người dùng client. Hoàn thành các nhiệm vụ đánh giá native/thiết bị và AI chỉ với các fixture và thiết bị đã được phê duyệt. Ghi nhận chính xác các kiểm tra thất bại/chưa sẵn sàng và các nhiệm vụ còn mở.

---

## Theo Dõi Độ Phức Tạp (Complexity Tracking)

Hàng rào giao dịch là một lựa chọn ưu tiên tính đúng đắn rõ ràng cho lần bàn giao ban đầu. Lưu trữ database, tích hợp API và kiểm thử đồng thời là bắt buộc. Mô phỏng trong bộ nhớ không thể xác lập tính đúng đắn của giao dịch production.

---

## Các Bổ Sung & Cải Tiến Đã Ghi Nhận

1. **Hợp nhất Universal Client (2026-11-06)**: Chuyển toàn bộ tính năng Web sang ứng dụng dùng chung Expo Web/Android/iOS và loại bỏ mã không liên quan. `apps/mobile` hiện là client duy nhất cho cả người dùng và quản trị.
2. **Vai trò Agent & Hợp đồng lưu trữ (2026-11-21)**: Phân định trách nhiệm BA, Dev và QC. Hợp đồng lưu trữ ghi lại ranh giới lưu trữ, tính bất biến của giao dịch/thử lại, chuyển đổi/khôi phục dữ liệu.
3. **Cải tiến UI & Bảo mật ngân hàng (2026-11-21)**: `BankDataCipher` sử dụng AES-GCM với AAD gắn card ID; HMAC phân tách domain để tra cứu và xác thực mã 3 số verifier.
4. **Cải tiến chuyển động FR-017 (2026-11-21)**: Sử dụng Reanimated cho perspective/scroll/entry, gesture kéo ngang hero có ngưỡng chống chiếm cuộn dọc. Tích hợp Morphicons cho icon biến đổi.
5. **Hiệu ứng Heart Reaction FR-010/017 (2026-11-22)**: Reanimated worklet `heartReactionFrame` tạo hiệu ứng nảy tim mượt mà và tự động vô hiệu hóa chuyển động khi bật chế độ reduced-motion.
