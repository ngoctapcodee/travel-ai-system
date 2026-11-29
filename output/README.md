# Output BA / Dev / QC

Bộ tài liệu bàn giao tiếng Việt cho feature `001-travelai-cross-platform`, tạo ngày 2026-11-21.

| Nội dung | File | Vai trò |
| --- | --- | --- |
| Yêu cầu — 30 FR, liên kết về spec | [requirements.md](requirements.md) | BA |
| Bộ test khởi đầu — 60 ca, tất cả NOT RUN | [test-cases.md](test-cases.md) | QC |
| Phân rã công việc theo task/dependency đã có | [breakdown.md](breakdown.md) | Dev |
| Danh sách bug đã xác nhận và cách ghi nhận | [bugs/README.md](bugs/README.md) | QC / Dev |
| Mẫu báo lỗi, không phải bug thực tế | [bugs/BUG-template.md](bugs/BUG-template.md) | QC |

Spec/tasks/contracts tại `specs/001-travelai-cross-platform/` vẫn là nguồn chuẩn.
Output là bản tra cứu/bàn giao; chưa có test mới được thực thi trong lần tạo này và chưa
xác nhận đủ acceptance coverage. Khi nguồn chuẩn thay đổi, phải cập nhật bản liên quan ở output.
Tuân thủ constitution, giữ local work và các gate chưa đạt; không có tuyên bố CONVERGED.

Bổ sung 2026-11-21: [Ocean depth UI review](reviews/ocean-ui-review.md) — FR-017, T046–T048; có ảnh desktop/mobile và giới hạn kiểm thử.

[Morphicons và viewport motion](reviews/morph-ui-review.md) — T049–T051, Web QA và bundle Web/iOS/Android.


[Hồ sơ Cinematic 3D — feature002](cinematic-3d/README.md): audit/spec và đề xuất duyệt riêng; chưa triển khai, không thay nguồn chuẩn feature001.


2026-11-22: FR-010/017 heart reaction refinement — T052 code/28 tests PASS; T053 runtime visual/native/reduced-motion NOT RUN. [Evidence](reviews/heart-reaction.md).


2026-11-22: [UX scroll/navigation/motion audit và spec amendment](../specs/002-cinematic-3d/ux-review.md) — UX-FR-001–010,28baseline tests PASS, implementation/profile NOT RUN, review-spec pending.


2026-11-22: [UX planning package](cinematic-3d/ux-planning.md) after explicit specification approval; plan/research/model/contracts/quickstart,20reviewer items,30unstarted tasks. No production code changed; review-plan remains open.


2026-11-22: [PhaseA validation](cinematic-3d/ux-validation.md) —28portable+5component/router+3Web+62backend+18AI PASS; physical-native acceptance/profile unavailable, T008open. PhaseB–F not started; online preview unchanged.


2026-11-22: [Cinematic motion M2 clarification](cinematic-3d/ux-motion-m2.md) —documents updated to retain purposeful animation; no implementation in this turn.


2026-11-22: [M2Web motion delivery](cinematic-3d/ux-motion-m2-validation.md) —hero/reveal/page motion restored, prohibited global/hover transforms absent; scoped test and18case evidence, no online deployment.
