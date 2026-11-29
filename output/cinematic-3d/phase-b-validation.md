# Phase B — Unified Mobile Navigation

2026-11-22. Scoped implementation, pending physical-device acceptance. User accepted tested Web M2 and explicitly authorized Phase B/direct dependencies. No C–F, deployment, backend, database, AI or business-rule changes. Existing dirty work was preserved using a416-path pre-edit SHA256 inventory in /tmp/travelai-phase-b-before.json. Package manifests/lockfiles, backend/AI/shared/scripts unchanged against that inventory.

## Audit and navigation map

Previously: root Stack, horizontal compact primary menu, no actual bottom tabs. Now: root providers/Stack, one nested Router Tabs group and shared metadata; no independent selected-tab state.

| Tab | Public URL | Route file |
| --- | --- | --- |
| Home / Trang chủ | / | src/app/(tabs)/index.tsx |
| Explore / Khám phá | /explore | src/app/(tabs)/explore.tsx |
| AI | /detection | src/app/(tabs)/detection.tsx |
| Community / Cộng đồng | /feed | src/app/(tabs)/feed.tsx |
| Account / Tài khoản | /profile | src/app/(tabs)/profile.tsx |

All21 original route files retain their public paths after stripping the route group; Explore is the only added public route. Root Stack retains /ai-detection alias, /login, /destination/[id], /booking/tours and /booking/tours/[id], /booking/hotels and /booking/hotels/[id], /booking/payment, /bookings/[id] and reschedule, /people/[id], /messages, /notifications, /settings, /admin, /ai-chat, /policy. Booking/payment have no tab bar. Header/Account/Explore preserve secondary entry points. AuthProvider remains root; no role inferred from tabs.

Compact/native: one bottom bar, header secondary actions, inline support. Desktop >=900px: header primary links from same metadata, bottom bar hidden. Tabs retain state, use history Back and lazy mount; safe-area bottom belongs once to active navigator; keyboard hides bar. Recognition closes camera/live scan and aborts pending work on blur.

## Files changed in this phase

All paths below relative to apps/mobile unless specified.

- Moved src/app/{index,detection,feed,profile}.tsx into src/app/(tabs)/ with unchanged URLs. Home/feed/profile opt into readonly focus-retention; Account adds utility links.
- Added src/app/(tabs)/_layout.tsx and explore.tsx; Explore uses existing places transport/search and booking links.
- Added src/navigation/tabs.ts, src/components/tab-icon.tsx, src/hooks/use-compact-navigation.ts.
- Updated src/app/_layout.tsx, src/components/support.tsx for single navigation/safe-area ownership and compact secondary controls.
- Updated src/hooks/use-resource.ts with optional retainOnFocus: keep visible data while revalidating, clear on resource path changes; existing fetching/polling/abort/error handling retained. No persistent/global cache.
- Updated src/screens/recognition.tsx only for blur cleanup.
- Added tests/navigation/tabs.test.tsx, resource-retention.test.tsx and e2e/navigation.spec.ts.
- Updated specs/002-cinematic-3d/{spec.md,plan.md,tasks.md,contracts/navigation.md,checklists/ux-quality.md} and output evidence/indexes.

Tab feedback uses150ms icon opacity (immediate with reduced motion), active indicator and ocean-blue colors; no hover lift/scale/tilt, spring, floating or bounce introduced. Existing M2 components/visibility hooks unchanged; regression suite rerun. Existing out-of-scope button/bell motion is deferred to separately approved Phase C. No new blur layers or renderer. Real landmark3D renderer remains absent from inherited implementation; no runtime delivery claimed.

## Verification

| Check | Result |
| --- | --- |
| Test-first navigation | Expected missing tabs-layout failure before implementation; /tmp/travelai-phase-b-red.log |
| npm run check (root) | PASS: lint, typecheck, portable28/28; /tmp/travelai-phase-b-final-check.log |
| npm run test:components -- --runInBand | PASS13/13,5suites; /tmp/travelai-phase-b-components.log |
| npm run test:e2e | PASS14/14 Chromium,10.1s; /tmp/travelai-phase-b-final-e2e.log |
| bash scripts/test-backend.sh | PASS62/62 using isolated synthetic PostgreSQL; /tmp/travelai-phase-b-backend.log |
| AI unittest discover | PASS18/18 mocked, no external provider; /tmp/travelai-phase-b-ai.log |
| Web/iOS/Android exports | PASS; /tmp/travelai-phase-b/{web,ios,android}; bundles only |
| Original route inventory |21/21 retained; only /explore added |
| git diff --check | PASS |

Navigation tests cover five unique mappings, actual Router tab state/history, cold destination params/payment Back, focus data retention and scope reset. Browser tests cover compact single bar, desktop exclusivity, Explore query retention, root booking routes/back, Account secondary links, legacy aliases/deep links, Community scroll retention across delayed focus revalidation. M2/Phase A browser10 checks remain passing. Visually inspected390x844 compact Community screenshot: readable ocean surfaces, one five-tab bar, no content overlap. Screenshot /tmp/travelai-phase-b/compact-feed.png uses synthetic data.

Preview log exposed an SSR render-time router.canGoBack call in the new shell. Fixed by using a stable Back label and checking history only on press. Rebuilt all three exports, reran root/component/browser checks; direct HTTP destination/payment/messages returned200 and final server log has no SSR errors.

Initial final-suite attempt inside sandbox could not launch Chromium; all14 launch errors were infrastructure failures. Re-run with host browser access passed14/14. No application failure suppressed.

## Remaining verification / stop gate

No adb or Xcode/device runtime available. iOS/Android hardware Back, gestures, keyboard, notches/safe areas, VoiceOver/TalkBack and camera blur on actual hardware are NOT RUN. Native export and Router integration are not substitutes. Full expired-session/auth/review-retry journey matrix remains incomplete in T013. Existing auth/domain tests passed but do not prove every device journey.

No comparable Phase B FPS/frame-drop/GPU/memory/navigation-latency measurement was collected; no performance gain claimed. Prior Web M2 evidence remains separate. No physical-native acceptance or full convergence declared. T009–T012 implementation complete; T013 and earlier native gaps T008/T036 remain open. Phases C–F untouched. No online deployment performed. Stop for user review.
