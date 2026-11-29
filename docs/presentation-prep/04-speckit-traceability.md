# TravelAI — Spec Kit và traceability

Ngày audit: 22/11/2026, Asia/Ho_Chi_Minh. Chuẩn bị theo yêu cầu cho 23/11/2026.

## Cách đọc bằng chứng

- `L:` = working tree `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c78759701675f23e8f7b512ef56a07c0dc7` **cộng thay đổi chưa commit** ngày audit. Dòng code là dòng working tree, không tự gắn cho HEAD hay production.
- `T:` = snapshot main nhóm tải chỉ đọc, commit `1810727e2a31370655c138ddfdaea14c010ab6f2`. Link GitHub được pin commit. Bản cùng HEAD còn có tại `/home/ngoc49/WorkSpace/travelai-final-handoff` nhưng có thay đổi staged Spec Kit.
- `V1:` = `/home/ngoc49/WorkSpace/travelai-team-work`, branch `codex/wbs-171-review`, HEAD `a43436d`; chỉ dùng làm lịch sử v1.
- Study pin v2 `87bcc2e`, v1 `ff905c6`; các excerpt hồ sơ `submission-2026-11-15` là trích dẫn nhúng trong study, **không phải tag Git đã xác minh**.
- VERIFIED = bằng chứng xác nhận đúng phạm vi được nêu, không mặc định toàn bộ DoD. PARTIAL = có code nhưng thiếu phạm vi/nghiệm thu. NOT IMPLEMENTED = chưa tìm thấy triển khai yêu cầu cụ thể trong snapshot đã xét. UNKNOWN = thiếu bằng chứng; không đồng nghĩa lỗi.
- IMPLEMENTED/TESTED/DEPLOYED là ba trục khác nhau. Test cũ, checkbox hoặc issue closed không tự chứng minh source hiện tại chạy đúng. Audit này là review một người, không phải review độc lập hay pentest.

## Spec Kit có gì và thực sự hỗ trợ gì

L có `.specify/memory/constitution.md`, scripts/templates/workflows/integration metadata; `.agents/skills/speckit-{constitution,specify,clarify,plan,checklist,tasks,analyze,implement,converge,taskstoissues}`. Có thư mục feature 001 cross-platform và 002 cinematic-3d, contracts và checklists. AGENTS quy định BA→Dev→QC theo **vai trò tuần tự**, không cấu hình ba tiến trình agent. Audit không thực thi skill implement/converge, không tạo issue.

Tên skill tồn tại là bằng chứng hướng dẫn cục bộ. Không khẳng định `/speckit.converge` là lệnh upstream phổ quát đã được CLI cài đặt; `speckit-converge/SKILL.md` nêu nguồn `templates/commands/converge.md`, handoff cho implement, chỉ bổ sung việc thiếu. Muốn chứng minh slash command chạy được phải kiểm integration/CLI runtime; ở đây UNKNOWN. Analyze chỉ đọc; checklist đánh giá requirement, không thay test. Không chạy các workflow để tạo bằng chứng giả.

## Constitution và quyết định

- Constitution 2.0.0 yêu cầu test trước hành vi, chạy sau task, không Done nếu test thiếu/fail; privacy/consent, server authorization/ownership, migration evidence, cross-document analysis và convergence theo evidence.
- Spec 001 ghi accepted Q1–Q3 ngày 06/11; status nói delivery evidence còn mở. Checklist ghi 21/23, còn runtime/model/device và gate toàn bộ. Không sửa/đánh dấu hộ.
- Plan/research chọn opaque session, money VND/Clock, review digest/hold, idempotency, preservation/migration. Data-model ghi state transitions và retention. API contract booking và storage là thiết kế; code là bằng chứng riêng.
- Tasks 001 có T006–039 nhiều mục chưa tick dù code session/booking/feed đã tồn tại. Có thể là checklist evidence chưa đóng/stale, **không được suy ngược toàn bộ chưa implement**.
- Spec 001 yêu cầu W/A/I, 5 lớp văn hóa, metric riêng; hồ sơ study bản nộp loại iOS. Đây là **scope conflict giữa nguồn**, cần quyết định governing baseline, không tự chọn bỏ iOS.

Nguồn: `L:.specify/memory/constitution.md:5`; `L:specs/001-travelai-cross-platform/spec.md:7`; `L:specs/001-travelai-cross-platform/checklists/requirements.md:49`; `L:specs/001-travelai-cross-platform/plan.md:7`; `L:specs/001-travelai-cross-platform/research.md:7`; `L:specs/001-travelai-cross-platform/data-model.md:26`.

## Traceability FR-001…030

Mỗi status là đánh giá evidence hiện tại, không là chứng nhận full acceptance. Test listed = đã đọc tên/nội dung liên quan, **NOT RUN backend/AI/device**, trừ portable được ghi rõ. Task lấy mapping FR trong tasks; một số task dùng range nên bảng nêu cụm chính bằng đối chiếu thủ công.

| Requirement | Spec | Task | Code | Test | Status / lý do |
|---|---|---|---|---|---|
| FR-001 Secure account lifecycle | `L:specs/001-travelai-cross-platform/spec.md:374` | T008–010 | `L:backend/src/main/java/com/travelai/backend/security/SessionService.java:39` | `L:backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java:143` | PARTIAL: opaque expiry/revoke có; full account journey/device chưa chạy |
| FR-002 Owned profiles and password updates | `L:specs/001-travelai-cross-platform/spec.md:394` | T008–010 | `L:backend/src/main/java/com/travelai/backend/controller/AuthController.java:72` | `L:backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java:194` | PARTIAL: code ownership, persistence/cross-platform chưa nghiệm thu |
| FR-003 Destination discovery | `L:specs/001-travelai-cross-platform/spec.md:410` | T011–012 | `L:backend/src/main/java/com/travelai/backend/controller/PlaceController.java:25` | `L:backend/src/test/java/com/travelai/backend/catalog/LandmarkCatalogTest.java:19` | PARTIAL: DB catalog; full empty/not-found/UI chưa chạy |
| FR-004 Tour and hotel discovery | `L:specs/001-travelai-cross-platform/spec.md:426` | T011–012 | `L:backend/src/main/java/com/travelai/backend/catalog/LandmarkCatalog.java:80` | `L:backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java:80` | PARTIAL: active/tỉnh có; search/filter parity chưa đầy đủ |
| FR-005 Landmark recognition | `L:specs/001-travelai-cross-platform/spec.md:442` | T032–033/T038 | `L:ai-service/ai/main.py:922` | `L:ai-service/tests/test_detection_api.py:50` | PARTIAL: inference code; thiếu dataset 200 known+200 unknown, accuracy≥.90, false-known≤.05, p95≤5s |
| FR-006 Live Vietnamese cultural object recognition | `L:specs/001-travelai-cross-platform/spec.md:462` | T034–035/T038 | `L:apps/mobile/src/components/live-scan.tsx:1` | Chưa thấy evidence đủ | NOT IMPLEMENTED: chưa tìm thấy approved 5-class YOLO localized cultural detector đạt 10FPS/300ms; camera frame scan không thay detector này |
| FR-007 Model provenance and release eligibility | `L:specs/001-travelai-cross-platform/spec.md:482` | T034–035 | `L:ai-service/ai/landmark_model.py:19` | Chưa thấy evidence đủ | PARTIAL: ONNX checksum có; Kaggle/dataset rights/held-out cultural metrics thiếu |
| FR-008 Durable tour and hotel bookings | `L:specs/001-travelai-cross-platform/spec.md:502` | T013–019/T021–022 | `L:backend/src/main/java/com/travelai/backend/booking/BookingService.java:293` | `L:backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java:343` | PARTIAL: transaction code/test có, chưa chạy lại DB/device |
| FR-009 Truthful payment state | `L:specs/001-travelai-cross-platform/spec.md:522` | T015/T020–021 | `L:apps/mobile/src/app/booking/payment.tsx:1` | `L:apps/mobile/tests/attempt.test.mjs:5` | PARTIAL: portable PASS; full authoritative confirmation UI chưa chạy |
| FR-010 Moderated travel feed | `L:specs/001-travelai-cross-platform/spec.md:538` | T027–028 | `L:backend/src/main/java/com/travelai/backend/controller/PostController.java:52` | `L:backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java:194` | PARTIAL: moderation có, guest audience/duplicate concurrency cần xác minh |
| FR-011 Private real-time messaging | `L:specs/001-travelai-cross-platform/spec.md:558` | T029–031 | `L:backend/src/main/java/com/travelai/backend/service/ChatDeliveryService.java:1` | `L:backend/src/test/java/com/travelai/backend/security/SocketSecurityTest.java:24` | PARTIAL: auth/idempotency/at-rest; reconnect/load/target device chưa chạy |
| FR-012 Scoped in-app notifications | `L:specs/001-travelai-cross-platform/spec.md:578` | T029–031 | `L:backend/src/main/java/com/travelai/backend/service/NotificationPublisher.java:59` | `L:backend/src/test/java/com/travelai/backend/security/NotificationPublisherTest.java:12` | PARTIAL: ownership/after-commit/reminders có; delivery/current E2E chưa chạy |
| FR-013 Authorization and sensitive-information protection | `L:specs/001-travelai-cross-platform/spec.md:600` | T008–010/T027/T029 | `L:backend/src/main/java/com/travelai/backend/security/ApiSecurity.java:29` | `L:backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java:194` | PARTIAL: server actor/RBAC, chưa full security audit |
| FR-014 External transfer authorization, retention and deletion | `L:specs/001-travelai-cross-platform/spec.md:616` | T032–033/T036 | `L:ai-service/ai/main.py:924` | `L:ai-service/tests/test_detection_api.py:30` | PARTIAL: consent có; chưa thấy privacy jobs đủ retention/delete/restore |
| FR-015 Authorized Admin CMS management | `L:specs/001-travelai-cross-platform/spec.md:652` | T023–024 | `L:backend/src/main/java/com/travelai/backend/controller/AdminController.java:48` | `L:backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java:80` | PARTIAL: admin guards/counts; monthly analytics/maintenance acceptance chưa đủ |
| FR-016 Administrative accountability and destructive-action gates | `L:specs/001-travelai-cross-platform/spec.md:682` | T023–024/T036 | `L:backend/src/main/java/com/travelai/backend/booking/ReservationHistory.java:1` | `L:backend/src/test/java/com/travelai/backend/booking/BookingCancellationAuditTest.java:1` | PARTIAL: booking history có; retention/accountability mọi mutation chưa đủ |
| FR-017 Cross-platform compatibility and accessibility | `L:specs/001-travelai-cross-platform/spec.md:698` | T025–026/T037–038 | `L:apps/mobile/src/app/_layout.tsx:236` | `L:apps/mobile/tests/place-search.test.mjs:1` | PARTIAL: portable PASS; target iOS/Android/accessibility chưa đo |
| FR-018 Preservation and evidence-based migration | `L:specs/001-travelai-cross-platform/spec.md:718` | T006/T019/T037 | `L:backend/src/main/java/com/travelai/backend/security/ApiSecurity.java:38` | Chưa thấy evidence đủ | PARTIAL: legacy write blocked; migration/rollback complete dataset chưa xác minh |
| FR-019 Test-first verification and convergence reporting | `L:specs/001-travelai-cross-platform/spec.md:734` | T037–039 | `L:specs/001-travelai-cross-platform/checklists/requirements.md:49` | Chưa thấy evidence đủ | UNKNOWN/NOT CONVERGED: không có full current acceptance evidence; portable chỉ một phần |
| FR-020 Synthetic banking records | `L:specs/001-travelai-cross-platform/spec.md:764` | T006/T014 | `L:backend/src/main/java/com/travelai/backend/booking/BankAccount.java:1` | `L:backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java:324` | PARTIAL: synthetic records/encryption code, backend mới NOT RUN |
| FR-021 Simulated card validation and disclosure | `L:specs/001-travelai-cross-platform/spec.md:798` | T014/T021 | `L:backend/src/main/java/com/travelai/backend/booking/BookingService.java:181` | `L:backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java:365` | PARTIAL: thẻ/code/status có; không ngân hàng thật |
| FR-022 Atomic simulated charge and duplicate prevention | `L:specs/001-travelai-cross-platform/spec.md:826` | T013–015 | `L:backend/src/main/java/com/travelai/backend/booking/BookingService.java:556` | `L:backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java:418` | PARTIAL: barrier/idempotency có; test concurrency NOT RUN mới |
| FR-023 Limited inventory and pending-payment holds | `L:specs/001-travelai-cross-platform/spec.md:842` | T011–015 | `L:backend/src/main/java/com/travelai/backend/booking/InventoryAllocation.java:1` | `L:backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java:429` | PARTIAL: HOLD/availability có; full occupancy acceptance chưa chạy |
| FR-024 Configurable expiry and release of unpaid holds | `L:specs/001-travelai-cross-platform/spec.md:896` | T007/T015 | `L:backend/src/main/java/com/travelai/backend/booking/BookingService.java:47` | `L:backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java:394` | PARTIAL: exact expiry logic có, backend NOT RUN |
| FR-025 Payment-gated confirmation and booking lifecycle | `L:specs/001-travelai-cross-platform/spec.md:938` | T015–019 | `L:backend/src/main/java/com/travelai/backend/booking/BookingService.java:322` | `L:backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java:370` | PARTIAL: payment-gated CONFIRMED; no-show full acceptance chưa chạy |
| FR-026 Explicit prepayment review and confirmation | `L:specs/001-travelai-cross-platform/spec.md:990` | T015/T020–021 | `L:backend/src/main/java/com/travelai/backend/booking/BookingService.java:301` | `L:apps/mobile/tests/attempt.test.mjs:17` | PARTIAL: digest/confirm logic + portable PASS; UI unknown-result recovery chưa chạy |
| FR-027 Transactional cancellation, simulated refunds and inventory release | `L:specs/001-travelai-cross-platform/spec.md:1006` | T016/T018/T022 | `L:backend/src/main/java/com/travelai/backend/booking/BookingService.java:351` | `L:backend/src/test/java/com/travelai/backend/booking/BookingCancellationAuditTest.java:1` | PARTIAL: ledger/refund/history có; không tự khẳng định mọi concurrency/cutoff đạt |
| FR-028 Confirmed-booking rescheduling review and 20% fee | `L:specs/001-travelai-cross-platform/spec.md:1075` | T016–017/T022 | `L:backend/src/main/java/com/travelai/backend/booking/BookingService.java:190` | `L:backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java:380` | PARTIAL: selection/revision/fee policy có; complete criterion chưa đo |
| FR-029 Atomic rescheduling payment and inventory replacement | `L:specs/001-travelai-cross-platform/spec.md:1210` | T017/T022 | `L:backend/src/main/java/com/travelai/backend/booking/BookingService.java:322` | `L:backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java:403` | PARTIAL: inventory replace transaction code; DB test mới chưa chạy |
| FR-030 Complete attributable rescheduling history | `L:specs/001-travelai-cross-platform/spec.md:1230` | T017/T022/T036 | `L:backend/src/main/java/com/travelai/backend/booking/ReservationHistory.java:1` | `L:apps/mobile/tests/booking-history.test.mjs:4` | PARTIAL: audit/display whitelist portable PASS; history retention/immutability complete chưa xác minh |

## Acceptance/NFR nổi bật phải đối chiếu

| Gate | Mức cam kết | Evidence audit | Kết luận |
|---|---|---|---|
| AI landmark | ≥200 known+200 unknown; top1≥.90; false-known≤.05; p95≤5s | Spec FR-005:454; model tests chỉ controlled doubles | UNKNOWN, không có evaluation tương ứng |
| Văn hóa | 5 lớp: nón lá/áo dài/trống đồng/đèn lồng/mặt nạ tuồng; mAP .75, precision .85, recall .80; 10FPS, p95≤300ms | Spec FR-006:474; ONNX landmark 17 lớp không tương đương | NOT IMPLEMENTED theo requirement này |
| Privacy retention | Consent + retention/delete/restore | FR-014, T036 còn mở; chưa thấy backend/privacy tương ứng | PARTIAL |
| Cross-platform | W/A/I theo FR-017 | Study loại iOS, APK còn mở; UI Web không chứng minh native | Scope conflict và thiếu device evidence |
| Test-first | Test viết trước hành vi; chạy sau task | Constitution I; báo cáo lịch sử có red/green nhưng audit không kiểm hết commit timeline | UNKNOWN mức tuân thủ toàn dự án |
| Convergence | Tất cả FR/task/test/evidence đầy đủ | Checklist 21/23, T037–039 mở | NOT CONVERGED |

## Feature 002 — UX-FR-001…010

Nguồn `L:specs/002-cinematic-3d/{spec,plan,tasks,checklists,contracts}`. Phase A stable scrolling, Phase B unified tabs, C feedback, D dropdown, E surfaces/3D, F full validation. Tasks T008/T013 native chưa đo; T014–030 nhiều mục mở; mục bổ sung T031–048 ghi M2/POC/hydration. Đây là ghi nhận trong docs, không mặc định test mới đã chạy.

| Requirement/cụm | Code | Test/evidence | Status |
|---|---|---|---|
| UX-FR-001 stable scroll | DepthStage tĩnh, horizontalDrag | depth-motion.test.mjs PASS; component/E2E không chạy mới | PARTIAL |
| UX-FR-002/003 tab/route compatibility | navigation/tabs.ts; app/(tabs) | tests/navigation; issue #72 open | PARTIAL, local khác main |
| UX-FR-004 feedback | ui.tsx, hover-feedback, motion-entry | component tests và task C còn mở | PARTIAL |
| UX-FR-005/006 dropdown/accessibility | contracts + tasks D | task T018–022 chưa tick; không coi support menu hiện có đủ APG | UNKNOWN |
| UX-FR-007/008 surfaces/3D boundary | landmark-poc.web/runtime; native fallback | POC docs; WebGL runtime mới NOT RUN | PARTIAL |
| UX-FR-009 metrics/device | profile evidence lịch sử trong output/cinematic-3d | device target NOT RUN mới, không đo FPS audit | UNKNOWN |
| UX-FR-010 domain preservation | portable/domain suites | portable 30 PASS, backend/AI/E2E mới NOT RUN | PARTIAL |

## Quyết định cần xác nhận

Bộ Spec Kit nào quản trị bản nộp hiện tại? Issue #72 yêu cầu giữ constitution nhóm và đưa spec Ngọc vào `003-travelai-cross-platform`, trong khi L dùng `001`. Không đổi ID, không merge hai bộ một cách cơ học. FR trong hồ sơ 6 nhóm và FR-001…030 cần mapping có người duyệt; thiếu mapping không tự là code bug.
