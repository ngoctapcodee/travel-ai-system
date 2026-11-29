# Morphicons và chiều sâu viewport — 2026-11-21

Self-review của agent triển khai, không tuyên bố CONVERGED toàn dự án.

## Thay đổi
Morphicons2.0.2 được thêm vào package/lockfile qua Expo install. Icon camera, compass,
people, bed, sparkles và support dùng outline path tự định nghĩa; biến đổi khi scroll,
hover/touch hoặc state. Không có timer lặp liên tục. Web dùng morphicons/react, native dùng
morphicons/react-native. reducedMotion user/always rõ ràng.

DepthStage bọc vùng Stack, giữ header/floating controls cố định. Toàn viewport nghiêng theo
scroll và touch ngang thụ động; góc có giới hạn và về vị trí0 khi dừng/đổi route. Nền orbit
chuyển động khác tốc độ; card có thêm chiều sâu theo scroll. Home/Screen dùng scroll signal
chung. Transparent navigation theme cho phép nhìn lớp nền. Không thêm viewer3D/360.
Không đổi database, API, auth hoặc chính sách booking.

## Kiểm chứng
- npm run check: lint/typecheck PASS, 26/26 tests PASS, zero skipped.
- Morphicons core test tất cả6 cặp tại0/.25/.5/.75/1, không NaN/Infinity.
- Web export đầu tiên PASS. Export all với số worker mặc định bị kết thúc143, không được
  ghi nhận PASS. Chạy lại với `npx expo export --platform all --max-workers 2
  --output-dir /tmp/travelai-morph-final`: PASS Web/iOS/Android; log
  /tmp/travelai-morph-export-final.log. Đây là bundle, không phải native device test.
- git diff --check PASS.
- Demo http://localhost:8084; backend cũ khởi động lại với ddl-auto=validate, không migration.
- Web390x844 và1440x960: scrollWidth khớp viewport. Quan sát camera trong khi cuộn:
  rotateX(-4.5deg), scale(.982); cuộn ngược cho góc dương; sau dừng rotateX/Y0 scale1.
- Support path d khác sau mở panel, giống path gốc sau đóng (Web DOM binding).
- Tour search Sa Pa nhập/lọc được. Điều hướng Home/Tour và trang chi tiết vẫn hoạt động.
- Reload cuối không có console error mới. Ảnh: morph-ui/mobile.png,
  morph-ui/mobile-scroll.png, morph-ui/desktop.png.

## Lỗi phát hiện và sửa trong QA
Binding native trên Web không cập nhật path d khi morph, dù prop thay đổi; tách renderer
.web dùng binding DOM và chạy lại mở/đóng xác nhận. Nền mặc định Stack che parallax;
ThemeProvider từ expo-router với background transparent đã sửa và visual xác nhận.
Đã khởi động lại Metro sau khi cài dependency; lỗi hydration module cache không còn.

## Giới hạn
Chưa kiểm tra vuốt/touch, FPS, input form và reduced-motion trên thiết bị iOS/Android thật.
Web mobile viewport là kiểm tra responsive/scroll, không giả nhận là điện thoại thật.
Camera/AI, toàn bộ booking E2E và các gate T043/T045 cũ không được đóng bởi lần này.
