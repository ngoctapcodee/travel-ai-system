# Mô Hình Trạng Thái UX & 3D — TravelAI 2.0 (UX State Models)

Cập nhật: 2026-11-22 | Phạm vi: UX-FR001–010. Thiết kế hoàn toàn phía client, không thay đổi entity hoặc schema cơ sở dữ liệu. Các model `User`, `Place`, `Post`, `Booking`, `Review`, `Session` và payload hiện có giữ nguyên. Thiết kế `LandmarkAsset`/`Hotspot` gốc tiếp tục duy trì hoãn theo phạm vi C3D ban đầu.

---

## 1. TabDefinition (Định Nghĩa Tab Điều Hướng)

- `id`: Bắt buộc, duy nhất; enum `home | explore | detection | community | account`.
- `route`: Bắt buộc; enum `/ | /explore | /detection | /feed | /profile`; ánh xạ 1:1 tương ứng theo thứ tự.
- `label`: Bắt buộc, chuỗi không rỗng, nhãn giao diện tiếng Việt bản địa hóa; không tự ý đặt giới hạn độ dài nghiệp vụ.
- `icon`: Bắt buộc, icon/glyph có sẵn được hỗ trợ; tái sử dụng Morphicons hiện có khi phù hợp.
- **Ràng buộc**: Chính xác 5 tab; danh sách metadata portable duy nhất. Toàn bộ các tab giữ nguyên trạng thái cục bộ màn hình sau lần mount đầu tiên. Route hoạt động và lịch sử do Router làm chủ, không lưu trữ tách rời. Logic vai trò/truy cập duy trì trong auth/bên tiêu thụ.

---

## 2. ButtonFeedback (Phản Hồi Tương Tác Nút Bấm)

- `loading`: Boolean tùy chọn, mặc định `false`.
- `disabled`: Boolean tùy chọn, mặc định `false`; `effectiveDisabled = loading || disabled`.
- `status`: Enum tùy chọn `idle | success | error`, mặc định `idle`; chỉ được điều khiển bởi kết quả thao tác có thẩm quyền từ máy chủ.
- `statusMessage`: Văn bản bản địa hóa tùy chọn; nếu trạng thái truyền đạt kết quả, bắt buộc phải có thông điệp trạng thái/lỗi tương đương hoặc văn bản này, không dùng màu sắc làm phản hồi duy nhất.
- `pressed`: Trạng thái tạm thời do tương tác điều khiển, không phải chân lý API. Đang tải (loading) không bao giờ kích hoạt gửi lại; bị vô hiệu hóa (disabled) không bao giờ gọi callback.
- **Chuyển đổi trạng thái**: `idle` → `loading` → `success` / `error` theo controller hiện có; chỉ thử lại qua callback / idempotency key hiện hữu. Chuyển động animation không bao giờ thay đổi kết quả đặt chỗ/thanh toán. Không dùng timer tự bịa ra thành công.

---

## 3. DropdownItem & DropdownState (Menu Thả Xuống)

- `id`: Bắt buộc, duy nhất trong danh sách item; `label`: Bắt buộc, không rỗng.
- `disabled`: Boolean tùy chọn, mặc định `false`; `selected`: Boolean tùy chọn, mặc định `false`; `onSelect`: Callback hành động bắt buộc.
- `open`: Boolean có kiểm soát; `phase`: Enum `closed | opening | open | closing`.
- `activeItemId`: Nullable; `null` khi không có item nào khả dụng, ngược lại tham chiếu tới `id` của item đang bật.
- `closeReason`: Enum `select | escape | outside | tab | back | route | trigger` khi đóng bởi sự kiện.
- `anchorRef`: Tham chiếu phần tử kích hoạt, `null` sau khi unmount; không bao giờ focus vào phần tử đã tách rời (detached).
- **Quy tắc thời gian & chuyển động**: Mở/đóng trong 150ms, dịch chuyển 0..4px, độ mờ (opacity) 0..1, tỷ lệ scale 1. Bật reduced-motion thì dịch chuyển = 0 và chuyển trạng thái tức thì.

---

## 4. EvidenceRecord (Bản Ghi Bằng Chứng Kiểm Thử UX)

- `sourceState`: Commit git bắt buộc kèm hash working-diff (dirty tree), phiên bản asset/fixture, metadata về thiết bị/build/OS/trình duyệt/tần số quét màn hình/mạng/nhiệt độ.
- `metric`: Enum bắt buộc: `scrollFPS` / `frameTime` / `frameDrops` / `jsResponsiveness` / `uiResponsiveness` / `gpu` / `memory` / `navigationLatency`.
- `before`, `after`: Quan sát số liệu kèm đơn vị / trace thô hoặc ghi nhận rõ `NOT MEASURED`; thiếu dữ liệu không được coi là 0.
- `applicability`: `applicable` (áp dụng) | `not-applicable` (không áp dụng) | `unavailable` (chưa khả dụng), kèm lý do. Vòng đời runtime của viewer chưa triển khai tiếp tục ghi nhận là `not-applicable`, không phải pass.
- Bằng chứng lưu trữ cục bộ, ẩn danh; không có bí mật, camera thật hoặc dữ liệu ngân hàng thật. Không lưu trạng thái UI vào PostgreSQL.

---

## 5. Trạng Thái Hiển Thị / Reveal M2 (M2 Visibility/Reveal State)

- **RevealState**: Enum gồm `unseen | entering | paused | complete`, gắn với định danh của phần tử đã mount; trạng thái `complete` không bao giờ quay lại `unseen` khi cuộn trang trở lại hoặc khi dữ liệu làm mới.
- **Điều kiện MotionActivity**: `visible && documentActive && routeFocused && !reducedMotion` là điều kiện cần cho các hiệu ứng chuyển động trang trí/lan tỏa tùy chọn. Khi viewer 3D hoặc camera đang chạy, bắt buộc phải triệt tiêu các hiệu ứng tùy chọn để dồn tài nguyên xử lý.
