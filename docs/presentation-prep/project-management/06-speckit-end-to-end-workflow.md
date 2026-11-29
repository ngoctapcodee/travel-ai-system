# Truy vết từ prompt đến tài liệu, code, test và hội tụ

Ngày đối chiếu: 22/11/2026 (Asia/Ho_Chi_Minh). Theo xác nhận cuối của Ngọc trong chat: **23/11 lên trình bày trước; nếu pass thì không cần dự buổi chính thức 30/11**. Đây là thông tin người dùng xác nhận, chưa có thông báo giảng viên đính kèm. Không dùng lịch cũ 16/11 trong hồ sơ 15/11 làm lịch hiện hành.

Quy ước nguồn: `L:` là working tree `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c78759701675f23e8f7b512ef56a07c0dc7` **cộng sửa đổi chưa commit**. `T:` là bản main nhóm đã lưu ở `/tmp/travelai-audit/team-current`, revision `1810727e2a31370655c138ddfdaea14c010ab6f2`. `V1:` là `/home/ngoc49/WorkSpace/travelai-team-work`, HEAD `a43436d`. `GV:` là tài liệu gốc trong `/home/ngoc49/Downloads`; số p là **trang vật lý PDF**, không phải số in ở footer. `HS:` là hồ sơ TravelAI trong Downloads, cũng dùng trang vật lý. Mọi file: dòng `L:` phải mở trên working tree này; không gắn dòng local cho production.

VERIFIED = xác nhận trong phạm vi nêu rõ; PARTIAL = có một phần bằng chứng; NOT FOUND = chưa tìm được trong nguồn đã khảo sát; UNKNOWN = chưa xác định được. “Có source”, “test PASS”, “đã merge”, “đã deploy”, “được stakeholder nghiệm thu” là các kết luận riêng. Kiến thức diễn giải bổ sung và prompt tái dựng luôn được ghi nhãn, không phải lời giảng hay lịch sử đã phục hồi.

## Sơ đồ học quy trình, không phải transcript lịch sử

```mermaid
flowchart TD
  P[Prompt và bối cảnh] --> C[Constitution]
  C --> S[Specify: spec + requirements checklist]
  S --> Q[Clarify: quyết định ghi vào spec]
  Q --> G{Review yêu cầu và gate}
  G --> PL[Plan + research + model + contracts + quickstart]
  PL --> CK[Checklist theo domain]
  CK --> T[Tasks: FR, dependency, test, DoD]
  T --> A[Analyze: chỉ đọc tìm mâu thuẫn]
  A --> I[Agent implement test trước hành vi]
  I --> V[Test và human review trên source cụ thể]
  V --> CV[Converge đối chiếu source với ý định]
  CV -->|Thiếu| T
  CV -->|Đủ evidence bắt buộc| AC[Acceptance bởi người có thẩm quyền]
```

Tại TravelAI local: **NOT CONVERGED** theo gate còn mở, dù nhiều hành vi đã có code. Quy trình có vòng lặp; checklist có thể được specify tạo trước plan, custom checklist có thể được tạo sau plan, không là một chuỗi cứng duy nhất.

## Lịch sử khôi phục được và điều không thể suy ra

- Metadata init ghi 04/11; spec có Input và Clarifications session 04–06/11; Q1–Q3 ghiAccepted 06/11. Đây là lời ghi trong artifact; raw chat không đính kèm.
- Spec cuối ghi audit 06/11 vẫn Expo starter/type check fail và 2 gate mở. Plan/tasks ghi đã được phê duyệt đề xuất 6 bước để triển khai/thu evidence. Không lấy audit cũ này đánh giá code 22/11.
- T001–005 vàT 007 đã tick; nhiềuT 006–039 còn mở dù code hiện diện. T040–053 là refinement 21–22/11. Đây là trạng thái tài liệu, không chứng minh thứ tự thực thi hoặc test-first mọi task.
- Feature 002 tạo ngày 21/11, có amendment M 2/WebPOC 22/11. `feature.json`trỏ 002. Issue #72 yêu cầu chọn lọc Spec Kit của Ngọc qua 003 trong repo nhóm; không tự ghi đè constitution nhóm.
- Git public local chỉ 3 commit trên main cá nhân; spec được copy/import và đã sửa local. Không có chuỗi commit mỗi prompt→file đủ để phục hồi 100% lịch sử.

## BƯỚC 1 — PROMPT KHỞI TẠO

**A. Mục đích: ** Đặt mục tiêu và quyền truy cập, phân biệt khảo sát với implement.

**B. Thực tế: PARTIAL.** Spec Input ở 001/spec.md: 9 nói inspect frontend/admin/backend/AI/Expo; không cho implementation ở bước đó. Mức VERIFIED chỉ áp dụng artifact tồn tại/nội dung, không xác nhận đã gọi đúng skill theo lịch sử.

**C. Prompt thực tế: ** PROMPT GỐC KHÔNG KHÔI PHỤC ĐƯỢC trong các artifact/Git/hồ sơ đã đọc. Với bước Clarify cóQ&Ađượcghi, song không coi là full transcript.

**D. Prompt minh họa — TÁI DỰNG, KHÔNG PHẢI LỊCH SỬ: **

> Hãy khảo sát TravelAI hiện có, ghi scope và điểm chưa rõ; giữ nguyên source, không gọi dịch vụ ngoài.

**E. Skill: ** `Không xác định một skill cho prompt khởi tạo`. Không thực thi workflow này trong audit.

**F. Đầu vào: ** Yêu cầu+source cũ+constraint.

**G. Xử lý: ** Đặt mục tiêu và quyền truy cập, phân biệt khảo sát với implement. Ba sh script chuẩn bị path/template; agent diễn giải/viết nội dung; con người có trách nhiệm review.

**H. Đầu ra: ** Input tóm tắt được lưu trong spec, không raw prompt.

**I. Trích Markdown thật: **

```markdown
**Status**: Specification decisions accepted on 2026-11-06. Delivery-verification evidence and overall checklist completion remain open under FR-019.
```

Nguồn:`L:specs/001-travelai-cross-platform/spec.md:7`. Trích status là dấu mốc chung; ví dụ chi tiết mỗi file ở 07.

**J. Kiểm đúng/sai: ** Kiểm constraint/actor/platform/permission trước nhận WHAT; bản đã tóm tắt không là prompt gốc.

**K. Liên hệ quản trị: ** gắn requirement với scope được duyệt; thay đổi phải xem WBS/dependency/effort/risk; chất lượng và Done phải theo evidence; thiếu quyết định thì ghi UNKNOWN/blocker.

**L. Bước sau nhận: ** Input tóm tắt được lưu trong spec, không raw prompt; người nhận kiểm version/feature/approval và không chuyển claim tài liệu thành runtime fact.

## BƯỚC 2 — CONSTITUTION

**A. Mục đích: ** Chuẩn hóaMUST và gate.

**B. Thực tế: VERIFIED.** constitution 2.0.0 có 11 nguyên tắc; version/footer ở cuối file. Mức VERIFIED chỉ áp dụng artifact tồn tại/nội dung, không xác nhận đã gọi đúng skill theo lịch sử.

**C. Prompt thực tế: ** PROMPT GỐC KHÔNG KHÔI PHỤC ĐƯỢC trong các artifact/Git/hồ sơ đã đọc. Với bước Clarify cóQ&Ađượcghi, song không coi là full transcript.

**D. Prompt minh họa — TÁI DỰNG, KHÔNG PHẢI LỊCH SỬ: **

> $speckit-constitution Thiết lập nguyên tắc test-first, privacy và governance; chỉ sửa constitution theo quyết định đã chấp nhận.

**E. Skill: ** `.agents/skills/speckit-constitution/SKILL.md`. Không thực thi workflow này trong audit.

**F. Đầu vào: ** Repo+nguyên tắc người dùng.

**G. Xử lý: ** Chuẩn hóaMUST và gate. Ba sh script chuẩn bị path/template; agent diễn giải/viết nội dung; con người có trách nhiệm review.

**H. Đầu ra: ** .specify/memory/constitution.md.

**I. Trích Markdown thật: **

```markdown
Mọi tính năng mới **BẮT BUỘC** phải có các bài kiểm thử tự động (automated tests) phù hợp. Tiêu chí nghiệm thu có thể đo lường và các ca kiểm thử tương ứng **BẮT BUỘC** phải được định nghĩa trước khi triển khai mã nguồn; các bài kiểm thử thực thi được **BẮT BUỘC** phải được viết trước hành vi mà chúng kiểm chứng (Test-First). Các bài kiểm thử liên quan **BẮT BUỘC** phải chạy sau mỗi nhiệm vụ triển khai. Một nhiệm vụ **TUYỆT ĐỐI KHÔNG ĐƯỢC** đánh dấu hoàn thành khi các bài kiểm thử bắt buộc thất 
```

Nguồn:`L:.specify/memory/constitution.md:7`. Trích status là dấu mốc chung; ví dụ chi tiết mỗi file ở 07.

**J. Kiểm đúng/sai: ** Đối chiếu 11 nguyên tắc, governance/version; không đổi nguyên tắc để đóng gate.

**K. Liên hệ quản trị: ** gắn requirement với scope được duyệt; thay đổi phải xem WBS/dependency/effort/risk; chất lượng và Done phải theo evidence; thiếu quyết định thì ghi UNKNOWN/blocker.

**L. Bước sau nhận: ** .specify/memory/constitution.md; người nhận kiểm version/feature/approval và không chuyển claim tài liệu thành runtime fact.

## BƯỚC 3 — SPECIFY

**A. Mục đích: ** Tạo WHAT/WHO/WHY, FR/US/AC và checklist.

**B. Thực tế: VERIFIED.** FR-001–030/US01–08; scopeW/A/I và cultural A/I. Mức VERIFIED chỉ áp dụng artifact tồn tại/nội dung, không xác nhận đã gọi đúng skill theo lịch sử.

**C. Prompt thực tế: ** PROMPT GỐC KHÔNG KHÔI PHỤC ĐƯỢC trong các artifact/Git/hồ sơ đã đọc. Với bước Clarify cóQ&Ađượcghi, song không coi là full transcript.

**D. Prompt minh họa — TÁI DỰNG, KHÔNG PHẢI LỊCH SỬ: **

> $speckit-specify Đặc tả mở rộng đa nền tảng theo constitution; giữ ID yêu cầu, acceptance và phạm vi được chấp thuận.

**E. Skill: ** `.agents/skills/speckit-specify/SKILL.md`. Không thực thi workflow này trong audit.

**F. Đầu vào: ** Constitution+description+spec-template.

**G. Xử lý: ** Tạo WHAT/WHO/WHY, FR/US/AC và checklist. Ba sh script chuẩn bị path/template; agent diễn giải/viết nội dung; con người có trách nhiệm review.

**H. Đầu ra: ** spec.md +checklists/requirements.md +feature.json.

**I. Trích Markdown thật: **

```markdown
**Status**: Specification decisions accepted on 2026-11-06. Delivery-verification evidence and overall checklist completion remain open under FR-019.
```

Nguồn:`L:specs/001-travelai-cross-platform/spec.md:7`. Trích status là dấu mốc chung; ví dụ chi tiết mỗi file ở 07.

**J. Kiểm đúng/sai: ** Kiểm ID, negative case, AC đo được; đừng coi file đã tồn tại là feature hoàn thành.

**K. Liên hệ quản trị: ** gắn requirement với scope được duyệt; thay đổi phải xem WBS/dependency/effort/risk; chất lượng và Done phải theo evidence; thiếu quyết định thì ghi UNKNOWN/blocker.

**L. Bước sau nhận: ** spec.md +checklists/requirements.md +feature.json; người nhận kiểm version/feature/approval và không chuyển claim tài liệu thành runtime fact.

## BƯỚC 4 — CLARIFY

**A. Mục đích: ** Hỏi từng quyết định và tích hợp nghiệp vụ.

**B. Thực tế: PARTIAL.** Q1 sourceaccount/chính sách booking, Q2 retention/consent, Q3 dataset/device/metrics; Accepted 06/11. Mức VERIFIED chỉ áp dụng artifact tồn tại/nội dung, không xác nhận đã gọi đúng skill theo lịch sử.

**C. Prompt thực tế: ** PROMPT GỐC KHÔNG KHÔI PHỤC ĐƯỢC trong các artifact/Git/hồ sơ đã đọc. Với bước Clarify cóQ&Ađượcghi, song không coi là full transcript.

**D. Prompt minh họa — TÁI DỰNG, KHÔNG PHẢI LỊCH SỬ: **

> $speckit-clarify Làm rõ điểm mơ hồ ảnh hưởng scope, an toàn và nghiệm thu; chỉ ghi quyết định sau câu trả lời rõ.

**E. Skill: ** `.agents/skills/speckit-clarify/SKILL.md`. Không thực thi workflow này trong audit.

**F. Đầu vào: ** Spec/chỗ mơ hồ/constitution.

**G. Xử lý: ** Hỏi từng quyết định và tích hợp nghiệp vụ. Ba sh script chuẩn bị path/template; agent diễn giải/viết nội dung; con người có trách nhiệm review.

**H. Đầu ra: ** SpecClarifications/AcceptedCompletionDecisions; checklist 21/23.

**I. Trích Markdown thật: **

```markdown
**Accepted 2026-11-06**. User selected A to approve the complete Q1–Q3 package.
```

Nguồn:`L:specs/001-travelai-cross-platform/spec.md:1322`. Trích status là dấu mốc chung; ví dụ chi tiết mỗi file ở 07.

**J. Kiểm đúng/sai: ** Có decision record; chưa córaw chat đối chiếu ai đã chọn A, không bịa prompt/câu trả lời historical.

**K. Liên hệ quản trị: ** gắn requirement với scope được duyệt; thay đổi phải xem WBS/dependency/effort/risk; chất lượng và Done phải theo evidence; thiếu quyết định thì ghi UNKNOWN/blocker.

**L. Bước sau nhận: ** SpecClarifications/AcceptedCompletionDecisions; checklist 21/23; người nhận kiểm version/feature/approval và không chuyển claim tài liệu thành runtime fact.

## BƯỚC 5 — PLAN

**A. Mục đích: ** Re search rồi entity/contracts/quickstart, review gate.

**B. Thực tế: VERIFIED.** Plan chọn opaque session, Clock/VND, barrier lock, review digest và additive migration. Mức VERIFIED chỉ áp dụng artifact tồn tại/nội dung, không xác nhận đã gọi đúng skill theo lịch sử.

**C. Prompt thực tế: ** PROMPT GỐC KHÔNG KHÔI PHỤC ĐƯỢC trong các artifact/Git/hồ sơ đã đọc. Với bước Clarify cóQ&Ađượcghi, song không coi là full transcript.

**D. Prompt minh họa — TÁI DỰNG, KHÔNG PHẢI LỊCH SỬ: **

> $speckit-plan Lập kế hoạch kỹ thuật theo FR đã chốt; ghi design trade-off, dependency, test và migration/rollback.

**E. Skill: ** `.agents/skills/speckit-plan/SKILL.md`. Không thực thi workflow này trong audit.

**F. Đầu vào: ** Spec+constitution+repo.

**G. Xử lý: ** Re search rồi entity/contracts/quickstart, review gate. Ba sh script chuẩn bị path/template; agent diễn giải/viết nội dung; con người có trách nhiệm review.

**H. Đầu ra: ** plan/research/data-model/contracts/quickstart.

**I. Trích Markdown thật: **

```markdown
**Status**: Specification decisions accepted on 2026-11-06. Delivery-verification evidence and overall checklist completion remain open under FR-019.
```

Nguồn:`L:specs/001-travelai-cross-platform/spec.md:7`. Trích status là dấu mốc chung; ví dụ chi tiết mỗi file ở 07.

**J. Kiểm đúng/sai: ** Design không tự là approval; script setup-plan chỉ copy template, chưa điền nội dung.

**K. Liên hệ quản trị: ** gắn requirement với scope được duyệt; thay đổi phải xem WBS/dependency/effort/risk; chất lượng và Done phải theo evidence; thiếu quyết định thì ghi UNKNOWN/blocker.

**L. Bước sau nhận: ** plan/research/data-model/contracts/quickstart; người nhận kiểm version/feature/approval và không chuyển claim tài liệu thành runtime fact.

## BƯỚC 6 — CHECKLIST

**A. Mục đích: ** Tạo câu hỏi chất lượng yêu cầu, không runtime assertions.

**B. Thực tế: PARTIAL.** 001 requirements 21/23; 002 ux-quality 30 mục chưa tick. Mức VERIFIED chỉ áp dụng artifact tồn tại/nội dung, không xác nhận đã gọi đúng skill theo lịch sử.

**C. Prompt thực tế: ** PROMPT GỐC KHÔNG KHÔI PHỤC ĐƯỢC trong các artifact/Git/hồ sơ đã đọc. Với bước Clarify cóQ&Ađượcghi, song không coi là full transcript.

**D. Prompt minh họa — TÁI DỰNG, KHÔNG PHẢI LỊCH SỬ: **

> $speckit-checklist Tạo checklist review độ rõ/đủ của yêu cầu; phân biệt với test ứng dụng, giữ mục reviewer chưa đánh giá.

**E. Skill: ** `.agents/skills/speckit-checklist/SKILL.md`. Không thực thi workflow này trong audit.

**F. Đầu vào: ** Spec/plan+domain+reviewer context.

**G. Xử lý: ** Tạo câu hỏi chất lượng yêu cầu, không runtime assertions. Ba sh script chuẩn bị path/template; agent diễn giải/viết nội dung; con người có trách nhiệm review.

**H. Đầu ra: ** checklists/requirements.md và 002/checklists/ux-quality.md.

**I. Trích Markdown thật: **

```markdown
**Status**: Specification decisions accepted on 2026-11-06. Delivery-verification evidence and overall checklist completion remain open under FR-019.
```

Nguồn:`L:specs/001-travelai-cross-platform/spec.md:7`. Trích status là dấu mốc chung; ví dụ chi tiết mỗi file ở 07.

**J. Kiểm đúng/sai: ** Requirements 001 là mix ed checklist có delivery gate; không tự đóng hai ô vì spec đã rõ.

**K. Liên hệ quản trị: ** gắn requirement với scope được duyệt; thay đổi phải xem WBS/dependency/effort/risk; chất lượng và Done phải theo evidence; thiếu quyết định thì ghi UNKNOWN/blocker.

**L. Bước sau nhận: ** checklists/requirements.md và 002/checklists/ux-quality.md; người nhận kiểm version/feature/approval và không chuyển claim tài liệu thành runtime fact.

## BƯỚC 7 — TASKS

**A. Mục đích: ** Chia theo phase/story/dependency/test-first.

**B. Thực tế: VERIFIED.** T011/012 catalog; T021/022 client booking; T036 privacy; T037–039 evidence; T053 visual. Mức VERIFIED chỉ áp dụng artifact tồn tại/nội dung, không xác nhận đã gọi đúng skill theo lịch sử.

**C. Prompt thực tế: ** PROMPT GỐC KHÔNG KHÔI PHỤC ĐƯỢC trong các artifact/Git/hồ sơ đã đọc. Với bước Clarify cóQ&Ađượcghi, song không coi là full transcript.

**D. Prompt minh họa — TÁI DỰNG, KHÔNG PHẢI LỊCH SỬ: **

> $speckit-tasks Chia task có FR, dependency, file và DoD; test trước hành vi; không tự đánh dấu Done.

**E. Skill: ** `.agents/skills/speckit-tasks/SKILL.md`. Không thực thi workflow này trong audit.

**F. Đầu vào: ** Spec+plan+research/model/contracts.

**G. Xử lý: ** Chia theo phase/story/dependency/test-first. Ba sh script chuẩn bị path/template; agent diễn giải/viết nội dung; con người có trách nhiệm review.

**H. Đầu ra: ** tasks.md.

**I. Trích Markdown thật: **

```markdown
- [ ] **T011 [US2]**: Viết các bài test đỏ về tồn kho dịch vụ/lịch lễ/phòng vật lý trong `backend/src/test/java/com/travelai/backend/booking/OfferingTests.java`. Ánh xạ: FR-003/004/015/023. Phụ thuộc: T006/T007/T009. Hoàn thành khi bao phủ đủ điều kiện mở bán 4 chính sách, sức chứa phòng, khoảng thời gian ngày và fixture năm đã duyệt.
```

Nguồn:`L:specs/001-travelai-cross-platform/tasks.md:34`. Trích status là dấu mốc chung; ví dụ chi tiết mỗi file ở 07.

**J. Kiểm đúng/sai: ** Không trộn task 001 với task 002 cùng ID; viết path có tên feature đầy đủ.

**K. Liên hệ quản trị: ** gắn requirement với scope được duyệt; thay đổi phải xem WBS/dependency/effort/risk; chất lượng và Done phải theo evidence; thiếu quyết định thì ghi UNKNOWN/blocker.

**L. Bước sau nhận: ** tasks.md; người nhận kiểm version/feature/approval và không chuyển claim tài liệu thành runtime fact.

## BƯỚC 8 — ANALYZE

**A. Mục đích: ** Cross document coverage, mâu thuẫn/ambiguity/MUSTviolation.

**B. Thực tế: PARTIAL.** Có skill chỉ đọc; plan/tasks ghi cross analysis; không thấy báo cáo chạy analyze gốc đủ. Mức VERIFIED chỉ áp dụng artifact tồn tại/nội dung, không xác nhận đã gọi đúng skill theo lịch sử.

**C. Prompt thực tế: ** PROMPT GỐC KHÔNG KHÔI PHỤC ĐƯỢC trong các artifact/Git/hồ sơ đã đọc. Với bước Clarify cóQ&Ađượcghi, song không coi là full transcript.

**D. Prompt minh họa — TÁI DỰNG, KHÔNG PHẢI LỊCH SỬ: **

> $speckit-analyze Rà soát chéo chỉ đọc spec/plan/tasks/constitution; nêu finding, nguồn, mức độ và phần chưa bao phủ.

**E. Skill: ** `.agents/skills/speckit-analyze/SKILL.md`. Không thực thi workflow này trong audit.

**F. Đầu vào: ** Spec+plan+tasks+constitution.

**G. Xử lý: ** Cross document coverage, mâu thuẫn/ambiguity/MUSTviolation. Ba sh script chuẩn bị path/template; agent diễn giải/viết nội dung; con người có trách nhiệm review.

**H. Đầu ra: ** Báo cáo chat/coverage; không bắt buộc file analyze.md.

**I. Trích Markdown thật: **

```markdown
**Status**: Specification decisions accepted on 2026-11-06. Delivery-verification evidence and overall checklist completion remain open under FR-019.
```

Nguồn:`L:specs/001-travelai-cross-platform/spec.md:7`. Trích status là dấu mốc chung; ví dụ chi tiết mỗi file ở 07.

**J. Kiểm đúng/sai: ** Không có report file không chứng minh chưa chạy vì output có thể ở chat; historyNOT FOUND.

**K. Liên hệ quản trị: ** gắn requirement với scope được duyệt; thay đổi phải xem WBS/dependency/effort/risk; chất lượng và Done phải theo evidence; thiếu quyết định thì ghi UNKNOWN/blocker.

**L. Bước sau nhận: ** Báo cáo chat/coverage; không bắt buộc file analyze.md; người nhận kiểm version/feature/approval và không chuyển claim tài liệu thành runtime fact.

## BƯỚC 9 — IMPLEMENT

**A. Mục đích: ** Agent chọn task, test đỏ, sửa hành vi, test lại và ghi result.

**B. Thực tế: PARTIAL.** Source booking/auth/catalog/feed và tests có; 30 portable PASS mới; fullFR/device not verified. Mức VERIFIED chỉ áp dụng artifact tồn tại/nội dung, không xác nhận đã gọi đúng skill theo lịch sử.

**C. Prompt thực tế: ** PROMPT GỐC KHÔNG KHÔI PHỤC ĐƯỢC trong các artifact/Git/hồ sơ đã đọc. Với bước Clarify cóQ&Ađượcghi, song không coi là full transcript.

**D. Prompt minh họa — TÁI DỰNG, KHÔNG PHẢI LỊCH SỬ: **

> $speckit-implement Triển khai task được phép theo dependency; viết/chạy test trước hành vi, giữ regression và không đóng task thiếu evidence.

**E. Skill: ** `.agents/skills/speckit-implement/SKILL.md`. Không thực thi workflow này trong audit.

**F. Đầu vào: ** Tasks đã review+gate/authorization+code.

**G. Xử lý: ** Agent chọn task, test đỏ, sửa hành vi, test lại và ghi result. Ba sh script chuẩn bị path/template; agent diễn giải/viết nội dung; con người có trách nhiệm review.

**H. Đầu ra: ** Source/test/doc/task evidence; không code generator CLI độc lập.

**I. Trích Markdown thật: **

```markdown
**Status**: Specification decisions accepted on 2026-11-06. Delivery-verification evidence and overall checklist completion remain open under FR-019.
```

Nguồn:`L:specs/001-travelai-cross-platform/spec.md:7`. Trích status là dấu mốc chung; ví dụ chi tiết mỗi file ở 07.

**J. Kiểm đúng/sai: ** Chỉ test xuất hiện trong source không chứng minh đã viết trước; timeline git/raw run mới chứng minh.

**K. Liên hệ quản trị: ** gắn requirement với scope được duyệt; thay đổi phải xem WBS/dependency/effort/risk; chất lượng và Done phải theo evidence; thiếu quyết định thì ghi UNKNOWN/blocker.

**L. Bước sau nhận: ** Source/test/doc/task evidence; không code generator CLI độc lập; người nhận kiểm version/feature/approval và không chuyển claim tài liệu thành runtime fact.

## BƯỚC 10 — CONVERGE

**A. Mục đích: ** Tìm missing/partial/contradicts/unrequested, chỉ append task thiếu.

**B. Thực tế: PARTIAL.** Skill local và upstream có thật; 001 chưa có full current evidence, 002 còn native/license/UX gate. Mức VERIFIED chỉ áp dụng artifact tồn tại/nội dung, không xác nhận đã gọi đúng skill theo lịch sử.

**C. Prompt thực tế: ** PROMPT GỐC KHÔNG KHÔI PHỤC ĐƯỢC trong các artifact/Git/hồ sơ đã đọc. Với bước Clarify cóQ&Ađượcghi, song không coi là full transcript.

**D. Prompt minh họa — TÁI DỰNG, KHÔNG PHẢI LỊCH SỬ: **

> $speckit-converge Đối chiếu source hiện tại với spec/plan/tasks; báo gap trước, chỉ append task chưa có; không nhận CONVERGED khi thiếu test bắt buộc.

**E. Skill: ** `.agents/skills/speckit-converge/SKILL.md`. Không thực thi workflow này trong audit.

**F. Đầu vào: ** Implement đã chạy+spec/plan/tasks+source/test evidence.

**G. Xử lý: ** Tìm missing/partial/contradicts/unrequested, chỉ append task thiếu. Ba sh script chuẩn bị path/template; agent diễn giải/viết nội dung; con người có trách nhiệm review.

**H. Đầu ra: ** Có thể append Phase N Convergence; không sửa app.

**I. Trích Markdown thật: **

```markdown
**Status**: Specification decisions accepted on 2026-11-06. Delivery-verification evidence and overall checklist completion remain open under FR-019.
```

Nguồn:`L:specs/001-travelai-cross-platform/spec.md:7`. Trích status là dấu mốc chung; ví dụ chi tiết mỗi file ở 07.

**J. Kiểm đúng/sai: ** Tồn tại skill không chứng minh đã gọi; tasks phase bổ sung không tự là output converge; nếu đủ source vẫn phải qua gate constitution.

**K. Liên hệ quản trị: ** gắn requirement với scope được duyệt; thay đổi phải xem WBS/dependency/effort/risk; chất lượng và Done phải theo evidence; thiếu quyết định thì ghi UNKNOWN/blocker.

**L. Bước sau nhận: ** Có thể append Phase N Convergence; không sửa app; người nhận kiểm version/feature/approval và không chuyển claim tài liệu thành runtime fact.

## Spec Kit sinh code như thế nào, ai kiểm soát?

1. Agent đọc task theo phase/dependency, source path và FR, rồi đọc plan/model/contracts để hiểu ràng buộc. Template/script không có đủ logic để tự viết toàn bộ source.
2. Agent định vị file bằng đường dẫn trong task và tra implementation cũ; lựa chọn file phải được reviewer đối chiếu scope. Một tên path cũ như app-tabs.web.tsx trong task có thể đã đổi sau refactor; không tạo lại file chỉ để khớp text.
3. Tạo test cho hành vi/biên/quyền/thất bại trước; kiểm test đỏ do đúng lý do, rồi sửa source và chạy lại. Nếu test fail/skip/thiếu môi trường thì giữ task mở, điều tra prerequisite hoặc báo blocker, không giảm AC để đạt.
4. Review diff theo FR/AC, invariant, security/privacy, dependency/license và regression. Con người phải giải thích được AI code (GV Week 10 p9–12).
5. Commit→PR→CI→peer review→merge→deploy→smoke→stakeholder acceptance là các gate khác. Audit này chỉ bổ sung báo cáo; không tạo commit/PR/issue/merge.
6. Phát hiện lệch spec bằng RTM, negative cases và analyze/converge; kiểm code ngoài yêu cầu là scopecreep cần quyết định, không tự hợp thức hóa bằng sửa spec.
7. Privacy bao gồm input prompt, tool output, fixture, provider transfer, logs/backups. Không gửi secret/ảnh cá nhân/production DB chỉ vì agent có tool. XemConstitution II, FR-014 và tests consent.
