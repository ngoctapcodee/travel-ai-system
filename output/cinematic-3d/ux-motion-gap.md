# UX Motion Gap Fix G1 — validation

2026-11-22. Implemented within explicit user authorization; Web acceptance verified, physical-native acceptance pending. No Phase C–F or deployment. Scope: UX-G1-001–004, T037–T042.

## Root cause / audit before application changes

Compared with M2 specification. Real Chromium against Phase B export: Home hero completed normally; destination-cell reveals were ready below viewport and activated when exposed. IntersectionObserver was not globally broken, and normal-motion CSS did not cancel it. M2 was wired narrowly: Home per-card reveal only, feed/explore/profile/destination had page-entry fade without section wrappers, detection had neither. Native MotionEntry intentionally returned a static View. Existing hover was inconsistent; many cards/plain Pressables lacked feedback. Home also created one observer target per destination cell, contrary to long-list restraint.

Before production changes: recorded spec G1 acceptance, plan/file list/self-review and T037–T042; wrote failing Web missing-coverage/hover tests (2 expected failures) and missing native visibility-policy module test. /tmp/travelai-gap-red.log and /tmp/travelai-gap-native-red.log. Existing checklists retained: requirements12checked/9open, ux-quality0checked/30open. Current user authorization covers this scoped correction; it does not close prior native or later-phase gates. No extensions.yml hooks exist. Review is agent self-review, not independent human review.

## Actual behavior delivered

Web:240ms fade +10px Y, one shot per mounted section; shared observer uses48px bottom viewport inset so entry starts inside visible content. No root transform, parallax, hijacking, per-frame React state or layout animation. Existing600ms cinematic hero and200ms page entry retained. Selected sections now replace unbounded Home per-card observers.

| Screen | Selected sections (not list cells) |
| --- | --- |
| Home | features, actions, offer heading when present, destination heading, footer (max5) |
| /feed | authorized composer, community story heading (2) |
| /explore | intro/navigation, destination heading (2) |
| /detection and existing alias | intro, upload controls (2) |
| /profile | authorized intro, utilities, trip group headings (max4) |
| /destination/[id] | info, article when present, trip planning (max3) |

Protected content remains subject to existing auth. Reveal does not make hidden/protected data visible. No-observer/no-animation support, SSR and reduced-motion produce readable content. Focus/pointer/anchor bypass retained, observers unobserve/disconnect on completion/unmount. Added waiting marker distinguishes observed offscreen content from pre-hydration ready markup.

Native: MotionScroll uses existing Reanimated scroll handler/shared viewport ref. Selected sections measure actual native viewport on UI thread until first entry; fade+Y<=8px/240ms, local completion latch plus screen-session seen registry avoids replay after section remount. No DOM or JS React-state updates per scroll frame. Readable initial endpoint if measurements are unavailable. Focus/touch immediately finish; OS reduced-motion listener cancels motion; cleanup removes listener/cancels animation. Long-list cells/virtualization/scroll ownership untouched. Actual hardware timing/scroll behavior is NOT VERIFIED.

Web hover:150ms CSS background/border feedback on destination/tour/hotel surfaces; underline/color on navigation links; thin ocean-blue indicator on buttons/dropdown triggers/interactive icon controls. Enabled only for hover-capable fine pointer; reduced-motion uses0ms transitions, focus-visible remains independent. No transform, layout, shadow enlargement or floating animation. MotionIcon ignores touch pointer-enter and uses endpoint glyph feedback without bouncy spring; native Action/PinTabs existing hover/focus translation becomes opacity-only. No Phase C loading/status API or Phase D menu implementation introduced.

## Files changed

Paths relative to apps/mobile unless specified:

- New components/motion-scroll.tsx and .web.tsx, components/hover-feedback.tsx and .web.tsx, services/section-motion.ts under src/.
- Updated src/components/motion-entry.{tsx,web.tsx,types.ts}, src/hooks/use-motion-visibility.web.ts.
- Updated src/components/{ui.tsx,depth-surface.tsx,catalog.tsx,motion-icon.tsx,pin-ui/index.tsx}.
- Updated src/app/_layout.tsx (stylesheet only), src/app/(tabs)/{index,feed,explore,profile}.tsx, src/app/destination/[id].tsx and src/screens/recognition.tsx (UI wrappers only).
- Added e2e/motion-gap.spec.ts and tests/components/motion-gap.test.tsx. Updated M2 browser focus target/settling and stable-scroll test to permit authorized UI-thread section trigger while asserting neutral root/protected content.
- Updated specs/002-cinematic-3d/{spec,plan,tasks}.md and output/cinematic-3d G1 references/evidence.

Pre-edit hash inventory confirms existing unrelated dirty work, backend/AI/shared/scripts, package manifests/lockfiles, tab metadata and Tabs navigator configuration unchanged. Route file inventory unchanged24 including two layouts:21 legacy public routes plus Explore. No request/business/schema changes.

## Verification

| Check | Result |
| --- | --- |
| Root npm run check | PASS lint/typecheck and28/28 portable tests |
| Components/navigation (Jest) | PASS16/16 across6suites |
| Real Chromium browser regression | PASS20/20:14 existing +6 Gap Fix cases |
| Isolated PostgreSQL/backend regression | PASS62/62,0failed/errors/skipped |
| Mocked AI unit regression | PASS18/18; no external inference provider |
| Web/iOS/Android production exports | PASS; bundle validation only for native |
| git diff --check | PASS |

Browser checks on all six requested screens confirm actual intermediate computed opacity between0 and1, not merely Animation object creation. Captured frames use10px/240ms. Below-fold Home footer waits for wheel scroll, completes once, preserves width/height, does not replay on reverse scrolling/tab return, and reveals again after reload/new mount. Browser navigation test waits for URL commit before reload (retained hidden tab DOM is not proof of route change). Font readiness is awaited before geometry comparisons, keeping font-load shifts distinct from animation layout.

Hover tests use Playwright hover and verify changed card background, unchanged card dimensions/transform, mouse-leave reset, tour/hotel controls, nav underline, exact blue button indicator and unchanged button bounds. Touch emulation verifies no fine-pointer hover rules/stuck card hover. Native component test covers static fallback, viewport-bound visibility policy, focus/touch child-state preservation and touch icon reset. It does not emulate the real UI-thread renderer.

Visually inspected browser screenshots of scrolled Home and AI hover. Persisted safe UI screenshot: [AI hover](gap-evidence/detection-hover.png). Automated logs: [browser](gap-evidence/browser.txt), [components](gap-evidence/components.txt), [checks](gap-evidence/checks.txt). Temporary full logs/builds: /tmp/travelai-gap-* and /tmp/travelai-gap/{web,ios,android}. Final preview log has no SSR errors. Synthetic API fixtures used for browser checks.

## Limits / stop

No adb, Xcode, simulator or physical devices available. iOS/Android actual scroll timing/first appearance, safe areas, keyboard, gestures/hardware Back, VoiceOver/TalkBack and native memory/frame drops NOT RUN. Web touch emulation is not an actual iPhone/Android test. Web verified in Chromium, not Safari/Firefox. FPS/GPU/memory/responsiveness gain NOT MEASURED; no performance improvement claimed.

T037–T041 scoped implementation verified; T042 automated/Web portion passed, physical-native evidence remains open. Prior T008/T013/T036 gaps remain visible; no full CONVERGED claim. No backend/business edits, online deployment or Phase C–F continuation. Stop for user review.
