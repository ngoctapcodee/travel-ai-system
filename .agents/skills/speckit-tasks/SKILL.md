---
name: "speckit-tasks"
description: "Chia spec và thiết kế thành tasks.md theo user story và thứ tự phụ thuộc, kèm đường dẫn và tiêu chí kiểm chứng."
compatibility: "Yêu cầu dự án Spec Kit có thư mục .specify/"
metadata:
  author: "github-spec-kit"
  source: "templates/commands/tasks.md"
---

# Chia việc triển khai — Dev

**Dùng khi:** đã có spec/plan và cần danh sách việc có thể thực hiện.
**Kết quả:** `FEATURE_DIR/tasks.md` theo template đã resolve.

## Các bước

1. Chạy `.specify/scripts/bash/setup-tasks.sh --json`; đọc `FEATURE_DIR`, `AVAILABLE_DOCS`,
   `TASKS_TEMPLATE_CONTENT`, `TASKS_TEMPLATE`. Nếu script cũ không có template content,
   đọc file `TASKS_TEMPLATE`. Đường dẫn thao tác phải tuyệt đối.
2. Đọc spec (user story/ưu tiên), plan (stack/cấu trúc), constitution và artifact có sẵn:
   data-model, contracts, research, quickstart. Không bịa nội dung tài liệu chưa có.
3. Nhóm task theo user story để triển khai/kiểm thử từng phần độc lập. Ánh xạ entity,
   service, UI/API và contract về story tương ứng; giữ dependency giữa các story.
4. Tạo phase: Setup → Foundational (phải xong trước story) → từng story theo P1/P2/P3 →
   Polish và phần dùng chung. Trong story: test → model → service → endpoint → integration.
   Bản gốc coi test tùy yêu cầu; tại TravelAI constitution bắt buộc test-first, vì vậy phải
   tạo task test phù hợp trước task hành vi, không dùng mặc định tùy chọn để bỏ test.
5. Mỗi task có hành động cụ thể, đường dẫn chính xác, requirement/story nguồn và tiêu chí
   hoàn thành. Ràng buộc trường trong data-model phải được trích nguyên văn vào mô tả task
   (max length, nullable, enum, validation), không để Dev tùy quyết khi triển khai.
6. Ghi dependency graph, ví dụ công việc có thể song song cho từng story, tiêu chí test độc lập
   và chiến lược giao từng phần/MVP. Đây là lập task; `[P]` không tự cho phép tạo subagent.
7. Kiểm tra coverage từng story và định dạng toàn bộ task trước khi báo hoàn thành.

## Định dạng bắt buộc

```text
- [ ] T001 Hành động và đường dẫn file
- [ ] T012 [P] [US1] Hành động và đường dẫn file
```

ID T001/T002/... tăng theo thứ tự thực thi. Chỉ dùng `[P]` khi task độc lập, khác file và không
phụ thuộc task chưa xong. Task trong phase story phải có `[US1]`/`[US2]` tương ứng; Setup,
Foundational và Polish không có nhãn story. Tạo mới dùng `[ ]`, không tự coi task đã xong.

## Báo kết quả

Nêu đường dẫn tasks, tổng số và số task mỗi story, cơ hội song song, tiêu chí test độc lập,
phạm vi MVP đề nghị và kết quả kiểm tra định dạng. Không tự bắt đầu implementation.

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

## Hook trước và sau bước tasks

Khi thực thi, kiểm tra `.specify/extensions.yml` và các khóa `hooks.before_tasks`,
`hooks.after_tasks` như workflow gốc. File/khóa không có thì bỏ qua. YAML lỗi phải báo lỗi
parse và việc chưa kiểm tra hook, không âm thầm coi như không có. Bỏ hook `enabled: false`;
không tự đánh giá biểu thức `condition`: có condition khác rỗng thì để HookExecutor xử lý.
Hook bắt buộc (`optional: false`) phải được gọi thật và chờ kết quả, không chỉ in lệnh;
giữ marker `EXECUTE_COMMAND:` theo định dạng gốc. Hook tùy chọn chỉ được trình bày để chọn.
Tên command có dấu chấm chuyển sang dấu gạch nối khi gọi theo quy ước gốc. Không báo hoàn
thành trước khi xử lý các hook sau bước. Hook vẫn phải tuân thủ phạm vi/ủy quyền hiện hành.
