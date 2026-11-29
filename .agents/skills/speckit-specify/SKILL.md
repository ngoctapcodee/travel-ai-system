---
name: "speckit-specify"
description: "Tạo spec từ yêu cầu tính năng, mô tả người dùng/phạm vi/acceptance và quản lý checklist chất lượng tích hợp."
compatibility: "Yêu cầu dự án Spec Kit có thư mục .specify/"
metadata:
  author: "github-spec-kit"
  source: "templates/commands/specify.md"
---

# Đặc tả yêu cầu — BA

**Dùng khi:** cần viết spec cho một tính năng từ mô tả người dùng.
**Kết quả:** thư mục feature, `spec.md`, `checklists/requirements.md` và con trỏ feature.

## Các bước

1. Đọc `$ARGUMENTS`; nếu không có mô tả tính năng, báo thiếu đầu vào. Mỗi lần chỉ tạo một feature.
   Đặt short-name 2–4 từ rõ nghĩa, giữ thuật ngữ kỹ thuật cần thiết.
2. Nếu hook `before_specify` đã tạo branch, giữ `BRANCH_NAME`, `FEATURE_NUM` để tham chiếu.
   Nếu người dùng chỉ định `GIT_BRANCH_NAME`, truyền nguyên giá trị cho hook.
   Tên branch không quyết định tên thư mục spec; lệnh này luôn tự tạo thư mục/file spec.
3. Dùng `SPECIFY_FEATURE_DIRECTORY` được chỉ định; nếu không, đọc `.specify/init-options.json`:
   `feature_numbering` ưu tiên hơn `branch_numbering` cũ. Với timestamp dùng `YYYYMMDD-HHMMSS`,
   nếu sequential/không đặt thì dùng số `NNN` kế tiếp trong `specs/` và ghép short-name.
   Cảnh báo khi còn dùng `branch_numbering`. Không ghi đè spec của feature khác.
4. Resolve `spec-template` qua cơ chế preset/template đầy đủ, sao chép vào `SPEC_FILE`.
   Ghi đường dẫn feature thực vào `.specify/feature.json` dạng `{"feature_directory": "..."}`
   để các bước sau không phụ thuộc cách đặt tên branch.
5. Đọc constitution và template. Viết WHAT/WHY cho người dùng/nghiệp vụ: actor, outcome,
   scope/non-goals, luồng chính/lỗi/biên, FR kiểm thử được, entity và tiêu chí thành công đo được.
   Không tự đưa HOW, stack hoặc cấu trúc code thành requirement; giữ ràng buộc người dùng/
   constitution đã được chấp nhận. Giữ thứ tự/heading template; mục tùy chọn không áp dụng thì bỏ.
6. Dùng giả định có căn cứ và ghi rõ; tối đa 3 marker `[NEEDS CLARIFICATION: ...]` cho quyết định
   thực sự chặn scope, bảo mật/privacy hoặc UX. Ưu tiên theo ảnh hưởng; không bịa số liệu/ngưỡng
   đã được chấp nhận. Với TravelAI, không tự thay chính sách tiền, retention hoặc quality gate.
7. Tạo/rà soát checklist tích hợp `checklists/requirements.md` theo template: chất lượng nội dung,
   đầy đủ yêu cầu, acceptance, edge case, scope/dependency và readiness. Checklist nằm ngoài spec.
   Đánh giá từng mục, ghi lỗi cụ thể và cập nhật trạng thái thật; đây là ngoại lệ quản lý checklist
   tích hợp, không cho phép tự tick checklist tùy chỉnh của người review.
8. Nếu lỗi ngoài clarification: sửa spec và kiểm tra lại tối đa 3 vòng; còn lỗi thì báo rõ.
   Nếu còn marker: trình bày tối đa 3 câu hỏi cụ thể cùng lựa chọn và tác động, chờ trả lời,
   thay marker bằng quyết định đã chấp nhận rồi kiểm tra lại. Không coi marker biến mất là runtime pass.

## Báo kết quả

Nêu `SPECIFY_FEATURE_DIRECTORY`, `SPEC_FILE`, kết quả checklist, điểm chưa rõ và mức sẵn sàng
cho clarify/plan. Tiêu chí thành công tập trung outcome người dùng và đo được; không dùng
việc chọn framework hoặc tạo file làm bằng chứng tính năng đã hoạt động.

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

## Hook trước và sau bước specify

Khi thực thi, kiểm tra `.specify/extensions.yml` và các khóa `hooks.before_specify`,
`hooks.after_specify` như workflow gốc. File/khóa không có thì bỏ qua. YAML lỗi phải báo lỗi
parse và việc chưa kiểm tra hook, không âm thầm coi như không có. Bỏ hook `enabled: false`;
không tự đánh giá biểu thức `condition`: có condition khác rỗng thì để HookExecutor xử lý.
Hook bắt buộc (`optional: false`) phải được gọi thật và chờ kết quả, không chỉ in lệnh;
giữ marker `EXECUTE_COMMAND:` theo định dạng gốc. Hook tùy chọn chỉ được trình bày để chọn.
Tên command có dấu chấm chuyển sang dấu gạch nối khi gọi theo quy ước gốc. Không báo hoàn
thành trước khi xử lý các hook sau bước. Hook vẫn phải tuân thủ phạm vi/ủy quyền hiện hành.
