# Hướng Dẫn Kiểm Thử & Xác Minh UX 3D — TravelAI 2.0 (Validation Guide)

**Mã phạm vi**: UX-FR001–010 | **Trạng thái**: Bản sửa đổi tài liệu M2 đã được phê duyệt. Triển khai và bằng chứng Phase A trước đó được bảo toàn. Thư mục thực thi: `/home/ngoc49/WorkSpace/travel-ai-system-public`. Không sử dụng dữ liệu riêng tư, dịch vụ đám mây có tính phí hoặc public preview cho các fixture kiểm thử tự động.

---

## 1. Điều Kiện Tiên Quyết (Approval Prerequisites)

Kế hoạch review-plan được chấp thuận và các checklist của reviewer đã đóng; người dùng cho phép triển khai cụ thể. Xác minh bản chụp trạng thái dirty của mã nguồn, giải quyết thư viện phụ thuộc chỉ cho môi trường test, truy cập thiết bị/build native. Tài liệu này đơn thuần không tự động cài đặt package, chỉnh sửa cấu hình ứng dụng hay triển khai tunnel.

---

## 2. Đo Đạc Baseline Trước Phase A

Ghi lại git commit + hash diff/mã nguồn làm việc, khóa package chính xác, seed fixture giả lập và hash của asset. Bảo tồn một bản build phát hành baseline có thể chạy được và patch mã nguồn (loại trừ `.env`, secret và dữ liệu cá nhân) trước khi thay đổi hành vi để các đo đạc thiết bị sau này có thể phát lại đúng baseline ban đầu.

---

## 3. Các Lệnh Cục Bộ (Planned Local Commands)

Chạy lại sau mỗi nhiệm vụ triển khai liên quan:

```bash
# Kiểm tra lint, typecheck và các bài test portable phía client
npm run check

# Kiểm thử backend trên PostgreSQL cô lập
bash scripts/test-backend.sh

# Kiểm thử bộ test AI giả lập
python3 -m unittest discover -s ai-service/tests -p 'test_*.py'
```

### Lệnh kiểm thử thành phần & E2E (Sau khi phê duyệt harness):
```bash
npm --prefix apps/mobile run test:components -- --runInBand
npm --prefix apps/mobile run test:e2e
```

### Lệnh kiểm tra xuất bundle (Output ngoài thư mục source):
```bash
cd apps/mobile
./node_modules/.bin/expo export --platform web --output-dir /tmp/travelai-ux-web
./node_modules/.bin/expo export --platform ios --output-dir /tmp/travelai-ux-ios
./node_modules/.bin/expo export --platform android --output-dir /tmp/travelai-ux-android
```

---

## 4. Chuỗi Ca Kiểm Thử Nghiệm Thu (Acceptance Sequence)

| Ca Kiểm Thử | Fixture / Thao Tác | Kết Quả Kỳ Vọng |
| :--- | :--- | :--- |
| **UX-TC01** | Home / feed / catalog / AI; cuộn chuột và chạm nhanh/chậm | Trang gốc không bao giờ nghiêng/xoay/bám theo tiến độ cuộn; hành vi cuộn native được giữ nguyên. Hiệu ứng xuất hiện (reveal) trên Web chỉ mờ dần/dịch chuyển một lần duy nhất `<= 12px`. |
| **UX-TC02** | Vuốt dọc trên thẻ deck, sau đó chọn ngang rõ ràng | Cuộn dọc giữ nguyên native; thao tác chọn ngang hoạt động tốt; các nút điều khiển 3D sẵn có được bảo tồn. |
| **UX-TC03** | Toàn bộ 5 tab, vị trí cuộn tìm kiếm/bảng tin, chuyển tab liên tục | Đúng duy nhất 1 thanh điều hướng native; trạng thái màn hình được lưu giữ, không bị remount hoặc reset ngoài ý muốn. |
| **UX-TC04** | Toàn bộ route trong `navigation.md`, deep link cold/warm; phiên đăng xuất/hết hạn | Giữ nguyên đường dẫn, tham số, xác thực và hành vi quay lại; không có route trùng lặp. |
| **UX-TC05** | Đặt chỗ giả lập, lỗi thanh toán, thử lại, đổi lịch và nút Back | Root stack nằm ngoài thanh tab; cùng review/idempotency key/kết quả, không phát sinh giao dịch kép hoặc giả mạo thành công. |
| **UX-TC06** | Android Back / cử chỉ vuốt iOS / lịch sử Web, bàn phím ảo, safe area | Lịch sử hoạt động đúng dự kiến; các nút điều khiển không bị che khuất; inset đáy duy nhất. |
| **UX-TC07** | Nhấn / thả / loading / thành công / lỗi / disabled, thích / bỏ thích, chuông thông báo | Chỉ thay đổi độ mờ màu sắc/trạng thái tĩnh; không nảy/phóng đại/xoay/bay lượn quá mức; kết quả có thẩm quyền duy nhất một lần. |
| **UX-TC08** | Menu dropdown mở-đóng bình thường / liên tục, chế độ reduced motion | Hiệu ứng mờ dần trong 150ms / `<= 4px`, scale 1, không bị kẹt focus; reduced motion dịch chuyển = 0. |
| **UX-TC09** | Bàn phím / click ngoài / phím Escape / phím Tab; VoiceOver / TalkBack | Focus đúng item được bật; đóng menu và trả lại focus hợp lý; overlay không bị cắt xén. |
| **UX-TC10** | Danh mục renderer hiện tại, focus viewer tương lai, AppState / ngoài màn hình / camera | Khi renderer vắng mặt: ghi nhận N/A rõ ràng, duy trì hợp đồng kiến trúc; không bao giờ tự nhận 3D pause đã được kiểm thử. |
