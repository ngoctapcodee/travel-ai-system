# TravelAI — demo checklist và dự phòng

Ngày audit: 22/11/2026, Asia/Ho_Chi_Minh. Chuẩn bị theo yêu cầu cho 23/11/2026.

## Điều kiện trước buổi demo

Checklist này là kế hoạch thao tác cho nhóm, **audit chưa chạy các mutation**. Chỉ dùng dữ liệu synthetic, ảnh địa danh phi cá nhân có quyền dùng; không đưa token/credential lên màn hình. Không chạy production SQL/seed/deploy như một bước demo.

- Chốt build: main nhóm `1810727` hay UI local issue #72? Ghi SHA, URL, ngày và môi trường. Kiểm chính xác route /destination/14 trước khi hứa 3D. [00; GitHub issue #72.]
- Chốt lịch: study ghi 23/11 video, 30/11 bảo vệ. Chuẩn bị video minh họa và screenshot dự phòng; kiểm phần Ngọc p3,4,15–17. [06; PDF p17.]
- Backend/AI/PostgreSQL/proxy/tunnel khả dụng; không dùng lệnh restart/deploy trực tiếp trên production khi đang trình diễn. Runbook có đường release riêng. [T:docs/deploy/RUNBOOK.md:1–35.]
- Tài khoản demo traveler A/B, admin; catalog active, offer/departure hoặc room-night, policy/cutoff/holiday calendar, số dư và thẻ synthetic đủ dùng. Không cần hiển thị credential. [BookingService.review/pay; runbook Demo data.]
- Đồng hồ/Asia-Ho_Chi_Minh, ngày dịch vụ tương lai, TTL HOLD đủ cho thao tác; không chọn ngày đã qua. [BookingPolicies/BookingService; FR-024/026.]
- AI key/provider do nhóm cấu hình sẵn, budget/quota và mạng sẵn; ảnh nhỏ JPEG/PNG/WEBP, thêm ảnh negative và file invalid để giải thích lỗi. Không gọi ảnh bất kỳ đều nhận ra. [ai/main.py:922; PDF p14.]
- Nếu demo Android: thiết bị thật/build ghi rõ; kiểm upload Blob, quyền camera/file picker và URL LAN/HTTPS. L còn descriptor native; Waydroid/Expo Go ≠ signed APK thiết bị. [T integration report D7; L recognition.ts:49.]

## Kịch bản và tiêu chí quan sát

| Bước | Thao tác | Expected có bằng chứng | Lỗi có thể gặp | Dự phòng |
|---|---|---|---|---|
| 1 | Mở app, xác nhận phiên/build | Danh mục tải từ API, không mock fallback | Sai URL/cache/build | Hiển thị screenshot đã ghi rõ ngày/SHA, không nói đang live |
| 2 | Đăng nhập traveler A | User/profile đúng, token không xuất ra UI | 401/timeout/backend down | Trình bày auth flow bằng 03, không reset DB |
| 3 | Explore tìm tên không dấu | Đúng record/tỉnh; clear phục hồi danh sách | Query <2 ký tự/không có dữ liệu | Dùng tên catalog đã kiểm trước; giải thích empty state |
| 4 | Chọn ảnh + consent | Upload → status + provenance; identified mới resolve dịch vụ | Provider 503/ảnh quá lớn/native D7 | Video/screenshot có nhãn historical; minh họa unknown/unavailable bằng test fixture cục bộ |
| 5 | Mở địa danh, dịch vụ | Tên/ảnh đúng id, tour/hotel active cùng tỉnh | Tỉnh unknown/image hỏng | Poster/catalog text; không đoán dịch vụ |
| 6 | Chọn tour/ngày/số khách → review | Giá/chính sách/digest/HOLD expiry rõ | Hết chỗ/cutoff/calendar chưa duyệt | Chọn offer đã chuẩn bị; không bấm pay trên lỗi |
| 7 | Confirm SIMULATED payment | Server CONFIRMED, debit/ledger/inventory thống nhất | Timeout/insufficient balance/expired HOLD | Retry cùng key nếu unknown; fresh review khi expired; không giả màn thành công |
| 8 | Mở MyBookings/detail/history | Booking đúng actor, dữ liệu đọc được không JSON | Lỗi mapping/legacy dữ liệu | Dùng booking synthetic đã kiểm; screenshot lịch sử có nhãn |
| 9 | Negative ownership trên môi trường test | A không đọc/hủy booking B; API 403 | Không chuẩn bị B | Mở source/test case; ghi NOT RUN, không diễn exploit production |
| 10 | Hủy hoặc đổi lịch trên DB demo | Policy/refund synthetic/history + inventory release; thất bại giữ bản cũ | Deadline/quyền/số dư | Dùng fixture gần thật đã chạy trước; không sửa timestamp DB trực tiếp |
| 11 | Tạo bài → admin duyệt → feed | PENDING rồi APPROVED; user khác không thấy trước duyệt | Guest feed auth, sai role | Giải thích server moderation, không dùng like-only để hứa race-safe |
| 12 | Hai phiên chat, reconnect | REST persisted, socket refresh; polling hồi phục | WebSocket origin/mạng | Reload conversation; không gọi E2EE |
| 13 | Thông báo read/clear/filter | Ownership, read count và deep link đúng | Topic/user id sai, admin noti user0 | REST reload; collapse không thay read/delete |
| 14 | Chỉ khi đúng build L: 3D /destination/14 | Open/lazy load, rotate/zoom/reset, scroll dọc, close/reopen | Không có route trong main/WebGL context | Poster; nói POC Web tự dựng, không scan/native |
| 15 | Kết thúc bằng hạn chế | Nêu APK/public E2E/accuracy và scope còn mở | Dễ nói quá vì demo thành công | Mở slide p17/32 và bảng traceability |

## Kiểm tra UI của Ngọc

- Web desktop + mobile width: tab/header không overlap, URL/back/forward đúng, error đọc được, loading/retry rõ. [L navigation/tabs.ts, hooks/use-hydrated.ts; UX-FR-002/003.]
- Refresh login/deep link và thay đổi viewport: không hydration console lỗi, không dựa dev server để khẳng định production export đúng. [Issue #72; output/cinematic-3d/hydration-fix.md là historical report.]
- Reduced-motion: reveal/heart/3D không chuyển động không cần thiết; drag ngang không chặn scroll dọc. [depth-motion.test.mjs, heart-reaction.test.mjs PASS audit.]
- Bàn phím/focus/label/screen reader/contrast và native permissions cần check thực; props accessibility không tự là compliance. [UX-FR-009; Study ngoc-accessibility.]

## Mẫu ghi bằng chứng (để trống tới khi chạy thật)

`Ngày | SHA + dirty state | URL/môi trường | browser/device/OS | fixture synthetic | bước | expected | actual | PASS/FAIL/NOT RUN | ảnh/log đã che thông tin | owner`

Không đánh dấu các bước ở bảng là PASS chỉ từ báo cáo audit. Không chạy down -v, migration, xóa dữ liệu hoặc đổi key để “sửa demo”. Nếu thiếu môi trường, chuyển sang bằng chứng lịch sử có nhãn đúng.
