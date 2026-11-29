# Đặc Tả Tính Năng: Trải Nghiệm 3D Cinematic & Tối Ưu UX — TravelAI 2.0
## (Feature Specification: TravelAI Cinematic 3D & UX Refinement)

**Nhánh**: `feature/travelai-v2` | **Ngày tạo**: 2026-11-21 | **Cập nhật M2**: 2026-11-22  
**Trạng thái**: Bản sửa đổi M2 cho Web và các phụ thuộc trực tiếp đã được PHÊ DUYỆT ngày 22/11/2026. Triển khai Web đã hoàn thành và sẵn sàng rà soát; nghiệm thu native toàn diện và 3D diện rộng vẫn duy trì cổng kiểm soát.

---

## 1. Kịch Bản Người Dùng & Kiểm Thử (User Scenarios & Testing)

### User Story 1 — Khám phá địa danh 3D trước khi quyết định chuyến đi (Ưu tiên: P1)
Du khách trên Web, iOS và Android có thể tương tác với một di tích văn hóa thực tế có chiều sâu không gian, xoay góc nhìn, phóng to/thu nhỏ, chọn các điểm tương tác (hotspots) đã được xác minh và mở trang chi tiết điểm đến. Tìm kiếm và điều hướng luôn sẵn sàng trong suốt quá trình tải mô hình.

* **Tiêu chí nghiệm thu**:
  1. Khi khung cảnh 3D sẵn sàng, người dùng có thể xoay quanh quỹ đạo (orbit), phóng to/thu nhỏ (zoom) và đặt lại góc nhìn (reset) mà không làm dịch chuyển toàn bộ trang web hoặc chặn điều hướng.
  2. Chọn một hotspot đã xác minh sẽ hiển thị tiêu đề/thông tin có nguồn gốc rõ ràng và liên kết đến điểm đến thực tế. Metadata không rõ ràng tuyệt đối không được tự ý tạo ra điểm đến.
  3. Khi mạng chậm, lỗi hoặc thiết bị không hỗ trợ đồ họa 3D/WebGL, ảnh tĩnh có bản quyền, mô tả văn bản và các liên kết thông thường vẫn hoạt động bình thường; có nút thử lại tường minh.
  4. Khi bật chế độ giảm chuyển động (`reduced-motion`), các chuyển động camera mở đầu và chuyển động trang trí liên tục sẽ bị tắt; các nút điều khiển thủ công vẫn hoạt động.
  5. Khi component bị unmount, bị ẩn hoặc chạy ngầm, toàn bộ hoạt động đồ họa 3D dừng lại và tài nguyên WebGL được giải phóng hoàn toàn.

### User Story 2 — Khám phá ngữ cảnh điểm đến (Ưu tiên: P2)
Du khách xem mô hình địa danh 3D tương tự trên trang chi tiết điểm đến hiện có và theo dõi các mối quan hệ tour/khách sạn liên quan.
* Điểm đến có metadata mô hình hợp lệ sẽ kích hoạt trình xem 3D; điểm đến không hỗ trợ vẫn giữ nguyên trải nghiệm chi tiết 2D quen thuộc.
* Dữ liệu tour/khách sạn lấy từ các mối quan hệ máy chủ thực tế, không bịa đặt ưu đãi.

### User Story 3 — Trạng thái quét & Nhận diện AI minh bạch (Ưu tiên: P2)
Du khách nhìn thấy rõ các trạng thái quét, đang tải và kết quả thực tế mà không ảnh hưởng đến quá trình suy luận hoặc sự đồng ý của người dùng.
* Lớp phủ quét trang trí không chặn thao tác camera hoặc tự ý tải ảnh lên.
* Chỉ hiển thị độ tin cậy và nguồn gốc thực tế. Không có trường confidence đồng nghĩa với việc không hiển thị số liệu phần trăm giả mạo.

---

## 2. Ma Trận Yêu Cầu Chức Năng 3D (C3D-FR-001 đến C3D-FR-014)

| Mã Yêu Cầu | Yêu Cầu / Tiêu Chí Nghiệm Thu | Phương Pháp Xác Minh |
| :--- | :--- | :--- |
| **C3D-FR-001** | Bảo toàn backend Spring Boot, PostgreSQL, AI FastAPI, xác thực, vai trò USER/ADMIN, đặt chỗ, thanh toán mô phỏng, hoàn tiền, đổi lịch, mã hóa, tin nhắn, thông báo, bảng tin, hồ sơ, admin và script LAN/tunnel. Không thay đổi schema/API trong lát cắt này. | Bộ hồi quy hiện có kèm hành trình đa nền tảng có kiểm soát; so sánh kết quả trước/sau. |
| **C3D-FR-002** | Lát cắt đầu tiên chứa một địa danh có bản quyền thực tế, trang chủ Web cinematic, trình xem tương tác iOS/Android, metadata dùng chung, trạng thái tải/fallback, bài test và đo đạc hiệu năng. | Trình diễn và ghi nhận đánh giá trên 3 nền tảng. |
| **C3D-FR-003** | Cung cấp điều khiển xoay quỹ đạo, zoom, reset, chọn hotspot và điều hướng điểm đến, kèm 1 chuyển cảnh camera mở đầu có thể ngắt được. Không tự xoay liên tục hoặc nghiêng màn hình toàn trang. | Kiểm tra con trỏ, chạm cảm ứng, phím bấm, điều hướng và chế độ reduced-motion. |
| **C3D-FR-004** | Khớp mô hình với `landmarkCode` ổn định hiện có, giải quyết place ID thực tế qua API và cung cấp thông tin văn hóa có nguồn gốc. Thiếu ánh xạ sẽ tắt điểm vào 3D. | Fixture metadata hợp lệ, vắng mặt, cũ và không khớp. |
| **C3D-FR-005** | Lưu giữ nguồn gốc: id, sourceUrl, modelUrl, thumbnailUrl, tác giả, giấy phép, ghi công, kích thước, định dạng, phiên bản. Tôn trọng bản quyền; lưu trữ nhị phân ngoài PostgreSQL. | Xác thực manifest, rà soát giấy phép, kiểm tra file tải về. |
| **C3D-FR-006** | Tìm kiếm và điều hướng luôn sử dụng được khi các cảnh 3D tải chậm; cung cấp ảnh tĩnh fallback và nút thử lại rõ ràng cho mọi lỗi tải/render. | Kịch bản mạng chậm, offline, 404, file hỏng, mất WebGL context. |
| **C3D-FR-007** | Ngôn ngữ thị giác xanh đại dương: nền xanh thẫm, điểm nhấn ngọc lam/cyan, panel kính mờ dễ đọc, ánh sáng và bóng đổ tối ưu. | Đánh giá trực quan trên mobile/desktop; kiểm tra độ tương phản và trợ năng. |
| **C3D-FR-008** | So sánh khả thi giữa native GL và WebView có kiểm soát trên độ ổn định, độ trễ cử chỉ, FPS, RAM, pin, thời gian tải trước khi chọn renderer mobile chính thức. | Đo đạc A/B thực tế trên cùng thiết bị và kịch bản. |
| **C3D-FR-009** | Tự thích ứng chất lượng, giới hạn mật độ pixel, lazy-load asset, tránh vòng lặp render vô ích, dừng khi ẩn tab/ra ngoài màn hình, dọn dẹp sạch geometry/material/texture/listeners và khôi phục sau khi mất WebGL context. | Bộ đếm tài nguyên/vòng đời và đo đạc profile thiết bị. |
| **C3D-FR-010** | Cung cấp các nút điều khiển có tên trợ năng rõ ràng và danh sách hotspot tương đương; bảo toàn focus và cuộn trang, tôn trọng reduced-motion và có giải pháp 2D thay thế. | Kiểm tra bàn phím, trình đọc màn hình, chạm cảm ứng, phóng to chữ. |
| **C3D-FR-011** | Khi mở rộng sang trang chi tiết điểm đến, tái sử dụng API địa danh/dịch vụ hiện có. Không có mô hình 3D thì dùng trải nghiệm chi tiết 2D sẵn có. | Kiểm thử hồi quy chi tiết, điều hướng và lỗi. |
| **C3D-FR-012** | Khi mở rộng sang tính năng AI, giữ nguyên luồng sự đồng ý/FastAPI, chỉ hiển thị độ tin cậy thực tế và tạm dừng 3D trong lúc camera đang xử lý/suy luận. | Hợp đồng nhận diện tổng hợp và kiểm thử vòng đời cấp quyền. |
| **C3D-FR-013** | Viết test trước hành vi (Test-First), chạy kiểm tra sau mỗi nhiệm vụ, ghi nhận thiết bị/mạng/bản build thực tế. Không suy diễn hiệu năng thiết bị từ việc build thành công. | Báo cáo xác minh có thể truy vết; không tick PASS nếu chưa chạy. |
| **C3D-FR-014** | Xây dựng kỹ năng tái sử dụng `.agents/skills/travelai-3d-ui/SKILL.md` và tài liệu tham khảo cho thiết kế, Three.js/R3F, khả năng tương thích Expo, tối ưu hóa và kiểm thử. | Xác thực kỹ năng và tài liệu hướng dẫn. |

---

## 3. Bản Sửa Đổi Tối Ưu UX & Điều Hướng (UX Performance & Navigation — 2026-11-22)

**Chính thức phê duyệt**: 10 yêu cầu chức năng (UX-FR-001 đến UX-FR-010) và 13 ca kiểm thử hồi quy (UX-TC01 đến UX-TC13).

### User Stories Bổ Sung:
* **UX1 — Đọc và cuộn trang thoải mái**: Cuộn trang native ổn định; không nghiêng màn hình, không thị sai xoay toàn cục. Hiệu ứng xuất hiện Web (reveal) chỉ mờ dần/dịch chuyển `<= 12px` 1 lần duy nhất khi vào khung nhìn.
* **UX2 — Điều hướng nhất quán**: Thanh điều hướng 5 tab chuẩn native trên mobile (Trang chủ, Khám phá, Nhận diện AI, Bảng tin, Tài khoản); lưu giữ trạng thái màn hình; luồng đặt chỗ/thanh toán nằm trong root stack.
* **UX3 — Phản hồi thao tác rõ ràng**: Nút bấm phản hồi chuyển đổi độ mờ màu sắc trong 150ms chuẩn; menu dropdown mở/đóng trong 150ms (`<= 4px`), hỗ trợ đầy đủ phím bấm và trình đọc màn hình; không nảy lò xo hay bay lượn quá mức.

### Bổ Sung Yêu Cầu Chức Năng UX:
* **UX-FR-001**: Gỡ bỏ tilt toàn cục, xoay theo cuộn chuột, thị sai liên tục; bảo toàn cuộn native và chuyển động cinematic.
* **UX-FR-002**: Thanh điều hướng 5 tab native với 1 nguồn metadata duy nhất.
* **UX-FR-003**: Giữ nguyên toàn bộ URL route, tham số, deep link và phân quyền hiện có.
* **UX-FR-004**: Phản hồi nút bấm/loading tinh tế trong 150ms, không phóng to thu nhỏ/nảy lò xo.
* **UX-FR-005**: Menu dropdown hành động có thể tái sử dụng: mở/đóng 120–180ms (chọn 150ms), dịch chuyển `<= 4px`.
* **UX-FR-006**: Dropdown hỗ trợ đầy đủ ngữ nghĩa trợ năng WAI-ARIA, phím Escape/Arrow, phím Back native.
* **UX-FR-007**: Bảo tồn xoay 3D/zoom/hotspot tường minh và cô lập bên trong viewer; dừng render khi ẩn tab.
* **UX-FR-008**: Bề mặt xanh đại dương ổn định bố cục, độ tương phản chuẩn WCAG 2.1 AA (4.5:1 / 3:1).
* **UX-FR-009**: Đo đạc profile FPS, frame drops, thời gian phản hồi JS/UI, RAM, GPU trước/sau có thể tái lập.
* **UX-FR-010**: Bảo toàn tuyệt đối cơ sở dữ liệu PostgreSQL, schema, logic nghiệp vụ, xác thực và script vận hành.
