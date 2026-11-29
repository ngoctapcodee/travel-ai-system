---
name: "speckit-checklist"
description: "Tạo hoặc bổ sung checklist kiểm tra độ rõ, đủ và nhất quán của yêu cầu cho feature; không phải test ứng dụng."
compatibility: "Yêu cầu dự án Spec Kit có thư mục .specify/"
metadata:
  author: "github-spec-kit"
  source: "templates/commands/checklist.md"
---

# Tạo checklist chất lượng yêu cầu — BA / QC

**Dùng khi:** cần review yêu cầu theo lĩnh vực như API, bảo mật, UX hoặc dữ liệu.
**Kết quả:** `FEATURE_DIR/checklists/<domain>.md`.

## Checklist kiểm tra điều gì?

Đúng: “Spec đã nêu hành vi khi thanh toán thất bại chưa?”
Sai mục đích: “Chạy thanh toán và kiểm tra backend trả 200.” Câu sau là test ứng dụng.

`[x]` trên checklist nghĩa là người review đã chấp nhận chất lượng yêu cầu, không có nghĩa
code đã hoàn tất. Skill này chỉ tạo mục `[ ]`, không tự tick. Agent chỉ hỗ trợ đánh giá
khi người review yêu cầu rõ. `checklists/requirements.md` là checklist tích hợp do specify/
clarify quản lý riêng, không áp dụng ngoại lệ đó cho checklist tùy chỉnh.

## Các bước

1. Chạy `.specify/scripts/bash/check-prerequisites.sh --json --template checklist-template`.
   Đọc `FEATURE_DIR`, `AVAILABLE_DOCS`, `TEMPLATE_CONTENT`; thao tác file bằng đường dẫn tuyệt đối.
2. Đọc constitution nếu có, rồi phần liên quan trong spec/plan/tasks.
3. Chỉ hỏi thông tin ảnh hưởng nội dung checklist mà ngữ cảnh chưa giải đáp. Tối đa 3 câu
   ban đầu và 2 câu tiếp theo nếu còn ít nhất 2 nhóm kịch bản chưa rõ; không quá 5 câu.
   Không hỏi lại thông tin đã có. Khi không thể trao đổi: độ sâu tiêu chuẩn, đối tượng là
   người review nếu liên quan code, nếu không là người viết; chọn 2 trọng tâm liên quan nhất.
4. Dùng template đã resolve, tạo tên ngắn theo lĩnh vực như `api.md` hoặc `security.md`.
   File mới bắt đầu CHK001; file đã có thì nối tiếp ID và chỉ append, không xóa/ghi đè nội dung.
5. Viết câu hỏi về độ đầy đủ, rõ ràng, nhất quán, đo được và coverage của yêu cầu.
   Xem xét luồng chính, thay thế, lỗi, phục hồi, biên, phi chức năng, dependency và giả định.
6. Ít nhất 80% mục phải có tham chiếu truy vết: mục spec hoặc nhãn khoảng trống như `[Gap]`.
   Mục kiểm tra yêu cầu đã có dùng `[Spec §...]`; yêu cầu còn thiếu phải đánh dấu rõ.
   Không đưa kỳ vọng nghiệp vụ chưa được chấp nhận thành quy định mới.
7. Báo đường dẫn, số mục mới, trọng tâm, độ sâu, người sử dụng và giả định đã dùng.

## Ví dụ

- [ ] CHK001 Spec đã quy định cách xử lý hold hết hạn chưa? [Đầy đủ, Spec §FR liên quan]
- [ ] CHK002 Quy tắc phục hồi sau migration lỗi đã được mô tả chưa? [Gap]

Đây là ví dụ cách viết; khi dùng phải thay tham chiếu bằng ID/mục thực tế.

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

## Hook trước và sau bước checklist

Khi thực thi, kiểm tra `.specify/extensions.yml` và các khóa `hooks.before_checklist`,
`hooks.after_checklist` như workflow gốc. File/khóa không có thì bỏ qua. YAML lỗi phải báo lỗi
parse và việc chưa kiểm tra hook, không âm thầm coi như không có. Bỏ hook `enabled: false`;
không tự đánh giá biểu thức `condition`: có condition khác rỗng thì để HookExecutor xử lý.
Hook bắt buộc (`optional: false`) phải được gọi thật và chờ kết quả, không chỉ in lệnh;
giữ marker `EXECUTE_COMMAND:` theo định dạng gốc. Hook tùy chọn chỉ được trình bày để chọn.
Tên command có dấu chấm chuyển sang dấu gạch nối khi gọi theo quy ước gốc. Không báo hoàn
thành trước khi xử lý các hook sau bước. Hook vẫn phải tuân thủ phạm vi/ủy quyền hiện hành.
