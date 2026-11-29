---
name: "speckit-implement"
description: "Thực hiện tasks theo thứ tự phụ thuộc, kiểm tra checklist, chạy test và cập nhật tiến độ bằng bằng chứng."
compatibility: "Yêu cầu dự án Spec Kit có thư mục .specify/"
metadata:
  author: "github-spec-kit"
  source: "templates/commands/implement.md"
---

# Triển khai theo task — Dev

**Dùng khi:** có plan/tasks và được phép triển khai trong phạm vi yêu cầu.
**Kết quả:** code/test theo task, tiến độ và kết quả kiểm chứng thực tế.

## Các bước

1. Chạy `.specify/scripts/bash/check-prerequisites.sh --json --require-tasks --include-tasks`;
   đọc `FEATURE_DIR`, `AVAILABLE_DOCS` và dùng đường dẫn tuyệt đối.
2. Nếu có `FEATURE_DIR/checklists/`, đếm mục tổng/đã tick/chưa tick từng file và báo PASS/FAIL.
   Nếu còn mục chưa tick, dừng phần triển khai phụ thuộc, giải thích và hỏi có tiếp tục không
   theo quy định/ủy quyền hiện hành. Không hỏi lại phê duyệt đã có nếu vẫn hợp lệ và đủ phạm vi;
   không tự tick để vượt gate, không coi chờ lâu là đồng ý. Dừng nếu người dùng nói dừng/chờ.
3. Đọc tasks, plan, constitution và nếu có: data-model, contracts, research, quickstart.
4. Kiểm tra ignore theo công nghệ thật: `.gitignore`, `.dockerignore`, ESLint/Prettier,
   npm publish, Terraform/Helm nếu phù hợp. File có sẵn thì chỉ thêm pattern quan trọng còn thiếu;
   ESLint flat config dùng `ignores`. Không tạo cấu hình cho công nghệ không dùng.
5. Phân tích phase, ID, đường dẫn và dependency. Làm lần lượt các phase, hoàn tất prerequisite
   trước task phụ thuộc. `[P]` chỉ cho phép song song khi khác file và không còn dependency;
   task cùng file phải tuần tự.
6. Viết/chạy test trước hành vi theo constitution TravelAI; sau đó model/service/API/integration.
   Giữ local work ngoài phạm vi và kiểm tra AGENTS.md trong thư mục tác động.
7. Sau từng task, chạy kiểm tra liên quan, báo kết quả. Chỉ đánh dấu `[x]` khi có đủ bằng chứng
   hoàn thành. Với task tuần tự thất bại thì dừng phần phụ thuộc; task song song độc lập có thể
   tiếp tục và phải tổng hợp lỗi. Không coi test skip, chưa chạy hoặc build đơn lẻ là pass acceptance.
8. Khi xong, đối chiếu yêu cầu, test, chất lượng và plan; ghi rõ phần chưa kiểm chứng.
   Hoàn tất hook sau triển khai trước khi báo kết thúc.

## Báo kết quả

Nêu task hoàn thành/chưa hoàn thành, file sửa, lệnh/kết quả test, blocker và bước tiếp theo.
Không dùng phạm vi implementation để tự cho phép production migration, gửi dữ liệu hoặc
thay đổi phá hủy. Các thao tác đó phải theo đúng ủy quyền và constitution hiện hành.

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

## Hook trước và sau bước implement

Khi thực thi, kiểm tra `.specify/extensions.yml` và các khóa `hooks.before_implement`,
`hooks.after_implement` như workflow gốc. File/khóa không có thì bỏ qua. YAML lỗi phải báo lỗi
parse và việc chưa kiểm tra hook, không âm thầm coi như không có. Bỏ hook `enabled: false`;
không tự đánh giá biểu thức `condition`: có condition khác rỗng thì để HookExecutor xử lý.
Hook bắt buộc (`optional: false`) phải được gọi thật và chờ kết quả, không chỉ in lệnh;
giữ marker `EXECUTE_COMMAND:` theo định dạng gốc. Hook tùy chọn chỉ được trình bày để chọn.
Tên command có dấu chấm chuyển sang dấu gạch nối khi gọi theo quy ước gốc. Không báo hoàn
thành trước khi xử lý các hook sau bước. Hook vẫn phải tuân thủ phạm vi/ủy quyền hiện hành.
