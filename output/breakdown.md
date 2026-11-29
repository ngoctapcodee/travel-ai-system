# Breakdown công việc — TravelAI

Cập nhật: 2026-11-21. Chủ trì: Dev; BA/QC review.

Nguồn task: [tasks.md](../specs/001-travelai-cross-platform/tasks.md). Giữ ID, thứ tự và dependency.
Checkbox dưới đây là trạng thái được ghi trong nguồn, **không phải xác nhận hoàn thành trên source hiện tại**.
Không tự đánh dấu lại task chỉ vì đã có tài liệu output. Bằng chứng cũ cần được đối chiếu trước nghiệm thu.

| Nhóm việc | Task | Vai trò thực hiện / review | Phụ thuộc | Trạng thái checkbox nguồn |
| --- | --- | --- | --- | --- |
| Chuẩn bị baseline và công cụ | T001 | BA + Dev / QC | Không | Đã tick trong nguồn |
| Chuẩn bị baseline và công cụ | T002 | Dev / QC | T001 | Đã tick trong nguồn |
| Chuẩn bị baseline và công cụ | T003 | Dev / QC | T002 | Đã tick trong nguồn |
| Chuẩn bị baseline và công cụ | T004 | Dev / QC | T003 | Đã tick trong nguồn |
| Chuẩn bị baseline và công cụ | T005 | Dev / QC | T004 | Đã tick trong nguồn |
| Nền tảng dữ liệu và policy | T006 | Dev / QC | T005 | Chưa tick trong nguồn |
| Nền tảng dữ liệu và policy | T007 | Dev / QC | T005 | Đã tick trong nguồn |
| Tài khoản và phân quyền | T008 | Dev / QC | T006 | Chưa tick trong nguồn |
| Tài khoản và phân quyền | T009 | Dev / QC | T008 | Chưa tick trong nguồn |
| Tài khoản và phân quyền | T010 | Dev / QC | T009 | Chưa tick trong nguồn |
| Danh mục và chính sách tồn chỗ | T011 | Dev / QC | T006/T007/T009 | Chưa tick trong nguồn |
| Danh mục và chính sách tồn chỗ | T012 | Dev / QC | T011 | Chưa tick trong nguồn |
| Đặt chỗ và ngân hàng mô phỏng | T013 | Dev / QC | T005/T009/T012 | Chưa tick trong nguồn |
| Đặt chỗ và ngân hàng mô phỏng | T014 | Dev / QC | T013 | Chưa tick trong nguồn |
| Đặt chỗ và ngân hàng mô phỏng | T015 | Dev / QC | T014 | Chưa tick trong nguồn |
| Đặt chỗ và ngân hàng mô phỏng | T016 | Dev / QC | T015 | Chưa tick trong nguồn |
| Đặt chỗ và ngân hàng mô phỏng | T017 | Dev / QC | T016 | Chưa tick trong nguồn |
| Đặt chỗ và ngân hàng mô phỏng | T018 | Dev / QC | T016/T017 | Chưa tick trong nguồn |
| Đặt chỗ và ngân hàng mô phỏng | T019 | Dev / QC | T018 | Chưa tick trong nguồn |
| Đặt chỗ và ngân hàng mô phỏng | T020 | Dev / QC | T015/T017/T018 | Chưa tick trong nguồn |
| Đặt chỗ và ngân hàng mô phỏng | T021 | Dev / QC | T019/T020 | Chưa tick trong nguồn |
| Đặt chỗ và ngân hàng mô phỏng | T022 | Dev / QC | T021 | Chưa tick trong nguồn |
| Quản trị | T023 | Dev / QC | T018 | Chưa tick trong nguồn |
| Quản trị | T024 | Dev / QC | T023/T019 | Chưa tick trong nguồn |
| Tương đương chức năng mobile | T025 | Dev / QC | T010/T020 | Chưa tick trong nguồn |
| Tương đương chức năng mobile | T026 | Dev / QC | T025/T021/T022 | Chưa tick trong nguồn |
| Bảng tin kiểm duyệt | T027 | Dev / QC | T009 | Chưa tick trong nguồn |
| Bảng tin kiểm duyệt | T028 | Dev / QC | T027/T026 | Chưa tick trong nguồn |
| Tin nhắn và nhắc lịch | T029 | Dev / QC | T009/T018 | Chưa tick trong nguồn |
| Tin nhắn và nhắc lịch | T030 | Dev / QC | T029 | Chưa tick trong nguồn |
| Tin nhắn và nhắc lịch | T031 | Dev / QC | T030/T026 | Chưa tick trong nguồn |
| Nhận diện và privacy | T032 | Dev / QC | T009 | Chưa tick trong nguồn |
| Nhận diện và privacy | T033 | Dev / QC | T032 | Chưa tick trong nguồn |
| Nhận diện và privacy | T034 | Dev / QC | T032 | Chưa tick trong nguồn |
| Nhận diện và privacy | T035 | Dev / QC | T034/T033/T026 | Chưa tick trong nguồn |
| Bằng chứng nghiệm thu toàn hệ thống | T036 | Dev / QC | T018/T028/T030/T033 | Chưa tick trong nguồn |
| Bằng chứng nghiệm thu toàn hệ thống | T037 | Dev / QC | T024/T026/T028/T031/T035/T036 | Chưa tick trong nguồn |
| Bằng chứng nghiệm thu toàn hệ thống | T038 | Dev / QC | T037 | Chưa tick trong nguồn |
| Bằng chứng nghiệm thu toàn hệ thống | T039 | Dev / QC | T038 | Chưa tick trong nguồn |

Tổng: 39 task; 6 đã tick, 33 chưa tick theo nguồn. Mô tả chi tiết/file/FR/tiêu chí hoàn thành giữ tại tasks.md.

## Cách bàn giao BA → Dev → QC

1. BA: cập nhật spec/requirements, acceptance và điểm còn mở.
2. Dev: đối chiếu research/plan/data-model/contracts, cập nhật task và test trước hành vi.
3. QC: review truy vết và thực thi test theo môi trường được phép; ghi bằng chứng và bug thực tế.
4. Dev sửa bug trong scope; QC retest và regression; chỉ đóng bug/task khi có bằng chứng.
5. Nếu còn thiếu coverage, bổ sung task theo workflow hiện có; không dùng bảng này thay gate constitution.

## Bảo trì bản demo — 2026-11-21

- FR-001 / BUG-001: Việt hóa lỗi 401 của form login; không thay đổi backend authentication.
- Dev đã sửa nhánh thông báo; QC self-review TC-061/TC-062 PASS, lint/typecheck và 11 test PASS.
- Source: `apps/mobile/src/app/login.tsx`; xem [bug](bugs/BUG-001.md) để đối chiếu bằng chứng.
- Không thay checkbox task gốc hoặc coi đây là nghiệm thu đầy đủ FR-001.

## Sửa kết nối điện thoại ngày 2026-11-21

FR-001/017, BUG-002: cấu hình backend LAN, chặn suy host tunnel sai, sửa thông báo timeout
login và kiểm tra hồi quy. Dev hoàn tất bản sửa; QC self-review có 18 test PASS, lint/typecheck
PASS và login LAN 200. Còn bước retest iPhone trước khi đóng bug; không thay checkbox task gốc.

FR-001/017, BUG-002 bổ sung: sửa vòng đời chạy demo và tự nhận IP DHCP. Backend và login
qua LAN mới đã kiểm tra thành công; dùng lệnh npm run demo:web/demo:mobile/demo:tunnel
thay vì chỉ mở Metro. Giữ trạng thái chờ retest iPhone của BUG-002.

## Review bổ sung sau workshop

Xem [bảng phản hồi và kết quả](reviews/workshop-improvements.md). Nguồn yêu cầu refinement
và T040–T045 đã bổ sung trong spec/tasks. Camera/native/visual review chưa đạt; migration
ngân hàng hiện có chưa được phép áp dụng. Kết quả 22 client và 62 backend test trên QA không
thay thế các ca NOT RUN trước đây hoặc toàn bộ acceptance.

T044 đã hoàn thành sau phê duyệt và rollout: 5 identifier mã hóa, đối soát/restore/API PASS.
Xem [biên bản](reviews/bank-rollout-20261121.md). T043 camera/visual và T045 còn mở.

### T046–T048 — FR-017 Ocean depth UI
T046: gesture math tests → DestinationDeck + DepthSurface → shared screen/card motion.
T047: xanh nước traveler/shared components → gỡ viewer/scene editor UI; giữ API/data scene.
T048: lint/typecheck/24 tests/export + visual desktop/mobile; native performance kiểm tra riêng.
Nguồn chuẩn: Phase13 tasks.md, bằng chứng output/reviews/ocean-ui-review.md.

T049–T051 FR-017: test → DepthStage/useDepthScroll → Morphicons platform renderers →
regression/check/export/visual. Evidence: reviews/morph-ui-review.md. Không đổi storage/API.


2026-11-22: FR-010/017 heart reaction refinement — T052 code/28 tests PASS; T053 runtime visual/native/reduced-motion NOT RUN. [Evidence](reviews/heart-reaction.md).
