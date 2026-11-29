# Danh sách bug

Chủ trì: QC; Dev xử lý, BA làm rõ nếu khác biệt yêu cầu. Ngày: 2026-11-21.

Đã bổ sung BUG-001 từ lần kiểm tra đăng nhập ngày 2026-11-21. Các ca test khởi đầu
khác vẫn giữ trạng thái đã ghi; template không phải một bug thực tế.

| Bug ID | Requirement / test case | Mức độ | Trạng thái | Bằng chứng |
| --- | --- | --- | --- | --- |
| [BUG-001](BUG-001.md) | FR-001 / TC-061, TC-062 | Low | CLOSED | Retest form login và profile; xem bug |
| [BUG-002](BUG-002.md) | FR-001, FR-017 / TC-063–TC-065 | High | FIXED chờ retest iPhone | Test tự động và smoke LAN đạt |

Khi có lỗi tái hiện được, sao chép [mẫu bug](BUG-template.md) thành `BUG-001.md`, tăng số
không trùng và thêm vào bảng. Tên trạng thái: OPEN → IN PROGRESS → FIXED → RETEST → CLOSED;
REOPENED khi retest còn lỗi; REJECTED/DEFERRED phải ghi lý do và người quyết định.

Mức độ tác động: Critical (chặn cốt lõi/mất dữ liệu hoặc vi phạm quyền nghiêm trọng), High,
Medium, Low. Priority xử lý ghi riêng theo quyết định thực tế, không đồng nhất với severity.
Chỉ CLOSED sau retest và regression cần thiết có bằng chứng trên source đã sửa.
Không đưa token, mật khẩu, CVV, ảnh/nội dung riêng tư vào bằng chứng.

Lưu ý: 404 ở `/` hoặc `/favicon.ico` của backend không tự chứng minh bug của giao diện;
đối chiếu endpoint/giao diện có yêu cầu trong spec trước khi lập bug.
