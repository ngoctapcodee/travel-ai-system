# UX audit và đề xuất duyệt — 2026-11-22

> Historical audit proposal. UX spec approval subsequently recorded in spec.md; current plan/tasks/contracts/quickstart supersede earlier pending-review notes below. Audit observations remain evidence of pre-implementation source.

Repo travel-ai-system-public, branch feature/travelai-v2. Phạm vi: amendment UX-FR-001–010 trong spec002. Đây là audit và đề xuất trước gate, chưa phải formal plan/tasks. Giữ mọi thay đổi local và constitution2.0.0.

## 1. Audit cuộn và rủi ro chi phí

| Source | Hiện trạng đã đọc | Thay đổi đề xuất |
| --- | --- | --- |
| components/depth-stage.tsx:21 | Cả viewport perspective1100, rotateX tới4.5°, rotateY4°, scale theo impulse; nền translate/rotate theo scroll offset. | Bỏ animated root/gesture observation/context decoration; nền tĩnh, không global camera. |
| components/depth-stage.tsx:50 | Scroll handler16ms ghi shared offsets và scheduling decay; không phải React setState mỗi frame. | Xóa consumer decoration-only và handler khi không còn nhu cầu chức năng. |
| components/ui.tsx:99 | Screen title scroll rotateX-7°, fade/translate; Card bọc DepthSurface; content entry slide. | Native ScrollView, title/content ổn định, Card thường. |
| app/index.tsx:45,290 | Hero parallax35px; card opacity/rotateX8°/translate32px theo item/grid layout; hover lift5px, scale1.015. | Bỏ decorative scroll/hover transforms và layout measurement chỉ phục vụ animation; giữ search/data/navigation. |
| screens/recognition.tsx:53 | Title fade/translate theo cuộn, handler16ms. | Bỏ handler và scroll-linked title motion; giữ capture/consent/inference state. |
| components/depth-surface.tsx:18 | Shared impulse tilt, pointer measureInWindow, springs cho tilt/lift. | Plain surface; không đo layout/pointer cho tilt. |
| components/motion-icon.tsx:14 | Scroll threshold reaction runOnJS(setScrolling); pointer/touch states; bouncy Morphicons. | Chỉ explicit selected/open/press state, bỏ scroll subscriptions và excessive spring. |
| components/destination-deck.tsx:22 | PanResponder chỉ lấy deliberate horizontal drag; spring return, rotateY/Z và DepthSurface. | Giữ horizontal selection/native vertical scroll, bỏ rotations/spring decoration; không gọi đây là landmark3D. |
| components/ui.tsx:190; pin-ui/index.tsx:21 | Action hover lift/scale, PinTab hover translation. | Press/release color/opacity; không transform. |
| app/feed.tsx; services/heart-reaction.ts | Tim bounce10px/scale1.3 và ghost float48px650ms vừa thêm. | Thay bằng trạng thái màu/opacity và count thật theo yêu cầu mới; cập nhật test, giữ lịch sử quyết định. |
| app/_layout.tsx:60 | Bell xoay khi unread tăng. | Badge/static state, không rotating button. |

Đây là ứng viên gây khó chịu/chi phí, KHÔNG phải bottleneck đã được profiler chứng minh. Có nhiều animated views/worklets/camera-like transforms và scheduling mỗi scroll; MotionIcon có React updates khi vượt threshold, không phải mỗi frame. measureInWindow hiện trên pointer entry, chưa có bằng chứng layout thrashing đọc/ghi xen kẽ mỗi frame. Không tìm thấy blur renderer/backdropFilter hay smooth-scroll library trong source được audit; không báo đã gỡ blur không tồn tại. Shadows, alpha/gradient layers hiện có cần đo trước quyết định giảm. Polling resource/unread tồn tại độc lập với scroll; không sửa API refresh semantics trong refinement.

## 2. Navigation hiện tại và proposal

Root _layout có SafeAreaProvider/AuthProvider/AppShell, header desktop và compact header ScrollView, root Stack, DepthStage, Support và AI chat floating shortcut. Không có native Tabs navigator. Compact navigation lặp primary routes và cả Messages cạnh icon header. PinTab là control nội dung, không phải root navigator; không nhầm thành navbar thứ hai.

Đề xuất Root Stack → `(tabs)` + những flow riêng. `(tabs)/_layout.tsx` dùng Expo Router Tabs đã cài; giữ một tab metadata source trong `src/navigation/`. Không thư viện navigation mới, không custom state/history bằng pathname. Route group giữ public paths khi chuyển file; không tạo redirect loop hoặc screen duplicate cùng URL.

| Tab / URL giữ | Route đề xuất | Access/state |
| --- | --- | --- |
| Trang chủ / | (tabs)/index.tsx | Public Home, giữ search/scroll khi switch. |
| Khám phá /explore mới | (tabs)/explore.tsx | Existing destination catalog/search + links /booking/tours và /booking/hotels; không tạo offering mới. |
| AI /detection | (tabs)/detection.tsx | Recognition screen hiện có; /ai-detection alias giữ ngoài tabs; camera chỉ active khi focus/consent. |
| Cộng đồng /feed | (tabs)/feed.tsx | Giữ auth/protected screen hiện có và tab state, không fetch giả. |
| Tài khoản /profile | (tabs)/profile.tsx | Existing profile; signed-out login entry giữ desired return path. |

Root-stack ngoài tab bar: /login; /destination/[id]; /booking/tours, /booking/tours/[id]; /booking/hotels, /booking/hotels/[id]; /booking/payment; /bookings/[id], /bookings/[id]/reschedule; /people/[id]; /messages; /notifications; /settings; /admin; /ai-chat; /policy; /ai-detection alias. Tour/hotel listing URLs giữ nguyên, Explore là hub mới chứ không đổi route cũ. Profile/account links giữ các feature phụ. Verify toàn bộ filesystem route inventory trước move.

Native: bottom bar duy nhất, tắt compact primary header nav; header còn brand/back/messages/badge cần thiết. Account links giữ Settings/Admin theo role. tabBarHideOnKeyboard và safe-area ownership do navigator; root không cộng bottom inset hai lần. Support/AI shortcut chuyển về Account/Explore entry hoặc được bố trí tránh bar/keyboard; không mất feature. Các secondary screen dùng root-stack back thay việc giả lập selected tab. Tabs không unmount khi blur; camera vẫn phải ngừng khi mất focus. No promises về native behavior trước smoke.

Web: giữ desktop header; dùng shared metadata, bottom bar chỉ compact để không nhân đôi primary nav. URL/browser Back/Forward/refresh/deep link vẫn hoạt động. Không di chuyển business state sang tab config.

## 3. Motion tokens đề xuất

| Token | Giá trị |
| --- | --- |
| press / release | 120ms /150ms color-opacity, ease-out, transform:none |
| disabled opacity |0.45, disabled semantics, không submit |
| loading | spinner + text thật, disabled/busy; không bỏ aria/accessibility label |
| success/error | text/icon/live announcement từ response; không auto-hide làm mất lỗi |
| dropdown open /close |150ms /150ms; opacity0↔1; translateY4↔0px; scale1 |
| reduced motion | Translation0; trạng thái tức thì, không entry/scroll motion |
| surfaces | Ocean-blue existing palette, opaque readable backgrounds/borders, no new blur |

Không hover lift/scale, spring overshoot, bounce/spin/floating. Spinner là loading indicator được user yêu cầu, không xoay button. Haptics optional deferred, không thêm native dependency cho phase này.

## 4. Dropdown đề xuất

`components/dropdown.tsx` portable API và `.web.tsx`/`.native.tsx` adapters nếu cần; action menu semantics riêng với form select/date dialog. Consumer đầu tiên: Support action menu (giữ tel/mail/Facebook actions), sau đó Account overflow nếu phù hợp. DateField giữ calendar dialog, không thay bằng menu sai semantics.

Web: native button/menu primitives theo WAI-ARIA pattern; expanded/controls/haspopup, initial focus, Up/Down/Home/End, Enter/Space chọn, Escape close/restore trigger. Tab đi ra hợp lý và close; outside pointer close nhưng không cướp focus từ target được click. Disabled items không nhận action. Overlay portal không bị card overflow/header che; update anchor khi resize/scroll bằng events cần thiết, không đặt decorative global scroll handler. Cleanup listener và pending close animation; rapid reopen không stale callback.

Native: accessible trigger + Modal/appropriate overlay, accessibilityViewIsModal và labels/selected/disabled; onRequestClose cho Android Back vì BackHandler không nhận event khi Modal đang mở. VoiceOver/TalkBack focus vào menu/return trigger. Giới hạn vùng overlay/safe area/keyboard; không trap người dùng trong menu.Token thống nhất150ms trong khoảng120–180ms yêu cầu, <=4px.

## 5. Files dự kiến thay đổi sau approval

PhaseA: components/depth-stage.tsx, depth-surface.tsx, ui.tsx, motion-icon.tsx, destination-deck.tsx; app/index.tsx; screens/recognition.tsx; services/depth-motion.ts và tests/depth-motion.test.mjs.
PhaseB: app/_layout.tsx; move index/feed/detection/profile vào app/(tabs)/, thêm (tabs)/_layout.tsx và explore.tsx; navigation/tabs.ts; components/support.tsx; route typing/tests. Giữ alias và root stack routes. Các file route move cần review riêng, không blanket rewrite.
PhaseC: ui.tsx Action, pin-ui/index.tsx, admin/list-ui.tsx khi cần dùng API feedback chung; _layout bell; feed.tsx; heart-reaction.ts/tests; services/motion-tokens.ts mới. Consumers truyền loading/status thực, không tự suy diễn từ disabled.
PhaseD: dropdown adapters mới, support.tsx và integration tests. PhaseE: scoped palette/border/opacity/shadow cleanup trong các component chạm; viewer lifecycle specification/adapters khi renderer có, không tạo renderer mới để giả hoàn thành. PhaseF: tests/navigation/motion/dropdown và regression evidence, no backend/schema/API rewrite.

## 6. Regression cases đã chuẩn bị — tất cả NOT RUN cho behavior mới

| TC | FR | Expected / test method |
| --- | --- | --- |
| UX-TC01 |001 | Home/feed/AI/catalog wheel+touch không transform page/title/card/background, no decorative scroll React commits. Component/interaction + browser trace. |
| UX-TC02 |001/007 | Deck vertical swipe scroll native; explicit horizontal selection/orbit/zoom không bị mất. Pointer/touch interaction. |
| UX-TC03 |002 | Exactly5native tabs, one bar; retained search/feed position on switch, no forced remount. Navigator interaction/native smoke. |
| UX-TC04 |003 | Cold/warm deep link mỗi route/param + auth return/expired session; no URL duplicate. Router + Web/native journeys. |
| UX-TC05 |002/003 | Booking/payment/reschedule outside bar; Back returns prior context without resubmitting payment. Synthetic transaction fixture. |
| UX-TC06 |002/003 | Android Back/iOS swipe/browser Back/Forward; safe-area/landscape/text-size/keyboard no covered buttons. Native/Web smoke. |
| UX-TC07 |004 | Press/release/loading/disabled/success/error don't transform; no ghost heart/bell rotate; request once, no fake success. Component+mock transport. |
| UX-TC08 |005 | Open-close/rapid toggle150ms fade,<=4px, no scale/bounce, reduced-motion0translation. Animation+runtime tests. |
| UX-TC09 |006 | Web focus/keyboard/outside/Escape/disabled item; native Back/VoiceOver/TalkBack/return focus. E2E/native smoke. |
| UX-TC10 |007 | Viewer offscreen/background/camera active => no ongoing render; explicit viewer controls retained. NOT APPLICABLE runtime until renderer exists; remains tracked. |
| UX-TC11 |008 | Ocean surfaces text contrast4.5:1/large3:1, visible focus, no nested blur/new blur dependency. Visual/contrast checks. |
| UX-TC12 |009 | Before/after comparable metric traces with exact device/OS/GPU/build/network, no claim from code deletion. Profiling protocol below. |
| UX-TC13 |010 | Auth, AI consent/failure, booking/calendar/payment retry/bank/crypto/catalog/social/messages/notifications/LAN/tunnel/demo unchanged. Existing suites + synthetic client journeys. |

Test-first executable component/navigation/dropdown tests come after accepted plan/tasks, before each phase's behavior. Existing pure-node suite alone is insufficient for focus/native/nav acceptance. No test framework/dependency installed at audit stage; plan must select compatible component/E2E harness and device fixtures. Do not turn static source assertions into proof of navigation correctness.

## 7. Measurement protocol và trạng thái

Before measurements must be captured against current source BEFORE PhaseA. After measured on same release config, same synthetic catalog/images/feed size, same device/OS/browser/network/refresh rate/thermal and navigation sequences. Suggested5trials of60s Home/feed/catalog/AI scrolling plus20tab switches and repeated dropdown open/close. Record raw traces, median/p95 frame time, FPS, dropped-frame count/definition, navigation input-to-ready, JS long tasks/commit cost, UI thread scheduling, process memory and GPU tooling/counters. Do not equate rAF alone to native UI/GPU frame rate. Compare idle and interaction separately, disable dev tooling overhead where possible.

Web: browser Performance/Memory + available GPU/layer diagnostics, screenshots of stable layouts. Native: release build on iPhone12 and Snapdragon778G/6GB reference devices with Instruments/Android profiling tooling. If no GPU counter accessible, say unavailable; if no device, NOT MEASURED. Synthetic credentials/fixtures only; no production data or cloud upload required.

| Metric | Web before /after | iOS before /after | Android before /after |
| --- | --- | --- | --- |
| Scroll FPS/frame drops | NOT MEASURED /NOT MEASURED | NOT MEASURED /NOT MEASURED | NOT MEASURED /NOT MEASURED |
| JS/UI responsiveness | NOT MEASURED /NOT MEASURED | NOT MEASURED /NOT MEASURED | NOT MEASURED /NOT MEASURED |
| GPU/memory | NOT MEASURED /NOT MEASURED | NOT MEASURED /NOT MEASURED | NOT MEASURED /NOT MEASURED |
| Navigation response | NOT MEASURED /NOT MEASURED | NOT MEASURED /NOT MEASURED | NOT MEASURED /NOT MEASURED |

Baseline automated check on current tree: npm run check PASS, lint/typecheck PASS,28/28tests PASS. Existing module-type warning remains. No new runtime regression tests or device profiles executed. No before/after speedup claimed.

## 8. Stage handoff và compliance

Constitution/specification audit and amendment drafted; same-agent self-review. Review-spec pending; formal plan/checklist/tasks/analyze and implementation A–F wait for applicable reviews. No constitution change, business logic/schema/dependency change, application source edit or tunnel rebuild in this stage. Existing online preview remains unchanged. Keep earlier asset licensing/device/renderer blockers open; do not make them prerequisites to removing ordinary UI scroll motion unless an actual dependency exists.

After specification approval: formal plan + platform-specific navigation/accessibility design, then review-plan, test-first dependency tasks and read-only analyze. Implement A→B→C→D→E→F with per-phase evidence. Do not call CONVERGED until required behavior and actual platform evidence pass.

Sources checked: [Expo58 Router](https://docs.expo.dev/versions/v58.0.0/sdk/router/), [Expo Router tabs](https://docs.expo.dev/router/advanced/tabs/), [WAI menu button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/), [RN Modal](https://reactnative.dev/docs/modal), [RN BackHandler](https://reactnative.dev/docs/backhandler). These support proposed primitives, not proof of local app correctness.
