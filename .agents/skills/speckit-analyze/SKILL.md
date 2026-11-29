---
name: "speckit-analyze"
description: "Kiểm tra tính nhất quán giữa spec.md, plan.md và tasks.md sau khi đã tạo task; chỉ đọc, không sửa file."
compatibility: "Yêu cầu dự án Spec Kit có thư mục .specify/"
metadata:
  author: "github-spec-kit"
  source: "templates/commands/analyze.md"
---

# Phân tích tính nhất quán — QC

**Dùng khi:** đã có `spec.md`, `plan.md`, `tasks.md` và muốn tìm mâu thuẫn trước triển khai.
**Kết quả:** báo cáo trong chat, không ghi file.

## Các bước

1. Từ gốc repository chạy:
   `.specify/scripts/bash/check-prerequisites.sh --json --require-spec --require-tasks --include-tasks`.
   Đọc `FEATURE_DIR`, `AVAILABLE_DOCS`; nếu thiếu tài liệu bắt buộc, dừng và nêu lệnh cần chạy.
2. Đọc constitution, yêu cầu/tiêu chí thành công/user stories trong spec, kiến trúc trong plan
   và ID, mô tả, dependency, đường dẫn trong tasks. Chỉ tải phần cần thiết.
3. Lập ánh xạ FR/SC/user story → task. Dùng ID hiện có làm khóa; chỉ đưa SC cần công việc
   xây dựng vào coverage, không biến KPI sau ra mắt thành task triển khai.
4. Tìm yêu cầu trùng, từ mơ hồ không đo được, phần còn thiếu, vi phạm constitution,
   yêu cầu không có task, task không có nguồn yêu cầu và thứ tự/thuật ngữ không nhất quán.
5. Phân loại CRITICAL/HIGH/MEDIUM/LOW. Vi phạm MUST của constitution luôn CRITICAL;
   không sửa nhẹ nguyên tắc để hợp thức hóa plan.
6. Trình bày tối đa 50 findings; phần dư được tổng hợp. Mỗi finding có ID ổn định, loại,
   mức độ, file/dòng, vấn đề và đề xuất. Kèm coverage, task không có nguồn, tổng số yêu cầu,
   task, tỷ lệ coverage và số vấn đề theo loại.
7. Nêu bước tiếp theo và đề xuất sửa cụ thể nếu được yêu cầu. Không tự áp dụng sửa đổi
   trong bước analyze; phần sửa tiếp theo cần nằm trong phạm vi người dùng đã cho phép.

## Giới hạn

Không tạo/sửa/xóa bất kỳ file nào. Không bịa mục tài liệu bị thiếu. Đây là phân tích artifact,
không phải bằng chứng ứng dụng chạy đúng. Nếu không có finding, vẫn báo coverage và giới hạn.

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

## Hook trước và sau bước analyze

Khi thực thi, kiểm tra `.specify/extensions.yml` và các khóa `hooks.before_analyze`,
`hooks.after_analyze` như workflow gốc. File/khóa không có thì bỏ qua. YAML lỗi phải báo lỗi
parse và việc chưa kiểm tra hook, không âm thầm coi như không có. Bỏ hook `enabled: false`;
không tự đánh giá biểu thức `condition`: có condition khác rỗng thì để HookExecutor xử lý.
Hook bắt buộc (`optional: false`) phải được gọi thật và chờ kết quả, không chỉ in lệnh;
giữ marker `EXECUTE_COMMAND:` theo định dạng gốc. Hook tùy chọn chỉ được trình bày để chọn.
Tên command có dấu chấm chuyển sang dấu gạch nối khi gọi theo quy ước gốc. Không báo hoàn
thành trước khi xử lý các hook sau bước. Hook vẫn phải tuân thủ phạm vi/ủy quyền hiện hành.
