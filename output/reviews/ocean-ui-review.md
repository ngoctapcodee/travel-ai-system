# FR-017 — Ocean depth UI, 2026-11-21

Self-review của cùng agent triển khai; không phải nghiệm thu độc lập hoặc CONVERGED toàn dự án.

## Phạm vi
Yêu cầu người dùng: dùng các web tham khảo để làm giao diện có chiều sâu khi tương tác,
bỏ chức năng góc nhìn3D/360 và khôi phục xanh nước. Đã cập nhật spec/plan/research/tasks,
output requirements/test-cases/breakdown. Amendment mới thay thế phần viewer trong mô tả cũ.
Không thay business rule, schema hay dữ liệu database. Scene payload cũ được giữ khi admin
sửa bản ghi; gỡ scene editor, viewer component và public panorama/explore entry points.

## Thực hiện
- DestinationDeck: ảnh xếp lớp, kéo ngang >48px đổi điểm đến, spring về vị trí ban đầu;
  ảnh không có native browser drag. Có nút trước/sau và link chi tiết tách biệt.
- DepthSurface: nghiêng theo vị trí con trỏ với góc tối đa7°, nhấc nhẹ; dùng cho card,
  task card và hero. Scroll reveal/parallax và page entry bằng Reanimated hiện có.
- Palette primary #087fba, deep #075782, background #f2f8fc cho traveler/shared components.
- Tắt transform/entry khi reduced-motion. Không thêm thư viện, model hoặc iframe từ bên ngoài.
- Hero ưu tiên ảnh landmark có đối chiếu/credit sẵn. Không sửa danh mục legacy khác.

## Bằng chứng
- `npm run check`: lint PASS, typecheck PASS, 24/24 portable tests PASS, zero skipped.
  `/tmp/travelai-ocean-check.log`.
- `npx expo export --platform web --output-dir /tmp/travelai-ocean-web-final`
  chạy trong apps/mobile: PASS, `/tmp/travelai-ocean-export.log`.
- `git diff --check`: PASS.
- Web hiện có http://localhost:8084, đọc catalog từ backend hiện có, không tạo tài khoản mới.
- Desktop1440x960 và mobile390x844: ảnh/credit/caption/controls hiển thị; mobile
  document.scrollWidth=innerWidth=390. Đã sửa lỗi overlap caption do flex basis và cảnh báo
  trộn shorthand/longhand khi đổi breakpoint; reload rồi đổi breakpoint không có log lỗi mới
  (log lịch sử trước sửa vẫn tồn tại trong browser collector).
- Kéo chuột từ(290,195) đến(90,200) đổi /destination/21 sang /destination/22.
- Nút Next và phím Enter đổi slide; click link chi tiết mở trang Chùa Cầu, giữ bản đồ
  và dịch vụ liên quan, không có viewer/360. Source không còn entry point/component360.
- Ảnh bàn giao: [desktop](ocean-ui/desktop.png), [mobile](ocean-ui/mobile.png).

## Giới hạn
Chưa chạy native physical-device/FPS và reduced-motion trên thiết bị thật. Các nhánh auth,
payment được bao phủ bởi portable regression đã có nhưng không chạy lại toàn bộ booking
E2E/backend suite trong thay đổi màu/motion này. Camera/AI và T043/T045 vẫn chưa hoàn tất.
Tham khảo: R3F/Three.js/Drei/Spline/Awwwards đã mở; Codrops trả403 nên không tuyên bố
đã khảo sát ví dụ của Codrops. Không có phép đo tương đương FPS với các trang tham khảo.
