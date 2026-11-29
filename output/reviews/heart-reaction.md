# Heart reaction — 2026-11-22

Yêu cầu trực tiếp user: nút trái tim nhảy lên như Facebook. FR-010/017, T052/T053.

Đã thêm phản hồi650ms khi nhấn Thích: button bật lên10px/phóng1.3 lần rồi về neutral; tim trang trí bay48px và fade out. Bỏ thích không chạy lại; reduced-motion bỏ motion. Count/state tiếp tục từ backend; busy chặn thao tác trùng. Không dependency/API/schema changes.

Files: apps/mobile/src/app/feed.tsx; apps/mobile/src/services/heart-reaction.ts; apps/mobile/tests/heart-reaction.test.mjs. Spec/plan/tasks và output này đồng bộ refinement; không tác động cinematic002 approval.

Test-first: test mới thất bại module-not-found trước implementation. Lần check đầu phát hiện lint shared-value assignment và negative-zero endpoint; đã sửa dùng set() và neutral0. Lần cuối npm run check exit0: lint PASS, typecheck PASS,28/28 tests PASS. git diff --check PASS. Test mới kiểm tra motion frame và reduced-motion, không thay component/device test.

Runtime visual Web/iOS/Android, network failure UI và screen reader NOT RUN; T053 giữ mở. Không screenshot/FPS evidence hoặc claim CONVERGED. Thử trên /feed: nhấn Thích bài chưa thích, quan sát bounce+tim bay; Bỏ thích không bay; bật OS reduce motion và thử lại. Self-review, không independent QC.

API reference consulted: https://docs.swmansion.com/react-native-reanimated/docs/core/useSharedValue/ and https://docs.swmansion.com/react-native-reanimated/docs/animations/withTiming/.
