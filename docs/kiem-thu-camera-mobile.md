# Kiểm thử camera và nhận diện văn hóa trên thiết bị thật

Trạng thái ngày 21/11/2026: NOT RUN. Chủ trì QC Thuận; Dev Ngọc xử lý lỗi; BA Đức đối chiếu scope.
Không suy kết quả camera/FPS/accuracy từ test Web hoặc test provider giả.

| Nhóm | Kịch bản | Expected | Trạng thái |
| --- | --- | --- | --- |
| Thiết bị | Ghi model, OS, Expo/app/model version, network; chạy Android và iOS được gán | Có source snapshot và Run ID độc lập cho từng thiết bị | NOT RUN |
| Quyền | Chấp nhận, từ chối, thu hồi quyền camera | Giải thích rõ, không crash, không gửi ảnh khi không được phép | NOT RUN |
| Vòng đời | Mở/đóng camera, background/foreground, đổi màn hình, xoay máy | Dừng tài nguyên đúng lúc, không giữ camera sau thoát | NOT RUN |
| Chụp | Ánh sáng yếu, ảnh mờ, ảnh không địa danh, offline/timeout | Lỗi/unknown rõ, không bịa confidence | NOT RUN |
| Nhận diện văn hóa | Nón lá, áo dài, trống đồng, đèn lồng Việt Nam, mặt nạ tuồng và unknown | Đúng taxonomy/model đã chấp nhận; lưu ground truth và lỗi mỗi lớp | NOT RUN |
| Chuyển dữ liệu | Chỉ fixture có quyền dùng, kiểm tra consent và provider mock | Không tự gửi ảnh cá nhân hoặc bật dịch vụ trả phí | NOT RUN |
| Hiệu năng | Đo theo FR-005/006/017/019 trên thiết bị tham chiếu | Đủ dataset/metric/FPS/p95 theo spec, không tự đặt ngưỡng mới | NOT RUN |
| Regression | Tải lại/chuyển camera nhiều lần, retry request | Không nhân đôi request, không rò tài nguyên | NOT RUN |

Mỗi lần chạy ghi: fixture có quyền sử dụng, bước/expected/actual, ảnh/video bằng chứng không
chứa thông tin riêng tư, PASS/FAIL/BLOCKED, bug và retest. Model chưa hỗ trợ lớp nào phải báo
không hỗ trợ thay vì coi một nhãn địa danh là kết quả nhận diện văn hóa.
