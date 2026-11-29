# TravelAI — WBS và đóng góp của Ngọc

Ngày audit: 22/11/2026, Asia/Ho_Chi_Minh. Chuẩn bị theo yêu cầu cho 23/11/2026.

## Cách đọc bằng chứng

- `L:` = working tree `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c78759701675f23e8f7b512ef56a07c0dc7` **cộng thay đổi chưa commit** ngày audit. Dòng code là dòng working tree, không tự gắn cho HEAD hay production.
- `T:` = snapshot main nhóm tải chỉ đọc, commit `1810727e2a31370655c138ddfdaea14c010ab6f2`. Link GitHub được pin commit. Bản cùng HEAD còn có tại `/home/ngoc49/WorkSpace/travelai-final-handoff` nhưng có thay đổi staged Spec Kit.
- `V1:` = `/home/ngoc49/WorkSpace/travelai-team-work`, branch `codex/wbs-171-review`, HEAD `a43436d`; chỉ dùng làm lịch sử v1.
- Study pin v2 `87bcc2e`, v1 `ff905c6`; các excerpt hồ sơ `submission-2026-11-15` là trích dẫn nhúng trong study, **không phải tag Git đã xác minh**.
- VERIFIED = bằng chứng xác nhận đúng phạm vi được nêu, không mặc định toàn bộ DoD. PARTIAL = có code nhưng thiếu phạm vi/nghiệm thu. NOT IMPLEMENTED = chưa tìm thấy triển khai yêu cầu cụ thể trong snapshot đã xét. UNKNOWN = thiếu bằng chứng; không đồng nghĩa lỗi.
- IMPLEMENTED/TESTED/DEPLOYED là ba trục khác nhau. Test cũ, checkbox hoặc issue closed không tự chứng minh source hiện tại chạy đúng. Audit này là review một người, không phải review độc lập hay pentest.

## Phân công baseline, deadline và kết quả đối chiếu

Deadline dưới đây được suy từ **Sprint ghi trong issue + lịch Sprint của AGENTS v1**, không phải ngày đóng issue hay cam kết mới. S1 07–20/09; S2 21/09–04/10; S3 05–18/10; S4 19/10–01/11; S5 02–15/11; S6 16–29/11/2026. Không kết luận trễ thực tế chỉ từ sự khác nhau giữa lịch và commit. [V1:AGENTS.md, mục Honest Git History; issue body nguồn bên dưới.]

| WBS / issue | Deliverable giao Ngọc | Sprint → cuối kỳ kế hoạch | Git/PR | Đối chiếu |
|---|---|---|---|---|
| 1.2.2 / [#5](https://github.com/AtelierMizumi/TravelAI/issues/5) | Hồ sơ, avatar, đổi mật khẩu | S1 → 20/09 | 023a66f/0faf456; PR #31 merged | PARTIAL: có code; S3 upload avatar trong issue chưa được chứng minh, v2 không mặc định dùng S3. |
| 1.3.3 / [#8](https://github.com/AtelierMizumi/TravelAI/issues/8) | Kết quả AI + dịch vụ liên quan | S2 → 04/10 | 93eb343; PR #34 merged; #57 catalog port | PARTIAL: code có uncertainty; thuật ngữ độ chính xác (%) trong issue cần sửa cách giải thích, không có evaluation accuracy. |
| 1.4.1 / [#9](https://github.com/AtelierMizumi/TravelAI/issues/9) | Danh mục/lọc/tìm kiếm/chi tiết | S2 → 04/10 | bd31725/da35dfb; PR #33 merged | PARTIAL: có flow; L findAll + lọc client không chứng minh tiêu chí phân trang server mượt mà. |
| 1.5.2 / [#13](https://github.com/AtelierMizumi/TravelAI/issues/13) | Danh sách đơn cá nhân, chi tiết, hủy | S5 → 15/11 | 8036474; PR #43 merged | VERIFIED: ownership/hủy có code; runtime cross-platform hiện tại chưa chạy, không gọi toàn bộ DoD PASS. |
| 1.6.2 / [#15](https://github.com/AtelierMizumi/TravelAI/issues/15) | Đăng ảnh/bài, like/comment/follow | S4 → 01/11 | 9896fc3/79603a8/f6bb337; #45 closed unmerged; #55/#57 v2 | PARTIAL: code moderation có; contribution nhóm hardening tách riêng, chưa chứng minh mọi real-time acceptance. |
| 1.7.1 / [#17](https://github.com/AtelierMizumi/TravelAI/issues/17) | KPI, doanh thu, biểu đồ admin | S3 → 18/10 | c70ac5d/8423a2c/a43436d; #52 closed unmerged | PARTIAL: L /admin/stats chỉ counts, thiếu revenue/month series; không dùng chart v1 làm bằng chứng v2. |
| 1.7.6 / [#22](https://github.com/AtelierMizumi/TravelAI/issues/22) | Duyệt bài, cấu hình/bảo trì | S4 → 01/11 | 6668499/35bfe62/26c4d2c; #53 closed unmerged; #55 v2 | PARTIAL: có API/UI; hardening Thuận qua #55, UI mới Thuận #67–71; cần test maintenance hiện tại. |
| 1.8.1 / [#23](https://github.com/AtelierMizumi/TravelAI/issues/23) | API integration + browser E2E | S6 → 29/11 | Issue OPEN; assignee API AtelierMizumi, body ghi Ngọc | PARTIAL: trách nhiệm tài liệu khác assignee hiện tại; portable 30/30 mới, public Playwright/APK chưa nghiệm thu theo study. |

Không tính trung bình tám nhãn để tạo % hoàn thành. 33% là tỷ lệ đóng góp nhóm thống nhất trong hồ sơ, 29/32 ~91% là snapshot tiến độ 15/11, không là % hoàn thành cá nhân hay test coverage. [Study common-evidence/ngoc-contribution; PDF p25/p32.]

## Phần bổ sung và nhóm

| Phần | Phân công có bằng chứng | Trạng thái |
|---|---|---|
| 1.4.4 catalog tỉnh, issue #59 | Ngọc catalog; Thuận seed/đóng gói | VERIFIED attribution chung qua issue + f6071c7/20f94229fb + PR #57; scope same-province, không nearest |
| 1.3.4 ONNX, issue #58 | Đức train/export `2425d01`; Ngọc loader/fusion `f6071c7`; Thuận image/CI/test | VERIFIED phân công theo issue; fork Đức commit gốc chưa đọc trực tiếp, accuracy độc lập UNKNOWN |
| Stack v2 | Study/biên bản trích dẫn ghi Ngọc viết lại app, backend, AI; nguồn import repo cá nhân | Attribution PARTIAL ở mức từng dòng vì import snapshot; không biến tác giả commit nhập của Thuận thành tác giả mọi code |
| UI refresh 22/11, issue #72 OPEN | Issue ghi rõ “Nguồn UI: Lê Văn Ngọc”; hydration, 5 tab, motion, search, chat, 3D /destination/14, history | L có code và test portable; tích hợp main/deployed UNKNOWN, main archive chưa có POC; không merge trước demo theo issue |
| Admin mới p11 | Thuận, PR #67–71 merged | Không nhận là Ngọc chỉ vì baseline admin có tên Ngọc |
| Booking/backend v1, JWT | Đức, PR #29/#32/#35–41/#54 | Phần người khác; Ngọc cần hiểu contract tích hợp, không nhận ownership |
| DevOps, seed, deploy/hardening | Thuận, #42/#55/#57/#62–71 | Phần nhóm/người khác, giữ attribution cụ thể |

## Lời mô tả đóng góp dùng được làm dữ liệu, chưa phải lời thoại

- Baseline frontend/UX: hồ sơ, kết quả AI, danh mục, My Bookings, feed và admin/QA theo issue.
- V2 ngoài baseline được ghi nhận trong CR-01/CR-03: ứng dụng Expo, backend/AI v2 và catalog; đối chiếu snapshot import, không dựa tên file.
- ONNX: loader/guardrails, không nhận huấn luyện model của Đức.
- UI mới: được issue #72 ghi tên, nhưng còn quy trình tích hợp; 3D là POC Web minh họa tự tạo, không phải mô hình số hóa địa danh chính xác.
- Những gì chưa chắc: lịch nghiệm thu cuối cùng, APK thiết bị, public E2E, mapping từng thay đổi local → commit bàn giao.

## Nguồn WBS đã tìm

L:`docs/WBS_SO_SANH_VA_DE_XUAT.md` và `docs/DE_XUAT_TASK_DA_NEN_TANG_BAO_CAO.md` là đề xuất 09/11, có disclaimer không phải board. Bản lặp trong `travelai-final-handoff/docs/` không tự là WBS mới. `TravelAI_ban_giao/De_xuat_phan_cong_TravelAI_da_nen_tang.md` là nguồn đề xuất địa phương, không được coi là approval. WBS Dictionary/Charter/RACI baseline được study trích dẫn path:line; bản gốc đầy đủ không có trong main archive. Các issue GitHub được đọc trực tiếp là nguồn phân công truy cập được tốt nhất.

## Nguyên văn issue baseline của Ngọc

Mỗi mục giữ body trả từ API ngày audit; trạng thái GitHub và đánh giá code ở trên là hai trường khác nhau.

### WBS 1.2.2 — issue #5

Nguồn: https://github.com/AtelierMizumi/TravelAI/issues/5; state `closed`; assignee: ngoctapcodee

### 📌 Thông tin gói công việc WBS
- **Mã WBS**: `1.2.2`
- **Tên gói**: `Giao diện & API Hồ sơ cá nhân (User Profile Service)`
- **Phân loại**: **Must Have (MVP)**
- **Sprint**: `Sprint 1 (Tuần 1 - 2): Khởi động & Kiến trúc`
- **Ước tính (Effort)**: `1 tuần`
- **Kỹ sư phụ trách**: **Lê Văn Ngọc (Frontend Lead)** (`@ngoctapcodee`)
- **Phụ thuộc (Dependencies)**: `1.2.1`

---

### 🎯 Mục tiêu / Phạm vi (Purpose & Scope)
Cung cấp không gian quản lý thông tin tài khoản và tùy biến trải nghiệm cá nhân.

### 📦 Sản phẩm bàn giao (Key Deliverables)
Màn hình thông tin tài khoản, form cập nhật hồ sơ, đổi mật khẩu và xem lịch sử tương tác.

### ✅ Tiêu chí nghiệm thu (Acceptance Criteria)
Hiển thị chính xác thông tin cá nhân, cập nhật avatar lên S3 và lưu thông tin thành công vào CSDL.


### WBS 1.3.3 — issue #8

Nguồn: https://github.com/AtelierMizumi/TravelAI/issues/8; state `closed`; assignee: ngoctapcodee

### 📌 Thông tin gói công việc WBS
- **Mã WBS**: `1.3.3`
- **Tên gói**: `Giao diện hiển thị kết quả & Gợi ý dịch vụ thông minh`
- **Phân loại**: **Must Have (MVP)**
- **Sprint**: `Sprint 2 (Tuần 3 - 4): Tài khoản & Nền tảng AI Service`
- **Ước tính (Effort)**: `1 tuần`
- **Kỹ sư phụ trách**: **Lê Văn Ngọc (Frontend Lead)** (`@ngoctapcodee`)
- **Phụ thuộc (Dependencies)**: `1.3.2`

---

### 🎯 Mục tiêu / Phạm vi (Purpose & Scope)
Chuyển đổi kết quả AI thành thông tin giá trị và gợi ý hành động tiếp theo cho du khách.

### 📦 Sản phẩm bàn giao (Key Deliverables)
Màn hình kết quả nhận diện hiển thị tên địa danh, độ chính xác (%), tóm tắt và gợi ý tour/khách sạn.

### ✅ Tiêu chí nghiệm thu (Acceptance Criteria)
Hiển thị mượt mà kết quả JSON từ backend; nếu nhận diện thành công tự động liên kết tới địa danh trong DB.


### WBS 1.4.1 — issue #9

Nguồn: https://github.com/AtelierMizumi/TravelAI/issues/9; state `closed`; assignee: ngoctapcodee

### 📌 Thông tin gói công việc WBS
- **Mã WBS**: `1.4.1`
- **Tên gói**: `Giao diện & API Khám phá địa điểm du lịch (Location Discovery)`
- **Phân loại**: **Must Have (MVP)**
- **Sprint**: `Sprint 2 (Tuần 3 - 4): Tài khoản & Nền tảng AI Service`
- **Ước tính (Effort)**: `1 tuần`
- **Kỹ sư phụ trách**: **Lê Văn Ngọc (Frontend Lead)** (`@ngoctapcodee`)
- **Phụ thuộc (Dependencies)**: `1.1.3`

---

### 🎯 Mục tiêu / Phạm vi (Purpose & Scope)
Cung cấp kho dữ liệu địa danh phục vụ nhu cầu tra cứu và du lịch trên nền tảng số.

### 📦 Sản phẩm bàn giao (Key Deliverables)
Trang danh mục địa danh, bộ lọc theo vùng miền/tỉnh thành, ô tìm kiếm thông minh và chi tiết địa danh.

### ✅ Tiêu chí nghiệm thu (Acceptance Criteria)
Truy vấn danh sách địa điểm phân trang mượt mà; hiển thị đầy đủ mô tả, hình ảnh và điểm đánh giá.


### WBS 1.5.2 — issue #13

Nguồn: https://github.com/AtelierMizumi/TravelAI/issues/13; state `closed`; assignee: ngoctapcodee

### 📌 Thông tin gói công việc WBS
- **Mã WBS**: `1.5.2`
- **Tên gói**: `Module quản lý lịch sử đặt chỗ & Hủy dịch vụ (My Bookings Portal)`
- **Phân loại**: **Should Have**
- **Sprint**: `Sprint 5 (Tuần 9 - 10): Mạng xã hội & Dịch vụ Nâng cao`
- **Ước tính (Effort)**: `1 tuần`
- **Kỹ sư phụ trách**: **Lê Văn Ngọc (Frontend Lead)** (`@ngoctapcodee`)
- **Phụ thuộc (Dependencies)**: `1.5.1`

---

### 🎯 Mục tiêu / Phạm vi (Purpose & Scope)
Giúp người dùng tự quản lý và theo dõi các dịch vụ lữ hành đã đặt trực tuyến.

### 📦 Sản phẩm bàn giao (Key Deliverables)
Màn hình danh sách đơn đặt của cá nhân trên trang Profile kèm tính năng xem chi tiết và hủy booking.

### ✅ Tiêu chí nghiệm thu (Acceptance Criteria)
Lọc đúng các booking theo user đang đăng nhập; cập nhật trạng thái đơn sang 'Đã hủy' khi yêu cầu.


### WBS 1.6.2 — issue #15

Nguồn: https://github.com/AtelierMizumi/TravelAI/issues/15; state `closed`; assignee: ngoctapcodee

### 📌 Thông tin gói công việc WBS
- **Mã WBS**: `1.6.2`
- **Tên gói**: `Bảng tin chia sẻ trải nghiệm du lịch (Social Travel Feed)`
- **Phân loại**: **Could Have**
- **Sprint**: `Sprint 4 (Tuần 7 - 8): Quản trị & Hoàn thiện 100% Core MVP`
- **Ước tính (Effort)**: `1-2 tuần`
- **Kỹ sư phụ trách**: **Lê Văn Ngọc (Frontend Lead)** (`@ngoctapcodee`)
- **Phụ thuộc (Dependencies)**: `1.6.1`

---

### 🎯 Mục tiêu / Phạm vi (Purpose & Scope)
Gia tăng tương tác cộng đồng du lịch và mạng lưới kết nối giữa các du khách trên nền tảng.

### 📦 Sản phẩm bàn giao (Key Deliverables)
Giao diện đăng bài kèm ảnh chuyến đi và trang feed cộng đồng hỗ trợ nút Like, Comment và Follow.

### ✅ Tiêu chí nghiệm thu (Acceptance Criteria)
Người dùng đăng bài thành công; cập nhật số lượt like/comment theo thời gian thực.


### WBS 1.7.1 — issue #17

Nguồn: https://github.com/AtelierMizumi/TravelAI/issues/17; state `closed`; assignee: ngoctapcodee

### 📌 Thông tin gói công việc WBS
- **Mã WBS**: `1.7.1`
- **Tên gói**: `Bảng điều khiển tổng quan quản trị (Admin Analytics Dashboard)`
- **Phân loại**: **Must Have (MVP)**
- **Sprint**: `Sprint 3 (Tuần 5 - 6): AI Nhận diện & Khám phá địa điểm`
- **Ước tính (Effort)**: `1 tuần`
- **Kỹ sư phụ trách**: **Lê Văn Ngọc (Frontend Lead)** (`@ngoctapcodee`)
- **Phụ thuộc (Dependencies)**: `1.1.3`

---

### 🎯 Mục tiêu / Phạm vi (Purpose & Scope)
Cung cấp thông tin phân tích kinh doanh và tình hình vận hành hệ thống cho ban quản trị.

### 📦 Sản phẩm bàn giao (Key Deliverables)
Trang dashboard thống kê số liệu tổng quan: tổng người dùng, tổng lượt đặt chỗ, doanh thu và biểu đồ.

### ✅ Tiêu chí nghiệm thu (Acceptance Criteria)
Hiển thị số liệu trực quan từ database; tải trang nhanh; bố cục đúng thiết kế báo cáo quản trị.


### WBS 1.7.6 — issue #22

Nguồn: https://github.com/AtelierMizumi/TravelAI/issues/22; state `closed`; assignee: ngoctapcodee

### 📌 Thông tin gói công việc WBS
- **Mã WBS**: `1.7.6`
- **Tên gói**: `Module kiểm duyệt nội dung & Cấu hình hệ thống (System Config)`
- **Phân loại**: **Could Have**
- **Sprint**: `Sprint 4 (Tuần 7 - 8): Quản trị & Hoàn thiện 100% Core MVP`
- **Ước tính (Effort)**: `1 tuần`
- **Kỹ sư phụ trách**: **Lê Văn Ngọc (QA/Frontend)** (`@ngoctapcodee`)
- **Phụ thuộc (Dependencies)**: `1.6.2`

---

### 🎯 Mục tiêu / Phạm vi (Purpose & Scope)
Đảm bảo an toàn nội dung cộng đồng và thiết lập các tham số vận hành nền tảng TravelAI.

### 📦 Sản phẩm bàn giao (Key Deliverables)
Trang cài đặt hệ thống (thông tin nền tảng, email quản trị, bảo trì) và giao diện duyệt bài cộng đồng.

### ✅ Tiêu chí nghiệm thu (Acceptance Criteria)
Lưu cấu hình hệ thống an toàn; duyệt bài viết trước khi hiển thị công khai trên feed.


### WBS 1.8.1 — issue #23

Nguồn: https://github.com/AtelierMizumi/TravelAI/issues/23; state `open`; assignee: AtelierMizumi

### 📌 Thông tin gói công việc WBS
- **Mã WBS**: `1.8.1`
- **Tên gói**: `Bộ kịch bản & Kiểm thử tích hợp tự động (Integration & E2E Testing)`
- **Phân loại**: **Must Have (MVP)**
- **Sprint**: `Sprint 6 (Tuần 11 - 12): QA, Triển khai Cloud & Bàn giao`
- **Ước tính (Effort)**: `1-2 tuần`
- **Kỹ sư phụ trách**: **Lê Văn Ngọc (QA Automation Lead)** (`@ngoctapcodee`)
- **Phụ thuộc (Dependencies)**: `1.3.3, 1.7.2`

---

### 🎯 Mục tiêu / Phạm vi (Purpose & Scope)
Đảm bảo hệ thống tích hợp chuẩn xác giữa React, Spring Boot, FastAPI và Cloud Vision API.

### 📦 Sản phẩm bàn giao (Key Deliverables)
Test suite kiểm thử tích hợp API (Postman/Newman), kiểm thử luồng chức năng E2E (Cypress) từ upload AI đến admin.

### ✅ Tiêu chí nghiệm thu (Acceptance Criteria)
100% kịch bản kiểm thử luồng AI đạt kết quả mong đợi; không có lỗi crash hệ thống ở các luồng cốt lõi.
