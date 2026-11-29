# Bàn giao Cinematic 3D — feature002

Nguồn chuẩn: [spec](../../specs/002-cinematic-3d/spec.md). Hồ sơ duyệt: [review-package](../../specs/002-cinematic-3d/review-package.md), [audit](../../specs/002-cinematic-3d/audit.md), [research](../../specs/002-cinematic-3d/research.md), [checklist](../../specs/002-cinematic-3d/checklists/requirements.md).

BA: C3D-FR-001–014 định nghĩa WHAT/WHY/acceptance. Dev: P01–P15 là breakdown đề xuất có dependency, chưa phải task được phép implement. QC: cùng agent self-review, không phải review độc lập. Kết quả baseline đúng repo: lint/typecheck PASS,26 client tests PASS. Test3D/device/E2E/performance NOT RUN. Gate review-spec còn mở; formal plan/tasks/analyze/implement/converge chưa chạy. Không ghi đè bộ output feature001 hoặc nâng trạng thái test cũ.


[UX refinement audit](../../specs/002-cinematic-3d/ux-review.md): tab map, tokens, files A–F, UX-TC01–13 và measurement gaps; governing amendment trong spec.md. Gate duyệt còn mở.


2026-11-22: UX specification APPROVED. [Official planning handoff](ux-planning.md), [requirements](ux-requirements.md), [13test cases](ux-test-cases.md), [30task breakdown](ux-breakdown.md). Planning documents prepared; implementation explicitly prohibited pending review.


2026-11-22: [PhaseA validation](ux-validation.md) —28portable+5component/router+3Web+62backend+18AI PASS; physical-native acceptance/profile unavailable, T008open. PhaseB–F not started; online preview unchanged.


2026-11-22: [M2 cinematic motion clarification](ux-motion-m2.md) is current for motion policy. Documents only: keep/optimize/remove,18cases,36tasks,30reviewer checklist items. No further code or online update.


2026-11-22: [M2Web implementation report](ux-motion-m2-validation.md) supersedes earlier docs-only status within approved Web scope.28portable/7component-router/10Web/62backend/18AI tests PASS;18-case matrix includes deferred/partial/native gaps. No online deployment or PhaseB–F progression.


Phase B scoped evidence (2026-11-22): [Unified navigation validation](phase-b-validation.md). Automated checks passed; physical-native T013 remains open. No Phase C–F or deployment.


G1 scoped correction (2026-11-22): [Motion Gap audit, implementation and evidence](ux-motion-gap.md), UX-G1-001–004 / T037–T042. Web section/hover acceptance verified; native device acceptance and performance measurements remain unverified. No Phase C–F/deployment.


## Limited Web 3D POC — 2026-11-22

User explicitly approved exact Three.js0.187.0/runtime + @types/three0.187.0/dev; registry MIT/license/peer metadata checked before Expo install. No React peers, React19.3 retained, no R3F/Drei/other runtime3D library. Types have their normal transitive development dependencies; no dependency upgrades selected. Three MIT notice included in public/three-LICENSE.txt. Sketchfab source remains403/license unverified; no model downloaded or embedded.

POC works only at /destination/14, explicit open. Original simplified Vietnamese pavilion geometry (not a claimed replica), lazy renderer, mouse horizontal drag/touch horizontal drag, accessible rotate/zoom/reset buttons, responsive canvas, loading/status/error and original SVG/photo fallback. Wheel and vertical touch remain page scrolling; zoom via buttons (no wheel/pinch zoom). No auto camera/damping/idle loop regardless reduced-motion. Demand draw coalesced to one RAF, offscreen/document-hidden pause; teardown disconnects Resize/Intersection observers, removes document/context/control listeners, cancels RAF, disposes all geometry/material/renderer and explicitly releases context. Native adapter null, no Native3D.

Files changed: apps/mobile/package.json + package-lock.json; src/app/destination/[id].tsx (single-place insertion); new src/components/landmark-poc.web.tsx, landmark-poc.tsx and landmark-poc/runtime.ts; public/poc-pavilion.svg + three-LICENSE.txt; e2e/landmark-poc.spec.ts; existing research/tasks and this evidence index. Backend, AI, booking, database, navigation and motion source unchanged against pre-edit hashes.

Validation: lint/typecheck PASS; portable28/28 PASS; Web production export PASS; Chromium23/23 PASS (3new viewer +20existing UX/navigation). New tests cover exclusivity/explicit open, actual render, rotation, zoom/reset, mouse drag/touch, resize, offscreen/hidden pause, WebGL-unavailable/static fallback, context loss and close/reopen/navigation cleanup. Test-local WebGL2 create/deleteBuffer instrumentation returns0 active buffers after disposal, including context loss. No viewer pageerrors/console.error after mount. Supplemental touch/visibility/context-loss test also runs with reduced-motion enabled. No full heap, GPU-driver memory, physical touch device, Safari/Firefox or performance measurement claimed.

**Known inherited issue:** React hydration #418 occurs before viewer mounts on both /destination/101 and /destination/14 in the pre-POC Gap Fix export and current export. Captured baseline comparison; test explicitly identifies only this pre-mount issue and still fails on unexpected/new viewer errors. Not fixed because navigation/SSR rewrite is outside this POC scope. Unsupported WebGL is expected to log its Three renderer initialization error before fallback; fallback test verifies readable recovery.

Evidence: [viewer screenshot](poc-evidence/viewer.png), [browser23tests](poc-evidence/browser.txt), [checks](poc-evidence/checks.txt), [hydration before/after](poc-evidence/hydration-baseline.txt). No full convergence/device memory claim; previous native gates unchanged. No deploy or Phase C–F.


Hydration #418 update (2026-11-22): [Root causes, minimal fix and verification](hydration-fix.md). Supersedes the earlier inherited #418 blocker for current code: final25/25browser tests show no hydration errors across tested cold loads, widths and auth/WebGL cases. M2/POC preserved; native/performance gaps remain.
