# Giải thích từng Markdown và cách đối chiếu với sản phẩm

Ngày đối chiếu: 22/11/2026 (Asia/Ho_Chi_Minh). Theo xác nhận cuối của Ngọc trong chat: **23/11 lên trình bày trước; nếu pass thì không cần dự buổi chính thức 30/11**. Đây là thông tin người dùng xác nhận, chưa có thông báo giảng viên đính kèm. Không dùng lịch cũ 16/11 trong hồ sơ 15/11 làm lịch hiện hành.

Quy ước nguồn: `L:` là working tree `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c78759701675f23e8f7b512ef56a07c0dc7` **cộng sửa đổi chưa commit**. `T:` là bản main nhóm đã lưu ở `/tmp/travelai-audit/team-current`, revision `1810727e2a31370655c138ddfdaea14c010ab6f2`. `V1:` là `/home/ngoc49/WorkSpace/travelai-team-work`, HEAD `a43436d`. `GV:` là tài liệu gốc trong `/home/ngoc49/Downloads`; số p là **trang vật lý PDF**, không phải số in ở footer. `HS:` là hồ sơ TravelAI trong Downloads, cũng dùng trang vật lý. Mọi file: dòng `L:` phải mở trên working tree này; không gắn dòng local cho production.

VERIFIED = xác nhận trong phạm vi nêu rõ; PARTIAL = có một phần bằng chứng; NOT FOUND = chưa tìm được trong nguồn đã khảo sát; UNKNOWN = chưa xác định được. “Có source”, “test PASS”, “đã merge”, “đã deploy”, “được stakeholder nghiệm thu” là các kết luận riêng. Kiến thức diễn giải bổ sung và prompt tái dựng luôn được ghi nhãn, không phải lời giảng hay lịch sử đã phục hồi.

## Những khác biệt phải thuộc

- `spec.md`: cần gì/vì sao/ai/acceptance. `plan.md`: thực hiện thế nào trong ràng buộc. `tasks.md`: việc cụ thể, thứ tự, FR, DoD và bằng chứng.
- `constitution.md`: điều kiện bắt buộc cho mọi bước; không phải Project Charter trao quyền/phạm vi dự án.
- `research.md`: quyết định và phương án đã cân nhắc; `data-model.md`: entity/invariant/state; contracts: boundary API/storage/nav/interaction; quickstart: tái lập setup/verify.
- `checklists/*.md`: kiểm chất lượng định nghĩa. 001 là mixed checklist có delivery gate; custom 002 ux-quality là quyền reviewer. Cả hai không thay test runtime.
- `analyze` tìm mâu thuẫn tài liệu bằng FR/story→task coverage, ambiguity, vi phạm MUST và dependency. `converge` so source hiện tại với ý định và append task thiếu; không tự chứng minh all tests PASS.

## Đọc từng file Markdown thật

Các heading và trích dẫn dưới đây được lấy trực tiếp từ file, không tạo file giả. Nguồn tạo người/AI từng lần không có transcript đầy đủ: chỉ nêu **bước có nhiệm vụ tạo**, không gán lịch sử chắc chắn. Áp dụng cả markdown nhỏ, template, role và bản tham chiếu workflow.

### `AGENTS.md`

**Câu hỏi giải quyết: ** Quy tắc repo, vai trò BA/Dev/QC, artifact handover và skill routing. **Bước có trách nhiệm: ** all. **Nguồn tạo thực tế: ** File config/role cục bộ; nguồn gốc chi tiết từng lần UNKNOWN trừ metadata được ghi.

**Input → sử dụng: ** Yêu cầu người dùng + constitution → Chỉ dẫn agent; mọi bước. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:AGENTS.md:5`):

> Áp dụng cho repository này; đọc thêm AGENTS.md trong thư mục bị tác động.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # TravelAI — quy trình cho agent | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 3 | ## Phạm vi và nguồn chuẩn | Nguồn gốc, revision và độ tin giới hạn; không coi trích dẫn là runtime proof. |
| 12 | ## Vai trò BA, Dev và QC | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 27 | ## Artifact và bàn giao | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 45 | ## Tham khảo | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 52 | ## Tra cứu skill bằng tiếng Việt | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 75 | ## Bộ output bàn giao | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.specify/memory/constitution.md`

**Câu hỏi giải quyết: ** Nguyên tắc bắt buộc: test-first, privacy, quality gate, dependency, convergence và kiến trúc. **Bước có trách nhiệm: ** constitution/governance. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Quyết định quản trị + bối cảnh repo → Ràng buộc mọi spec/plan/task/implement. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.specify/memory/constitution.md:7`):

> Mọi tính năng mới **BẮT BUỘC** phải có các bài kiểm thử tự động (automated tests) phù hợp. Tiêu chí nghiệm thu có thể đo lường và các ca kiểm thử tương ứng **BẮT BUỘC** phải được định nghĩa trước khi triển khai mã nguồn; các bài kiểm thử thực thi được **BẮT BUỘC** phải được viết trước hành vi mà chúng kiểm chứng (Test-First). Các bài kiểm thử liên quan **BẮT BUỘC** phải chạy sau mỗi nhiệm vụ triển khai. Một nhiệm vụ **TUYỆT ĐỐI KHÔNG ĐƯỢC** đánh dấu hoàn thành khi các bài kiểm thử bắt buộc thất bại, bị bỏ qua hoặc thiếu bằng chứng thực thi. Chức năng hiện có **TUYỆT ĐỐI KHÔNG ĐƯỢC** bị suy thoái (regression). Điều này biến việc hoàn thành thà

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Hiến Chương Phát Triển TravelAI 2.0 (TravelAI 2.0 Constitution) | Đối chiếu nguyên tắcMUST, ngoại lệ và gate; chỉ liệt kê PASS khi có bằng chứng. |
| 3 | ## Các Nguyên Tắc Cốt Lõi (Core Principles) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 5 | ### I. Ưu Tiên Kiểm Thử và Chất Lượng (Test-First and Quality) | Phương thức kiểm chứng và môi trường; có lệnh không có nghĩa đã chạy. |
| 11 | ### II. Quyền Riêng Tư Dữ Liệu và Bảo Mật (Data Privacy and Security) | Consent, retention/deletion và dữ liệu cấm; test không out bound khi bị từ chối. |
| 19 | ### III. Chất Lượng Đặc Tả Yêu Cầu (Specification Quality) | Độrõ/đủ của yêu cầu hoặc quality gate; không đồng nhất với test app. |
| 23 | ### IV. Bắt Buộc Làm Rõ (Mandatory Clarification) | Quyết định được ghi và vùng nghiệp vụ cần cập nhật; đối chiếu actor/date/approval, không xem là transcript đầy đủ. |
| 27 | ### V. Cổng Kiểm Soát Kế Hoạch (Plan Quality Gate) | Độrõ/đủ của yêu cầu hoặc quality gate; không đồng nhất với test app. |
| 31 | ### VI. Quan Hệ Phụ Thuộc Của Nhiệm Vụ (Task Dependencies) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 35 | ### VII. Phân Tích Chéo Tài Liệu (Cross-Document Analysis) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 39 | ### VIII. Triển Khai Trong Tầm Kiểm Soát (Controlled Implementation) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 43 | ### IX. Vòng Lặp Hội Tụ (Convergence Loop) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 49 | ### X. Kiến Trúc Đa Nền Tảng (Cross-Platform Architecture) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 59 | ### XI. Quản Trị Tại Từng Giai Đoạn (Governance at Every Stage) | Phase và task; chú ý dependency/các ô chưa tick. |
| 65 | ## Các Ràng Buộc Kiến Trúc và Công Nghệ (Architecture and Technology Constraints) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 87 | ## Quy Trình Phát Triển và Các Cổng Chất Lượng (Development Workflow and Quality Gates) | Độrõ/đủ của yêu cầu hoặc quality gate; không đồng nhất với test app. |
| 100 | ## Quản Trị (Governance) | Thẩmquyền, phiên bản, ngoại lệ và cách kiểm tra ở mọi bước. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.specify/templates/checklist-template.md`

**Câu hỏi giải quyết: ** Mẫu heading/placeholder của checklist-template.md. **Bước có trách nhiệm: ** template. **Nguồn tạo thực tế: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.

**Input → sử dụng: ** Template resolver/preset và feature context → Scaffold cho agent điền bằng thông tin xác minh. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.specify/templates/checklist-template.md:3`):

> **Purpose**: [Brief description of what this checklist covers]

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # [CHECKLIST TYPE] Checklist: [FEATURE NAME] | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 25 | ## [Category 1] | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 31 | ## [Category 2] | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 37 | ## Notes | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.specify/templates/constitution-template.md`

**Câu hỏi giải quyết: ** Mẫu heading/placeholder của constitution-template.md. **Bước có trách nhiệm: ** template. **Nguồn tạo thực tế: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.

**Input → sử dụng: ** Template resolver/preset và feature context → Scaffold cho agent điền bằng thông tin xác minh. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.specify/templates/constitution-template.md:2`):

> <!-- Example: Spec Constitution, TaskFlow Constitution, etc. -->

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # [PROJECT_NAME] Constitution | Đối chiếu nguyên tắcMUST, ngoại lệ và gate; chỉ liệt kê PASS khi có bằng chứng. |
| 4 | ## Core Principles | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 6 | ### [PRINCIPLE_1_NAME] | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 11 | ### [PRINCIPLE_2_NAME] | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 16 | ### [PRINCIPLE_3_NAME] | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 21 | ### [PRINCIPLE_4_NAME] | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 26 | ### [PRINCIPLE_5_NAME] | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 31 | ## [SECTION_2_NAME] | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 37 | ## [SECTION_3_NAME] | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 43 | ## Governance | Thẩmquyền, phiên bản, ngoại lệ và cách kiểm tra ở mọi bước. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.specify/templates/plan-template.md`

**Câu hỏi giải quyết: ** Mẫu heading/placeholder của plan-template.md. **Bước có trách nhiệm: ** template. **Nguồn tạo thực tế: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.

**Input → sử dụng: ** Template resolver/preset và feature context → Scaffold cho agent điền bằng thông tin xác minh. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.specify/templates/plan-template.md:3`):

> **Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Implementation Plan: [FEATURE] | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 9 | ## Summary | Tóm tắt ý định/ưu tiên để người đọc hiểu phạm vi trước chi tiết. |
| 13 | ## Technical Context | Ràng buộc môi trường/stack/versions; đối chiếu package/pom/source hiện tại. |
| 39 | ## Constitution Check | Đối chiếu nguyên tắcMUST, ngoại lệ và gate; chỉ liệt kê PASS khi có bằng chứng. |
| 45 | ## Project Structure | Vị trí source/artifact được dự kiến dùng; path không là bằng chứng file đã tạo. |
| 47 | ### Documentation (this feature) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 59 | ### Source Code (repository root) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 68 | # [REMOVE IF UNUSED] Option 1: Single project (DEFAULT) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 80 | # [REMOVE IF UNUSED] Option 2: Web application (when "frontend" + "backend" detect ed) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 95 | # [REMOVE IF UNUSED] Option 3: Mobile + API (when "iOS/Android" detect ed) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 106 | ## Complexity Tracking | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.specify/templates/spec-template.md`

**Câu hỏi giải quyết: ** Mẫu heading/placeholder của spec-template.md. **Bước có trách nhiệm: ** template. **Nguồn tạo thực tế: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.

**Input → sử dụng: ** Template resolver/preset và feature context → Scaffold cho agent điền bằng thông tin xác minh. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.specify/templates/spec-template.md:3`):

> **Feature Branch**: `[###-feature-name]`

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Feature Specification: [FEATURE NAME] | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 11 | ## User Scenarios & Testing *(mandatory)* | Phương thức kiểm chứng và môi trường; có lệnh không có nghĩa đã chạy. |
| 26 | ### User Story 1 - [Brief Title] (Priority: P 1) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 41 | ### User Story 2 - [Brief Title] (Priority: P 2) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 55 | ### User Story 3 - [Brief Title] (Priority: P 3) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 71 | ### Edge Cases | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 81 | ## Requirements *(mandatory)* | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 88 | ### Functional Requirements | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 101 | ### Key Entities *(include if feature involves data)* | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 106 | ## Success Criteria *(mandatory)* | Metric/outcome để nghiệm thu; không đọc ngưỡng kỳ vọng như số đã đo. |
| 113 | ### Measurable Out com es | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 120 | ## Assumptions | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.specify/templates/tasks-template.md`

**Câu hỏi giải quyết: ** Mẫu heading/placeholder của tasks-template.md. **Bước có trách nhiệm: ** template. **Nguồn tạo thực tế: ** Có manifest cài 1.0.6 cho infra; hash hiện tại có thể khác bản cài.Không suy AI/human từ extension.

**Input → sử dụng: ** Template resolver/preset và feature context → Scaffold cho agent điền bằng thông tin xác minh. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.specify/templates/tasks-template.md:8`):

> **Input**: Design documents from `/specs/[###-feature-name]/`

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 6 | # Tasks: [FEATURE NAME] | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 16 | ## Format: `[ID] [P?] [Story] Description` | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 22 | ## Path Conventions | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 48 | ## Phase 1: Setup (Shared Infrastructure) | Vị trí source/artifact được dự kiến dùng; path không là bằng chứng file đã tạo. |
| 58 | ## Phase 2: Foundational (Blocking Prerequisites) | Nhóm việc phụ thuộc; chỉ chuyển sau khi DoD/prerequisite đủ. |
| 77 | ## Phase 3: User Story 1 - [Title] (Priority: P 1) 🎯 MVP | Nhóm việc phụ thuộc; chỉ chuyển sau khi DoD/prerequisite đủ. |
| 83 | ### Tests for User Story 1 (OPTIONAL - only if tests requested) ⚠️ | Phương thức kiểm chứng và môi trường; có lệnh không có nghĩa đã chạy. |
| 90 | ### Implementation for User Story 1 | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 103 | ## Phase 4: User Story 2 - [Title] (Priority: P 2) | Nhóm việc phụ thuộc; chỉ chuyển sau khi DoD/prerequisite đủ. |
| 109 | ### Tests for User Story 2 (OPTIONAL - only if tests requested) ⚠️ | Phương thức kiểm chứng và môi trường; có lệnh không có nghĩa đã chạy. |
| 114 | ### Implementation for User Story 2 | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 125 | ## Phase 5: User Story 3 - [Title] (Priority: P 3) | Nhóm việc phụ thuộc; chỉ chuyển sau khi DoD/prerequisite đủ. |
| 131 | ### Tests for User Story 3 (OPTIONAL - only if tests requested) ⚠️ | Phương thức kiểm chứng và môi trường; có lệnh không có nghĩa đã chạy. |
| 136 | ### Implementation for User Story 3 | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 150 | ## Phase N: Polish & Cross-Cutting Concerns | Nhóm việc phụ thuộc; chỉ chuyển sau khi DoD/prerequisite đủ. |
| 163 | ## Dependencies & Execution Order | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 165 | ### Phase Dependencies | Nhóm việc phụ thuộc; chỉ chuyển sau khi DoD/prerequisite đủ. |
| 174 | ### User Story Dependencies | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 180 | ### Within Each User Story | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 188 | ### Parallel Opportunities | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 199 | ## Parallel Example: User Story 1 | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 202 | # Launch all tests for User Story 1 together (if tests requested): | Phương thức kiểm chứng và môi trường; có lệnh không có nghĩa đã chạy. |
| 206 | # Launch all models for User Story 1 together: | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 213 | ## Implementation Strategy | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 215 | ### MVP First (User Story 1 Only) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 223 | ### Incremental Delivery | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 231 | ### Parallel Team Strategy | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 244 | ## Notes | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/roles/ba.md`

**Câu hỏi giải quyết: ** Vai trò BA: đầu vào, thực hiện, bàn giao; không là tiến trình/tài khoản. **Bước có trách nhiệm: ** governance. **Nguồn tạo thực tế: ** File config/role cục bộ; nguồn gốc chi tiết từng lần UNKNOWN trừ metadata được ghi.

**Input → sử dụng: ** Artifact và phạm vi vai trò → Deliverable/review theo vai trò. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/roles/ba.md:5`):

> Đọc constitution, spec hiện hành, checklist, yêu cầu người dùng và bằng chứng repository.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # BA — Business Analyst | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 3 | ## Đầu vào | Dữ kiện/quyết định cần sẵn sàng trước bước; thiếu thì không tự bịa. |
| 8 | ## Thực hiện | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 17 | ## Bàn giao | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/roles/dev.md`

**Câu hỏi giải quyết: ** Vai trò DEV: đầu vào, thực hiện, bàn giao; không là tiến trình/tài khoản. **Bước có trách nhiệm: ** governance. **Nguồn tạo thực tế: ** File config/role cục bộ; nguồn gốc chi tiết từng lần UNKNOWN trừ metadata được ghi.

**Input → sử dụng: ** Artifact và phạm vi vai trò → Deliverable/review theo vai trò. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/roles/dev.md:5`):

> Đọc constitution, spec, plan, research, data-model, contracts, quickstart, tasks và checklist

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Dev — Developer | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 3 | ## Đầu vào | Dữ kiện/quyết định cần sẵn sàng trước bước; thiếu thì không tự bịa. |
| 8 | ## Thực hiện | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 20 | ## Bàn giao | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/roles/qc.md`

**Câu hỏi giải quyết: ** Vai trò QC: đầu vào, thực hiện, bàn giao; không là tiến trình/tài khoản. **Bước có trách nhiệm: ** governance. **Nguồn tạo thực tế: ** File config/role cục bộ; nguồn gốc chi tiết từng lần UNKNOWN trừ metadata được ghi.

**Input → sử dụng: ** Artifact và phạm vi vai trò → Deliverable/review theo vai trò. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/roles/qc.md:5`):

> Đọc constitution, spec/checklist, plan, research, model, contracts, tasks, quickstart và diff.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # QC — Quality Control | Độrõ/đủ của yêu cầu hoặc quality gate; không đồng nhất với test app. |
| 3 | ## Đầu vào | Dữ kiện/quyết định cần sẵn sàng trước bước; thiếu thì không tự bịa. |
| 8 | ## Thực hiện | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 20 | ## Bàn giao | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-analyze/SKILL.md`

**Câu hỏi giải quyết: ** Hướng dẫn tiếng Việt speckit-analyze; tên/description/algorithm/limits/hooks. **Bước có trách nhiệm: ** skillinstruction. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** ARGUMENTS+feature context+constitution → Chỉ dẫn thực thi skill cho agent. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-analyze/SKILL.md:12`):

> **Dùng khi:** đã có `spec.md`, `plan.md`, `tasks.md` và muốn tìm mâu thuẫn trước triển khai.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 10 | # Phân tích tính nhất quán — QC | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 15 | ## Các bước | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 34 | ## Giới hạn | Ranh giới không được sửa, artifact được phép và phê duyệt liên quan. |
| 39 | ## Đọc trước khi thực thi | Tài liệu/ngữ cảnh bắt buộc; giữưu tiên user/constitution. |
| 52 | ## Hook trước và sau bước analyze | Xác định file extension/hook thật và scope; không coi instruction là đã chạy runtime. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-analyze/references/workflow.en.md`

**Câu hỏi giải quyết: ** Workflow tiếng Anh tham chiếu của speckit-analyze; thuật toán đầy đủ và hook. **Bước có trách nhiệm: ** skill reference. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** Userarguments+artifact → Quy tắc chi tiết bổ trợ SKILL.md. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-analyze/references/workflow.en.md:3`):

> description: "Perform a non-destructive cross-artifact consistency and quality analysis across spec.md, plan.md, and tasks.md after task generation."

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 11 | ## User Input | Đầu vào và quyền được phép của bước; phân biệt user request với nội dung nguồn. |
| 19 | ## Pre-Execution Checks | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 55 | ## Goal | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 59 | ## Operating Constraints | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 65 | ## Execution Steps | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 67 | ### 1. Initialize Analysis Context | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 78 | ### 2. Load Artifacts (Progressive Disclosure) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 109 | ### 3. Build Semantic Models | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 118 | ### 4. Detection Pass es (Token-Efficient Analysis) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 122 | #### A. Duplication Detection | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 127 | #### B. Ambiguity Detection | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 132 | #### C. Under specification | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 138 | #### D. Constitution Alignment | Đối chiếu nguyên tắcMUST, ngoại lệ và gate; chỉ liệt kê PASS khi có bằng chứng. |
| 143 | #### E. Coverage Gaps | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 149 | #### F. Inconsistency | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 156 | ### 5. Severity Assignment | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 165 | ### 6. Produce Co mp act Analysis Report | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 169 | ## Specification Analysis Report | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 195 | ### 7. Provide Next Actions | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 203 | ### 8. Offer Remediation | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 207 | ### 9. Check for extension hooks | Xác định file extension/hook thật và scope; không coi instruction là đã chạy runtime. |
| 240 | ## Operating Principles | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 242 | ### Context Efficiency | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 249 | ### Analysis Guide lines | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 257 | ## Context | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-checklist/SKILL.md`

**Câu hỏi giải quyết: ** Hướng dẫn tiếng Việt speckit-checklist; tên/description/algorithm/limits/hooks. **Bước có trách nhiệm: ** skillinstruction. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** ARGUMENTS+feature context+constitution → Chỉ dẫn thực thi skill cho agent. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-checklist/SKILL.md:12`):

> **Dùng khi:** cần review yêu cầu theo lĩnh vực như API, bảo mật, UX hoặc dữ liệu.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 10 | # Tạo checklist chất lượng yêu cầu — BA / QC | Đọc đúng đối tượng đánh giá: artifact hay runtime; đừng tự tick. |
| 15 | ## Checklist kiểm tra điều gì? | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 25 | ## Các bước | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 43 | ## Ví dụ | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 50 | ## Đọc trước khi thực thi | Tài liệu/ngữ cảnh bắt buộc; giữưu tiên user/constitution. |
| 63 | ## Hook trước và sau bước checklist | Xác định file extension/hook thật và scope; không coi instruction là đã chạy runtime. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-checklist/references/workflow.en.md`

**Câu hỏi giải quyết: ** Workflow tiếng Anh tham chiếu của speckit-checklist; thuật toán đầy đủ và hook. **Bước có trách nhiệm: ** skill reference. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** Userarguments+artifact → Quy tắc chi tiết bổ trợ SKILL.md. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-checklist/references/workflow.en.md:13`):

> **CRITICAL CONCEPT**: Checklists are **UNIT TESTS FOR REQUIREMENTS WRITING** - they validate the quality, clarity, and completeness of requirements in a given domain.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 11 | ## Checklist Purpose: "Unit Tests for English" | Phương thức kiểm chứng và môi trường; có lệnh không có nghĩa đã chạy. |
| 41 | ## User Input | Đầu vào và quyền được phép của bước; phân biệt user request với nội dung nguồn. |
| 49 | ## Pre-Execution Checks | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 85 | ## Execution Steps | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 277 | ## Example Checklist Types & Sample Items | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 320 | ## Anti-Examples: What NOT To Do | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 351 | ## Post-Execution Checks | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-clarify/SKILL.md`

**Câu hỏi giải quyết: ** Hướng dẫn tiếng Việt speckit-clarify; tên/description/algorithm/limits/hooks. **Bước có trách nhiệm: ** skillinstruction. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** ARGUMENTS+feature context+constitution → Chỉ dẫn thực thi skill cho agent. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-clarify/SKILL.md:12`):

> **Dùng khi:** đã có spec nhưng còn quyết định ảnh hưởng thiết kế, kiểm thử hoặc nghiệm thu.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 10 | # Làm rõ yêu cầu — BA | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 15 | ## Các bước | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 39 | ## Báo kết quả | Định dạng bàn giao/findings/evidence; chỉ báo trong scope đã kiểm. |
| 45 | ## Đọc trước khi thực thi | Tài liệu/ngữ cảnh bắt buộc; giữưu tiên user/constitution. |
| 58 | ## Hook trước và sau bước clarify | Xác định file extension/hook thật và scope; không coi instruction là đã chạy runtime. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-clarify/references/workflow.en.md`

**Câu hỏi giải quyết: ** Workflow tiếng Anh tham chiếu của speckit-clarify; thuật toán đầy đủ và hook. **Bước có trách nhiệm: ** skill reference. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** Userarguments+artifact → Quy tắc chi tiết bổ trợ SKILL.md. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-clarify/references/workflow.en.md:3`):

> description: "Identify underspecified areas in the current feature spec by asking up to 5 highly targeted clarification questions and encoding answers back into the spec."

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 11 | ## User Input | Đầu vào và quyền được phép của bước; phân biệt user request với nội dung nguồn. |
| 19 | ## Pre-Execution Checks | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 55 | ## Out line | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 240 | ## Mandatory Post-Execution Hooks | Xác định file extension/hook thật và scope; không coi instruction là đã chạy runtime. |
| 275 | ## Completion Report | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 286 | ## Done When | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-constitution/SKILL.md`

**Câu hỏi giải quyết: ** Hướng dẫn tiếng Việt speckit-constitution; tên/description/algorithm/limits/hooks. **Bước có trách nhiệm: ** skillinstruction. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** ARGUMENTS+feature context+constitution → Chỉ dẫn thực thi skill cho agent. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-constitution/SKILL.md:12`):

> **Dùng khi:** người dùng muốn tạo hoặc sửa constitution.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 10 | # Nguyên tắc dự án — BA / Dev / QC | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 15 | ## Ranh giới | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 20 | ## Các bước | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 39 | ## Báo kết quả | Định dạng bàn giao/findings/evidence; chỉ báo trong scope đã kiểm. |
| 45 | ## Đọc trước khi thực thi | Tài liệu/ngữ cảnh bắt buộc; giữưu tiên user/constitution. |
| 58 | ## Hook trước và sau bước constitution | Đối chiếu nguyên tắcMUST, ngoại lệ và gate; chỉ liệt kê PASS khi có bằng chứng. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-constitution/references/workflow.en.md`

**Câu hỏi giải quyết: ** Workflow tiếng Anh tham chiếu của speckit-constitution; thuật toán đầy đủ và hook. **Bước có trách nhiệm: ** skill reference. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** Userarguments+artifact → Quy tắc chi tiết bổ trợ SKILL.md. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-constitution/references/workflow.en.md:3`):

> description: "Create or update the project constitution from interactive or provided principle inputs."

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 11 | ## User Input | Đầu vào và quyền được phép của bước; phân biệt user request với nội dung nguồn. |
| 19 | ## Scope Guard | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 38 | ## Pre-Execution Checks | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 74 | ## Out line | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 147 | ## Post-Execution Checks | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-converge/SKILL.md`

**Câu hỏi giải quyết: ** Hướng dẫn tiếng Việt speckit-converge; tên/description/algorithm/limits/hooks. **Bước có trách nhiệm: ** skillinstruction. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** ARGUMENTS+feature context+constitution → Chỉ dẫn thực thi skill cho agent. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-converge/SKILL.md:12`):

> **Điều kiện:** tasks đã được tạo đầy đủ và implement đã chạy trên tasks hiện tại.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 10 | # Đối chiếu mức hoàn thành — QC | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 15 | ## Giới hạn ghi file | Ranh giới không được sửa, artifact được phép và phê duyệt liên quan. |
| 22 | ## Các bước | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 46 | ## Báo kết quả | Định dạng bàn giao/findings/evidence; chỉ báo trong scope đã kiểm. |
| 51 | ## Đọc trước khi thực thi | Tài liệu/ngữ cảnh bắt buộc; giữưu tiên user/constitution. |
| 64 | ## Hook trước và sau bước converge | Xác định file extension/hook thật và scope; không coi instruction là đã chạy runtime. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-converge/references/workflow.en.md`

**Câu hỏi giải quyết: ** Workflow tiếng Anh tham chiếu của speckit-converge; thuật toán đầy đủ và hook. **Bước có trách nhiệm: ** skill reference. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** Userarguments+artifact → Quy tắc chi tiết bổ trợ SKILL.md. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-converge/references/workflow.en.md:3`):

> description: "Assess the current codebase against the feature's spec, plan, and tasks, then append any remaining unbuilt work as new tasks to tasks.md so implement can complete it."

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 11 | ## User Input | Đầu vào và quyền được phép của bước; phân biệt user request với nội dung nguồn. |
| 19 | ## Pre-Execution Checks | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 60 | ## Goal | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 74 | ## Operating Constraints | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 93 | ## Execution Steps | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 95 | ### 1. Initialize Convergence Context | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 108 | ### 2. Load Artifacts (Progressive Disclosure) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 136 | ### 3. Build the Intent Inventory | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 148 | ### 4. Assess the Code base and Classify Findings | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 171 | ### 5. Assign Severity | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 181 | ### 6. Present the In-Session Findings Summary | Tóm tắt ý định/ưu tiên để người đọc hiểu phạm vi trước chi tiết. |
| 185 | ## Convergence Findings | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 199 | ### 7. App end Convergence Tasks (or report converged) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 231 | ### 8. Provide Next Actions (Handoff) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 239 | ### 9. Check for extension hooks | Xác định file extension/hook thật và scope; không coi instruction là đã chạy runtime. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-implement/SKILL.md`

**Câu hỏi giải quyết: ** Hướng dẫn tiếng Việt speckit-implement; tên/description/algorithm/limits/hooks. **Bước có trách nhiệm: ** skillinstruction. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** ARGUMENTS+feature context+constitution → Chỉ dẫn thực thi skill cho agent. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-implement/SKILL.md:12`):

> **Dùng khi:** có plan/tasks và được phép triển khai trong phạm vi yêu cầu.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 10 | # Triển khai theo task — Dev | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 15 | ## Các bước | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 38 | ## Báo kết quả | Định dạng bàn giao/findings/evidence; chỉ báo trong scope đã kiểm. |
| 44 | ## Đọc trước khi thực thi | Tài liệu/ngữ cảnh bắt buộc; giữưu tiên user/constitution. |
| 57 | ## Hook trước và sau bước implement | Xác định file extension/hook thật và scope; không coi instruction là đã chạy runtime. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-implement/references/workflow.en.md`

**Câu hỏi giải quyết: ** Workflow tiếng Anh tham chiếu của speckit-implement; thuật toán đầy đủ và hook. **Bước có trách nhiệm: ** skill reference. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** Userarguments+artifact → Quy tắc chi tiết bổ trợ SKILL.md. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-implement/references/workflow.en.md:3`):

> description: "Execute the implementation plan by processing and executing all tasks defined in tasks.md"

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 11 | ## User Input | Đầu vào và quyền được phép của bước; phân biệt user request với nội dung nguồn. |
| 19 | ## Pre-Execution Checks | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 55 | ## Out line | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 182 | ## Mandatory Post-Execution Hooks | Xác định file extension/hook thật và scope; không coi instruction là đã chạy runtime. |
| 217 | ## Completion Report | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 221 | ## Done When | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-plan/SKILL.md`

**Câu hỏi giải quyết: ** Hướng dẫn tiếng Việt speckit-plan; tên/description/algorithm/limits/hooks. **Bước có trách nhiệm: ** skillinstruction. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** ARGUMENTS+feature context+constitution → Chỉ dẫn thực thi skill cho agent. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-plan/SKILL.md:12`):

> **Dùng khi:** spec đã rõ và cần quyết định cách xây dựng.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 10 | # Lập kế hoạch kỹ thuật — Dev | Bối cảnh kỹ thuật hoặc quyết định kỹ thuật phải truy về nguồn/constraint. |
| 15 | ## Các bước | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 35 | ## Báo kết quả | Định dạng bàn giao/findings/evidence; chỉ báo trong scope đã kiểm. |
| 41 | ## Đọc trước khi thực thi | Tài liệu/ngữ cảnh bắt buộc; giữưu tiên user/constitution. |
| 54 | ## Hook trước và sau bước plan | Xác định file extension/hook thật và scope; không coi instruction là đã chạy runtime. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-plan/references/workflow.en.md`

**Câu hỏi giải quyết: ** Workflow tiếng Anh tham chiếu của speckit-plan; thuật toán đầy đủ và hook. **Bước có trách nhiệm: ** skill reference. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** Userarguments+artifact → Quy tắc chi tiết bổ trợ SKILL.md. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-plan/references/workflow.en.md:3`):

> description: "Execute the implementation planning workflow using the plan template to generate design artifacts."

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 11 | ## User Input | Đầu vào và quyền được phép của bước; phân biệt user request với nội dung nguồn. |
| 19 | ## Pre-Execution Checks | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 55 | ## Out line | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 69 | ## Mandatory Post-Execution Hooks | Xác định file extension/hook thật và scope; không coi instruction là đã chạy runtime. |
| 104 | ## Completion Report | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 108 | ## Phases | Nhóm việc phụ thuộc; chỉ chuyển sau khi DoD/prerequisite đủ. |
| 110 | ### Phase 0: Out line & Re search | Ghi decision/rationale/alternatives; chưa rõ thì giữ blocker thay tự chọn. |
| 133 | ### Phase 1: Design & Contracts | Ranh giới client/server hoặc storage; kiểm request/response/auth/error. |
| 157 | ## Key rules | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 162 | ## Done When | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-specify/SKILL.md`

**Câu hỏi giải quyết: ** Hướng dẫn tiếng Việt speckit-specify; tên/description/algorithm/limits/hooks. **Bước có trách nhiệm: ** skillinstruction. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** ARGUMENTS+feature context+constitution → Chỉ dẫn thực thi skill cho agent. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-specify/SKILL.md:12`):

> **Dùng khi:** cần viết spec cho một tính năng từ mô tả người dùng.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 10 | # Đặc tả yêu cầu — BA | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 15 | ## Các bước | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 44 | ## Báo kết quả | Định dạng bàn giao/findings/evidence; chỉ báo trong scope đã kiểm. |
| 50 | ## Đọc trước khi thực thi | Tài liệu/ngữ cảnh bắt buộc; giữưu tiên user/constitution. |
| 63 | ## Hook trước và sau bước specify | Xác định file extension/hook thật và scope; không coi instruction là đã chạy runtime. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-specify/references/workflow.en.md`

**Câu hỏi giải quyết: ** Workflow tiếng Anh tham chiếu của speckit-specify; thuật toán đầy đủ và hook. **Bước có trách nhiệm: ** skill reference. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** Userarguments+artifact → Quy tắc chi tiết bổ trợ SKILL.md. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-specify/references/workflow.en.md:3`):

> description: "Create or update the feature specification from a natural language feature description."

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 11 | ## User Input | Đầu vào và quyền được phép của bước; phân biệt user request với nội dung nguồn. |
| 19 | ## Pre-Execution Checks | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 55 | ## Out line | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 235 | ## Mandatory Post-Execution Hooks | Xác định file extension/hook thật và scope; không coi instruction là đã chạy runtime. |
| 270 | ## Completion Report | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 280 | ## Quick Guide lines | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 287 | ### Section Requirements | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 293 | ### For AI Generation | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 318 | ### Success Criteria Guide lines | Metric/outcome để nghiệm thu; không đọc ngưỡng kỳ vọng như số đã đo. |
| 341 | ## Done When | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-tasks/SKILL.md`

**Câu hỏi giải quyết: ** Hướng dẫn tiếng Việt speckit-tasks; tên/description/algorithm/limits/hooks. **Bước có trách nhiệm: ** skillinstruction. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** ARGUMENTS+feature context+constitution → Chỉ dẫn thực thi skill cho agent. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-tasks/SKILL.md:12`):

> **Dùng khi:** đã có spec/plan và cần danh sách việc có thể thực hiện.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 10 | # Chia việc triển khai — Dev | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 15 | ## Các bước | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 35 | ## Định dạng bắt buộc | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 46 | ## Báo kết quả | Định dạng bàn giao/findings/evidence; chỉ báo trong scope đã kiểm. |
| 51 | ## Đọc trước khi thực thi | Tài liệu/ngữ cảnh bắt buộc; giữưu tiên user/constitution. |
| 64 | ## Hook trước và sau bước tasks | Xác định file extension/hook thật và scope; không coi instruction là đã chạy runtime. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-tasks/references/workflow.en.md`

**Câu hỏi giải quyết: ** Workflow tiếng Anh tham chiếu của speckit-tasks; thuật toán đầy đủ và hook. **Bước có trách nhiệm: ** skill reference. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** Userarguments+artifact → Quy tắc chi tiết bổ trợ SKILL.md. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-tasks/references/workflow.en.md:3`):

> description: "Generate an actionable, dependency-ordered tasks.md for the feature based on available design artifacts."

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 11 | ## User Input | Đầu vào và quyền được phép của bước; phân biệt user request với nội dung nguồn. |
| 19 | ## Pre-Execution Checks | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 55 | ## Out line | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 89 | ## Mandatory Post-Execution Hooks | Xác định file extension/hook thật và scope; không coi instruction là đã chạy runtime. |
| 124 | ## Completion Report | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 138 | ## Task Generation Rules | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 144 | ### Checklist Format (REQUIRED) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 176 | ### Task Organization | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 202 | ### Phase Structure | Vị trí source/artifact được dự kiến dùng; path không là bằng chứng file đã tạo. |
| 211 | ## Done When | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-taskstoissues/SKILL.md`

**Câu hỏi giải quyết: ** Hướng dẫn tiếng Việt speckit-taskstoissues; tên/description/algorithm/limits/hooks. **Bước có trách nhiệm: ** skillinstruction. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** ARGUMENTS+feature context+constitution → Chỉ dẫn thực thi skill cho agent. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-taskstoissues/SKILL.md:12`):

> **Dùng khi:** người dùng yêu cầu tạo issues từ tasks, không phải khi chỉ muốn đọc/chỉnh tasks.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 10 | # Chuyển task thành GitHub issues — Dev | Quy tắc chuyển trạng thái hoặc tương thích; đối chiếu source/test ở đúng revision. |
| 15 | ## Các bước | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 33 | ## Báo kết quả | Định dạng bàn giao/findings/evidence; chỉ báo trong scope đã kiểm. |
| 38 | ## Đọc trước khi thực thi | Tài liệu/ngữ cảnh bắt buộc; giữưu tiên user/constitution. |
| 51 | ## Hook trước và sau bước taskstoissues | Xác định file extension/hook thật và scope; không coi instruction là đã chạy runtime. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `.agents/skills/speckit-taskstoissues/references/workflow.en.md`

**Câu hỏi giải quyết: ** Workflow tiếng Anh tham chiếu của speckit-taskstoissues; thuật toán đầy đủ và hook. **Bước có trách nhiệm: ** skill reference. **Nguồn tạo thực tế: ** Manifestcodex 1.0.6 liệt kê SKILL; metadata author github-spec-kit.Bản Việt/tùy biến đã được chỉnh local; không gán người viết mọi dòng.

**Input → sử dụng: ** Userarguments+artifact → Quy tắc chi tiết bổ trợ SKILL.md. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:.agents/skills/speckit-taskstoissues/references/workflow.en.md:3`):

> description: "Convert existing tasks into actionable, dependency-ordered GitHub issues for the feature based on available design artifacts."

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 11 | ## User Input | Đầu vào và quyền được phép của bước; phân biệt user request với nội dung nguồn. |
| 19 | ## Pre-Execution Checks | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 55 | ## Out line | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 77 | ## Post-Execution Checks | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

### `specs/001-travelai-cross-platform/README.md`

**Câu hỏi giải quyết: ** Bản đồ điều hướng tài liệu/phạm vi trong thư mục. **Bước có trách nhiệm: ** handover. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Artifact hiện có → Link tra cứu; không là acceptance. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/001-travelai-cross-platform/README.md:4`):

> > **Mã gói**: `001-travelai-cross-platform`  

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Gói Đặc Tả Kỹ Thuật 001: Phát Triển Đa Nền Tảng TravelAI 2.0 | Bối cảnh kỹ thuật hoặc quyết định kỹ thuật phải truy về nguồn/constraint. |
| 2 | ## (Feature Spec 001: TravelAI 2.0 Cross-Platform Development) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 10 | ## 📌 Tổng Quan Gói Đặc Tả | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 24 | ## 📂 Danh Mục Tài Liệu Trong Thư Mục | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 40 | ## 🎯 Ma Trận Yêu Cầu Chức Năng (FR-001 đến FR-030) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu source/test: ** TheoFR/AC tương ứng và artifact được file dẫn link.

### `specs/001-travelai-cross-platform/checklists/requirements.md`

**Câu hỏi giải quyết: ** Checklist chất lượng yêu cầu và gate mixed-delivery được giữ mở. **Bước có trách nhiệm: ** specify/clarify. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Spec/constitution + review → Trạng thái readiness, không runtime pass. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/001-travelai-cross-platform/checklists/requirements.md:3`):

> * **Mục đích**: Xác thực chất lượng yêu cầu trước khi lập kế hoạch; theo dõi các cổng làm rõ còn tồn đọng.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Bảng Kiểm Tra Chất Lượng Đặc Tả: TravelAI 2.0 (Requirements Checklist) | Đọc đúng đối tượng đánh giá: artifact hay runtime; đừng tự tick. |
| 10 | ## 1. Chất Lượng Nội Dung (Content Quality) | Độrõ/đủ của yêu cầu hoặc quality gate; không đồng nhất với test app. |
| 19 | ## 2. Tính Đầy Đủ Của Yêu Cầu (Requirement Completeness) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 32 | ## 3. Mức Độ Sẵn Sàng Của Tính Năng (Feature Readiness) | Điều kiện đọc workflow tham chiếu trước thực thi skill. |
| 42 | ## 4. Các Cổng Kiểm Soát Hiến Chương (Constitution Gates) | Đối chiếu nguyên tắcMUST, ngoại lệ và gate; chỉ liệt kê PASS khi có bằng chứng. |
| 53 | ## Ghi Chú Đánh Giá | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu source/test: ** Đếm regex checkbox 21/23; hai ô delivery và overall mở.

### `specs/001-travelai-cross-platform/contracts/booking-api.md`

**Câu hỏi giải quyết: ** HTTP route, quyền, review/pay/cancel/retry và lỗi. **Bước có trách nhiệm: ** plan/implement/verify. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Spec+data-model+plan → Hợp đồng client↔backend và test. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/001-travelai-cross-platform/contracts/booking-api.md:5`):

> Đây là hợp đồng giao tiếp giữa ứng dụng và backend cho việc đặt tour/phòng, thanh toán

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # API đặt chỗ và ngân hàng mô phỏng | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 3 | ## Tài liệu này dùng để làm gì? | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 13 | ## Quy tắc chung | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 23 | ## Danh sách API | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 42 | ## Nội dung bản xem lại trước thanh toán | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 53 | ## Lỗi và gửi lại yêu cầu | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 69 | ## Tương thích dữ liệu và API cũ | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 76 | ## Mã kiểm tra SIMULATED ngày 2026-11-21 | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 84 | ## Rollout xác nhận ngày 2026-11-21 | Claim triển khai theo ngày cần đối chiếu log/backup/test; không áp sang production khác. |

**Cách đối chiếu source/test: ** Đối chiếu BookingController/BookingService và client API; rollout note 21/11 không là test mới audit.

### `specs/001-travelai-cross-platform/contracts/storage.md`

**Câu hỏi giải quyết: ** Ownership persistence, transaction, retry, legacy, privacy, migration/restore. **Bước có trách nhiệm: ** plan/implement/verify. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Data-model+spec+schema+source → Invariant lưu trữ cho Dev/QC. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/001-travelai-cross-platform/contracts/storage.md:3`):

> Ngày: 2026-11-21. Chủ trì: Dev; review: BA (nghiệp vụ), QC (bằng chứng).

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Storage Contract — TravelAI | Ranh giới client/server hoặc storage; kiểm request/response/auth/error. |
| 7 | ## Nguồn và trạng thái | Nguồn gốc, revision và độ tin giới hạn; không coi trích dẫn là runtime proof. |
| 22 | ## Ownership và nơi lưu | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 41 | ## Transaction và retry | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 53 | ## Bảo mật và dữ liệu trên thiết bị | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 65 | ## Retention và phục hồi | Thời hạn/xóa/restore là requirement; chưa cójob/evidence thì giữ thiếu. |
| 80 | ## QC acceptance cần thực thi | Input/expected/negative cases có thể kiểm; evidence thực thi là lớp riêng. |
| 93 | ## Bản sửa ngân hàng chờ rollout ngày 2026-11-21 | Claim triển khai theo ngày cần đối chiếu log/backup/test; không áp sang production khác. |
| 102 | ## Rollout xác nhận ngày 2026-11-21 | Claim triển khai theo ngày cần đối chiếu log/backup/test; không áp sang production khác. |

**Cách đối chiếu source/test: ** Đối chiếu storage/migration/legacydecryption/retention; không coi Hibernate update là reviewed migration.

### `specs/001-travelai-cross-platform/data-model.md`

**Câu hỏi giải quyết: ** Entity/state/invariant để người viết code không tùy quyết nghiệp vụ. **Bước có trách nhiệm: ** plan design. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** FR + research + existing schema → Ràng buộc cho contracts và model/service/test. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/001-travelai-cross-platform/data-model.md:3`):

> Tất cả các bổ sung đều là các bảng JPA/PostgreSQL mang tính mở rộng thêm (additive). ID được tạo từ phía máy chủ. Thời gian được lưu trữ dưới dạng thời điểm tức thời (instants / UTC) và hiển thị theo múi giờ `Asia/Ho_Chi_Minh`. Tham chiếu người dùng trỏ tới bảng người dùng hiện có. Các giá trị số tiền đều là số nguyên **SIMULATED VND** (VND mô phỏng).

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Mô Hình Dữ Liệu — TravelAI 2.0 (Data Model) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 7 | ## Danh Mục Thực Thể & Ràng Buộc Bất Biến (Entities & Invariants) | Điều kiện luôn phải đúng; cần unit/transaction/concurrency tests. |
| 26 | ## Chuyển Đổi Trạng Thái (State Transitions) | Trạng thái/chuyển trạng thái cần kiểm input/guard/sideeffect và failure. |
| 35 | ## Lưu Giữ & Xóa Bỏ Dữ Liệu (Retention & Deletion) | Thời hạn/xóa/restore là requirement; chưa cójob/evidence thì giữ thiếu. |

**Cách đối chiếu source/test: ** Đối chiếu entity booking/security, SQL và transaction tests; SimulatedAccount trong thiết kế khác BankAccount tên code.

### `specs/001-travelai-cross-platform/plan.md`

**Câu hỏi giải quyết: ** HOW: bối cảnh kỹ thuật, constitution check, thiết kế và xác minh. **Bước có trách nhiệm: ** plan. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Spec đã rõ + constitution + repo → Thiết kế cho data-model/contracts/tasks. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/001-travelai-cross-platform/plan.md:3`):

> Nhánh: `001-travelai-cross-platform` | Đặc tả được chấp thuận: `spec.md` | Ngày cập nhật: 2026-11-22

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Kế Hoạch Triển Khai — TravelAI 2.0 (Implementation Plan) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 7 | ## Tóm Tắt (Summary) | Tóm tắt ý định/ưu tiên để người đọc hiểu phạm vi trước chi tiết. |
| 13 | ## Bối Cảnh Kỹ Thuật (Technical Context) | Ràng buộc môi trường/stack/versions; đối chiếu package/pom/source hiện tại. |
| 21 | ## Kiểm Tra Tuân Thủ Hiến Chương (Constitution Check) | Đối chiếu nguyên tắcMUST, ngoại lệ và gate; chỉ liệt kê PASS khi có bằng chứng. |
| 41 | ## Cấu Trúc Dự Án (Project Structure) | Vị trí source/artifact được dự kiến dùng; path không là bằng chứng file đã tạo. |
| 49 | ## Thiết Kế Giao Dịch (Transaction Design) | Thiết kế tính nguyên tử và retry; cần test rollback/lastseat/duplicate. |
| 57 | ## Tính Tương Thích & Chuyển Đổi Dữ Liệu (Compatibility and Migration) | Quy tắc chuyển trạng thái hoặc tương thích; đối chiếu source/test ở đúng revision. |
| 63 | ## Thứ Tự Xác Minh (Validation Order) | Thứ tự/kế hoạch xác minh; nguồn code+test đã chạy+platform phải rõ. |
| 69 | ## Theo Dõi Độ Phức Tạp (Complexity Tracking) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 75 | ## Các Bổ Sung & Cải Tiến Đã Ghi Nhận | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu source/test: ** Đối chiếu SessionService, BookingService, tests và source client thực tế.

### `specs/001-travelai-cross-platform/quickstart.md`

**Câu hỏi giải quyết: ** Cách setup/chạy và kiểm chứng, expected outcomes, giới hạn. **Bước có trách nhiệm: ** plan/verify/handover. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Plan/contracts + môi trường/fixture → Quy trình tái lập cho Dev/QC. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/001-travelai-cross-platform/quickstart.md:7`):

> Sử dụng các fixture dữ liệu giả lập (synthetic fixtures) và các thư viện phụ thuộc cục bộ. Bảo toàn các công việc cục bộ không liên quan. Cụm kiểm thử PostgreSQL phải sử dụng thư mục `/tmp` mới và cổng loopback (127.0.0.1). Cung cấp cấu hình kiểm thử rõ ràng, tắt các seeder và scheduler tự động của môi trường production, tuyệt đối không sử dụng thông tin đăng nhập production.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Hướng Dẫn Kiểm Thử & Xác Minh — TravelAI 2.0 (Validation Guide) | Phạm vi/fixture/lệnh/expected; phân biệt kế hoạch và result. |
| 5 | ## 1. Điều Kiện Tiên Quyết (Pre conditions) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 11 | ## 2. Các Bước Kiểm Tra (Checks) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 27 | ## 3. Cập Nhật UI Motion (2026-11-21) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu source/test: ** Lệnh setup chỉ là hướng dẫn; nêu PASS/FAIL/NOT RUN riêng mỗi môi trường.

### `specs/001-travelai-cross-platform/research.md`

**Câu hỏi giải quyết: ** Decision/rationale/alternatives để giải quyết bất định trước thiết kế. **Bước có trách nhiệm: ** plan research. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Điểm chưa rõ, constraint và khảo sát source → Quyết định kỹ thuật được plan sử dụng. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/001-travelai-cross-platform/research.md:3`):

> Ngày ghi nhận: 2026-11-06 (Cập nhật cải tiến UI & Motion: 2026-11-21)

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Nghiên Cứu Kỹ Thuật — TravelAI 2.0 (Re search) | Bối cảnh kỹ thuật hoặc quyết định kỹ thuật phải truy về nguồn/constraint. |
| 7 | ## 1. Ranh Giới Hệ Thống Hiện Hữu (Existing Boundaries) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 15 | ## 2. Môi Trường Kiểm Thử (Test Environment) | Phương thức kiểm chứng và môi trường; có lệnh không có nghĩa đã chạy. |
| 22 | ## 3. Xác Thực & Quản Lý Phiên (Authentication) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 28 | ## 4. Kiểm Tra & Định Kiểu Mobile (Mobile Typing & Checks) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 39 | ## 5. Tiền Tệ & Lịch Sử Giao Dịch (Currency & History) | Thiết kế tính nguyên tử và retry; cần test rollback/lastseat/duplicate. |
| 45 | ## 6. Phạm Vi Triển Khai (Scope of Execution) | Phân biệt in goals/non-goals/platform và quyền thực thi. |
| 51 | ## 7. Giao Diện Chiều Sâu Đại Dương — Ocean Depth UI (2026-11-21) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 58 | ## 8. Tích Hợp Morphicons & Chuyển Động View port FR-017 (2026-11-21) | Quy tắc chuyển trạng thái hoặc tương thích; đối chiếu source/test ở đúng revision. |

**Cách đối chiếu source/test: ** Xem opaque session/Clock/PostgreSQL; quyết định không chứng minh test đã chạy.

### `specs/001-travelai-cross-platform/spec.md`

**Câu hỏi giải quyết: ** WHAT/WHO/WHY; user stories, FR, acceptance và clarification. **Bước có trách nhiệm: ** specify/clarify. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Mô tả người dùng + constitution + quyết định được chấp nhận → Yêu cầu ổn định cho plan/checklist/tasks. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/001-travelai-cross-platform/spec.md:3`):

> **Feature Branch**: No branch created or changed; feature directory is independent of branch name.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Feature Specification: TravelAI 2.0 Cross-Platform Development | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 13 | ## Clarifications | Quyết định được ghi và vùng nghiệp vụ cần cập nhật; đối chiếu actor/date/approval, không xem là transcript đầy đủ. |
| 15 | ### Session 2026-11-04 | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 41 | ### Session 2026-11-05 | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 151 | ### Session 2026-11-06 | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 155 | ## User Scenarios & Testing *(mandatory)* | Phương thức kiểm chứng và môi trường; có lệnh không có nghĩa đã chạy. |
| 162 | ### User Story 1 - Secure ac counts and profiles (Priority: P 1) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 177 | ### User Story 2 - Discover destinations and services (Priority: P 1) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 192 | ### User Story 3 - Recognize landmarks and cultural objects (Priority: P 2) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 207 | ### User Story 4 - Request a booking and understand payment state (Priority: P 1) | Trạng thái/chuyển trạng thái cần kiểm input/guard/sideeffect và failure. |
| 236 | ### User Story 5 - Share travel experiences (Priority: P 2) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 251 | ### User Story 6 - Communicate and receive updates (Priority: P 2) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 266 | ### User Story 7 - Administer the travel system (Priority: P 1) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 281 | ### User Story 8 - Continue across platforms without losing existing behavior (Priority: P 1) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 296 | ### Edge Cases | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 308 | ## Requirements *(mandatory)* | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 310 | ### Repository Evidence and Current Capability Baseline | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 345 | ### Actors, Platform Scope, and Value | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 370 | ### Functional Requirements | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 374 | #### FR-001 — Secure account lifecycle | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 394 | #### FR-002 — Owned profiles and password updates | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 410 | #### FR-003 — Destination discovery | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 426 | #### FR-004 — Tour and hotel discovery | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 442 | #### FR-005 — Landmark recognition | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 462 | #### FR-006 — Live Vietnamese cultural object recognition | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 482 | #### FR-007 — Model provenance and release eligibility | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 502 | #### FR-008 — Durable tour and hotel bookings | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 522 | #### FR-009 — Truthful payment state | Trạng thái/chuyển trạng thái cần kiểm input/guard/sideeffect và failure. |
| 538 | #### FR-010 — Moderated travel feed | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 558 | #### FR-011 — Private real-time messaging | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 578 | #### FR-012 — Scoped in-app notifications | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 600 | #### FR-013 — Authorization and sensitive-information protection | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 616 | #### FR-014 — External transfer authorization, retention and deletion | Thời hạn/xóa/restore là requirement; chưa cójob/evidence thì giữ thiếu. |
| 652 | #### FR-015 — Authorized Admin CMS management | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 682 | #### FR-016 — Administrative accountability and destructive-action gates | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 698 | #### FR-017 — Cross-platform compatibility and accessibility | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 718 | #### FR-018 — Preservation and evidence-based migration | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 734 | #### FR-019 — Test-first verification and convergence reporting | Phương thức kiểm chứng và môi trường; có lệnh không có nghĩa đã chạy. |
| 764 | #### FR-020 — Synthetic banking records | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 798 | #### FR-021 — Simulated card validation and disclosure | Thứ tự/kế hoạch xác minh; nguồn code+test đã chạy+platform phải rõ. |
| 826 | #### FR-022 — Atomic simulated charge and duplicate prevention | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 842 | #### FR-023 — Limited inventory and pending-payment holds | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 896 | #### FR-024 — Configurable expiry and release of unpaid holds | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 938 | #### FR-025 — Payment-gated confirmation and booking lifecycle | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 990 | #### FR-026 — Explicit prepayment review and confirmation | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 1006 | #### FR-027 — Transactional cancellation, simulated refunds and inventory release | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 1075 | #### FR-028 — Confirmed-booking rescheduling review and 20% fee | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 1210 | #### FR-029 — Atomic rescheduling payment and inventory replacement | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 1230 | #### FR-030 — Complete attributable rescheduling history | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 1246 | ### Key Entities *(include if feature involves data)* | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 1270 | ## Success Criteria *(mandatory)* | Metric/outcome để nghiệm thu; không đọc ngưỡng kỳ vọng như số đã đo. |
| 1272 | ### Measurable Out com es | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 1299 | ## Assumptions | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 1301 | ### Constraints and Dependencies | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 1318 | ### Accepted Completion Decisions | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 1363 | ### Constitution Compliance Review | Đối chiếu nguyên tắcMUST, ngoại lệ và gate; chỉ liệt kê PASS khi có bằng chứng. |
| 1405 | ## Workshop refinement ngày 2026-11-21 | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 1419 | ### 2026-11-21 — Tương tác chiều sâu và xanh nước (yêu cầu trực tiếp người dùng) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 1429 | ### 2026-11-21 — FR-017 mobile motion follow-up | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 1437 | ### 2026-11-22 — FR-010/FR-017 phản hồi thả tim | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu source/test: ** Đối chiếu FR ở 08, chú ý scopeW/A/I khác Charter.

### `specs/001-travelai-cross-platform/tasks.md`

**Câu hỏi giải quyết: ** Task ID, phase, FR/story, dependency và DoD. **Bước có trách nhiệm: ** tasks/implement/converge. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Spec+plan+model+contract+research → Đơn vị triển khai và evidence cần thu. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/001-travelai-cross-platform/tasks.md:3`):

> Ngày cập nhật: 2026-11-22 | Người dùng đã phê duyệt đề xuất triển khai 6 bước cụ thể. Hai mục checklist bàn giao đã biết vẫn mở cho đến khi có bằng chứng thực tế. Mỗi nhiệm vụ đều nêu rõ yêu cầu, các phụ thuộc, file cụ thể và điều kiện hoàn thành (DoD). Quy tắc: Kiểm thử luôn đi trước hành vi (Test-First).

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Danh Sách Nhiệm Vụ — TravelAI 2.0 (Tasks) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 7 | ## Giai Đoạn 1 — Chuẩn Bị Baseline & Công Cụ (Setup) | Phase và task; chú ý dependency/các ô chưa tick. |
| 17 | ## Giai Đoạn 2 — Nền Tảng Dữ Liệu & Chính Sách (Foundations) | Phase và task; chú ý dependency/các ô chưa tick. |
| 24 | ## Giai Đoạn 3 — US1: Tài Khoản & Thao Tác Được Bảo Vệ (Accounts & Auth) | Phase và task; chú ý dependency/các ô chưa tick. |
| 32 | ## Giai Đoạn 4 — US2: Danh Mục & Chính Sách Tồn Chỗ (Catalog & Inventory) | Phase và task; chú ý dependency/các ô chưa tick. |
| 39 | ## Giai Đoạn 5 — US4: Đặt Chỗ & Ngân Hàng Mô Phỏng (Booking & Synthetic Bank) | Phase và task; chú ý dependency/các ô chưa tick. |
| 54 | ## Giai Đoạn 6 — US7: Quản Trị Hệ Thống (Administration) | Phase và task; chú ý dependency/các ô chưa tick. |
| 61 | ## Giai Đoạn 7 — US8: Tương Đương Chức Năng Mobile (Mobile Parity) | Phase và task; chú ý dependency/các ô chưa tick. |
| 68 | ## Giai Đoạn 8 — US5: Bảng Tin Kiểm Duyệt (Moderated Feed) | Phase và task; chú ý dependency/các ô chưa tick. |
| 75 | ## Giai Đoạn 9 — US6: Tin Nhắn & Nhắc Lịch (Messages & Reminders) | Phase và task; chú ý dependency/các ô chưa tick. |
| 83 | ## Giai Đoạn 10 — US3: Nhận Diện AI & Quyền Riêng Tư (Recognition & Privacy) | Consent, retention/deletion và dữ liệu cấm; test không out bound khi bị từ chối. |
| 92 | ## Giai Đoạn 11 — Bằng Chứng Bàn Giao Toàn Diện (Delivery Evidence) | Phase và task; chú ý dependency/các ô chưa tick. |
| 101 | ## Giai Đoạn 12 — UI Workshop & Kiểm Tra Ngân Hàng (2026-11-21) | Phase và task; chú ý dependency/các ô chưa tick. |
| 112 | ## Giai Đoạn 13 — Giao Diện Chiều Sâu Đại Dương (Ocean Depth UI - 2026-11-21) | Phase và task; chú ý dependency/các ô chưa tick. |
| 120 | ## Giai Đoạn 14 — Chuyển Động View port & Morphicons (2026-11-21) | Quy tắc chuyển trạng thái hoặc tương thích; đối chiếu source/test ở đúng revision. |
| 128 | ## Giai Đoạn 15 — Hiệu Ứng Thả Tim (Heart Re action - 2026-11-22) | Phase và task; chú ý dependency/các ô chưa tick. |

**Cách đối chiếu source/test: ** T006–039 nhiều mục mở; code hiện diện không tự cho tick; T038/039 nhắc validation.md đang thiếu.

### `specs/002-cinematic-3d/README.md`

**Câu hỏi giải quyết: ** Bản đồ điều hướng tài liệu/phạm vi trong thư mục. **Bước có trách nhiệm: ** handover. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Artifact hiện có → Link tra cứu; không là acceptance. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/002-cinematic-3d/README.md:4`):

> > **Mã gói**: `002-cinematic-3d`  

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Gói Đặc Tả Kỹ Thuật 002: Trải Nghiệm 3 D Cinematic & Tối Ưu UX | Bối cảnh kỹ thuật hoặc quyết định kỹ thuật phải truy về nguồn/constraint. |
| 2 | ## (Feature Spec 002: Cinematic 3 D & UX Performance Refinement) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 10 | ## 📌 Tổng Quan Gói Đặc Tả | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 22 | ## 📂 Danh Mục Tài Liệu Trong Thư Mục | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu source/test: ** kiểm navigation/tabs.ts, components motion/landmark-poc và tests portable; focus/native/WebGL performance require evidence riêng.#72 OPEN nên không gọi local UI production.

### `specs/002-cinematic-3d/audit.md`

**Câu hỏi giải quyết: ** Bối cảnh repo trước tính năng 002, source boundaries và test baseline ghi nhận. **Bước có trách nhiệm: ** discovery. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Working tree trước thiết kế 002 → Dữ kiện cho spec/plan; không bảo chứng hiện tại. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/002-cinematic-3d/audit.md:3`):

> Ngày ghi nhận: 2026-11-21 | Phạm vi: Khảo sát hiện trạng repository phục vụ tính năng Cinematic 3D

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Báo Cáo Kiểm Định Repository — TravelAI 2.0 (Repository Audit) | Định dạng bàn giao/findings/evidence; chỉ báo trong scope đã kiểm. |
| 7 | ## 1. Đường Cơ Sở & Bảo Toàn Mã Nguồn (Baseline & Preservation) | Nguồn gốc, revision và độ tin giới hạn; không coi trích dẫn là runtime proof. |
| 14 | ## 2. Quản Trị & Cấu Trúc Thực Tế (Governance & Structure) | Vị trí source/artifact được dự kiến dùng; path không là bằng chứng file đã tạo. |
| 23 | ## 3. Khảo Sát Giao Diện & Thiết Kế (Client & Design Evidence) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 32 | ## 4. Khảo Sát Nghiệp Vụ & Dữ Liệu (Domain & Data Evidence) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 41 | ## 5. Hiện Trạng Kiểm Thử (Tests & CI) | Phương thức kiểm chứng và môi trường; có lệnh không có nghĩa đã chạy. |
| 48 | ## 6. Đánh Giá Tuân Thủ Hiến Chương (Compliance) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu source/test: ** kiểm navigation/tabs.ts, components motion/landmark-poc và tests portable; focus/native/WebGL performance require evidence riêng.#72 OPEN nên không gọi local UI production.

### `specs/002-cinematic-3d/checklists/requirements.md`

**Câu hỏi giải quyết: ** Checklist chất lượng yêu cầu và gate mixed-delivery được giữ mở. **Bước có trách nhiệm: ** specify/clarify. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Spec/constitution + review → Trạng thái readiness, không runtime pass. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/002-cinematic-3d/checklists/requirements.md:3`):

> * **Ngày tạo**: 2026-11-21 (Cập nhật M2: 2026-11-22)

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Bảng Kiểm Tra Chất Lượng Đặc Tả: Cinematic 3 D (Specification Quality Checklist) | Độrõ/đủ của yêu cầu hoặc quality gate; không đồng nhất với test app. |
| 9 | ## 1. Chất Lượng Nội Dung (Content Quality) | Độrõ/đủ của yêu cầu hoặc quality gate; không đồng nhất với test app. |
| 18 | ## 2. Tính Đầy Đủ Của Yêu Cầu (Requirement Completeness) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 29 | ## 3. Mức Độ Sẵn Sàng Của Tính Năng (Feature Readiness) | Điều kiện đọc workflow tham chiếu trước thực thi skill. |
| 36 | ## 4. Rà Soát Sửa Đổi M2 (M2 Specification Amendment) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu source/test: ** kiểm navigation/tabs.ts, components motion/landmark-poc và tests portable; focus/native/WebGL performance require evidence riêng.#72 OPEN nên không gọi local UI production.

### `specs/002-cinematic-3d/checklists/ux-quality.md`

**Câu hỏi giải quyết: ** 30 câu hỏi kiểm độ rõ/đủ của yêu cầu UX. **Bước có trách nhiệm: ** checklist/review. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** UX spec/contracts → Reviewer checklist; chưa tick không tự coi PASS. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/002-cinematic-3d/checklists/ux-quality.md:3`):

> * **Ngày tạo**: 2026-11-22 | **Tính năng**: [spec.md](../spec.md)

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Bảng Kiểm Tra Chất Lượng Yêu Cầu UX: Cinematic 3 D (UX Quality Checklist) | Độrõ/đủ của yêu cầu hoặc quality gate; không đồng nhất với test app. |
| 9 | ## 1. 20 Tiêu Chí Đường Cơ Sở Ban Đầu | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 34 | ## 2. 10 Tiêu Chí Sửa Đổi Chuyển Động M2 (M2 Cinematic Motion) | Quy tắc chuyển trạng thái hoặc tương thích; đối chiếu source/test ở đúng revision. |

**Cách đối chiếu source/test: ** kiểm navigation/tabs.ts, components motion/landmark-poc và tests portable; focus/native/WebGL performance require evidence riêng.#72 OPEN nên không gọi local UI production.

### `specs/002-cinematic-3d/contracts/navigation.md`

**Câu hỏi giải quyết: ** Route/deep link/tab mapping và auth return, giữ URL. **Bước có trách nhiệm: ** plan/UX verify. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** UXFR+route cũ → Hợp đồng router/navigation tests. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/002-cinematic-3d/contracts/navigation.md:3`):

> **Mã phạm vi**: UX-FR002/003/010 | **Chủ sở hữu**: Client Router (Expo Router)

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Hợp Đồng Điều Hướng — TravelAI 2.0 (Navigation Contract) | Ranh giới client/server hoặc storage; kiểm request/response/auth/error. |
| 7 | ## 1. Nguyên Tắc Điều Hướng Cốt Lõi | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 13 | ## 2. Ánh Xạ Tuyến Đường (Route Mapping) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 36 | ## 3. Quy Tắc Vòng Đời Phase B (Phase B Lifecycle) | Nhóm việc phụ thuộc; chỉ chuyển sau khi DoD/prerequisite đủ. |

**Cách đối chiếu source/test: ** kiểm navigation/tabs.ts, components motion/landmark-poc và tests portable; focus/native/WebGL performance require evidence riêng.#72 OPEN nên không gọi local UI production.

### `specs/002-cinematic-3d/contracts/storage.md`

**Câu hỏi giải quyết: ** Ownership persistence, transaction, retry, legacy, privacy, migration/restore. **Bước có trách nhiệm: ** plan/implement/verify. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Data-model+spec+schema+source → Invariant lưu trữ cho Dev/QC. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/002-cinematic-3d/contracts/storage.md:3`):

> **Mã phạm vi**: UX-FR010 | **Trạng thái**: Bảo toàn toàn bộ kiến trúc lưu trữ hiện có

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Hợp Đồng Lưu Trữ & Bảo Toàn Dịch Vụ — UX 3 D (Storage Preservation Contract) | Ranh giới client/server hoặc storage; kiểm request/response/auth/error. |
| 7 | ## 1. Nguyên Tắc Bảo Toàn | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 13 | ## 2. Bảo Mật Dữ Liệu Phía Client | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 22 | ## 3. Quy Chuẩn Kiểm Thử | Phạm vi/fixture/lệnh/expected; phân biệt kế hoạch và result. |

**Cách đối chiếu source/test: ** kiểm navigation/tabs.ts, components motion/landmark-poc và tests portable; focus/native/WebGL performance require evidence riêng.#72 OPEN nên không gọi local UI production.

### `specs/002-cinematic-3d/contracts/ui-interactions.md`

**Câu hỏi giải quyết: ** Scroll/press/menu/reduced motion/focus và nguồn trạng thái thật. **Bước có trách nhiệm: ** plan/UX verify. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** UXFR+design decisions → Hành vi UI và test case. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/002-cinematic-3d/contracts/ui-interactions.md:3`):

> **Mã phạm vi**: UX-FR001/004–009 | **Trọng tâm**: Tương tác ổn định, cử chỉ và phản hồi thị giác

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Hợp Đồng Tương Tác Giao Diện — UX 3 D (UI Interaction Contract) | Ranh giới client/server hoặc storage; kiểm request/response/auth/error. |
| 7 | ## 1. Ranh Giới Cuộn Trang & Không Gian 3 D | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 18 | ## 2. Phản Hồi Tương Tác Nút Bấm (`ButtonFeedback` / `Action`) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 28 | ## 3. Menu Thả Xuống (`Dropdown`) | Tương tác/focus/key board/Back và accessibility; không chỉ animation. |
| 37 | ## 4. Bề Mặt & Ngôn Ngữ Thiết Kế | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu source/test: ** kiểm navigation/tabs.ts, components motion/landmark-poc và tests portable; focus/native/WebGL performance require evidence riêng.#72 OPEN nên không gọi local UI production.

### `specs/002-cinematic-3d/data-model.md`

**Câu hỏi giải quyết: ** Entity/state/invariant để người viết code không tùy quyết nghiệp vụ. **Bước có trách nhiệm: ** plan design. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** FR + research + existing schema → Ràng buộc cho contracts và model/service/test. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/002-cinematic-3d/data-model.md:3`):

> Cập nhật: 2026-11-22 | Phạm vi: UX-FR001–010. Thiết kế hoàn toàn phía client, không thay đổi entity hoặc schema cơ sở dữ liệu. Các model `User`, `Place`, `Post`, `Booking`, `Review`, `Session` và payload hiện có giữ nguyên. Thiết kế `LandmarkAsset`/`Hotspot` gốc tiếp tục duy trì hoãn theo phạm vi C3D ban đầu.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Mô Hình Trạng Thái UX & 3 D — TravelAI 2.0 (UX State Models) | Trạng thái/chuyển trạng thái cần kiểm input/guard/sideeffect và failure. |
| 7 | ## 1. TabDefinition (Định Nghĩa Tab Điều Hướng) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 17 | ## 2. ButtonFeedback (Phản Hồi Tương Tác Nút Bấm) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 28 | ## 3. DropdownItem & DropdownState (Menu Thả Xuống) | Trạng thái/chuyển trạng thái cần kiểm input/guard/sideeffect và failure. |
| 40 | ## 4. EvidenceRecord (Bản Ghi Bằng Chứng Kiểm Thử UX) | Phạm vi/fixture/lệnh/expected; phân biệt kế hoạch và result. |
| 50 | ## 5. Trạng Thái Hiển Thị / Reveal M2 (M2 Visibility/Reveal State) | Trạng thái/chuyển trạng thái cần kiểm input/guard/sideeffect và failure. |

**Cách đối chiếu source/test: ** kiểm navigation/tabs.ts, components motion/landmark-poc và tests portable; focus/native/WebGL performance require evidence riêng.#72 OPEN nên không gọi local UI production.

### `specs/002-cinematic-3d/plan.md`

**Câu hỏi giải quyết: ** HOW: bối cảnh kỹ thuật, constitution check, thiết kế và xác minh. **Bước có trách nhiệm: ** plan. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Spec đã rõ + constitution + repo → Thiết kế cho data-model/contracts/tasks. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/002-cinematic-3d/plan.md:3`):

> **Nhánh**: `feature/travelai-v2` | **Ngày**: 2026-11-22 | **Đặc tả**: [Bản sửa đổi UX được phê duyệt](spec.md)  

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Kế Hoạch Triển Khai: Hiệu Năng UX & Điều Hướng 3 D — TravelAI 2.0 (Plan) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 8 | ## 1. Tóm Tắt (Summary) | Tóm tắt ý định/ưu tiên để người đọc hiểu phạm vi trước chi tiết. |
| 22 | ## 2. Bối Cảnh Kỹ Thuật (Technical Context) | Ràng buộc môi trường/stack/versions; đối chiếu package/pom/source hiện tại. |
| 33 | ## 3. Kiểm Tra Tuân Thủ Hiến Chương (Constitution Check) | Đối chiếu nguyên tắcMUST, ngoại lệ và gate; chỉ liệt kê PASS khi có bằng chứng. |
| 51 | ## 4. Kiến Trúc & Tái Sử Dụng Mã Nguồn Theo Giai Đoạn | Phase và task; chú ý dependency/các ô chưa tick. |
| 53 | ### Giai đoạn A — Cuộn Trang Ổn Định & Chuyển Động Cinematic (M2 Correction) | Quy tắc chuyển trạng thái hoặc tương thích; đối chiếu source/test ở đúng revision. |
| 59 | ### Giai đoạn B — Thanh Điều Hướng Hợp Nhất (Unified Navigation) | Phase và task; chú ý dependency/các ô chưa tick. |
| 67 | ### Giai đoạn C — Phản Hồi Trạng Thái Nút Bấm (`ButtonFeedback`) | Phase và task; chú ý dependency/các ô chưa tick. |
| 71 | ### Giai đoạn D — Menu Thả Xuống Trợ Năng (`Dropdown`) | Phase và task; chú ý dependency/các ô chưa tick. |
| 75 | ### Giai đoạn E — Trực Quan Hóa 3 D & Bề Mặt Xanh Đại Dương | Phase và task; chú ý dependency/các ô chưa tick. |

**Cách đối chiếu source/test: ** kiểm navigation/tabs.ts, components motion/landmark-poc và tests portable; focus/native/WebGL performance require evidence riêng.#72 OPEN nên không gọi local UI production.

### `specs/002-cinematic-3d/quickstart.md`

**Câu hỏi giải quyết: ** Cách setup/chạy và kiểm chứng, expected outcomes, giới hạn. **Bước có trách nhiệm: ** plan/verify/handover. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Plan/contracts + môi trường/fixture → Quy trình tái lập cho Dev/QC. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/002-cinematic-3d/quickstart.md:3`):

> **Mã phạm vi**: UX-FR001–010 | **Trạng thái**: Bản sửa đổi tài liệu M2 đã được phê duyệt. Triển khai và bằng chứng Phase A trước đó được bảo toàn. Thư mục thực thi: `/home/ngoc49/WorkSpace/travel-ai-system-public`. Không sử dụng dữ liệu riêng tư, dịch vụ đám mây có tính phí hoặc public preview cho các fixture kiểm thử tự động.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Hướng Dẫn Kiểm Thử & Xác Minh UX 3 D — TravelAI 2.0 (Validation Guide) | Phạm vi/fixture/lệnh/expected; phân biệt kế hoạch và result. |
| 7 | ## 1. Điều Kiện Tiên Quyết (Approval Prerequisites) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 13 | ## 2. Đo Đạc Baseline Trước Phase A | Nhóm việc phụ thuộc; chỉ chuyển sau khi DoD/prerequisite đủ. |
| 19 | ## 3. Các Lệnh Cục Bộ (Planned Local Commands) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 24 | # Kiểm tra lint, type check và các bài test portable phía client | Phương thức kiểm chứng và môi trường; có lệnh không có nghĩa đã chạy. |
| 27 | # Kiểm thử backend trên PostgreSQL cô lập | Phạm vi/fixture/lệnh/expected; phân biệt kế hoạch và result. |
| 30 | # Kiểm thử bộ test AI giả lập | Phương thức kiểm chứng và môi trường; có lệnh không có nghĩa đã chạy. |
| 34 | ### Lệnh kiểm thử thành phần & E2E (Sau khi phê duyệt harness): | Phạm vi/fixture/lệnh/expected; phân biệt kế hoạch và result. |
| 40 | ### Lệnh kiểm tra xuất bundle (Output ngoài thư mục source): | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 50 | ## 4. Chuỗi Ca Kiểm Thử Nghiệm Thu (Acceptance Sequence) | Input/expected/negative cases có thể kiểm; evidence thực thi là lớp riêng. |

**Cách đối chiếu source/test: ** kiểm navigation/tabs.ts, components motion/landmark-poc và tests portable; focus/native/WebGL performance require evidence riêng.#72 OPEN nên không gọi local UI production.

### `specs/002-cinematic-3d/research.md`

**Câu hỏi giải quyết: ** Decision/rationale/alternatives để giải quyết bất định trước thiết kế. **Bước có trách nhiệm: ** plan research. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Điểm chưa rõ, constraint và khảo sát source → Quyết định kỹ thuật được plan sử dụng. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/002-cinematic-3d/research.md:3`):

> Ghi nhận: 2026-11-21 (Cập nhật Web POC & M2 Motion: 2026-11-22)

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Nghiên Cứu Khả Năng Tương Thích & Tài Nguyên 3 D — TravelAI 2.0 (Re search) | Ghi decision/rationale/alternatives; chưa rõ thì giữ blocker thay tự chọn. |
| 7 | ## 1. Ma Trận Tương Thích Thư Viện Đã Cài Đặt (Install ed Compatibility Matrix) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 23 | ## 2. Đánh Giá Bản Quyền Mô Hình 3 D Sketchfab | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 30 | ## 3. Các Quyết Định Thiết Kế UX & Motion (R1–R5) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 32 | ### R1. Điều Hướng (Navigation) | Route/deep link và navigation contract; test native/browser cần riêng. |
| 36 | ### R2. Tối Ưu Chuyển Động (Motion Refinement - M2) | Quy tắc chuyển trạng thái hoặc tương thích; đối chiếu source/test ở đúng revision. |
| 41 | ### R3. Menu Thả Xuống (Dropdown Primitives) | Tương tác/focus/key board/Back và accessibility; không chỉ animation. |
| 45 | ### R4. Bộ Khung Kiểm Thử (Test Harness) | Phương thức kiểm chứng và môi trường; có lệnh không có nghĩa đã chạy. |
| 48 | ### R5. Bảo Tồn Dịch Vụ & Đo Đạc (Services & Measurement) | Protocol đo đúng device/build/fixture before-after; NOT MEASURED không PASS. |
| 54 | ## 4. Triển Khai Web 3 D POC (2026-11-22) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu source/test: ** kiểm navigation/tabs.ts, components motion/landmark-poc và tests portable; focus/native/WebGL performance require evidence riêng.#72 OPEN nên không gọi local UI production.

### `specs/002-cinematic-3d/review-package.md`

**Câu hỏi giải quyết: ** Gói review phương án 3 D/token/native và approval boundary. **Bước có trách nhiệm: ** review-plan. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Audit/research/spec → Quyết định review và việc cần làm rõ. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/002-cinematic-3d/review-package.md:3`):

> Ngày 2026-11-21. Repo travel-ai-system-public, branch feature/travelai-v2.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Hồ sơ đề xuất để duyệt — Cinematic 3 D | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 6 | ## Trình tự và gate | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 17 | ## Cinematic UX và token đề xuất | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 36 | ## Kiến trúc sơ bộ | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 62 | ## Reuse API, storage và rollback | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 68 | ## Performance budget đề xuất — CHƯA NGHIỆM THU | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 85 | ## Breakdown sơ bộ và truy vết | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 109 | ## Bộ test dự kiến | Phương thức kiểm chứng và môi trường; có lệnh không có nghĩa đã chạy. |
| 115 | ## Rủi ro và cách xử lý | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 131 | ## Kết quả stage và phần bàn giao | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu source/test: ** kiểm navigation/tabs.ts, components motion/landmark-poc và tests portable; focus/native/WebGL performance require evidence riêng.#72 OPEN nên không gọi local UI production.

### `specs/002-cinematic-3d/spec.md`

**Câu hỏi giải quyết: ** WHAT/WHO/WHY; user stories, FR, acceptance và clarification. **Bước có trách nhiệm: ** specify/clarify. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Mô tả người dùng + constitution + quyết định được chấp nhận → Yêu cầu ổn định cho plan/checklist/tasks. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/002-cinematic-3d/spec.md:4`):

> **Nhánh**: `feature/travelai-v2` | **Ngày tạo**: 2026-11-21 | **Cập nhật M2**: 2026-11-22  

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Đặc Tả Tính Năng: Trải Nghiệm 3 D Cinematic & Tối Ưu UX — TravelAI 2.0 | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 2 | ## (Feature Specification: TravelAI Cinematic 3 D & UX Refinement) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 9 | ## 1. Kịch Bản Người Dùng & Kiểm Thử (User Scenarios & Testing) | Phương thức kiểm chứng và môi trường; có lệnh không có nghĩa đã chạy. |
| 11 | ### User Story 1 — Khám phá địa danh 3 D trước khi quyết định chuyến đi (Ưu tiên: P 1) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 21 | ### User Story 2 — Khám phá ngữ cảnh điểm đến (Ưu tiên: P 2) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 26 | ### User Story 3 — Trạng thái quét & Nhận diện AI minh bạch (Ưu tiên: P 2) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 33 | ## 2. Ma Trận Yêu Cầu Chức Năng 3 D (C 3 D-FR-001 đến C 3 D-FR-014) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 54 | ## 3. Bản Sửa Đổi Tối Ưu UX & Điều Hướng (UX Performance & Navigation — 2026-11-22) | Route/deep link và navigation contract; test native/browser cần riêng. |
| 58 | ### User Stories Bổ Sung: | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 63 | ### Bổ Sung Yêu Cầu Chức Năng UX: | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu source/test: ** kiểm navigation/tabs.ts, components motion/landmark-poc và tests portable; focus/native/WebGL performance require evidence riêng.#72 OPEN nên không gọi local UI production.

### `specs/002-cinematic-3d/tasks.md`

**Câu hỏi giải quyết: ** Task ID, phase, FR/story, dependency và DoD. **Bước có trách nhiệm: ** tasks/implement/converge. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Spec+plan+model+contract+research → Đơn vị triển khai và evidence cần thu. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/002-cinematic-3d/tasks.md:3`):

> **Đầu vào**: `spec.md`, `plan.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`.  

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Danh Sách Nhiệm Vụ: Cải Tiến UX & Trải Nghiệm 3 D — TravelAI 2.0 (Tasks) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 8 | ## Giai Đoạn 1 — Thiết Lập & Ủy Quyền (Phase 1 — Setup) | Nhóm việc phụ thuộc; chỉ chuyển sau khi DoD/prerequisite đủ. |
| 16 | ## Giai Đoạn 2 — Nền Tảng Dữ Liệu Kiểm Thử (Phase 2 — Foundation) | Phạm vi/fixture/lệnh/expected; phân biệt kế hoạch và result. |
| 22 | ## Giai Đoạn 3 — US1 / Phase A: Cuộn Trang Ổn Định (Stable Scrolling) | Nhóm việc phụ thuộc; chỉ chuyển sau khi DoD/prerequisite đủ. |
| 31 | ## Giai Đoạn 4 — US2 / Phase B: Điều Hướng Hợp Nhất (Unified Navigation) | Nhóm việc phụ thuộc; chỉ chuyển sau khi DoD/prerequisite đủ. |
| 41 | ## Giai Đoạn 5 — US3 / Phase C: Phản Hồi Trạng Thái Nút Bấm (Button Feedback) | Nhóm việc phụ thuộc; chỉ chuyển sau khi DoD/prerequisite đủ. |
| 50 | ## Giai Đoạn 6 — US3 / Phase D: Menu Thả Xuống Trợ Năng (Accessible Dropdown) | Nhóm việc phụ thuộc; chỉ chuyển sau khi DoD/prerequisite đủ. |
| 60 | ## Giai Đoạn 7 — US1 / Phase E: Bề Mặt Tĩnh Xanh Đại Dương & Ranh Giới 3 D | Nhóm việc phụ thuộc; chỉ chuyển sau khi DoD/prerequisite đủ. |
| 68 | ## Giai Đoạn 8 — Phase F: Xác Minh Đa Nền Tảng Toàn Diện | Cần actual/expected và source state, môi trường; không dùng build thay behavior. |
| 78 | ## Các Nhiệm Vụ Bổ Sung Đã Hoàn Thành (M2 & Web 3 D POC) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu source/test: ** kiểm navigation/tabs.ts, components motion/landmark-poc và tests portable; focus/native/WebGL performance require evidence riêng.#72 OPEN nên không gọi local UI production.

### `specs/002-cinematic-3d/ux-review.md`

**Câu hỏi giải quyết: ** Phân tích UX/scroll/tab/dropdown và protocolmetric. **Bước có trách nhiệm: ** research/review. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Source+UX request+platform references → Đề xuất/bằng chứng còn thiếu cho plan. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/002-cinematic-3d/ux-review.md:3`):

> > Historical audit proposal. UX spec approval subsequently recorded in spec.md; current plan/tasks/contracts/quickstart supersede earlier pending-review notes below. Audit observations remain evidence of pre-implementation source.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # UX audit và đề xuất duyệt — 2026-11-22 | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 7 | ## 1. Audit cuộn và rủi ro chi phí | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 25 | ## 2. Navigation hiện tại và proposal | Route/deep link và navigation contract; test native/browser cần riêng. |
| 45 | ## 3. Motion tokens đề xuất | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 59 | ## 4. Dropdown đề xuất | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 67 | ## 5. Files dự kiến thay đổi sau approval | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 74 | ## 6. Regression cases đã chuẩn bị — tất cả NOT RUN cho behavior mới | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 94 | ## 7. Measurement protocol và trạng thái | Protocol đo đúng device/build/fixture before-after; NOT MEASURED không PASS. |
| 109 | ## 8. Stage handoff và compliance | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu source/test: ** kiểm navigation/tabs.ts, components motion/landmark-poc và tests portable; focus/native/WebGL performance require evidence riêng.#72 OPEN nên không gọi local UI production.

### `specs/README.md`

**Câu hỏi giải quyết: ** Bản đồ điều hướng tài liệu/phạm vi trong thư mục. **Bước có trách nhiệm: ** handover. **Nguồn tạo thực tế: ** Artifact dự án; workflow mô tả agent có tạo sửa, nhưng raw prompt/authorship từng lần UNKNOWN.

**Input → sử dụng: ** Artifact hiện có → Link tra cứu; không là acceptance. File sai/thiếu có thể làm agent hiểu sai phạm vi/đường dẫn/gate; phải sửa artifact chủ quản và review lan truyền, không lấp bằng code ngẫu nhiên. **File này không tự chứng minh code đã hoàn thành**.

**Ví dụ thật** (`L:specs/README.md:3`):

> Chào mừng bạn đến với trung tâm tài liệu đặc tả kỹ thuật và kiến trúc hệ thống của dự án **TravelAI 2.0**. Toàn bộ tài liệu được xây dựng theo chuẩn **GitHub Spec Kit** kết hợp với **Hiến chương Quản trị TravelAI 2.0 (TAGF-v2.0)** nhằm đảm bảo tính minh bạch, truy vết yêu cầu (traceability) và quy chuẩn kiểm thử Test-First.

**Heading chính và cách đọc: **

| Dòng | Heading thật | Ý nghĩa khi học/review |
|---|---|---|
| 1 | # Hệ Thống Đặc Tả Kỹ Thuật Phần Mềm TravelAI (Spec Kit Master Index) | Bối cảnh kỹ thuật hoặc quyết định kỹ thuật phải truy về nguồn/constraint. |
| 7 | ## 🏛️ Cấu Trúc Thư Mục Spec Kit | Bản đồ module/artifact giúp định vị implementation; kiểm path thật. |
| 49 | ## 📋 Tóm Tắt Hai Gói Tính Năng Trọng Tâm | Tóm tắt phạm vi và thứ tự thực hiện; không thay FR/DoD. |
| 51 | ### 1. Gói 001: Phát Triển Đa Nền Tảng (`001-travelai-cross-platform`) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 61 | ### 2. Gói 002: Trải Nghiệm 3 D Cinematic & Tối Ưu UX (`002-cinematic-3d`) | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |
| 73 | ## 📖 Hướng Dẫn Dành Cho Kỹ Sư & Đánh Giá Viên | Mục này cung cấp chi tiết cho mục đích của file nêu trên. Đọc phần thân và tham chiếu; đối chiếu với artifact/source liên quan, không xem heading là bằng chứng hoàn thành. |

**Cách đối chiếu: ** script/config/skill hướng dẫn bước nào đọc và ghi file nào; đọc code diff/runtime log trước khi kết luận workflow đã được chạy.

## Constitution thực tế: từ nguyên tắc đến bằng chứng

| Nguyên tắc | Nghĩa vụ | Evidence khả dụng | Giới hạn |
|---|---|---|---|
|I Test-first/Quality|AC trước triển khai, test trước hành vi, chạy sau task; fail/skip không Done|Constitution: 5; taskT 052 ghi red→green; 30 portable PASS mới|Không có timeline cho toàn bộ task; không gọi 100% TDD|
|II Privacy/security|Không gửi dữ liệu ngoài ủy quyền; synthetic fixture; server ownership/RBAC|ApiSecurity: 29, SessionService: 39; AI /detect consent; storage contract|Retention/xóa/restore chưa đủ; external enrichment approval không suy từ boolean|
|III–V Spec/clarify/plan gates|WHAT/WHO/WHY, FR ổn định, mơ hồ blocking; review trước sau plan|30 FR/Q1–Q3/planConstitutionCheck|Accepted trong artifact không là raw approval transcript|
|VI–VII Dependency/analysis|FR→task→DoD/test; cross artifact coverage|tasksT 001–053; analyze skill|Nhiều task còn mở, analysis run lịch sử chưa có|
|VIII Controlled implement|Gate/authorization phải rõ, giữ local work|plan: 28–36 ghi ngoại lệ 6 bước; checklist 21/23 giữ nguyên|Ủy quyền không thay delivery evidence|
|IX Convergence|Mọi FR bắt buộc current test PASS và full coverage|21/23, T036–039, T043/T045/T053 mở|**NOT CONVERGED**|
|X Cross platform/preservation|Incremental, reuse backend/Postgres, bảo toàn dữ liệu|plan/research/storage, legacyadapters|SpeciOS còn chưa nghiệm thu; Charter nộp loại iOS|
|XI Every stage|Mọi bước kiểm constitution và record ngoại lệ|AGENTS/skills/plan check|Có quy định không chứng minh mọi lần thực thi đều đúng|

Không chép claim “tuân thủ toàn bộ 11 nguyên tắc” từ audit 002 thành chứng nhận. Cần tách kiểm chỉ-tài-liệu với toàn bộ yêu cầu runtime của sản phẩm.
