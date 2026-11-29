# M2 Web motion delivery —2026-11-22

**Scope**: explicit user approval for M2 Web and directly dependent T031–T036 only. No automatic PhaseB–F/production/online release. Custom checklists remain reviewer-owned/open; execution is within user's scoped conditional authorization. Native acceptance and deferred3D remain open.

## Restored / retained / removed

- Restored Web hero entry600ms,opacity+12px, once per mounted route hero. Intentional interaction/focus completes immediately so links don't wait.
- Web child reveal240ms,opacity+10px, once per mounted element. Uses one shared IntersectionObserver, no scroll progress/per-frame React state, scale/rotation/layout-property animation. Re-entry doesn't replay completed effects; unobserve on completion and cleanup on unmount. Dimensions stay stable in Web tests.
- Restored shared Screen page entry200ms opacity (zero travel), including /feed, tour/hotel exploration and destination detail. No key-based child/auth/payment remount to replay effects. Existing Router navigation/history unchanged.
- Existing button/navbar/Morphicon/loading/support interactions retained. Web Action and PinTab hover lift/scale replaced with subtle opacity; native behavior unchanged. This is surgical M2 Web feedback work, not the PhaseC button-system rewrite or PhaseD dropdown implementation.
- Global perspective/tilt, scroll rotation/parallax and surface/card hover tilt remain absent. No scroll hijacking/smooth-scroll library or floating card introduced.
- In-flight entry pauses on document-hidden/offscreen, resumes if still incomplete, and cancels to a readable endpoint when reduced-motion/focus/anchor requires it. Runtime media-query changes honored. Missing observer/animation API leaves content visible. DOM state never hides content from accessibility tree. Observer/listener ownership released; browser test confirms disconnect after preference resolves remaining entries.
- No ambient loop added: permitted ambient remains optional and omitted to avoid competing background workload. No heavy renderer/particles/camera loop runs concurrently with these entry effects. Real landmark renderer absent in current code; preserve its architecture and metadata but do not claim an interactive viewer was delivered/tested.

## Files changed in this execution

Application:
1. apps/mobile/src/components/motion-entry.web.tsx — consolidated hero/reveal/page Web adapter.
2. apps/mobile/src/components/motion-entry.tsx — stable native fallback (doesn't animate long lists).
3. apps/mobile/src/components/motion-entry.types.ts — portable props.
4. apps/mobile/src/hooks/use-motion-visibility.web.ts — shared observer/document/media lifecycle, no scroll handler.
5. apps/mobile/src/app/index.tsx — hero and destination-card reveal integration; existing content/routes preserved.
6. apps/mobile/src/components/ui.tsx — page wrapper and Web opacity-only hover feedback; existing Action API/auth controls unchanged.
7. apps/mobile/src/components/pin-ui/index.tsx — Web opacity hover, no lift; preserves native adapter.

Tests: e2e/motion-preservation.spec.ts, e2e/fixtures/ux.ts and tests/components/motion-preservation.test.tsx. Plan's separate hero/reveal wrapper concepts are implemented via one typed MotionEntry adapter, reducing duplicate lifecycle ownership. No dependency/package/lock/config changes needed. No backend/AI/DB/shared catalog/business logic/service/scripts change.

## Test-first and actual results

Archived current static code/release export before edits under /tmp/travelai-m2-before, plus original pre-PhaseA baseline retained. New hero/reveal browser tests failed2/2on static baseline before implementation (missing motion elements), recorded in m2-evidence/red-tests.log. No failure converted to skip.

| Check | Result |
| --- | --- |
| npm run check |PASS lint/typecheck,28/28portable tests, same baseline count |
| npm run test:components -- --runInBand |PASS7/7 including existing5and2native-wrapper/state tests |
| npm run test:e2e |PASS10/10 (7M2+3PhaseA), real isolated production Web/fixture API |
| bash scripts/test-backend.sh |PASS62/62, disposable PostgreSQL,0skip; backend unchanged |
| bounded unittest discovery with GEMINI_API_KEY empty |PASS18/18mocked AI, no provider data transfer |
| Web/iOS/Android Expo exports |PASS; native exports are bundling evidence only |
| git diff --check /source preservation hashes |PASS; unrelated existing work and protected services/lock/scripts retained |

Web coverage includes Home, authenticated synthetic /feed content, existing /booking/tours catalog data, /destination/101, AI stable scroll/opt-in, actual wheel scroll, one-shot/re-entry/keyframe bounds/dimensions, reduced-motion, absent observer, hidden/offscreen pause/resume, observer disconnect, focus bypass and no hover transform. `/explore` is not implemented because PhaseB is not authorized; existing tours/hotels are the exploration routes. No full new bottom bar/dropdown/3D release inferred from tests.

[Home screenshot](m2-evidence/home-synthetic.png) uses visibly synthetic blue model imagery, not a real landmark screenshot. Browser assertions confirm layout and interaction; screenshot was visually inspected. Full logs/raw profiles in m2-evidence.

## 18-case review matrix

| Case | Scoped status / actual evidence |
| --- | --- |
| UX-TC01 |PASS Web root/native-scroll assertions with allowed child reveal; no blanket-static descendant rule. |
| UX-TC02 |PASS Web wheel/deck next controls + portable vertical gesture rejection; physical-native NOT RUN. |
| UX-TC03 |BLOCKED outside scope: five bottom tabs belong to PhaseB, not implemented. |
| UX-TC04 |PARTIAL: selected Home/feed/tours/detail/AI routes tested; complete old-route/native deep-link matrix not rerun. |
| UX-TC05 |PARTIAL: payment/inventory/idempotency regressions pass in unchanged services/client helpers; payment UI/back/reschedule device journey not executed. |
| UX-TC06 |PARTIAL: browser focus/page-entry and component state retention checked; native keyboard/safe-area/back/gesture matrix NOT RUN. |
| UX-TC07 |PARTIAL: Web hover transform removal and preserved feedback/state regressions pass; full PhaseCfeedback system not implemented. |
| UX-TC08 |DEFERRED PhaseD: new reusable150msdropdown not implemented; existing support behavior retained. |
| UX-TC09 |DEFERRED PhaseD: new-menu focus/native Back/screen-reader acceptance not claimed. |
| UX-TC10 |N/A real viewer runtime absent; original3D architecture/asset metadata untouched. |
| UX-TC11 |PARTIAL: readable static foreground/layout visually checked; no new blur/color/geometry change. Full automated contrast/platform matrix not executed. |
| UX-TC12 |PARTIAL: exploratory original/static/M2Web profiles below; GPU/UI/true frame-drop/native counters unavailable. |
| UX-TC13 |PASS existing automated suites28+62+18; all native/social/chat/manual journeys not claimed. |
| UX-TC14 |PASS Web hero visible entry and root stability; reduced motion/interruption focus covered. |
| UX-TC15 |PASS Web once-only bounds/keyframe geometry/dimension stability, no-observer fallback and focus bypass. |
| UX-TC16 |PARTIAL: Web page entries and component child-state retention pass; new mobile navbar/native screen behavior not part of this run. |
| UX-TC17 |PASS scoped Web entry visibility/pause/cleanup; optional ambient omitted, absent3D/camera renderer concurrency N/A. |
| UX-TC18 |PARTIAL: Web runtime reduced-motion and native static-wrapper tests/pass bundles; physical native list/transition behavior NOT RUN. |

18cases reviewed, NOT18cases allPASS. Missing future-phase/native evidence is visible; no blanket acceptance/CONVERGED claim.

## Exploratory performance (not a production speedup claim)

Same headless Chromium159.0.8154.6/Linux1280x800 fixture of12synthetic places without images,3×3s scripted scrolling, raw CDP/rAF samples. Original pre-PhaseA numbers are historical; static-current and M2 are new runs. Host work, coarse heap and sample length limit comparison; not matched physical-device benchmarking.

| Median metric | Original animated (historical) | Static PhaseA/current before | M2 |
| --- | --- | --- | --- |
| rAF-estimated rate (not physical FPS) |60.002/s |60.004/s |60.004/s |
| p95 rAF interval |16.8ms |16.7ms |16.7ms |
| rAF intervals>33.3ms (not true dropped frames) |0 |0 |0 |
| observed long tasks |0 |0 |0 |
| JS TaskDuration/3s |0.45249s |0.17433s |0.17030s |
| approximate usedJSHeapSize |33.1MB |17.1MB |18.2MB |

Motion is restored without an observed rAF-rate change in this small sample. Heap is higher than static sample, and JS time differences are too small/noisy to claim improvement. True display frame drops, GPU/UI-thread/process memory/native responsiveness and navigation latency remain NOT MEASURED. Raw profiles preserve labels; do not equate rAF with a native60FPS guarantee.

## Task and phase boundary

T031–T035 completed for the explicitly authorized Web subset and native-safe adapter only; broader native obligations remain unverified. T036 and T008 retain open acceptance for required future-phase/device evidence. Existing T009–T030PhaseB–F remain unstarted/not authorized. No online deploy or preview rebuild. Stop here for human review; no automatic phase continuation.

Technical references consulted: MDN IntersectionObserver, Element.animate and MediaQueryList change event; installed SDK58 Router/platform conventions. Documentation evidence does not replace runtime tests above.
