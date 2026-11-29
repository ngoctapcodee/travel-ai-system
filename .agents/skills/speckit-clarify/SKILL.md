---
name: "speckit-clarify"
description: "Làm rõ tối đa 5 điểm mơ hồ quan trọng trong spec hiện tại và ghi câu trả lời đã chấp nhận vào spec."
compatibility: "Yêu cầu dự án Spec Kit có thư mục .specify/"
metadata:
  author: "github-spec-kit"
  source: "templates/commands/clarify.md"
---

# Làm rõ yêu cầu — BA

**Dùng khi:** đã có spec nhưng còn quyết định ảnh hưởng thiết kế, kiểm thử hoặc nghiệm thu.
**Kết quả:** spec được cập nhật bằng câu trả lời của người dùng và checklist tích hợp được rà soát.

## Các bước

1. Chạy `.specify/scripts/bash/check-prerequisites.sh --json --paths-only` một lần;
   đọc `FEATURE_DIR`, `FEATURE_SPEC`. Nếu JSON lỗi hoặc không tìm thấy spec, dừng và chỉ rõ
   cần chạy specify hoặc kiểm tra ngữ cảnh feature.
2. Đọc constitution và spec. Rà soát scope, actor, dữ liệu, vòng đời, UX, lỗi/loading/empty,
   hiệu năng, bảo mật/privacy, dependency, giới hạn, thuật ngữ và tiêu chí hoàn thành.
   Đánh dấu nội bộ từng nhóm là Clear/Partial/Missing.
3. Ưu tiên tối đa 5 câu hỏi cho toàn phiên làm rõ; chỉ hỏi điều ảnh hưởng thực chất đến
   implementation hoặc validation. Bỏ qua điều đã rõ và chi tiết nên để giai đoạn plan.
4. Hỏi **từng câu một**. Viết câu hỏi đầy đủ, kết thúc bằng dấu `?`, giải thích một câu
   vì sao cần quyết định, rồi đưa khuyến nghị và 2–5 lựa chọn loại trừ nhau nếu phù hợp.
   Nếu không có lựa chọn hợp lý, đề nghị trả lời ngắn tối đa 5 từ. Không dùng ID như FR-023
   hoặc tiêu đề chủ đề thay cho câu hỏi; nếu cần, đặt ID sau dấu hỏi.
5. Chờ câu trả lời rõ ràng. “Đồng ý” chỉ chấp nhận khuyến nghị vừa nêu, không chấp nhận một
   đề xuất chưa trình bày. Nếu mơ hồ, hỏi lại trong cùng câu đó, chưa chuyển câu tiếp.
6. Sau mỗi câu đã được chấp nhận, ghi nội dung vào mục `Clarifications` / `Session YYYY-MM-DD`
   và cập nhật ngay mục nghiệp vụ tương ứng. Thay phát biểu mâu thuẫn cũ, giữ ID/cấu trúc
   và thuật ngữ nhất quán; lưu spec sau mỗi cập nhật đã tích hợp.
7. Dừng khi giải quyết hết điểm quan trọng, người dùng yêu cầu dừng hoặc đã hỏi đủ 5 câu.
   Không tiết lộ trước toàn bộ hàng đợi câu hỏi.
8. Kiểm tra không còn câu trả lời trùng, nội dung mâu thuẫn hoặc placeholder đã được giải
   quyết nhưng chưa xóa. Rà soát lại `checklists/requirements.md` theo thay đổi được chấp nhận.

## Báo kết quả

Nêu số câu đã hỏi/trả lời, đường dẫn spec, mục bị tác động, bảng coverage và điểm còn mở
(đã giải quyết, để sau, rõ sẵn, chưa giải quyết). Nêu có thể plan hay cần làm rõ tiếp.
Không coi câu trả lời làm rõ là bằng chứng ứng dụng đã qua nghiệm thu.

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

## Hook trước và sau bước clarify

Khi thực thi, kiểm tra `.specify/extensions.yml` và các khóa `hooks.before_clarify`,
`hooks.after_clarify` như workflow gốc. File/khóa không có thì bỏ qua. YAML lỗi phải báo lỗi
parse và việc chưa kiểm tra hook, không âm thầm coi như không có. Bỏ hook `enabled: false`;
không tự đánh giá biểu thức `condition`: có condition khác rỗng thì để HookExecutor xử lý.
Hook bắt buộc (`optional: false`) phải được gọi thật và chờ kết quả, không chỉ in lệnh;
giữ marker `EXECUTE_COMMAND:` theo định dạng gốc. Hook tùy chọn chỉ được trình bày để chọn.
Tên command có dấu chấm chuyển sang dấu gạch nối khi gọi theo quy ước gốc. Không báo hoàn
thành trước khi xử lý các hook sau bước. Hook vẫn phải tuân thủ phạm vi/ủy quyền hiện hành.
