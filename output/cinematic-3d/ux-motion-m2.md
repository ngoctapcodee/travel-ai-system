# Cinematic motion clarification M2 —2026-11-22

**Status**: documentation update complete; NO IMPLEMENTATION in this turn. Existing PhaseA code is already in workspace from preceding approved phase; it has NOT been reset, restored or redeployed. New motion retention behavior is planned only. User instruction takes precedence over earlier overly broad all-static interpretation.

## Motion matrix

| Keep | Optimize | Remove |
| --- | --- | --- |
| Web cinematic hero; Web page/mobile screen transitions; button/dropdown/navbar/loading; explicit interactive3D contract | Web one-shot reveal fade+Y8–12px/max12px; optional light ambient gradient/lighting; visibility pause and concurrency limits; native long-list restraint | Global tilt/perspective, scroll-linked rotation/camera, continuous parallax, scroll hijacking, hover lift/scale/tilt and floating cards |

One-shot reveal is triggered by viewport entry, not interpolated every scroll frame. Proposed target10px/240ms; hero600ms/<=12px; Web route200ms opacity; navbar/buttons120–150ms color/opacity; dropdown stays150ms/<=4px. Token values beyond user bounds are reviewable plan choices, not measurements or already approved behavior.

SSR/no observer/focus/anchor/reduced-motion expose content immediately. No re-hiding completed content, no replay on data refresh or pointer hover. Observer/listener cleanup; pause incomplete optional entry/ambient offscreen/document-hidden/background. No animation of layout geometry or broad per-frame state. Native keeps platform transitions, does not inherit Web DOM code or heavy animation for each long-list cell. Optional ambient may remain omitted if not affordable; not mandatory to create a loop. Explicit viewer interaction remains an architectural requirement, but real landmark renderer is absent and not claimed delivered.

## Updated artifacts

- specs/002-cinematic-3d/spec.md: preserve10FR IDs, correct001/004/007/008 and current status, add M2 matrix/acceptance/governance.
- plan.md: selective motion restoration design/platform adapters/visibility/token choices; keep global bans and route/domain invariants.
- tasks.md: preserve T001–T030/history, append6unchecked proposed correction tasks T031–T036; insert M2 correction gate before T008 closure, no PhaseB–F authorization.
- checklists/ux-quality.md:20existing items +10new reviewer-owned unchecked M2items; requirements.md adds revised approval gate. No reviewer checklist self-ticked.
- contracts/ui-interactions.md, data-model.md, research.md and quickstart.md: align one-shot/lifecycle/state/platform/test contract.
- Original13case IDs retained/refined;5new cases UX-TC14–18 added,18total PLANNED for M2. Existing PASS records remain tied to historical PhaseA criteria.

## Verification in this document update

Document checks: stable10UX-FR IDs,36unique task IDs,30unchecked custom checklist items,18unique regression cases, valid task dependency revision and git diff --check. Prior application/tests/package-lock/backend/AI/scripts hashes checked unchanged from start of this turn. No dependency installation, app/test/config edits, browser automation, new performance measurement or production/online update.

Historical PhaseA results28client/5component-router/3Web/62backend/18AI are NOT new M2 validation. Historical headless rAF/JS/memory samples do not prove restored cinematic motion is performant. M2 profiling requires distinctly versioned original-animated/current-static/corrected snapshots, matched build/fixtures/hardware/network/refresh conditions; record true frame-drop/UI/GPU metrics when available, label proxies/unavailable counters and actual-device gaps. Native runtime remains unverified.

## Next authorized boundary

Report revised documents to user and STOP. No automatic M2 implementation or PhaseB–F progression follows report completion. T031 records reviewed correction scope/tokens and subsequent implementation permission before T032test-first/code tasks. No backend/schema/business/auth/payment change or invented renderer delivery. Same-agent document consistency review, not independent acceptance or CONVERGED.


2026-11-22: [M2Web implementation report](ux-motion-m2-validation.md) supersedes earlier docs-only status within approved Web scope.28portable/7component-router/10Web/62backend/18AI tests PASS;18-case matrix includes deferred/partial/native gaps. No online deployment or PhaseB–F progression.
