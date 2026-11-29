# Lịch sử đặt chỗ hiển thị JSON

Yêu cầu: lịch sử xác nhận/hủy phải hiển thị tiếng Việt, thời điểm và tiền hoàn/phí; không xuất JSON, tài khoản nguồn hoặc snapshot kỹ thuật. Chỉ sửa trình bày; không đổi dữ liệu lịch sử hay API.

Tái hiện: mở chi tiết chuyến đi đã hủy ở localhost:8084; lịch sử cũ render JSON.stringify(item.details).
Nguyên nhân bàn giao trước: sửa trong travelai-final-handoff trong khi Expo cổng 8084 chạy travel-ai-system-public/apps/mobile.

Thực hiện: formatter dùng danh sách trường cho phép (refund, fee), dịch trạng thái; màn hình dùng formatter và bỏ ID phiên bản chính sách khỏi nội dung người dùng.

Kiểm chứng self-review ngày 22/11/2026:
- Test viết trước formatter: thất bại do thiếu module, sau triển khai chạy đạt.
- node --experimental-strip-types --test tests/booking-history.test.mjs: PASS.
- npm run typecheck, npm run lint, git diff --check: PASS.
- Quan sát trực tiếp tab đang đăng nhập: lịch sử đã xác nhận/hủy hiển thị tiếng Việt; hoàn 2.730.000 VND, phí 1.470.000 VND; không còn JSON. Không sửa booking trong quá trình kiểm tra.
- Android chưa kiểm tra. Không phải review độc lập.
