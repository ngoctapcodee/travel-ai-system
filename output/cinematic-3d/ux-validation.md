# PhaseA validation report —2026-11-22

Scope: user APPROVED WITH CONDITIONS PhaseA only, plus necessary setup/tests. Review-plan closed for this phase.20custom checklist items and unrelated prior requirements remain open; no false reviewer checkmarks. Original working-tree local changes preserved; no backend/AI/schema/business logic, routes, auth, booking/bank/payment adapter or online deployment edits.

## Source changes (7components/screens + retired helper)

- apps/mobile/src/components/depth-stage.tsx: static blue shell/rings, no global perspective/touch observation/parallax/scroll context.
- depth-surface.tsx: stable View, no pointer measurement/tilt/spring/lift.
- ui.tsx Screen: native ScrollView, stable title/content, no scroll handler/entry slide; protected-screen gating and Card styling retained. Action API/feedback deliberately untouched for PhaseC.
- app/index.tsx: plain scroll and hero/cards, no reveal/hover tilt/scale/layout-driven animation; images/credits/catalog/offers/search/navigation preserved.
- screens/recognition.tsx: stable title/native scroll, no scroll-linked fade/translation; capture/consent/API/recognition state untouched.
- motion-icon.tsx: removes scroll subscription/runOnJS state; existing explicit press/hover/open/selected feedback retained for later PhaseC review.
- destination-deck.tsx: removes tilt/spring drag decoration, keeps deliberate horizontal selection/previous/next/link/credits and native vertical scrolling.
- services/depth-motion.ts: removes3unused tilt/scroll helper exports; horizontalDrag/nextSlide preserved. tests/depth-motion.test.mjs retains3cases, replaces2retired-helper cases with vertical-gesture and empty/wrap catalogue regression. Total original suite remains28cases.

## Test setup/dependencies

Only dev dependencies added: @playwright/test1.65.1, @testing-library/react-native14.0.1, @types/jest^30, jest^30, jest-expo~58.0.13, test-renderer1.3.0. Runtime dependency declarations AND all pre-existing lock package versions unchanged. Added Jest/Reanimated resolver setup, async Router smoke, stable-scroll component tests, synthetic fixtures, Playwright scroll/reduced-motion/next-destination tests. Tests stay outside src/app. `test:components`/`test:e2e` scripts added; original test command unchanged.

npm reports32moderate vulnerabilities across audited dependency tree; no broad audit fix/forced upgrade attempted. Playwright uses Ubuntu fallback browser build on host OS. These are tooling limits, not evidence of application exploit. SDK offline install check returned up-to-date with offline reliability caveat. No new runtime library.

## Executed evidence

| Command/check | Result |
| --- | --- |
| npm run check before and after |PASS: lint/typecheck and28/28portable tests,0skip |
| npm run test:components -- --runInBand |PASS:5/5 (4stable-screen/deck/auth component +1async Router harness) |
| npm run test:e2e against isolated production18084 |PASS:3/3 (real wheel scroll/global transform, AI stable heading/opt-in, reduced-motion+explicit deck next) |
| bash scripts/test-backend.sh |PASS:62tests,0fail/error/skip, isolated PostgreSQL; unchanged backend code |
| timeout60s env GEMINI_API_KEY= python3 -m unittest discover -v -s ai-service/tests -p test_*.py |PASS:18tests, Google/provider mocks; unchanged AI code |
| Expo export Web/iOS/Android into /tmp/travelai-phase-a-* |PASS all3; bundles, not native device behavior |
| git diff --check /source preservation |PASS; protected source hashes unchanged |
| Physical iOS/Android smoke, VoiceOver/TalkBack, GPU/UI/process memory |NOT RUN /NOT MEASURED; no connected device toolchain found |

AI TestClient initially hung in sandbox and was interrupted; rerunning bounded mocked suite outside sandbox completed18tests in0.321s. Initial component harness needed installed Reanimated Jest resolver (not fake module mock); intended red tests then reproduced old behavior. Third Web test initially used an incomplete image-less fixture, so deck correctly didn't exist; fixture corrected to synthetic data-URI images and existing8-item deck cap, then3/3PASS. No app behavior weakened to obtain green tests.

Before/after exploratory Web numbers and limits: ux-performance.md. No production-FPS/GPU/native performance claim. Runtime viewport screenshots not retained in this run; Web behavior checked by browser assertions. A real3D renderer is absent in current source; architecture/metadata/contracts unchanged, no explicit viewer control removed.

## Phase boundary and remaining work

T001–T007 implemented/verified within conditional preparation/PhaseA scope. T008 remains open because native-device scroll/deck verification is unavailable; Web portion PASS. PhaseA code and automated checks delivered for human review, not full native acceptance or CONVERGED. T009–T030/PhaseB–F not started. Existing button/heart bounce, bell rotation and other button feedback are PhaseC scope and remain unchanged; no new hover lift/scale/floating/bounce was added. No bottom tabs/dropdown added now. Preserve ocean colors and future user-controlled3D architecture. No backend/PostgreSQL/AI/booking/banking/payment logic change. No public preview rebuild/tunnel deployment.

Try local development app: Home→scroll, wheel/touch over deck, next/previous and destination links; /detection scroll; feed/auth protected routes. Existing localhost8084 may hot reload workspace edits; this is not a public-preview redeploy. Public test server uses separate earlier export and was not changed. Stop here for user's PhaseA review before any next phase.


Phase B scoped evidence (2026-11-22): [Unified navigation validation](phase-b-validation.md). Automated checks passed; physical-native T013 remains open. No Phase C–F or deployment.


G1 scoped correction (2026-11-22): [Motion Gap audit, implementation and evidence](ux-motion-gap.md), UX-G1-001–004 / T037–T042. Web section/hover acceptance verified; native device acceptance and performance measurements remain unverified. No Phase C–F/deployment.


Hydration #418 update (2026-11-22): [Root causes, minimal fix and verification](hydration-fix.md). Supersedes the earlier inherited #418 blocker for current code: final25/25browser tests show no hydration errors across tested cold loads, widths and auth/WebGL cases. M2/POC preserved; native/performance gaps remain.
