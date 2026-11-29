---
name: "speckit-taskstoissues"
description: "Chuyển task hiện có thành GitHub issues theo dependency và tránh trùng; chỉ dùng khi được yêu cầu tạo issues."
compatibility: "Yêu cầu dự án Spec Kit có thư mục .specify/"
metadata:
  author: "github-spec-kit"
  source: "templates/commands/taskstoissues.md"
---

# Chuyển task thành GitHub issues — Dev

**Dùng khi:** người dùng yêu cầu tạo issues từ tasks, không phải khi chỉ muốn đọc/chỉnh tasks.
**Kết quả:** issues trong đúng GitHub repository được xác định bởi remote.

## Các bước

1. Chạy `.specify/scripts/bash/check-prerequisites.sh --json --require-tasks --include-tasks`;
   đọc `FEATURE_DIR`, `AVAILABLE_DOCS`, tasks và constitution nếu có.
2. Chạy `git config --get remote.origin.url`. Chỉ tiếp tục nếu remote là GitHub URL.
   Tuyệt đối không tạo issue trong repository khác remote đó.
3. Trích task ID dạng `T` + ít nhất 3 chữ số. Dùng pattern `\bT\d{3,}\b` để nhận cả T1000
   và tránh nhầm T100 trong T1000 hoặc ST001.
4. Trước khi tạo, dùng GitHub MCP `list_issues` để tìm task đã có issue; không truyền `state`
   để lấy cả open/closed theo tool gốc, đặt `perPage: 100`, phân trang bằng `after`/`endCursor`.
   Nếu tool thực tế có schema khác, kiểm tra schema và bảo đảm vẫn bao phủ open/closed;
   không đoán tên tham số. Dừng khi tất cả ID đã tìm thấy hoặc hết trang.
5. Với task chưa có issue, bỏ checkbox `- [ ]`/marker `[P]`/`[US#]`, tạo title chuẩn
   `T001: <mô tả>` với ID xuất hiện một lần. Giữ thứ tự/dependency và thông tin thực thi phù hợp.
   Bỏ qua task đã có issue và báo rõ; chạy lại không được sinh issue trùng.
6. Nếu không có kết nối/tool GitHub đủ khả năng, báo giới hạn; không tuyên bố đã tạo issue.
   Không dùng yêu cầu Việt hóa hoặc xem task làm quyền tạo nội dung trên GitHub.

## Báo kết quả

Nêu repository đích, link issue đã tạo, task bỏ qua vì trùng và task chưa tạo do lỗi.
Nếu lỗi giữa chừng, lần chạy lại phải đọc issues để loại trùng trước khi tạo tiếp.

## Đọc trước khi thực thi

Đây là hướng dẫn chính bằng tiếng Việt, tổ chức lại từ workflow gốc. Tên lệnh, biến, đường
dẫn, ID và cú pháp kỹ thuật được giữ nguyên. Khi người dùng muốn đọc/cách dùng, giải thích
bằng tiếng Việt. Khi **thực thi skill**, bắt buộc đọc thêm toàn bộ
[bản workflow gốc](references/workflow.en.md) để áp dụng đầy đủ thuật toán, định dạng và hook;
phần hướng dẫn này không bỏ hoặc thay thế các ràng buộc chi tiết trong bản gốc. Đường dẫn
`.specify/...` trong bản tham chiếu vẫn tính từ gốc repository, không từ thư mục references.
Nếu có khác biệt diễn đạt, giữ ràng buộc gốc và tuân thủ chỉ dẫn người dùng/constitution có hiệu lực.

Đầu vào là `$ARGUMENTS`; luôn xét yêu cầu hiện tại và ngữ cảnh đã có. Đây là hướng dẫn cách
thực hiện, không phải lệnh yêu cầu tự chạy workflow khi đang chỉnh sửa tài liệu skill.

## Hook trước và sau bước taskstoissues

Khi thực thi, kiểm tra `.specify/extensions.yml` và các khóa `hooks.before_taskstoissues`,
`hooks.after_taskstoissues` như workflow gốc. File/khóa không có thì bỏ qua. YAML lỗi phải báo lỗi
parse và việc chưa kiểm tra hook, không âm thầm coi như không có. Bỏ hook `enabled: false`;
không tự đánh giá biểu thức `condition`: có condition khác rỗng thì để HookExecutor xử lý.
Hook bắt buộc (`optional: false`) phải được gọi thật và chờ kết quả, không chỉ in lệnh;
giữ marker `EXECUTE_COMMAND:` theo định dạng gốc. Hook tùy chọn chỉ được trình bày để chọn.
Tên command có dấu chấm chuyển sang dấu gạch nối khi gọi theo quy ước gốc. Không báo hoàn
thành trước khi xử lý các hook sau bước. Hook vẫn phải tuân thủ phạm vi/ủy quyền hiện hành.
