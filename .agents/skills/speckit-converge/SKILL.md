---
name: "speckit-converge"
description: "Sau implement, đối chiếu code với spec/plan/tasks và chỉ nối thêm task còn thiếu vào cuối tasks.md."
compatibility: "Yêu cầu dự án Spec Kit có thư mục .specify/"
metadata:
  author: "github-spec-kit"
  source: "templates/commands/converge.md"
---

# Đối chiếu mức hoàn thành — QC

**Điều kiện:** tasks đã được tạo đầy đủ và implement đã chạy trên tasks hiện tại.
**Nguồn ý định:** `spec.md`, `plan.md`, `tasks.md`; constitution là ràng buộc quản trị.

## Giới hạn ghi file

Chỉ được append phần `## Phase N: Convergence` vào cuối `tasks.md`. Không sửa spec/plan,
không sửa/xóa/đổi số/thứ tự/checkbox task cũ, không tạo/sửa/xóa code ứng dụng.
Nếu không còn việc thiếu, giữ nguyên từng byte của tasks.md, không thêm heading trống.
Đây là kiểm tra source hiện tại, không phải git diff, so sánh branch hoặc lịch sử.

## Các bước

1. Chạy `.specify/scripts/bash/check-prerequisites.sh --json --require-spec --require-tasks --include-tasks`.
   Đọc `FEATURE_DIR`, `AVAILABLE_DOCS` và xác định đường dẫn tuyệt đối của spec/plan/tasks.
   Thiếu file bắt buộc thì dừng, nêu specify/plan/tasks cần chạy; không tạo output dở dang.
2. Đọc FR, SC cần công việc xây dựng, acceptance, quyết định plan, task và constitution.
   Không coi KPI hậu ra mắt là task code. Nếu constitution còn là template trống thì ghi rõ
   đã bỏ qua phần kiểm tra đó; không giả vờ đã kiểm tra nguyên tắc chưa được định nghĩa.
3. Xác định source trong phạm vi bằng đường dẫn artifact và tìm kiếm khái niệm liên quan.
   Không tự mở rộng phạm vi. Code rất ít/chưa có thì ghi nhận phần còn thiếu, không báo lỗi máy móc.
4. Mỗi finding gồm ID, nguồn FR/SC/acceptance/plan/principle, bằng chứng source, mức độ và loại:
   `missing` (thiếu), `partial` (chưa đủ), `contradicts` (mâu thuẫn), `unrequested` (ngoài yêu cầu).
   Với phần ngoài yêu cầu chỉ tạo task review/giải trình/xóa nếu phù hợp, không tự xóa code.
5. Trình bày findings và số lượng đã kiểm tra **trước khi append**. Vi phạm MUST là CRITICAL;
   thiếu/mâu thuẫn chặn P1 cũng CRITICAL; thiếu nghiệp vụ cốt lõi HIGH; phần phụ MEDIUM/LOW.
6. Nếu có việc cần làm: tìm ID task lớn nhất M, phase lớn nhất rồi chọn N kế tiếp;
   append đúng một phase mới, mỗi finding một task có nguồn và loại gap.
   ID là `T{M+1:03d}` trở đi; 3 chữ số là tối thiểu, vẫn chấp nhận T1000.
   Task vi phạm constitution xuất hiện trước và nêu rõ tính bắt buộc; không lặp việc đã có
   task mở tương đương. Không bắt người dùng tự ghép lại finding thành task.
7. Handoff cho implement, không tự thực hiện task trong converge. Ghi trạng thái chưa hoàn
   thành khi còn gap; với TravelAI chỉ dùng CONVERGED khi đáp ứng đầy đủ gate bằng chứng
   bắt buộc của constitution, không chỉ vì source trông có vẻ đủ hoặc build pass.

## Báo kết quả

Nêu số yêu cầu/acceptance, quyết định plan và nguyên tắc đã kiểm tra; findings theo loại/mức độ;
phase và ID mới đã append hoặc xác nhận tasks.md không đổi; bước kế tiếp và giới hạn bằng chứng.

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

## Hook trước và sau bước converge

Khi thực thi, kiểm tra `.specify/extensions.yml` và các khóa `hooks.before_converge`,
`hooks.after_converge` như workflow gốc. File/khóa không có thì bỏ qua. YAML lỗi phải báo lỗi
parse và việc chưa kiểm tra hook, không âm thầm coi như không có. Bỏ hook `enabled: false`;
không tự đánh giá biểu thức `condition`: có condition khác rỗng thì để HookExecutor xử lý.
Hook bắt buộc (`optional: false`) phải được gọi thật và chờ kết quả, không chỉ in lệnh;
giữ marker `EXECUTE_COMMAND:` theo định dạng gốc. Hook tùy chọn chỉ được trình bày để chọn.
Tên command có dấu chấm chuyển sang dấu gạch nối khi gọi theo quy ước gốc. Không báo hoàn
thành trước khi xử lý các hook sau bước. Hook vẫn phải tuân thủ phạm vi/ủy quyền hiện hành.
