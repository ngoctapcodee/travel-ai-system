---
name: "speckit-plan"
description: "Lập kế hoạch kỹ thuật từ spec, tạo research, data-model, contracts và quickstart; không triển khai code ứng dụng."
compatibility: "Yêu cầu dự án Spec Kit có thư mục .specify/"
metadata:
  author: "github-spec-kit"
  source: "templates/commands/plan.md"
---

# Lập kế hoạch kỹ thuật — Dev

**Dùng khi:** spec đã rõ và cần quyết định cách xây dựng.
**Kết quả:** `plan.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`.

## Các bước

1. Chạy `.specify/scripts/bash/setup-plan.sh --json` từ gốc repository;
   đọc `FEATURE_SPEC`, `IMPL_PLAN`, `FEATURE_DIR`, `BRANCH` và template plan đã được sao chép.
2. Đọc spec và constitution; điền Technical Context, đánh dấu `NEEDS CLARIFICATION` nếu chưa rõ.
   Điền Constitution Check và đánh giá gate trước thiết kế; vi phạm chưa có ngoại lệ hợp lệ thì dừng.
3. Phase 0 — nghiên cứu điểm chưa rõ, dependency và cách tích hợp; nếu thực sự cần và được
   phép thì dùng agent nghiên cứu. Ghi `research.md` theo Quyết định / Lý do / Lựa chọn đã cân nhắc.
   Không để điểm làm rõ đang chặn thiết kế bị bỏ qua.
4. Phase 1 — chỉ bắt đầu khi research đầy đủ:
   - `data-model.md`: entity, trường, quan hệ, validation và chuyển trạng thái từ requirement.
   - `contracts/`: giao diện phù hợp với dự án, gồm API/storage khi liên quan; nêu request,
     response, lỗi, quyền, tương thích và invariant. Chỉ bỏ qua contract khi dự án không có
     giao diện bên ngoài phù hợp; không mặc định mọi dự án đều là REST API.
   - `quickstart.md`: prerequisite, lệnh setup/run/test, kịch bản kiểm chứng và expected outcome.
     Dẫn link model/contract thay vì lặp lại nội dung; không chèn implementation hoàn chỉnh,
     migration đầy đủ hoặc toàn bộ test suite vào quickstart.
5. Đánh giá lại Constitution Check sau thiết kế. Gate thất bại hoặc clarification chưa giải
   quyết thì báo lỗi rõ, không coi plan đã sẵn sàng. Dừng sau Phase 1, không tự làm task/code.

## Báo kết quả

Nêu branch, đường dẫn plan, artifact đã tạo/sửa, quyết định chính, blocker và bước tasks kế tiếp.
Dùng đường dẫn tuyệt đối khi thao tác file, đường dẫn tương đối trong tài liệu. Giữ quyết định
cũ còn hiệu lực và không nhầm các mô tả môi trường trước đây với khả năng hiện tại đã kiểm chứng.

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

## Hook trước và sau bước plan

Khi thực thi, kiểm tra `.specify/extensions.yml` và các khóa `hooks.before_plan`,
`hooks.after_plan` như workflow gốc. File/khóa không có thì bỏ qua. YAML lỗi phải báo lỗi
parse và việc chưa kiểm tra hook, không âm thầm coi như không có. Bỏ hook `enabled: false`;
không tự đánh giá biểu thức `condition`: có condition khác rỗng thì để HookExecutor xử lý.
Hook bắt buộc (`optional: false`) phải được gọi thật và chờ kết quả, không chỉ in lệnh;
giữ marker `EXECUTE_COMMAND:` theo định dạng gốc. Hook tùy chọn chỉ được trình bày để chọn.
Tên command có dấu chấm chuyển sang dấu gạch nối khi gọi theo quy ước gốc. Không báo hoàn
thành trước khi xử lý các hook sau bước. Hook vẫn phải tuân thủ phạm vi/ủy quyền hiện hành.
