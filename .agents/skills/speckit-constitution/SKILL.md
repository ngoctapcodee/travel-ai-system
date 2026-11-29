---
name: "speckit-constitution"
description: "Tạo hoặc cập nhật nguyên tắc quản trị dự án và kiểm tra phiên bản, ngày, nội dung; không triển khai tính năng."
compatibility: "Yêu cầu dự án Spec Kit có thư mục .specify/"
metadata:
  author: "github-spec-kit"
  source: "templates/commands/constitution.md"
---

# Nguyên tắc dự án — BA / Dev / QC

**Dùng khi:** người dùng muốn tạo hoặc sửa constitution.
**File được ghi:** chỉ `.specify/memory/constitution.md`.

## Ranh giới

Không sửa code ứng dụng, route, schema, migration, cấu hình triển khai hoặc template gốc.
Nếu yêu cầu có cả tính năng/triển khai, ghi chúng thành việc để sau; skill này chỉ quản trị.

## Các bước

1. Chạy `.specify/scripts/bash/resolve-template.sh constitution-template --json` và đọc
   `TEMPLATE_CONTENT`. Phải resolve thành công đầy đủ các lớp override/preset/extension;
   nếu lỗi thì dừng, không dùng tạm một lớp template.
2. Đọc constitution hiện có và ngữ cảnh repository. Giữ giá trị/quyết định còn hiệu lực;
   dùng đúng số nguyên tắc nếu người dùng đã yêu cầu, không ép theo số mục của template.
3. Điền placeholder bằng thông tin được cung cấp hoặc ngữ cảnh có bằng chứng. Nếu thiếu
   dữ kiện quan trọng, hỏi hoặc ghi `TODO(<FIELD_NAME>): ...` và báo rõ; không bịa ngày.
4. Giữ ngày phê chuẩn gốc `RATIFICATION_DATE`; cập nhật `LAST_AMENDED_DATE` khi có thay đổi.
   Quyết định version theo semantic versioning: MAJOR cho thay đổi quản trị không tương thích,
   MINOR cho nguyên tắc/phần mới hoặc mở rộng đáng kể, PATCH cho chỉnh câu chữ không đổi nghĩa.
5. Viết nguyên tắc rõ, kiểm chứng được, có lý do khi cần; phần governance phải quy định
   thủ tục sửa, version và kiểm tra tuân thủ. Giữ cấp heading của template.
6. Đặt Sync Impact Report tạm thời dạng HTML comment ở đầu constitution: version cũ/mới,
   nguyên tắc sửa, phần thêm/xóa và TODO. Báo cáo này phải được bỏ trước khi commit constitution.
7. Kiểm tra placeholder chưa giải thích, ngày `YYYY-MM-DD`, version khớp báo cáo và nguyên tắc
   không mơ hồ; chỉ ghi lại file constitution. Không tự sửa template nguồn để đồng bộ.

## Báo kết quả

Nêu version và lý do tăng, TODO/việc cần theo dõi, commit message đề nghị và các yêu cầu
ngoài quản trị được để lại cho bước sau. Tuân thủ quy định phê duyệt sửa constitution của dự án;
việc soạn bản sửa không tự trở thành phê duyệt merge hoặc triển khai tính năng.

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

## Hook trước và sau bước constitution

Khi thực thi, kiểm tra `.specify/extensions.yml` và các khóa `hooks.before_constitution`,
`hooks.after_constitution` như workflow gốc. File/khóa không có thì bỏ qua. YAML lỗi phải báo lỗi
parse và việc chưa kiểm tra hook, không âm thầm coi như không có. Bỏ hook `enabled: false`;
không tự đánh giá biểu thức `condition`: có condition khác rỗng thì để HookExecutor xử lý.
Hook bắt buộc (`optional: false`) phải được gọi thật và chờ kết quả, không chỉ in lệnh;
giữ marker `EXECUTE_COMMAND:` theo định dạng gốc. Hook tùy chọn chỉ được trình bày để chọn.
Tên command có dấu chấm chuyển sang dấu gạch nối khi gọi theo quy ước gốc. Không báo hoàn
thành trước khi xử lý các hook sau bước. Hook vẫn phải tuân thủ phạm vi/ủy quyền hiện hành.
