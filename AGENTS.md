# TravelAI — quy trình cho agent

## Phạm vi và nguồn chuẩn

Áp dụng cho repository này; đọc thêm AGENTS.md trong thư mục bị tác động.
Trước mỗi công việc, đọc `.specify/memory/constitution.md`, kiểm tra `git status --short`
và giữ nguyên thay đổi ngoài phạm vi. Không đọc hoặc đưa bí mật/dữ liệu người dùng vào output.

Feature hiện tại: `specs/001-travelai-cross-platform/`. Với feature mới, xác định thư mục
spec tương ứng trước khi viết; không mặc định mọi yêu cầu đều thuộc feature hiện tại.

## Vai trò BA, Dev và QC

Agent hiện tại thực hiện tuần tự các vai trò theo công việc; đây là hướng dẫn vai trò,
không phải cấu hình tạo ba tiến trình agent hay quyền tài khoản ứng dụng.

| Vai trò | Khi áp dụng | Hướng dẫn bắt buộc |
| --- | --- | --- |
| BA | Yêu cầu, phạm vi, user story, acceptance, clarification | [.agents/roles/ba.md](.agents/roles/ba.md) |
| Dev | Nghiên cứu, thiết kế, lập task, code và test | [.agents/roles/dev.md](.agents/roles/dev.md) |
| QC | Review requirements, kiểm chứng và regression | [.agents/roles/qc.md](.agents/roles/qc.md) |

Mặc định: BA làm rõ WHAT/WHY → Dev lập HOW/tasks → QC review tính nhất quán →
Dev triển khai trong phạm vi được phép → QC kiểm chứng. Yêu cầu chỉ review hoặc chỉ sửa tài liệu
thì dừng đúng phạm vi đó. Chuyển vai trò không thay thế review độc lập của con người.

## Artifact và bàn giao

| Artifact trong thư mục feature | Chủ trì | Review |
| --- | --- | --- |
| `spec.md`, `checklists/requirements.md` | BA | QC |
| `research.md`, `plan.md`, `data-model.md` | Dev | BA kiểm tra nghiệp vụ, QC kiểm tra khả năng kiểm chứng |
| `contracts/storage.md`, các API contract | Dev | QC |
| `quickstart.md`, `tasks.md` | Dev | QC |

Tái sử dụng artifact đã có; chỉ bổ sung phần thiếu, giữ ID FR/US/task và lịch sử quyết định.
Checklist requirements đánh giá độ rõ/đủ của yêu cầu; test runtime đánh giá code. Không tự tick
thay người review hoặc coi file tồn tại là đã nghiệm thu. Giữ nguyên các gate chưa đạt.
Mọi bước ghi nhận tuân thủ constitution và blocker; không tự sửa constitution để bỏ gate.

Các skill Spec Kit hiện có nằm tại `.agents/skills/`. Khi dùng một bước Spec Kit, đọc SKILL.md
của bước đó. Analyze là review chỉ đọc; converge chỉ bổ sung việc còn thiếu vào tasks.md,
không tự sửa code. Triển khai phải theo gate/ủy quyền hiện có và constitution.

## Tham khảo

[Hướng dẫn SDD NashTech](https://nashtech-garage.github.io/ai-spec-driven-prep/vi/07-spec-driven-development)
được đọc ngày 2026-11-21. Nguồn mô tả spec → plan → tasks → implement → verify/converge,
review từng artifact và phân biệt checklist với test. Phân công BA/Dev/QC ở đây là thiết kế
riêng cho TravelAI, không phải bộ agent có sẵn do trang này cung cấp.

## Tra cứu skill bằng tiếng Việt

Mỗi `SKILL.md` bên dưới có hướng dẫn chính bằng tiếng Việt. Bản gốc tiếng Anh được giữ
nguyên trong `references/workflow.en.md` của từng skill để agent đối chiếu chi tiết khi thực thi.
Đây là cách tổ chức lại hướng dẫn, không phải bản dịch từng dòng của bản gốc.

| Skill | Dùng để làm gì | Vai trò |
| --- | --- | --- |
| [speckit-constitution](.agents/skills/speckit-constitution/SKILL.md) | Viết/sửa nguyên tắc quản trị dự án | BA / Dev / QC |
| [speckit-specify](.agents/skills/speckit-specify/SKILL.md) | Viết yêu cầu và tiêu chí nghiệm thu | BA |
| [speckit-clarify](.agents/skills/speckit-clarify/SKILL.md) | Làm rõ quyết định còn mơ hồ | BA |
| [speckit-plan](.agents/skills/speckit-plan/SKILL.md) | Thiết kế cách triển khai | Dev |
| [speckit-checklist](.agents/skills/speckit-checklist/SKILL.md) | Tạo checklist chất lượng yêu cầu | BA / QC |
| [speckit-tasks](.agents/skills/speckit-tasks/SKILL.md) | Chia việc theo user story và dependency | Dev |
| [speckit-analyze](.agents/skills/speckit-analyze/SKILL.md) | Review sự nhất quán giữa các tài liệu, chỉ đọc | QC |
| [speckit-implement](.agents/skills/speckit-implement/SKILL.md) | Viết code/test theo task được phép | Dev |
| [speckit-converge](.agents/skills/speckit-converge/SKILL.md) | Tìm phần còn thiếu và nối thêm task | QC |
| [speckit-taskstoissues](.agents/skills/speckit-taskstoissues/SKILL.md) | Tạo GitHub issues từ task khi được yêu cầu | Dev |

Người dùng có thể yêu cầu bằng tiếng Việt, ví dụ “Dùng vai trò BA rà soát yêu cầu đặt tour”
hoặc “Dùng QC tìm mâu thuẫn giữa spec, plan và tasks”. Agent giải thích kết quả bằng tiếng Việt,
giữ nguyên tên lệnh, biến, đường dẫn, ID và cú pháp API khi cần chính xác.

## Bộ output bàn giao

Theo yêu cầu người dùng, duy trì [output/README.md](output/README.md) cho feature hiện tại:
`requirements.md` (BA), `test-cases.md` (QC), `breakdown.md` (Dev), `bugs/` (QC/Dev).
Khi thay đổi artifact nguồn có liên quan, đồng bộ bản tra cứu và giữ truy vết FR/TC/task/bug.
Nguồn chuẩn vẫn là spec/plan/tasks/contracts; không tự thay acceptance hoặc ghi PASS từ việc
tạo tài liệu. Bug phải có bằng chứng tái hiện; template không tính là bug thực tế.
