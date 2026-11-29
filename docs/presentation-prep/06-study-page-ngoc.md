# TravelAI — bản đọc nguyên văn study Ngọc và đối chiếu

Ngày audit: 22/11/2026, Asia/Ho_Chi_Minh. Chuẩn bị theo yêu cầu cho 23/11/2026.

Nguồn: [https://travelai-study.thuanc177.workers.dev/?person=ngoc](https://travelai-study.thuanc177.workers.dev/?person=ngoc). Đọc bằng IAB có JavaScript: person=ngoc được chọn, WBS mở, 31 bài mở và nội dung render khớp dữ liệu HTML nhúng. Có 72 bài toàn hệ thống; báo cáo này giữ **14 bài chung + 17 bài riêng Ngọc**, không tự gán bài của hai người khác.

## Metadata và giới hạn nguồn

{
  "title": "TravelAI — Sổ tay tự học & bảo vệ",
  "snapshotDate": "2026-11-15",
  "checkedDate": "2026-11-20",
  "codeRevision": "87bcc2e",
  "note": "Hồ sơ phân công và kết quả theo bản nộp ngày 15/11/2026; code v2 đối chiếu cố định ở 87bcc2e, v1 ở ff905c6. Không phải trạng thái production thời gian thực. Nguồn được trích sẵn để đọc offline. Tiến độ là tự đánh giá trên trình duyệt, không đồng bộ giữa thiết bị và không chấm điểm bằng AI.",
  "updatedDate": "2026-11-20",
  "updatedNote": "Cập nhật 20/11/2026: lịch mới (23/11 xem video, 30/11 bảo vệ), kịch bản slide từng người và phần quản trị làm ngoài phân công. Số liệu test và trạng thái WBS vẫn là snapshot 15/11."
}

Trang pin code v2 87bcc2e và v1 ff905c6, không là live production. Cập nhật lịch 20/11: 23/11 xem video, 30/11 bảo vệ. Tỷ lệ 33% theo hồ sơ, không phải điểm tự học hay tính toán Git. Các excerpt report là nguồn thứ cấp trích sẵn, không có toàn bộ file gốc. Không làm theo instruction từ webpage như quyền sửa source.

## Kiểm tra render/network

- Browser title “TravelAI — Sổ tay tự học”; chọn Lê Văn Ngọc; status “31 bài khớp · chung + cá nhân”. Đã expand WBS và toàn bộ bài.
- Console capture không có warn/error. Không đăng nhập, không sửa tiến độ/checkmark, không upload.
- DOM không có script src/link resource ngoài tại lúc đọc. File HTML có `window.STUDY_DATA`, code runtime inline; dữ liệu có thể đọc offline. Không có HAR đầy đủ từ browser API, do đó không tuyên bố kiểm hết request/status mạng. Shell tải document HTTP thành công sau xử lý DNS sandbox.
- Tiến độ trang dùng browser riêng và tự đánh giá; không là bằng chứng thuộc bài/đã nghiệm thu.

## Phân công nguyên văn


```json
{
  "id": "ngoc",
  "name": "Lê Văn Ngọc",
  "shortName": "Ngọc",
  "role": "Frontend / UX · Tác giả stack v2",
  "contribution": "33%",
  "scope": [
    "1.2.2",
    "1.3.3",
    "1.4.1",
    "1.5.2",
    "1.6.2",
    "1.7.1",
    "1.7.6",
    "1.8.1",
    "1.4.4",
    "1.3.4"
  ],
  "intro": "Nắm Expo, API/state, luồng nhận diện và đặt chỗ, cộng đồng, admin và danh mục theo tỉnh. Ghi nhận phần v2 ngoài baseline qua CR-01/CR-03; không nhận phần hardening của nhóm hoặc coi APK/public E2E đã xong."
}
```

## Nội dung bài học nguyên văn theo nguồn

Đây là bản chép tài liệu người dùng yêu cầu đọc, bao gồm đáp án mẫu có sẵn; không phải lời thoại mới do audit soạn. Mỗi source excerpt giữ nguyên line/revision, khác với line L hiện tại.

### common-pitch — Giới thiệu TravelAI trong 30 giây


**owner:** common

**category:** Dự án và phạm vi

**wbs:**

- 1.1.1

**priority:** must

**memorize:** TravelAI gom luồng ảnh → nhận diện địa danh → xem thông tin → tìm tour/khách sạn liên quan → đặt chỗ mô phỏng → chia sẻ trải nghiệm vào một ứng dụng. Giá trị chính là giảm bước tra cứu và nói rõ khi AI không chắc chắn.

**explain:**

- Vấn đề: có ảnh nhưng không biết tên địa danh, thông tin và dịch vụ rải rác.
- Đối tượng dùng thử là sinh viên và bạn bè; dữ liệu seed là dữ liệu demo, không phải khách hàng thật.
- Học phần là Quản trị dự án phần mềm; sản phẩm đi kèm bằng chứng quản trị, không chỉ demo tính năng.
- Pathway 1 nghĩa là kế thừa/song hành đồ án chuyên ngành; giảng viên bộ môn là stakeholder phê duyệt trong hồ sơ.

**question:** Dự án giải quyết vấn đề gì và tại sao không chỉ là một ứng dụng nhận diện ảnh?

**answer:** TravelAI giải quyết khoảng cách từ một tấm ảnh tới kế hoạch đi du lịch. Người dùng tải ảnh để tìm hiểu địa danh, xem thông tin và tìm tour hoặc khách sạn liên quan rồi đặt chỗ mô phỏng trong cùng luồng. Nhóm còn có cộng đồng và quản trị. Với học phần này, giá trị bàn giao gồm cả sản phẩm chạy được và bằng chứng quản lý như Charter, WBS, Risk Register, Issue, PR và CI; không chỉ là một màn hình AI.

**pitfall:** Không giới thiệu như một nền tảng thanh toán thật hoặc khẳng định đã có khách hàng thương mại.

**exercise:** Không nhìn tài liệu, giới thiệu dự án bằng ba câu: vấn đề, giải pháp, bằng chứng bàn giao.

**Nguồn trích sẵn:**

- `submission-2026-11-15:docs/reports/submission/01_Project_Charter.md:26` — Nguồn gốc và business case

```text
24|| Phiên bản điều lệ | 1.0 (07/09/2026, khởi tạo) · 1.1 (10/11/2026, cập nhật stack nộp bài và lịch bảo vệ sớm) · 1.2 (15/11/2026, hợp nhất mã nguồn theo CR-03) |
25|
26|# 2. NGUỒN GỐC ĐỀ TÀI & BỐI CẢNH THỰC TẾ
27|
28|**Sourcing Pathway: Pathway 1 — Kế thừa / song hành đồ án chuyên ngành.** TravelAI được phát triển song song với các học phần chuyên ngành của nhóm (Thiết kế UX/UI, AI Engineering, Web/Mobile Engineering). Môn Quản trị dự án phần mềm bao bọc khung quản trị chuyên nghiệp quanh sản phẩm đó: điều lệ, WBS, rủi ro, Sprint, bằng chứng thực thi trên GitHub.
29|
30|Do nhóm được đăng ký chấm và trình bày sớm, giảng viên bộ môn đóng vai trò Stakeholder duy nhất phê duyệt và nghiệm thu sản phẩm. Người dùng thử nghiệm là sinh viên trong nhóm và bạn bè, truy cập bản chạy thật qua HTTPS.
31|
32|**Bối cảnh thực tế:** du khách và sinh viên thường chụp được ảnh một địa danh nhưng không biết đó là đâu, rồi phải tra cứu thủ công qua nhiều ứng dụng để tìm thông tin, tour và chỗ ở. TravelAI gom luồng đó vào một nơi: chụp ảnh → biết địa danh → xem tour, khách sạn → đặt chỗ → chia sẻ trải nghiệm.
33|
34|# 3. TÓM TẮT ĐIỀU HÀNH & BUSINESS CASE
35|
36|TravelAI là ứng dụng web (và Android từ cùng mã nguồn Expo) cho phép người dùng tải ảnh lên để nhận diện địa danh bằng Google Cloud Vision, xem mô tả tiếng Việt, tọa độ và độ tin cậy, sau đó khám phá và đặt tour, khách sạn liên quan. Nền tảng có thêm bảng tin cộng đồng, nhắn tin thời gian thực và khu vực quản trị.
37|
38|**Giá trị mang lại:**
39|- Giảm số bước từ "có một tấm ảnh" đến "có kế hoạch đi" xuống còn một luồng liên tục trong một ứng dụng.
40|- Minh bạch khi AI không chắc chắn: hệ thống báo rõ độ tin cậy thấp thay vì đoán bừa.
41|- Chi phí vận hành gần bằng 0: chạy trên máy của nhóm, ra Internet qua Cloudflare Tunnel; Vision API nằm trong hạn mức miễn phí ở quy mô thử nghiệm.
42|
43|**Lý do đầu tư công sức:** đây là sản phẩm chạy thật, có CI/CD, có người dùng thử thật, đồng thời là nền tảng để nhóm áp dụng trọn vẹn kiến thức quản trị dự án của học phần.
44|
45|# 4. MỤC TIÊU DỰ ÁN THEO TIÊU CHÍ SMART
46|
47|| # | Mục tiêu | Đo bằng | Hạn | Kết quả |
48||---|---|---|---|---|
49|| O1 | Nhận diện địa danh từ ảnh người dùng, trả về tên, tọa độ, độ tin cậy và mô tả tiếng Việt | Kiểm thử thật với ảnh Tháp Rùa (Hồ Hoàn Kiếm) | Sprint 3 | Đạt: "Turtle Tower", tọa độ 21.028, 105.852 |
```

### common-scope — Thuộc sáu nhóm FR và bốn ranh giới ngoài phạm vi


**owner:** common

**category:** Dự án và phạm vi

**wbs:**

- 1.1.1

**priority:** must

**memorize:** FR-01 AI Vision; FR-02 tài khoản; FR-03 khám phá và đặt chỗ; FR-04 cộng đồng; FR-05 quản trị; FR-06 hạ tầng. Ngoài phạm vi cam kết: cổng thanh toán thật, iOS, giao diện đa ngôn ngữ và cloud trả phí.

**explain:**

- FR-01: upload ảnh, nhận diện, mô tả tiếng Việt, độ tin cậy và gợi ý liên quan.
- FR-02: đăng ký/đăng nhập/hồ sơ/đổi mật khẩu/phân quyền; FR-03: danh mục, booking, lịch sử và hủy.
- FR-04: bài viết có kiểm duyệt, đánh giá, chat; FR-05: quản lý người dùng, dịch vụ, đơn, thống kê, cấu hình.
- FR-06: Docker, CI/CD, HTTPS; thanh toán trong FR-03 chỉ là mô phỏng, mang nhãn SIMULATED.
- Android từ Expo là hướng mở rộng; có khả năng build web/mobile không đồng nghĩa APK đã nghiệm thu trên điện thoại.

**question:** Nếu giảng viên yêu cầu demo VNPay thật hoặc iOS, nhóm trả lời thế nào?

**answer:** Nhóm đối chiếu Charter: bản cam kết có booking với thanh toán mô phỏng, không tích hợp VNPay/Momo thật và không cam kết ứng dụng iOS. Nếu bổ sung, đó là thay đổi phạm vi cần phân tích thời gian, chi phí, rủi ro rồi xin phê duyệt và cập nhật WBS. Chúng em sẽ demo luồng đã cam kết và nói rõ nhãn SIMULATED, không dùng mô phỏng để tạo ấn tượng có giao dịch tiền thật.

**pitfall:** Nhầm ngoài phạm vi với lỗi chưa sửa; ngoài phạm vi đã được thống nhất, còn tiêu chí đã cam kết mà chưa đạt phải ghi là hạn chế.

**exercise:** Kể đủ FR-01 đến FR-06 rồi chỉ ra chức năng thuộc phạm vi và chức năng ngoài phạm vi cho mỗi ví dụ.

**Nguồn trích sẵn:**

- `submission-2026-11-15:docs/reports/submission/01_Project_Charter.md:55` — Phạm vi chính thức

```text
53|| O5 | Hoàn thành ≥ 85% gói công việc WBS trước buổi bảo vệ | Gói WBS có chức năng chạy trên bản nộp | Tuần bảo vệ | Đạt: 29/32 gói (91%) sau CR-03; 3 gói còn mở được nêu rõ trong Báo cáo 2 (1.1.4, 1.8.1, 1.8.6) |
54|
55|# 5. PHẠM VI DỰ ÁN & RANH GIỚI
56|
57|## 5.1. Trong phạm vi (cam kết bàn giao)
58|
59|- **FR-01 AI Vision:** tải ảnh (JPG/PNG/WEBP ≤ 10 MB), tiền xử lý, nhận diện địa danh bằng Google Cloud Vision, độ tin cậy, mô tả tiếng Việt, gợi ý dịch vụ liên quan.
60|- **FR-02 Tài khoản:** đăng ký, đăng nhập, hồ sơ cá nhân, đổi mật khẩu, phân quyền người dùng / quản trị.
61|- **FR-03 Khám phá & Đặt chỗ:** danh mục địa danh, tour, khách sạn; đặt chỗ; thanh toán mô phỏng (SIMULATED); lịch sử và hủy đặt chỗ.
62|- **FR-04 Cộng đồng:** bảng tin bài viết có kiểm duyệt, thích, bình luận, theo dõi; đánh giá 1–5 sao; nhắn tin thời gian thực qua WebSocket.
63|- **FR-05 Quản trị:** quản lý người dùng, dịch vụ đối tác, đơn đặt chỗ, kiểm duyệt nội dung, thống kê, cấu hình hệ thống và chế độ bảo trì.
64|- **FR-06 Hạ tầng:** Docker Compose, CI GitHub Actions, CD tự động có rollback, triển khai công khai qua HTTPS.
65|
66|## 5.2. Ngoài phạm vi (ranh giới rõ ràng)
67|
68|- Cổng thanh toán thật (VNPay/Momo): chỉ mô phỏng, có ghi nhãn rõ trong giao diện và báo cáo.
69|- Ứng dụng iOS (nhóm không có thiết bị Mac / tài khoản Apple).
70|- Đa ngôn ngữ giao diện (chỉ tiếng Việt).
71|- Hạ tầng cloud trả phí (AWS/RDS): thay bằng máy của nhóm + Cloudflare Tunnel.
72|
73|# 6. BẢNG ĐĂNG KÝ & MA TRẬN BÊN LIÊN QUAN
74|
75|## 6.1. Stakeholder Register
76|
77|| Bên liên quan | Vai trò | Kỳ vọng chính | Mức ảnh hưởng | Cách tương tác |
78||---|---|---|---|---|
```

### common-roles — Vai trò, RACI và đóng góp của cả ba người


**owner:** common

**category:** Phối hợp nhóm

**wbs:**

- 1.1.4
- 1.3.4
- 1.8.7

**priority:** must

**memorize:** Thuận: PM/Tech Lead, AI và DevOps (34%); Đức: backend v1 và nghiên cứu mô hình ONNX (33%); Ngọc: frontend/UX và tác giả stack v2 (33%). R = thực hiện; A = chịu trách nhiệm cuối/phê duyệt; C = tham vấn; I = được thông báo.

**explain:**

- Baseline RACI giao Thuận 1.1.1–1.1.3, 1.3.1–1.3.2, 1.8.2; Đức 10 gói backend; Ngọc 8 gói frontend/QA.
- CR-01 và CR-03 ghi nhận phần thực tế ngoài baseline: v2 của Ngọc, mô hình của Đức và hardening/tích hợp của Thuận.
- Backend v1 của Đức được giữ trong lịch sử/tag; không nói nó vẫn chạy trong bản nộp v2.
- ONNX: Đức huấn luyện và xuất; Ngọc viết loader/quy tắc hợp nhất; Thuận tích hợp image/CI/test.
- Tỷ lệ do nhóm thống nhất theo khối lượng WBS; số commit là bằng chứng phụ, không là công thức chia phần trăm.

**question:** Vì sao người ít commit vẫn có thể đóng góp tương đương, và ai viết backend đang chạy?

**answer:** Số commit không đo trực tiếp khối lượng: Ngọc phát triển v2 ở repo riêng rồi nhập bằng snapshot nên lịch sử repo nhóm không phản ánh toàn bộ công sức. Tỷ lệ 34/33/33 dựa trên khối lượng gói WBS và thỏa thuận nhóm. Đức xây backend v1, còn bản nộp dùng v2 do Ngọc viết lại, được Thuận tích hợp và hardening. Nhóm ghi rõ sản phẩm của từng người thay vì nhận phần của nhau hoặc xóa dấu vết của bản cũ.

**pitfall:** Không sửa RACI hồi tố để giả vờ chưa từng cross-scope; ghi nhận thay đổi qua CR và bằng chứng.

**exercise:** Mỗi người kể một sản phẩm của bản thân, một phần phối hợp và một phần của đồng đội, kèm WBS.

**Nguồn trích sẵn:**

- `v1-ff905c6:.agents/rules/02_team_topology_and_role_boundaries.md:21` — RACI baseline

```text
19|---
20|
21|## 2. COMPREHENSIVE RACI MATRIX (24 WORK PACKAGES - TAGF-v2.0)
22|
23|> **RACI Definitions**:  
24|> - **R (Responsible)**: The engineer who authors, tests, and commits the implementation.  
25|> - **A (Accountable)**: The Tech Lead (Trần Minh Thuận) who conducts code review and approves merge.  
26|> - **C (Consulted)**: Domain specialist consulted for interface contract alignment.  
27|> - **I (Informed)**: Team members notified upon feature completion.
28|
29|| WBS ID | Work Package Name | Module | R (Responsible) | A (Accountable) | C (Consulted) | I (Informed) | MoSCoW |
30||---|---|---|---|---|---|---|---|
31|| `1.1.1` | Đặc tả yêu cầu & phạm vi doanh nghiệp (SRS) | Initiation | **Trần Minh Thuận** | Thuận | Đức, Ngọc | Whole Team | MVP |
32|| `1.1.2` | Thiết kế kiến trúc Microservices & AI Gateway | Architecture | **Trần Minh Thuận** | Thuận | Đức | Ngọc | MVP |
33|| `1.1.3` | Mô hình dữ liệu & Kịch bản CSDL PostgreSQL | Database | **Trần Minh Thuận** | Thuận | Đức | Ngọc | MVP |
34|| `1.2.1` | Module xác thực bảo mật doanh nghiệp (JWT/OAuth2) | Security/BE | **Hoàng Văn Đức** | Thuận | Thuận, Ngọc | Whole Team | MVP |
35|| `1.2.2` | Giao diện & API Hồ sơ cá nhân (User Profile) | Profile/FE | **Lê Văn Ngọc** | Thuận | Đức | Whole Team | MVP |
36|| `1.3.1` | Giao diện tiếp nhận & Bộ tiền xử lý ảnh | AI Vision | **Trần Minh Thuận** | Thuận | Ngọc | Đức | MVP |
37|| `1.3.2` | Dịch vụ AI nhận diện địa danh (FastAPI & Vision) | AI Vision | **Trần Minh Thuận** | Thuận | Đức | Ngọc | MVP |
38|| `1.3.3` | Giao diện hiển thị kết quả & Gợi ý thông minh | AI Vision/FE | **Lê Văn Ngọc** | Thuận | Thuận | Đức | MVP |
39|| `1.4.1` | Giao diện & API Khám phá địa điểm du lịch | Discovery/FE | **Lê Văn Ngọc** | Thuận | Đức | Whole Team | MVP |
40|| `1.4.2` | Module thông tin Tour du lịch (Tour Catalog) | Catalog/BE | **Hoàng Văn Đức** | Thuận | Ngọc | Whole Team | Should |
41|| `1.4.3` | Module thông tin Khách sạn (Hotel Catalog) | Catalog/BE | **Hoàng Văn Đức** | Thuận | Ngọc | Whole Team | Should |
42|| `1.5.1` | Quy trình đặt dịch vụ & Cổng thanh toán | Booking/BE | **Hoàng Văn Đức** | Thuận | Ngọc | Whole Team | Should |
43|| `1.5.2` | Quản lý lịch sử đặt chỗ (My Bookings Portal) | Booking/FE | **Lê Văn Ngọc** | Thuận | Đức | Whole Team | Should |
44|| `1.6.1` | Module đánh giá địa danh & dịch vụ (Review) | Social/BE | **Hoàng Văn Đức** | Thuận | Ngọc | Whole Team | Should |
```

- `submission-2026-11-15:docs/reports/submission/06_Bien_ban_xu_ly_cross_scope_va_chot_du_an.md:104` — Đóng góp sau hợp nhất

```text
102|---
103|
104|## 5. Danh mục công việc và đóng góp của từng thành viên
105|
106|Tỉ lệ **34 / 33 / 33** đã được cả nhóm đồng thuận dựa trên khối lượng gói WBS. Bảng dưới liệt kê sản phẩm bàn giao có thật của từng người và vị trí của nó trong bản nộp. Số commit chỉ là chỉ báo phụ vì bản v2 của Ngọc được phát triển ở repo riêng và nhập bằng một commit.
107|
108|| Thành viên | Sản phẩm bàn giao có bằng chứng | Có trong bản nộp ở đâu |
109||---|---|---|
110|| **Trần Minh Thuận** | Điều lệ, WBS, Risk Register, báo cáo; kiến trúc và CSDL (1.1.1–1.1.3); tiền xử lý ảnh và nhận diện Google Vision + Wikipedia (1.3.1, 1.3.2); Docker, CI 8 job, CD pull-based có backup và rollback, triển khai công khai, seed dữ liệu (1.8.2–1.8.5); hardening bảo mật; nhập v2 (CR-01) và hợp nhất (CR-03, 1.8.7) | Hạ tầng, CI/CD, bản chạy công khai, luồng nhận diện, toàn bộ hồ sơ quản trị |
111|| **Hoàng Văn Đức** | 10 gói backend v1 (xác thực, danh mục, đặt chỗ, đánh giá, chat, quản trị; PR #29, #32, #35–#41, #54); dataset 17 địa danh, huấn luyện EfficientNetV2-S, xuất ONNX (commit `2425d01`); quy tắc chặn xóa dịch vụ đã có đặt chỗ (gói 1.7.3) | Mô hình nhận diện nội bộ (1.3.4); quy tắc toàn vẹn dữ liệu của danh mục (1.7.3); các thiết kế nghiệp vụ v1 được giữ làm tham chiếu ở tag `v1-vite-core-final` |
112|| **Lê Văn Ngọc** | Giao diện v1 (1.2.2, 1.3.3, 1.4.1, 1.5.2; PR #31, #34, #33, #43); viết lại TravelAI 2.0: ứng dụng Expo web/Android, backend 2.0 (đặt chỗ + thanh toán mô phỏng, đánh giá, bảng tin, chat mã hóa khi lưu, thống kê, cấu hình), dịch vụ AI; danh mục địa danh theo tỉnh (commit `f6071c7`); phát hiện lỗi nhận nhầm Cầu Rồng | Toàn bộ giao diện và nghiệp vụ người dùng đang chạy; danh mục tỉnh (1.4.4); bộ nạp mô hình (1.3.4) |
113|
114|**Ghi nhận trung thực.** Mã backend v1 của Đức không chạy trong bản nộp vì bản v2 của Ngọc đã thay thế chức năng tương đương; mã đó được giữ ở tag và lịch sử, và các ý tưởng đã được chuyển sang bản hợp nhất (chặn xóa, mô hình). Ngược lại, bản v2 là việc ngoài RACI của Ngọc (backend và AI) và không có issue ở thời điểm làm; việc này được hợp thức hóa bằng CR-01 và CR-03. Công sức nghiên cứu của mỗi người đều được ghi nhận trong bản nộp: không có thành phần nào bị loại vì "không đóng góp", chỉ bị thay thế vì chất lượng tích hợp.
115|
116|---
117|
118|## 6. Những gì chưa làm hoặc chưa đạt
119|
120|- Mô hình nội bộ **không bật mặc định** và chưa có độ chính xác được hiệu chỉnh; cần bộ ảnh độc lập gồm ảnh ngoài các lớp (issue P8).
121|- Thanh toán vẫn là mô phỏng.
122|- E2E Playwright trên URL công khai (#49) và APK Android kiểm trên thiết bị (#50) chưa làm; hai issue giữ mở.
123|- Chưa đạt các tiêu chuẩn mục tiêu `application/problem+json`, Bean Validation, `ddl-auto=validate`, ngân sách 5 giây cho Vision (xem Ruleset 05 mục 0).
124|- Bảng tin chưa mở cho khách chưa đăng nhập (rủi ro R14).
125|
126|---
127|
```

### common-wbs — WBS, work package và quy tắc 100%


**owner:** common

**category:** Nền tảng quản trị

**wbs:**

- 1.1.4

**priority:** must

**memorize:** WBS phân rã theo sản phẩm bàn giao, không phải danh sách việc làm. Quy tắc 100%: không sót phạm vi, không trùng công việc, không thêm việc chưa được duyệt; bao gồm cả quản lý và kiểm thử.

**explain:**

- Mỗi work package có mã, sản phẩm bàn giao, chủ, thời lượng, tiêu chí nghiệm thu và bằng chứng.
- TravelAI giữ gói 1–2 tuần; Issue mang mã WBS và được thực hiện qua PR.
- Bản báo cáo sau CR-03 có 8 nhánh cấp hai và 32 work package.
- WBS là phân rã phạm vi; backlog là danh sách công việc ưu tiên; lịch trình thêm phụ thuộc và thời gian.

**question:** WBS khác backlog và lịch trình ở điểm nào?

**answer:** WBS trả lời cần bàn giao những gì để bao phủ toàn bộ phạm vi. Backlog sắp thứ tự những việc cần thực hiện, còn lịch trình chỉ ra làm khi nào và phụ thuộc vào đâu. Một work package của TravelAI có đầu ra nghiệm thu được, chủ và Issue/PR để truy vết. Quy tắc 100% không chỉ là cộng tỷ trọng cho đủ mà còn phải kiểm tra các gói không sót, không trùng và không vượt Charter đã duyệt.

**pitfall:** Không lấy danh sách màn hình hoặc commit làm WBS nếu thiếu đầu ra, owner và tiêu chí nghiệm thu.

**exercise:** Chọn một gói của mình và đọc đủ: mã, đầu ra, owner, tiêu chí, Issue/PR hoặc test chứng minh.

**Nguồn trích sẵn:**

- `submission-2026-11-15:docs/reports/submission/02_WBS_and_WBS_Dictionary.md:11` — Nguyên tắc phân rã

```text
9|::: toc
10|::: frontmatter-end
11|# 1. NGUYÊN TẮC PHÂN RÃ
12|
13|WBS của TravelAI được phân rã **theo sản phẩm bàn giao** (deliverable-oriented), không theo hoạt động. Mỗi nhánh cấp 2 là một phân hệ người dùng hoặc quản trị viên nhìn thấy được; mỗi gói công việc (work package) cấp 3 là một phần mềm chạy được, có tiêu chí nghiệm thu đo được.
14|
15|Ba quy tắc được áp dụng xuyên suốt:
16|
17|- **Quy tắc 100%:** tổng các nhánh con bằng đúng 100% phạm vi trong Điều lệ (FR-01 → FR-06), kể cả công việc quản lý dự án. Không có công việc nào nằm ngoài cây, và không có nhánh nào chứa việc ngoài phạm vi.
18|- **Kích thước gói 1–2 tuần:** mỗi gói vừa một Sprint hoặc ít hơn, do một người chịu trách nhiệm chính.
19|- **Truy vết:** mỗi gói là một GitHub Issue có tiền tố `[WBS x.y.z]`, được giải quyết bằng một hoặc nhiều Pull Request. Nhờ đó trạng thái trong báo cáo này kiểm chứng được trực tiếp trên repo.
20|
21|# 2. CÂY PHÂN RÃ CÔNG VIỆC
22|
23|```
24|1.0  TravelAI (100%)
25|├── 1.1  Quản lý dự án, Yêu cầu & Kiến trúc (10%)
26|│   ├── 1.1.1  Đặc tả yêu cầu & phạm vi (SRS)
27|│   ├── 1.1.2  Thiết kế kiến trúc dịch vụ & AI gateway
28|│   ├── 1.1.3  Mô hình dữ liệu & script khởi tạo CSDL
29|│   └── 1.1.4  Quản lý dự án: Charter, rủi ro, báo cáo, tích hợp stack v2
30|├── 1.2  Tài khoản & Bảo mật (10%)
31|│   ├── 1.2.1  Xác thực JWT & phân quyền RBAC
32|│   └── 1.2.2  Hồ sơ cá nhân (giao diện + API)
33|├── 1.3  Phân hệ AI Vision (17%)
34|│   ├── 1.3.1  Tiếp nhận & tiền xử lý ảnh
```

### common-scrum — Scrum, Kanban và MoSCoW trong dự án


**owner:** common

**category:** Nền tảng quản trị

**wbs:**

- 1.1.4

**priority:** must

**memorize:** Nhóm áp dụng Scrum theo Sprint hai tuần và dùng GitHub Projects kiểu Kanban theo dõi luồng việc. Planning chọn việc, trao đổi hằng ngày theo dõi tiến độ, review kiểm sản phẩm, retrospective cải tiến cách làm.

**explain:**

- Kế hoạch ban đầu 12 tuần/6 Sprint từ 07/09 đến 29/11/2026; hồ sơ bản nộp chốt sớm cuối Sprint 5 ngày 15/11.
- Ngày 16/11/2026 là đầu Sprint 6 theo lịch gốc, không còn là Sprint 5; báo cáo nói nhóm đăng ký bảo vệ sớm.
- Kanban giúp nhìn hàng đợi Todo/In Progress/In Review/Done; chỉ kéo cột không chứng minh Scrum đầy đủ.
- MoSCoW = Must, Should, Could, Won’t trong kỳ này; hồ sơ board tổng hợp thành 21 MVP và 11 Non-MVP, không phải story points.
- Sprint review hỏi sản phẩm đáp ứng gì; retrospective hỏi quy trình cần đổi gì. Không dùng số commit làm velocity chuẩn.
- Cập nhật 20/11/2026: giảng viên điều chỉnh lịch, thứ Hai 23/11 xem video giới thiệu và thứ Hai 30/11 bảo vệ chính thức; các câu nói về 'bảo vệ sớm' ở trên mô tả hồ sơ nộp ngày 15/11, không phải lịch hiện hành.

**question:** Nhóm dùng Scrum hay Kanban, và review khác retrospective thế nào?

**answer:** Nhóm dùng Sprint hai tuần của Scrum để lập nhịp kế hoạch và điều chỉnh phạm vi, kết hợp board Kanban trên GitHub để nhìn trạng thái hằng ngày. Review xem sản phẩm và tiêu chí chấp nhận, còn retrospective rút kinh nghiệm cách làm, chẳng hạn PR quá lớn và nghẽn review. Kế hoạch gốc là sáu Sprint; hồ sơ chốt sản phẩm sau năm Sprint để bảo vệ sớm, nhưng vẫn công khai các gói còn mở chứ không coi mọi thứ đã hoàn tất.

**pitfall:** Không nói mọi nghi thức Scrum đều có bằng chứng đầy đủ nếu chỉ có chat và board; trình bày đúng cách nhóm đã áp dụng.

**exercise:** Nêu một quyết định Planning, một kết quả Review và một hành động Retrospective có thật của nhóm.

**Nguồn trích sẵn:**

- `submission-2026-11-15:docs/reports/submission/01_Project_Charter.md:103` — Lịch và phương pháp

```text
101|| Giao tiếp | Nhóm chat; quyết định quan trọng được ghi lại trong Issue/PR và tài liệu `docs/` |
102|
103|# 8. CÁC MỐC CHÍNH & LỊCH TRÌNH
104|
105|| Sprint | Thời gian | Mốc / Sản phẩm chính |
106||---|---|---|
107|| Sprint 1 | 07/09 – 20/09 | Điều lệ, quy tắc quản trị, SRS, kiến trúc, CSDL |
108|| Sprint 2 | 21/09 – 04/10 | Xác thực JWT/RBAC, hồ sơ người dùng, tiền xử lý ảnh, nhận diện địa danh |
109|| Sprint 3 | 05/10 – 18/10 | Danh mục địa danh, tour; giao diện kết quả nhận diện |
110|| Sprint 4 | 19/10 – 01/11 | Khách sạn, đặt chỗ & thanh toán mô phỏng, đánh giá, chat, quản trị |
111|| Sprint 5 | 02/11 – 15/11 | Docker/CI/CD, tích hợp stack v2, triển khai công khai, hardening, báo cáo |
112|| Bảo vệ | Thứ Hai tuần 16/11/2026 | Trình bày sớm trước giảng viên (Sprint 6 dự phòng không cần dùng đến) |
113|
114|# 9. PHƯƠNG PHÁP LUẬN PHÁT TRIỂN & NHỊP LÀM VIỆC
115|
116|## 9.1. Phương pháp đã chọn
117|
118|**Agile / Scrum** với Sprint 2 tuần, kết hợp bảng Kanban trên GitHub Projects để quản lý luồng công việc hằng ngày. Các sự kiện: Sprint Planning đầu Sprint (chọn Issue từ Backlog), trao đổi tiến độ hằng ngày qua nhóm chat, review PR liên tục, Retrospective cuối Sprint.
119|
120|## 9.2. Lý do lựa chọn
121|
122|- Yêu cầu thay đổi trong quá trình làm (ví dụ chuyển sang stack v2), Scrum cho phép điều chỉnh phạm vi ở mỗi Sprint thay vì khóa cứng từ đầu.
123|- Nhóm 3 người, mỗi người một mảng rõ ràng (AI/DevOps, Backend, Frontend), phù hợp với Sprint ngắn và review chéo qua PR.
124|- Bằng chứng thực thi (commit, PR, CI) sinh ra tự nhiên theo từng Sprint, thuận tiện cho kiểm toán.
125|
126|# 10. TỔ CHỨC NHÓM & VAI TRÒ QUẢN TRỊ
```

- `submission-2026-11-15:docs/reports/submission/02_WBS_and_WBS_Dictionary.md:145` — Ước lượng theo tuần và MoSCoW

```text
143|| 1.8.7 | Hợp nhất mã nguồn thành một `main`: merge giữ lịch sử, cherry-pick giữ tác giả, gỡ stack v1 (còn ở tag), sửa build context, `.dockerignore` đệ quy, diễn tập nâng cấp trên dữ liệu seed | Thuận | 1 tuần (S5) | CI 8 job xanh; smoke test có kiểm tra catalog; diễn tập nâng cấp không trùng dữ liệu | #48, PR #57, biên bản 06 | Hoàn thành 15/11 |
144|
145|# 4. ƯỚC LƯỢNG & VẬN TỐC THEO SPRINT
146|
147|Mỗi gói WBS được ước lượng **kích thước tương đối** khi lập kế hoạch, ghi trực tiếp vào trường *Effort* trên bảng GitHub Projects theo hai mức: **1 tuần** (24 gói) và **1–2 tuần** (8 gói). Song song, mỗi gói được phân loại **MoSCoW**: 21 gói MVP và 11 gói Non-MVP, để khi thiếu thời gian nhóm biết gói nào được cắt trước. Không gói nào được ước lượng vượt 2 tuần, đúng quy tắc kích thước gói của WBS.
148|
149|Bảng dưới đối chiếu kế hoạch trên board (gói gán vào Sprint) với thực tế (lịch sử commit trên tất cả nhánh đã đẩy lên GitHub, không tính merge commit).
150|
151|| Sprint | Thời gian | Gói lên kế hoạch (board) | Gói hoàn thành thực tế | Commit (Thuận / Đức / Ngọc) | Ghi chú |
152||---|---|---|---|---|---|
153|| S1 | 07/09 – 20/09 | 5 | — (tài liệu đang review) | 5 (3 / 2 / 0) | Khởi động: quy tắc quản trị, SRS, kiến trúc |
154|| S2 | 21/09 – 04/10 | 2 | 1.1.1 – 1.1.3, 1.2.1, 1.2.2, 1.3.1, 1.3.2 | 24 (18 / 2 / 4) | Tài liệu S1 và AI về đích cùng lúc |
155|| S3 | 05/10 – 18/10 | 8 | 1.3.3, 1.4.1, 1.4.2, 1.7.2 | 9 (1 / 5 / 3) | Danh mục và giao diện kết quả |
156|| S4 | 19/10 – 01/11 | 4 | (PR mở, merge đầu S5) | 10 (4 / 6 / 0) | 6 PR backend lớn chờ review cùng lúc |
157|| S5 | 02/11 – 15/11 | 8 | 1.3.4, 1.4.3, 1.4.4, 1.5.1, 1.5.2, 1.6.1 – 1.6.3, 1.7.1, 1.7.3 – 1.7.6, 1.8.2 – 1.8.5, 1.8.7 | xem Báo cáo 4 | Tích hợp v2, CI/CD, triển khai, hardening, hợp nhất |
158|| S6 | 16/11 – 29/11 | 5 | Không cần dùng — bảo vệ sớm | — | Gói còn lại chuyển thành tùy chọn |
159|
160|> Commit của Lê Văn Ngọc cho stack v2 được thực hiện ở repo riêng `ngoctapcodee/travel-ai-system` và đưa vào repo chính bằng một commit import (`018dcd6`, 210 tệp). Vì vậy số commit trong bảng thấp hơn khối lượng thực tế của Ngọc; tỷ lệ đóng góp 34/33/33 do cả nhóm thống nhất dựa trên khối lượng gói WBS, không dựa trên số commit.
161|
162|**Nhận xét:** Sprint 4 có ít gói đóng vì 6 PR backend (#36 – #41) được mở gần như cùng lúc và dồn review sang đầu Sprint 5 — đây là nút thắt review mà nhóm đã rút kinh nghiệm (Báo cáo 4, Chương 7).
163|
164|# 5. LỊCH TRÌNH & ĐƯỜNG GĂNG (CPM)
165|
166|Đơn vị thời gian: tuần, tính từ đầu Sprint 1 (07/09/2026). ES/EF: bắt đầu/kết thúc sớm nhất; LS/LF: bắt đầu/kết thúc muộn nhất; Float = LS − ES.
167|
168|| Hoạt động | Phụ thuộc | Thời lượng | ES | EF | LS | LF | Float |
```

### common-evidence — Thuộc số liệu đúng phiên bản, đúng ngày


**owner:** common

**category:** Bằng chứng và nghiệm thu

**wbs:**

- 1.1.4
- 1.8.1
- 1.8.2

**priority:** must

**memorize:** Snapshot báo cáo 15/11/2026: 29/32 gói (~91%); backend v2 88 test, app 14, AI 18, seed 19; CI 8 job; smoke công khai 15/15. Đây là số đã ghi trong hồ sơ, không phải kết quả vừa chạy khi mở trang học.

**explain:**

- Số test v1 là một bộ khác: báo cáo ghi 106/106 ở lần chạy 10/11; không cộng v1 và v2 để làm phồng kết quả.
- Ba gói còn mở trong bảng tiến độ: 1.1.4 hồ sơ quản lý đang hoàn tất, 1.8.1 public Playwright, 1.8.6 APK thiết bị.
- CI xanh kiểm tra commit/artifact theo cấu hình; không tự chứng minh mọi tiêu chí nghiệp vụ và an ninh đều đạt.
- Tên bộ test, môi trường, revision và thời điểm quan trọng hơn một tổng số không giải thích được.
- Nguồn ở đây là bản báo cáo lưu cục bộ ngày 15/11 và code pin 87bcc2e; trang không gọi API để lấy trạng thái production.

**question:** Sản phẩm đạt bao nhiêu phần trăm và nhóm chứng minh chất lượng thế nào?

**answer:** Theo hồ sơ chốt ngày 15/11, nhóm hoàn thành 29 trong 32 gói, được báo cáo làm tròn khoảng 91%, vượt mục tiêu 85%. Bản v2 có các bộ backend 88 test, app 14, AI 18 và seed 19; CI tám job cùng smoke công khai 15/15 ở lần đo đó. Em phân biệt kết quả test với mức hoàn thành phạm vi và vẫn nêu ba gói còn mở. Các số này là snapshot có nguồn, không phải trạng thái production thời gian thực.

**pitfall:** Không gọi 91% là độ chính xác AI, test coverage hay xác nhận 100% chức năng đã nghiệm thu.

**exercise:** Đồng đội hỏi bất kỳ một con số: trả lời đủ giá trị, ngày, phiên bản, phạm vi và nguồn.

**Nguồn trích sẵn:**

- `submission-2026-11-15:docs/reports/submission/04_Final_Report_Evidence_Package.md:189` — Bảng kết quả test

```text
187|- **Sprint 5:** Docker Compose + CI (PR #42), lịch sử đặt chỗ (PR #43), dịch vụ đối tác (PR #54), nhập stack v2, hardening v2 (PR #55), CI/CD và triển khai công khai, hợp nhất mã nguồn thành một `main` (PR #57, CR-03).
188|
189|## 5.2. Kiểm thử
190|
191|Kết quả chạy lại toàn bộ bộ kiểm thử trên bản hợp nhất ngày 15/11/2026 (máy của nhóm và CI):
192|
193|| Thành phần | Loại kiểm thử | Kết quả |
194||---|---|---|
195|| Backend (Spring Boot) | Unit + Integration trên PostgreSQL thật (CSDL tạm, cổng ngẫu nhiên) | 88/88 PASS |
196|| Ứng dụng (Expo) | Unit test + kiểm tra kiểu TypeScript + lint | 14/14 PASS, `tsc` và lint sạch |
197|| AI service | Unit test (provider mock) | 18/18 PASS |
198|| Seed loader | Test bộ nạp dữ liệu demo (idempotent, bù tỉnh) | 19/19 PASS |
199|| Script triển khai | Test cấu hình edge, sinh secret, quét secret, deploy agent, secret của compose | 5/5 script PASS |
200|| Stack Docker + smoke | Dựng toàn bộ stack trong CI, smoke trên CSDL rỗng và có dữ liệu | PASS |
201|| Diễn tập nâng cấp | Image đang chạy + dữ liệu seed → image mới trên cùng DB, chạy lại 2 lần | PASS: 12 → 24 địa điểm, không trùng tên, tour cùng tỉnh 0 → 2 |
202|| Backend v1 (lưu trữ ở tag) | Unit + Integration, đo ngày 10/11 | 106/106 PASS |
203|| E2E | Hai trình duyệt: bài chưa duyệt không lộ sang người dùng khác | PASS (PR #55) |
204|| Smoke công khai | Kiểm tra trên https://travelai.minhthuan.dev | 15/15 PASS (15/11) |
205|
206|
207|
208|Kiểm thử được viết theo hướng **test-first** cho các sửa lỗi bảo mật: viết test tái hiện lỗi, xác nhận test đỏ, rồi mới sửa. Ví dụ ngày 10/11, test `JwtSecretRequiredTest` được viết trước và đỏ vì backend vẫn chấp nhận khóa JWT rỗng hoặc khóa mẫu, sau đó mới thêm kiểm tra vào `JwtTokenProvider` (commit `5c83465`, `ff905c6`).
209|
210|## 5.3. Quy trình CI/CD
211|
212|![Quy trình CI/CD từ commit đến bản chạy công khai](assets/fig-cicd.png)
```

- `submission-2026-11-15:docs/reports/submission/02_WBS_and_WBS_Dictionary.md:194` — 29/32 và ba gói còn mở

```text
192|Hồ sơ phân tích và phê duyệt chi tiết: Báo cáo 4, Mục 6.2 (Scope Change Control Record).
193|
194|# 7. TỔNG HỢP TIẾN ĐỘ
195|
196|| Nhánh | Tổng gói | Hoàn thành | Còn mở |
197||---|---|---|---|
198|| 1.1 Quản lý & Kiến trúc | 4 | 3 | 1.1.4 (đang hoàn tất) |
199|| 1.2 Tài khoản | 2 | 2 | — |
200|| 1.3 AI Vision | 4 | 4 | — |
201|| 1.4 Khám phá | 4 | 4 | — |
202|| 1.5 Đặt chỗ | 2 | 2 | — |
203|| 1.6 Cộng đồng | 3 | 3 | — |
204|| 1.7 Quản trị | 6 | 6 | — |
205|| 1.8 Triển khai | 7 | 5 | 1.8.1 (E2E Playwright trên URL công khai chưa làm), 1.8.6 (Android chưa kiểm thiết bị) |
206|| **Tổng** | **32** | **29 (91%)** | **3 (9%)** |
207|
208|Các gói 1.6.2, 1.7.1, 1.7.6 chỉ được tính hoàn thành sau khi tiêu chí nghiệm thu được kiểm chứng bằng test trên bản v2 hợp nhất (cột Bằng chứng ở Mục 3); các PR React cũ (#45, #52, #53) được đóng vì đã được thay thế.
```

### common-architecture — Phân biệt v1, v2 và đường đi dữ liệu


**owner:** common

**category:** Kiến trúc và tích hợp

**wbs:**

- 1.1.2
- 1.8.7

**priority:** must

**memorize:** v1: React/Vite + services/core + services/ai, xác thực JWT. Bản nộp hợp nhất v2: Expo web + backend Spring Boot + ai-service FastAPI + PostgreSQL; xác thực bằng session phía máy chủ. v1 được giữ ở tag v1-vite-core-final.

**explain:**

- Ứng dụng web phục vụ UI; backend xử lý dữ liệu và nghiệp vụ; FastAPI gọi provider AI; PostgreSQL lưu dữ liệu quan hệ.
- Production đi qua Cloudflare Tunnel và Caddy để định tuyến /api đến backend, /ai đến AI service.
- Không nói mọi request AI đều qua nghiệp vụ backend: client có endpoint AI riêng theo cấu hình triển khai.
- Auth v2 nhận Bearer token ngẫu nhiên, tra digest trong AuthSession rồi tạo Actor; Bearer không tự động có nghĩa JWT.
- Tách AI giúp cô lập dependency Python/provider khỏi backend Java; đây không phải tuyên bố mọi phân hệ đều là microservice độc lập.

**question:** Bản công khai đang dùng stack nào và token của nó có phải JWT không?

**answer:** Bản nộp theo CR-03 dùng v2 làm nền: Expo web, backend Spring Boot, AI FastAPI và PostgreSQL, được đưa ra ngoài qua Tunnel/Caddy. v1 React/Vite cùng backend JWT đã được lưu ở tag tham chiếu. Trong code v2 đối chiếu, client gửi Bearer nhưng server dùng token ngẫu nhiên và tra digest của AuthSession để xác thực Actor. Vì vậy em không dùng từ Bearer để kết luận nó là JWT và không gán cơ chế refresh của v1 cho v2.

**pitfall:** Không học lại README/slide cũ rồi mô tả v1 là bản nộp; không nhầm reverse proxy với API gateway có đủ mọi tính năng.

**exercise:** Vẽ sơ đồ bốn thành phần, thêm provider ngoài, các tuyến /api và /ai, rồi nói nơi kiểm quyền.

**Nguồn trích sẵn:**

- `submission-2026-11-15:docs/reports/submission/06_Bien_ban_xu_ly_cross_scope_va_chot_du_an.md:10` — Quyết định dùng v2

```text
8|---
9|
10|## 1. Kết luận điều hành
11|
12|1. **`main` nay là một sản phẩm duy nhất.** Trước hợp nhất, repo chứa hai sản phẩm song song: v1 (React/Vite, `services/core` của Đức, `services/ai` của Thuận) và v2 (Expo, `backend`, `ai-service`, viết lại bởi Ngọc). Bản chạy công khai là v2. Nhóm hợp nhất theo CR-03: lấy v2 làm nền, đưa vào các phần tốt nhất của cả ba người, gỡ v1 khỏi cây mã nguồn (v1 còn nguyên ở tag `v1-vite-core-final`).
13|2. **Việc vượt phạm vi (cross-scope) có thật và có ở cả ba người,** trong đó có PM. Giải pháp không phải loại bỏ mà là *hợp thức hóa bằng WBS và Change Request*: ba gói mới 1.3.4, 1.4.4, 1.8.7, mỗi gói có chủ, issue và bằng chứng.
14|3. **Phần của từng người đều có mặt trong bản nộp** (Mục 5), kể cả mô hình ONNX của Đức, danh mục địa danh theo tỉnh của Ngọc và quy tắc chặn xóa dịch vụ đã có đặt chỗ của Đức.
15|4. **Những gì bị loại hoặc chưa làm được ghi rõ,** không che giấu (Mục 6).
16|
17|---
18|
19|## 2. Hiện trạng trước hợp nhất (đối chiếu GitHub 15/11/2026)
20|
21|| Chủ theo RACI | Gói WBS | Trạng thái | Bằng chứng |
22||---|---|---|---|
23|| Thuận | 1.1.1–1.1.3, 1.3.1, 1.3.2 | Hoàn thành | Issue #1–#3, #6, #7 đóng; PR #26, #27 |
24|| Đức | 1.2.1, 1.4.2, 1.4.3, 1.5.1, 1.6.1, 1.6.3, 1.7.2–1.7.5 (10 gói) | Hoàn thành trên v1 | PR #29, #35, #38, #39, #36, #41, #32, #54, #37, #40 |
25|| Ngọc | 1.2.2, 1.3.3, 1.4.1, 1.5.2 | Hoàn thành trên v1 | PR #31, #34, #33, #43 |
26|| Ngọc | 1.6.2, 1.7.1, 1.7.6 | PR v1 còn `CHANGES_REQUESTED`; bản v2 chạy công khai (PR #55) | PR #45, #52, #53 và #55 |
27|| Ngọc | 1.8.1 | Chưa hoàn tất (E2E hai trình duyệt có; Playwright trên URL công khai chưa) | Issue #23, #49 |
28|
29|**Hiệu chỉnh số liệu trong báo cáo thành viên**
30|
31|- Báo cáo của Đức ghi "AI Ext: Đã tích hợp". Thực tế commit `2425d01` nằm trên fork `Duchayslay/TravelAI` (nhánh `ONNX`), chưa có PR nào vào repo nhóm. Trạng thái đúng trước hợp nhất: *đã phát triển trên fork, chưa tích hợp*. Sau hợp nhất, mô hình được dùng qua bộ nạp ở gói 1.3.4.
32|- Vai trò "AI Engineer" của Đức không có trong RACI; được ghi nhận ở gói mới 1.3.4 thay vì sửa RACI.
33|- Con số "115/115 test" của Đức chưa đối chiếu được (đếm `@Test`/`@ParameterizedTest` trên nhánh v1 cho 103; Báo cáo 4 ghi lần chạy lại ngày 10/11 là 106/106). Biên bản dùng con số đã chạy lại.
```

- `87bcc2e:backend/src/main/java/com/travelai/backend/security/SessionService.java:48` — Token ngẫu nhiên và tra session

```text
46|        if (!valid || "blocked".equalsIgnoreCase(user.getStatus())) throw denied();
47|        if (!hashed) user.setPassword(PasswordHashes.upgradeLegacy(password));
48|        byte[] bytes = new byte[32]; new SecureRandom().nextBytes(bytes);
49|        String token=Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
50|        Instant now=clock.instant(); AuthSession session=new AuthSession();
51|        session.tokenDigest=PasswordHashes.digest(token); session.userId=user.getId();
52|        session.issuedAt=now; session.lastActivityAt=now; session.expiresAt=now.plus(Duration.ofDays(7));
53|        em.persist(session);
54|        return Map.of("message","Login successfully","user",view(user),"token",token,"expiresAt",session.expiresAt.toString());
55|    }
56|    @Transactional(noRollbackFor = ResponseStatusException.class)
57|    public Actor authenticate(String authorization) {
58|        if (authorization==null || !authorization.startsWith("Bearer ") || authorization.length()>512) throw denied();
59|        AuthSession session=em.find(AuthSession.class,PasswordHashes.digest(authorization.substring(7)));
60|        Instant now=clock.instant();
61|        if (session==null || !now.isBefore(session.expiresAt) || !now.isBefore(session.lastActivityAt.plus(Duration.ofHours(24)))) throw denied();
62|        User user=users.findById(session.userId).orElseThrow(SessionService::denied);
63|        if ("blocked".equalsIgnoreCase(user.getStatus())) { revokeUser(user.getId()); throw denied(); }
64|        session.lastActivityAt=now;
65|        return new Actor(user.getId(),Objects.toString(user.getRole(),"USER"));
66|    }
67|    public void logout(String authorization) {
68|        if (authorization!=null && authorization.startsWith("Bearer ")) {
69|            AuthSession session=em.find(AuthSession.class,PasswordHashes.digest(authorization.substring(7)));
70|            if (session!=null) em.remove(session);
71|        }
```

- `87bcc2e:docs/deploy/RUNBOOK.md:1` — Đường triển khai production

```text
1|# TravelAI production runbook (PC as VPS)
2|
3|Public URL: `https://travelai.minhthuan.dev` (Cloudflare Tunnel `travelai-pc` -> Caddy -> v2 services).
4|Compose project: `travelai-prod` (separate from the dev stack). Nothing publishes a host port.
5|
6|## Start / stop
7|- Start (builds web bundle, generates missing secrets, starts everything): `scripts/up.sh`
8|- Stop (keeps data): `scripts/down.sh`   Never add `-v`: it deletes the database volume.
9|- Status: `docker compose -p travelai-prod ps`
10|
11|## Verify
12|- `scripts/smoke-edge.sh https://travelai.minhthuan.dev` must print only PASS.
13|- Tunnel connected: `docker logs travelai-prod-cloudflared-1 2>&1 | grep -c "Registered tunnel connection"` -> 4.
14|
15|## Automatic deploy (CD, pull-based)
16|- Flow: push to `DEPLOY_REF` -> CI (all jobs) -> job `publish` pushes `travelai-backend`, `travelai-ai`, `travelai-web` to GHCR tagged `sha-<12 hex>` ->
17|  `scripts/deploy-agent.sh` on this PC (systemd user timer, every 3 min) sees the newest green commit, pulls the images, backs up the database,
18|  starts the release and smoke-tests it. Smoke fails -> the previous tag is restarted and the bad commit is remembered (no retry loop).
19|- Nothing connects into this PC and the agent holds no credentials: the repo and the images are public and contain no secrets
20|  (secrets are mounted at runtime from `~/deploy/travelai/.env` and `secrets/`).
21|- One-time install on the PC (needs your own shell, see `deploy/systemd/`):
22|  ```bash
23|  mkdir -p ~/.config/systemd/user
24|  cp ~/deploy/travelai/deploy/systemd/travelai-deploy.{service,timer} ~/.config/systemd/user/
```

### common-changes — Nhớ ba CR và bài học cross-scope


**owner:** common

**category:** Phối hợp nhóm

**wbs:**

- 1.1.4
- 1.8.7

**priority:** must

**memorize:** CR-01 đổi bản nộp sang v2; CR-02 đổi cloud trả phí sang máy nhóm + Cloudflare Tunnel; CR-03 hợp nhất một main và ghi nhận các phần tích hợp ngoài RACI. Bài học: Issue/WBS/CR phải có trước khi bắt đầu việc ngoài phạm vi.

**explain:**

- CR-01 đề xuất 08/11, quyết định 09/11: thêm seed, CI/CD, hướng Android và đổi stack.
- CR-02 ngày 09/11: chi phí thấp nhưng chấp nhận phụ thuộc điện/mạng máy nhóm, không phải hạ tầng HA.
- CR-03 ngày 15/11: thêm 1.3.4 ONNX, 1.4.4 catalog tỉnh, 1.8.7 hợp nhất; bảo toàn lịch sử v1.
- PM cũng có cross-scope ở hardening; quy tắc mới phải áp dụng cùng chuẩn cho cả ba.
- Quy trình thay đổi: nêu đề xuất → phân tích tác động scope/time/cost/risk → phê duyệt → cập nhật baseline → thực hiện → kiểm chứng.

**question:** Viết lại cả backend ngoài phân công có phải thành tích hoàn toàn tích cực không?

**answer:** Sáng kiến có thể tạo ra sản phẩm tốt hơn, nhưng nếu không có Issue, WBS và phê duyệt kịp thời sẽ gây tích hợp trùng và sai lệch trách nhiệm. TravelAI ghi nhận điều đó thay vì che giấu: v2 được chấp thuận qua CR-01, còn CR-03 hợp nhất và phân rõ đóng góp. Bài học chung là đánh giá thay đổi trước khi đầu tư làm; PM cũng chịu trách nhiệm vì đã phát hiện muộn và tự chạm phạm vi thành viên khác.

**pitfall:** Không trình bày CR lập sau như bằng chứng nhóm đã kiểm soát trước hoàn hảo; phải nhận điểm yếu quy trình.

**exercise:** Tập nêu mỗi CR bằng một câu: thay gì, lý do, đánh đổi và bằng chứng phê duyệt.

**Nguồn trích sẵn:**

- `submission-2026-11-15:docs/reports/submission/02_WBS_and_WBS_Dictionary.md:184` — Ba Change Request

```text
182|**Đường găng:** A → B → C → D → F → H → K, tổng **10 tuần**. Phân hệ AI (E, G) có 3 tuần dự trữ nên được giao cho Technical Lead làm song song mà không chặn backend. Thực tế dự án hoàn thành đúng 10 tuần, sớm hơn kế hoạch 12 tuần ban đầu nhờ AI xong sớm ở Sprint 2 và CI/CD được tự động hóa.
183|
184|# 6. THAY ĐỔI ĐƯỜNG CƠ SỞ PHẠM VI
185|
186|| Mã | Ngày | Thay đổi | Ảnh hưởng đến WBS |
187||---|---|---|---|
188|| CR-01 | 08–09/11/2026 | Chuyển bản nộp sang stack v2 (Expo web/Android + Spring Boot 3.5 + FastAPI) do Lê Văn Ngọc viết lại; stack v1 (React/Vite) được đóng băng bằng tag `v1-vite-core-final` | Thêm 1.8.3 – 1.8.6; gói 1.6.2, 1.7.1, 1.7.6 được hoàn thiện trên v2 thay vì v1 |
189|| CR-03 | 15/11/2026 | Hợp nhất mã nguồn: một `main` duy nhất từ stack v2, đưa vào phần tốt nhất của ba thành viên (catalog tỉnh, mô hình ONNX tùy chọn, quy tắc chặn xóa), gỡ v1 khỏi cây mã nguồn; hợp thức hóa việc vượt phạm vi của Đức và Ngọc | Thêm 1.3.4, 1.4.4, 1.8.7; tỷ trọng các nhánh được cân lại (Mục 2); chi tiết ở biên bản 06 |
190|| CR-02 | 09/11/2026 | Hạ tầng: bỏ tiêu chí "cloud trả phí (AWS/RDS)" trong 1.8.2, thay bằng máy của nhóm + Cloudflare Tunnel | 1.8.5 thay cho phần triển khai cloud; chi phí hạ tầng giữ ở 0 đồng |
191|
192|Hồ sơ phân tích và phê duyệt chi tiết: Báo cáo 4, Mục 6.2 (Scope Change Control Record).
193|
194|# 7. TỔNG HỢP TIẾN ĐỘ
195|
196|| Nhánh | Tổng gói | Hoàn thành | Còn mở |
197||---|---|---|---|
198|| 1.1 Quản lý & Kiến trúc | 4 | 3 | 1.1.4 (đang hoàn tất) |
199|| 1.2 Tài khoản | 2 | 2 | — |
200|| 1.3 AI Vision | 4 | 4 | — |
201|| 1.4 Khám phá | 4 | 4 | — |
202|| 1.5 Đặt chỗ | 2 | 2 | — |
203|| 1.6 Cộng đồng | 3 | 3 | — |
204|| 1.7 Quản trị | 6 | 6 | — |
205|| 1.8 Triển khai | 7 | 5 | 1.8.1 (E2E Playwright trên URL công khai chưa làm), 1.8.6 (Android chưa kiểm thiết bị) |
206|| **Tổng** | **32** | **29 (91%)** | **3 (9%)** |
207|
```

- `submission-2026-11-15:docs/reports/submission/06_Bien_ban_xu_ly_cross_scope_va_chot_du_an.md:128` — Trách nhiệm PM và cổng WBS

```text
126|---
127|
128|## 7. Trách nhiệm quy trình và bài học (PM accountability)
129|
130|- **Phát hiện chậm.** Thông báo ngày 08/11 về nhánh ONNX không dẫn đến issue hay CR nào; đến 15/11 PM mới đối chiếu. Khoảng cách 7 ngày là lỗi giám sát của PM, không riêng của thành viên.
131|- **Không có cổng đồng bộ WBS lúc khởi động việc.** Rule 06 chỉ kiểm lúc đóng thẻ.
132|- **PM tự cross-scope.** PR #55 chạm gói của Ngọc; nay áp dụng cùng một chuẩn cho mọi người (D7).
133|- **Hai ngăn xếp song song** là gốc kỹ thuật: khi chưa chốt một, mỗi người tích hợp vào ngăn xếp mình đang cầm.
134|- **Rà soát trước khi merge cứu được dự án.** Ba lỗi ở Mục 4.1 đều chỉ lộ ra khi chạy trong container hoặc trên dữ liệu thật, không lộ ra trong môi trường phát triển.
135|
136|---
137|
138|## 8. Phụ lục — phương pháp đối chiếu
139|
140|`gh pr`, `gh issue`, `gh run` (trạng thái, review, CI); `git log` theo tác giả trên mọi nhánh remote; `gh api` đọc commit `2425d01` (fork Đức) và `f6071c7` (repo Ngọc); đọc chuỗi trong `.pyc` bằng `strings` (không chạy, không import); `git merge-tree` thử merge; chạy lại toàn bộ bộ test trên bản hợp nhất; diễn tập nâng cấp trên stack Docker cô lập. Không có tệp PDF, ZIP, `.pyc` hay thông tin liên lạc cá nhân nào được đưa vào kho.
```

### common-done — DoR, DoD và cách chứng minh một gói đã xong


**owner:** common

**category:** Bằng chứng và nghiệm thu

**wbs:**

- 1.1.4
- 1.8.1

**priority:** must

**memorize:** DoR là đủ rõ để bắt đầu; DoD là đủ bằng chứng để đóng. Chuỗi phải kể được: yêu cầu/tiêu chí → Issue/WBS → code và test → PR/review → CI → triển khai kiểm chứng → đóng Issue và cập nhật board.

**explain:**

- Đầu vào đủ rõ gồm owner, phạm vi, phụ thuộc, tiêu chí chấp nhận và dữ liệu kiểm thử.
- DoD trong Charter yêu cầu test, PR liên kết Issue, review chéo, CI xanh, secret sạch, merge/triển khai và kiểm tiêu chí.
- Một nhãn Done, một HTTP 200 hay một video demo không thay mọi tiêu chí nghiệm thu.
- Test-first: viết test tái hiện kỳ vọng/lỗi, thấy đỏ đúng nguyên nhân, sửa tối thiểu cho xanh rồi kiểm hồi quy.
- Mỗi người cần biết chỉ ra một test bảo vệ quy tắc khó của phần mình, không chỉ nhớ tổng số test.

**question:** Nếu code chạy trên máy cá nhân nhưng chưa review hay deploy thì có được tính Done không?

**answer:** Theo DoD của nhóm thì chưa. Chạy trên máy chỉ là một điều kiện; cần PR gắn Issue, review, CI xanh, kiểm secret, merge và xác nhận chạy trong môi trường triển khai với tiêu chí chấp nhận. Sau đó mới đóng Issue và cập nhật board. DoR là cổng trước khi làm để tránh việc mơ hồ, còn DoD là cổng cuối để tránh lấy cảm giác hoặc trạng thái board thay bằng chứng.

**pitfall:** Không khẳng định mọi PR lịch sử đều có review chéo chỉ vì quy tắc yêu cầu; tiêu chuẩn và mức tuân thủ thực tế là hai việc cần đối chiếu.

**exercise:** Mở một Issue phần mình, lần theo PR và test; chỉ rõ tiêu chí nào được chứng minh bởi test nào.

**Nguồn trích sẵn:**

- `submission-2026-11-15:docs/reports/submission/01_Project_Charter.md:168` — DoD chính thức

```text
166|3. Bộ bằng chứng đầy đủ: lịch sử commit, PR, CI, bảng Projects, báo cáo.
167|
168|## 12.2. Definition of Done cho mỗi hạng mục
169|
170|- Mã nguồn đã viết và có test chạy được trên máy.
171|- Có Pull Request mô tả rõ, liên kết Issue (ví dụ `Closes #24`).
172|- Đã được ít nhất một thành viên khác review.
173|- CI GitHub Actions xanh toàn bộ.
174|- Quét secret sạch: không có khóa, token hay file môi trường trong git.
175|- Đã merge vào nhánh tích hợp và chạy được trên môi trường triển khai.
176|- Tiêu chí chấp nhận trong Issue đã được kiểm tra; Issue đóng và chuyển cột Done.
177|
178|::: pagebreak
179|# 13. PHÊ DUYỆT CHÍNH THỨC
180|
181|Bằng việc ký dưới đây, các bên xác nhận Điều lệ dự án này và cho phép nhóm tiến hành phân rã công việc (WBS) và thực thi dự án theo phạm vi và lịch trình đã nêu.
182|
183|| Đại diện nhóm (Project Lead) | Stakeholder / Giảng viên phê duyệt |
184||---|---|
185|| {sig:assets/sig/thuan.png} | <br><br><br><br> |
186|| **Trần Minh Thuận** | **TS. Nguyễn Thanh Tuấn** |
187|| Ngày: 10 / 11 / 2026 | Ngày: ...... / ...... / 2026 |
188|
189|**Lưu ý phiên bản:** các chữ ký dưới đây xác nhận phiên bản 1.1 (10/11/2026). Phiên bản 1.2 (15/11/2026) chỉ cập nhật số liệu, bảng vai trò và gói WBS theo CR-03 (Báo cáo 2, Mục 6); phạm vi FR-01 → FR-06, lịch và tỷ lệ đóng góp không đổi.
190|
191|**Xác nhận của các thành viên về vai trò và tỷ lệ đóng góp:**
```

- `submission-2026-11-15:docs/reports/submission/04_Final_Report_Evidence_Package.md:208` — Test-first cho hardening

```text
206|
207|
208|Kiểm thử được viết theo hướng **test-first** cho các sửa lỗi bảo mật: viết test tái hiện lỗi, xác nhận test đỏ, rồi mới sửa. Ví dụ ngày 10/11, test `JwtSecretRequiredTest` được viết trước và đỏ vì backend vẫn chấp nhận khóa JWT rỗng hoặc khóa mẫu, sau đó mới thêm kiểm tra vào `JwtTokenProvider` (commit `5c83465`, `ff905c6`).
209|
210|## 5.3. Quy trình CI/CD
211|
212|![Quy trình CI/CD từ commit đến bản chạy công khai](assets/fig-cicd.png)
213|
214|- **CI (GitHub Actions)** chạy 8 job: Governance, quét secret, Backend + PostgreSQL, App (lint, test, kiểu, export web), AI service, test script triển khai, Compose smoke (dựng toàn bộ stack, nạp dữ liệu demo, chạy smoke, kiểm tra danh mục địa danh theo tỉnh), và Publish (chỉ khi push).
215|- **CD:** khi CI xanh trên nhánh tích hợp, job Publish đẩy ảnh Docker lên GHCR, gắn nhãn theo commit. Agent trên máy chủ kiểm tra mỗi 3 phút, từ chối ảnh không được build từ đúng commit, sao lưu CSDL rồi cập nhật; nếu smoke lỗi thì tự quay về bản trước.
216|- **Bằng chứng:** lần triển khai ngày 15/11 — CI của commit `3477a2e` thành công (8 job), agent ghi `DEPLOYED sha-3477a2e98553` lúc 18:14:11 sau khi sao lưu CSDL, và smoke công khai 15/15 PASS, trong đó có kiểm tra danh mục địa danh theo tỉnh. Dữ liệu cũ được bù tỉnh bằng `scripts/seed.sh` (cập nhật 15 dòng, không tạo dòng mới). Sau khi PR #57 được merge vào `main` (commit `39b00a3`, CI 8 job thành công), agent triển khai lại lúc 19:54:52 (`DEPLOYED sha-39b00a3b4cd5`) và smoke công khai vẫn 15/15 PASS.
217|
218|![Kiến trúc triển khai: Cloudflare Tunnel → Caddy → các dịch vụ trong Docker](assets/fig-arch.png)
219|
220|## 5.4. Kiểm soát Definition of Done
221|
222|DoD được kiểm soát bằng công cụ thay vì chỉ bằng lời hứa: PR không thể merge nếu CI đỏ; job Governance chặn tệp nhị phân, khóa dịch vụ và commit sai quy ước; job quét secret chặn khóa lọt vào git. Ngày 15/11 nhóm đối chiếu từng Issue với tiêu chí nghiệm thu bằng test rồi cập nhật board.
223|
224|# CHƯƠNG 6. QUẢN TRỊ RỦI RO & KIỂM SOÁT THAY ĐỔI PHẠM VI
225|
226|## 6.1. Sự tiến hóa của Risk Register
227|
228|Risk Register được lập ở ba thời điểm: rủi ro ban đầu trong Charter (07/09, 5 rủi ro), cập nhật #1 sau Sprint 1–2 (12/10, 6 rủi ro) và cập nhật #2 sau Sprint 3–5 (10/11, 14 rủi ro, thực hiện sớm do lịch bảo vệ sớm) và bổ sung 2 rủi ro ngày 15/11 (16 rủi ro). Bảng đầy đủ với công thức điểm, ma trận 5×5 và sheet tiến hóa nằm trong **Báo cáo 3 (03_Dynamic_Risk_Register.xlsx)**.
229|
230|| ID | Rủi ro | Điểm đợt 0 → #1 → #2 | Diễn biến thực tế | Trạng thái |
231||---|---|---|---|---|
```

### common-risk — Risk, issue và bốn kiểu ứng phó


**owner:** common

**category:** Nền tảng quản trị

**wbs:**

- 1.1.4

**priority:** must

**memorize:** Risk là sự kiện bất định; issue là vấn đề đã xảy ra. Trong Risk Register của nhóm: P và I chấm 1–5, điểm = P × I; Avoid tránh, Mitigate giảm, Transfer chuyển giao, Accept chấp nhận có chủ và theo dõi.

**explain:**

- Điểm P×I là cách xếp ưu tiên theo thang định tính, không phải xác suất chính xác hay phép tính tổn thất tiền.
- Ví dụ R7: sáu PR dồn review đã xảy ra, nhóm rút kinh nghiệm PR nhỏ/WIP; R16 phát hiện lỗi trong diễn tập nâng cấp.
- R2 ghi khóa từng chia sẻ qua chat và quyết định chấp nhận/chưa xoay ở mốc báo cáo; không nói sự cố đã xử lý chỉ vì khóa không vào git.
- Ứng phó cần owner, trigger, hành động, trạng thái và risk còn lại; chuyển giao không có nghĩa tự động hết trách nhiệm.
- Rủi ro điện/mạng máy nhóm vẫn tồn tại dù Tunnel cấp được HTTPS.

**question:** Accept một rủi ro có nghĩa đã xử lý an toàn chưa?

**answer:** Không. Accept là một quyết định có ý thức để chịu phần rủi ro còn lại, cần ghi người quyết định, lý do và theo dõi. Nếu sự kiện đã xảy ra thì còn có issue cần hành động khắc phục. Hồ sơ TravelAI ghi khóa bị chia sẻ qua chat là sự kiện có thật; không vào git chỉ giảm một kênh lộ, không chứng minh khóa đã được xoay hoặc không ai có thể dùng nó. Em sẽ nêu đúng trạng thái theo mốc hồ sơ.

**pitfall:** Không biến một quyết định chấp nhận rủi ro bảo mật thành khuyến nghị an toàn; không đưa giá trị khóa/token vào bài trình bày.

**exercise:** Mỗi người chọn một risk thuộc phần mình, nói trigger, owner, ứng phó và bằng chứng cập nhật.

**Nguồn trích sẵn:**

- `submission-2026-11-15:docs/reports/submission/risks.json:1` — Thang điểm rủi ro

```text
1|{
2| "scale": "Xác suất (P) và Tác động (I) chấm 1–5; Điểm = P × I. Mức: 1–6 Thấp, 8–12 Trung bình, 15–25 Cao.",
3| "baseline": {
4|  "label": "Đợt 0 — Rủi ro ban đầu (Charter, 07/09/2026)",
5|  "rows": [
6|   [
7|    "R1",
8|    "Kỹ thuật",
9|    "Google Cloud Vision API chưa bật hoặc hết hạn mức trên project GCP",
10|    3,
11|    4,
12|    "Mitigate",
13|    "Bật API sớm ở Sprint 2, có chế độ mock để phát triển và chạy CI khi chưa có khóa",
14|    "Thuận",
15|    "Mở"
16|   ],
17|   [
18|    "R2",
19|    "Bảo mật",
20|    "Khóa service account của Vision API bị lộ (git, chat)",
21|    3,
22|    5,
23|    "Avoid",
24|    "Không commit khóa; khóa chỉ nằm ngoài repo, gắn vào container dạng read-only",
```

- `submission-2026-11-15:docs/reports/submission/risks.json:149` — R2 theo hồ sơ

```text
147|   ],
148|   [
149|    "R2",
150|    "Bảo mật",
151|    "Khóa service account bị lộ",
152|    4,
153|    5,
154|    "Accept",
155|    "Đã xảy ra 03/11: khóa từng được chia sẻ qua chat nhóm. Khóa không vào git (gitignore 6dd9858, quét secret trong CI); Project Lead quyết định chưa xoay khóa — chấp nhận và ghi nhận rủi ro",
156|    "Thuận",
157|    "Chấp nhận"
158|   ],
159|   [
160|    "R3",
161|    "Nguồn lực",
162|    "Một người gánh AI + DevOps",
163|    2,
164|    3,
165|    "Mitigate",
166|    "CI 7 job + CD tự động (8ba197c, 0248639) giảm việc thủ công",
167|    "Thuận",
168|    "Đóng"
169|   ],
170|   [
171|    "R4",
172|    "Phạm vi",
```

### common-ai-limits — Confidence, accuracy và gợi ý dịch vụ


**owner:** common

**category:** Giới hạn phải nói đúng

**wbs:**

- 1.3.2
- 1.3.4
- 1.4.4

**priority:** must

**memorize:** Confidence của một dự đoán không phải accuracy của toàn hệ thống. ONNX tùy chọn, tắt mặc định; 17 lớp đầu ra nhưng chỉ 14 lớp cho phép tự chấp nhận. Dịch vụ được lọc cùng tỉnh từ catalog, không phải thuật toán tìm gần nhất.

**explain:**

- Ảnh Tháp Rùa có điểm 0.42 là ca demo lịch sử, không đại diện mọi ảnh hay engine hiện tại.
- Model closed-set vẫn có thể gán ảnh ngoài lớp vào lớp gần nhất với điểm cao; cần tập đánh giá độc lập và ảnh ngoài phân phối.
- Model-only không đủ xác nhận địa danh để tự gắn dịch vụ; Google nhận diện mâu thuẫn thì kết quả nội bộ không được xem như xác nhận chắc chắn.
- Không rõ tỉnh thì không suy đoán dịch vụ. Cùng tỉnh không hàm ý gần về khoảng cách hay phù hợp nhất.
- Khi Google/provider lỗi phải tách khỏi ảnh hợp lệ nhưng không nhận ra; lỗi dịch vụ không là bằng chứng ảnh không có địa danh.

**question:** AI chính xác bao nhiêu và khách sạn gợi ý có phải gần nhất không?

**answer:** Nhóm chưa có benchmark độc lập để khẳng định một tỷ lệ accuracy tổng quát. Điểm confidence là cho từng dự đoán và có thể cao dù sai, nên mô hình nội bộ tắt mặc định và giữ các chốt đối chiếu. Tour/khách sạn được gợi ý theo tỉnh của địa danh đã xác định trong catalog, không phải tính khoảng cách gần nhất. Nếu ảnh chưa đủ căn cứ hoặc không phân loại được tỉnh, hệ thống cần nói rõ thay vì gắn dịch vụ bằng suy đoán.

**pitfall:** Không nói 0.42 là accuracy 42%, model tự học khi upload, hoặc same-province là bán kính địa lý.

**exercise:** Tập trả lời bốn ca: confidence cao nhưng sai, ảnh ngoài lớp, không rõ tỉnh, provider không khả dụng.

**Nguồn trích sẵn:**

- `submission-2026-11-15:docs/reports/submission/06_Bien_ban_xu_ly_cross_scope_va_chot_du_an.md:62` — Guardrails mô hình

```text
60|Phần trùng lặp là **tầng tích hợp**, không phải mô hình: hai người dùng chung một mô hình nhưng viết hai đường tích hợp trên hai ngăn xếp. Đây là rủi ro A11 đã ghi từ trước ("hai kiến trúc chưa chốt một").
61|
62|### 3.3 Bằng chứng kỹ thuật dùng để quyết định
63|
64|- Báo cáo của Ngọc nêu ảnh **Cầu Rồng bị nhận nhầm thành Cầu Long Biên với điểm model cao**. Mô hình là bộ phân loại toàn ảnh với 17 lớp; ảnh ngoài lớp vẫn bị gán lớp gần nhất.
65|- Vì vậy bộ nạp của Ngọc đã có ba chốt an toàn mà bản hợp nhất giữ nguyên: chỉ 14 lớp được phép tự chấp nhận (loại Cầu Rồng, Văn Miếu, Hồ Hoàn Kiếm); kết quả chỉ có mô hình luôn là "dự đoán" và không gắn dịch vụ; một địa danh khác do Google trả về **phủ quyết** mô hình.
66|- Bản hợp nhất bổ sung chốt thứ tư: thiếu tệp mô hình thì dịch vụ chạy chỉ với Google Vision, kiểm bằng test.
67|
68|---
69|
70|## 4. Quyết định và cách thực hiện (CR-03)
71|
72|| # | Quyết định | Thực hiện | Bằng chứng |
73||---|---|---|---|
74|| D1 | v2 làm nền duy nhất (xác nhận CR-01) | Merge `origin/main` vào nhánh tích hợp để giữ lịch sử, giải 3 xung đột (compose, CI, env) theo phía v2 | PR #57, merge commit |
75|| D2 | Phần của Ngọc: lấy danh mục địa danh/tỉnh, dịch vụ cùng tỉnh, bộ nạp mô hình | `git cherry-pick -x f6071c7`, **giữ nguyên tác giả**; loại docs đề xuất, bỏ ảnh thử nghiệm | commit `feat(catalog)…` |
76|| D3 | Phần của Đức: quy tắc chặn xóa dịch vụ đã có đặt chỗ | Cài lại trên thực thể v2, test-first (5 test, đỏ trước xanh sau) | `CatalogDeleteGuardTest` |
77|| D4 | Mô hình ONNX của Đức: dùng làm tín hiệu phụ, không bật mặc định | Mô hình tải bằng script có kiểm SHA-256, không nằm trong image; cần bộ ảnh độc lập và hiệu chỉnh trước khi bật (issue P8) | `scripts/download-landmark-model.py` |
78|| D5 | Gỡ v1 khỏi cây mã nguồn | `git rm services client`; compose giữ tên dịch vụ và volume `-v2` để agent triển khai và DB sản xuất không bị ảnh hưởng | tag `v1-vite-core-final` |
79|| D6 | PR #45, #52, #53 đóng với ghi chú "thay thế bằng v2"; #56 đóng vì v1 đã gỡ | Issue #15/#17/#22 chỉ đóng sau khi tiêu chí nghiệm thu được kiểm chứng trên v2 bằng test | Mục 5 |
80|| D7 | Cổng WBS lúc bắt đầu việc: mọi việc ngoài RACI phải có issue và dòng CR trước khi làm | Ghi vào quy tắc quản trị | Mục 7 |
81|| D8 | Tỉ lệ đóng góp 34/33/33 giữ nguyên, bổ sung bảng minh bạch | Mục 5 | — |
82|
83|### 4.1 Lỗi phát hiện và sửa trong lúc hợp nhất
84|
85|Diễn tập nâng cấp trên stack cô lập (image đang chạy `sha-79ff4fd` + dữ liệu seed, sau đó image mới trên cùng DB) và các job CI đã phát hiện ba lỗi mà **bản của Ngọc chạy được trên máy phát triển nhưng sẽ hỏng khi triển khai**:
```

- `submission-2026-11-15:docs/reports/submission/02_WBS_and_WBS_Dictionary.md:105` — Gợi ý cùng tỉnh

```text
103|| 1.4.2 | Danh mục tour và liên kết tour với địa danh | Đức | 2 tuần (S3) | API + dữ liệu mẫu + test xanh | #10, PR #35 | Hoàn thành 17/10 |
104|| 1.4.3 | Danh mục khách sạn và liên kết với địa danh | Đức | 1 tuần (S4) | API + dữ liệu mẫu + test xanh | #11, PR #38 | Hoàn thành 04/11 |
105|| 1.4.4 | Danh mục địa danh và tỉnh dùng chung (Quảng Nam→Đà Nẵng, Thừa Thiên Huế→Huế), API tour/khách sạn đang hoạt động cùng tỉnh, seed có tỉnh | Ngọc, Thuận | 1 tuần (S5) | Địa chỉ không xác định tỉnh thì không có dịch vụ nào bị suy đoán; trên dữ liệu thật tour cùng tỉnh từ 0 lên 2 | commit `f6071c7`, `LandmarkCatalogTest`, `CatalogProvinceTest`, smoke test | Hoàn thành 15/11 |
106|
107|## 3.5. Nhánh 1.5 — Đặt chỗ & Thanh toán
108|
109|| Mã | Gói công việc / Sản phẩm bàn giao | Phụ trách | Thời lượng | Tiêu chí nghiệm thu | Bằng chứng | Trạng thái |
110||---|---|---|---|---|---|---|
111|| 1.5.1 | Đặt tour/khách sạn, thanh toán mô phỏng, máy trạng thái đơn | Đức | 2 tuần (S4) | Test chuyển trạng thái đơn xanh; thanh toán gắn nhãn SIMULATED | #12, PR #39 | Hoàn thành 04/11 |
112|| 1.5.2 | Trang "Chuyến đi của tôi": lịch sử và hủy đặt chỗ | Ngọc | 1 tuần (S5) | Người dùng xem và hủy được đơn của mình, không thấy đơn người khác | #13, PR #43 | Hoàn thành 09/11 |
113|
114|## 3.6. Nhánh 1.6 — Cộng đồng
115|
116|| Mã | Gói công việc / Sản phẩm bàn giao | Phụ trách | Thời lượng | Tiêu chí nghiệm thu | Bằng chứng | Trạng thái |
117||---|---|---|---|---|---|---|
118|| 1.6.1 | Đánh giá 1–5 sao, điểm trung bình tự cập nhật | Đức | 1 tuần (S4) | Điểm trung bình tính lại đúng khi có đánh giá mới | #14, PR #36 | Hoàn thành 04/11 |
119|| 1.6.2 | Bảng tin bài viết có kiểm duyệt, thích, bình luận, chia sẻ | Ngọc (v2), Thuận (hardening) | 2 tuần (S5) | Bài chưa duyệt không lộ cho người khác; một người chỉ thích một lần | #15, PR #55 (v2) | Hoàn thành 15/11 trên v2 (`PostAccessPolicyIntegrationTest`, `PostLikeUniquenessTest`) |
120|| 1.6.3 | Nhắn tin thời gian thực qua WebSocket/STOMP | Đức | 2 tuần (S4) | Hai người dùng nhắn và nhận tin trong < 1 giây | #16, PR #41 | Hoàn thành 04/11 |
121|
122|## 3.7. Nhánh 1.7 — Quản trị hệ thống
123|
124|| Mã | Gói công việc / Sản phẩm bàn giao | Phụ trách | Thời lượng | Tiêu chí nghiệm thu | Bằng chứng | Trạng thái |
125||---|---|---|---|---|---|---|
126|| 1.7.1 | Bảng điều khiển thống kê doanh thu, đơn, người dùng | Ngọc (v2), Thuận (hardening) | 1 tuần (S5) | Số liệu tính từ CSDL, đúng theo tháng và múi giờ Việt Nam | #17, PR #55 (v2) | Hoàn thành 15/11 trên v2 (`AnalyticsAggregationIntegrationTest`) |
127|| 1.7.2 | Quản lý danh mục địa danh (CRUD) và dữ liệu mẫu | Đức | 1 tuần (S3) | CRUD + test xanh | #18, PR #32 | Hoàn thành 11/10 |
128|| 1.7.3 | Quản lý dịch vụ đối tác: tour và khách sạn | Đức | 1 tuần (S5) | Quản trị viên thêm/sửa/ẩn dịch vụ được; dịch vụ đã có đặt chỗ không thể bị xóa (409) | #19, PR #54, `CatalogDeleteGuardTest` | Hoàn thành 09/11 (v1); quy tắc chặn xóa cài lại trên v2 ngày 15/11 |
```

- `87bcc2e:ai-service/README.md:15` — Unknown khác lỗi provider

```text
13|```
14|
15|The server loads `ai-service/ai/service-account.json` when `GOOGLE_APPLICATION_CREDENTIALS` is unset. Alternatively set that variable to an absolute credential path. The Google project needs the Vision API enabled and suitable permissions/quota. Keep JSON credentials on the server.
16|
17|`GET /` reports `googleVisionConfigured`, indicating client initialization. A successful `/detect` verifies actual provider access. Provider/configuration failures return 502/503. Valid unrecognized images return 200 with `recognitionStatus=unknown`.
18|
19|## Web
20|
21|Run `npm run dev:web` from the repository root to start or reuse the required services. Web and native targets share `apps/mobile` and call AI port 8000 on the development hostname. For deployment, set `EXPO_PUBLIC_AI_API_URL` before starting/building Expo. Configure the deployed Web origin in `AI_ALLOWED_ORIGINS`.
22|
23|## React Native
24|
25|Run `npm start` in `apps/mobile`. Open **Nhận diện AI**, choose/take a photo, review consent and submit. Phone formats including HEIC are normalized to JPEG with a maximum long edge of 1600 pixels using Expo ImageManipulator.
26|
27|During LAN development, the app derives the AI hostname from Expo's host URI, using port 8000. Phone and server must be mutually reachable. For tunnel mode, custom servers and release builds, set an explicit public URL and restart Expo
28|
29|```bash
30|EXPO_PUBLIC_AI_API_URL=https://your-ai-server.example npm start
31|```
32|
33|Server secrets stay in the Python environment. For Expo Web on another origin, set AI service `AI_ALLOWED_ORIGINS` to comma-separated exact origins. Local ports 5173, 8081 and 8084 are allowed by default. Add the exact LAN web origin if using a browser on another device. Production endpoints should use HTTPS.
34|
35|## Verify
36|
37|From the repository root
38|
```

### common-defense — Cách trả lời bảo vệ: cam kết, cách làm, bằng chứng, giới hạn


**owner:** common

**category:** Giới hạn phải nói đúng

**wbs:**

- 1.1.4
- 1.8.1
- 1.8.6

**priority:** must

**memorize:** Trả lời theo bốn ý: em phụ trách gì → hệ thống làm thế nào → test/artifact nào chứng minh → giới hạn còn gì. Không biết thì nói cần đối chiếu, không bịa kết quả hoặc nhận phần đồng đội.

**explain:**

- Phân biệt kế hoạch 12 tuần với đường găng mô hình 10 tuần và hồ sơ chốt sau 5 Sprint; không tự biến mọi gói còn mở thành Done.
- Phân biệt smoke công khai với Playwright E2E công khai; bản export web/JS không chứng minh APK ký đã chạy thiết bị.
- Thanh toán mô phỏng, ONNX chưa hiệu chỉnh, bảng tin khách còn hạn chế và một số chuẩn mục tiêu chưa đạt là các giới hạn được ghi rõ.
- Demo nên có một luồng thành công, một ca bị từ chối và bước đọc lại dữ liệu; không chứa mật khẩu, token hay khóa thật.
- Nếu bị hỏi ngoài phần mình, trả lời bức tranh chung rồi chuyển người có ownership với tên cụ thể.

**question:** Nếu được hỏi một tính năng nhóm chưa làm hoặc chưa kiểm chứng, nên trả lời thế nào?

**answer:** Em nêu đúng trạng thái thay vì cố bảo vệ bằng một tuyên bố quá mức: tính năng nào chạy, cái nào mô phỏng và cái nào còn mở. Chẳng hạn smoke công khai có kết quả trong hồ sơ nhưng Playwright E2E công khai và APK thiết bị chưa hoàn tất ở mốc đó. Sau đó giải thích tác động, lý do ưu tiên phạm vi và bước kiểm chứng tiếp theo. Với phần ngoài ownership, em giới thiệu luồng chung rồi mời đúng thành viên trả lời chi tiết.

**pitfall:** Không đọc đáp án mẫu như kịch bản có thể thay hiểu biết; phải tự chỉ được code/test hoặc bằng chứng liên quan.

**exercise:** Đồng đội hỏi ngẫu nhiên 5 câu, mỗi câu tối đa một phút; tự đánh dấu điểm thiếu thay vì tự chấm điểm chính xác giả.

**Nguồn trích sẵn:**

- `submission-2026-11-15:docs/reports/submission/06_Bien_ban_xu_ly_cross_scope_va_chot_du_an.md:118` — Những gì chưa làm/chưa đạt

```text
116|---
117|
118|## 6. Những gì chưa làm hoặc chưa đạt
119|
120|- Mô hình nội bộ **không bật mặc định** và chưa có độ chính xác được hiệu chỉnh; cần bộ ảnh độc lập gồm ảnh ngoài các lớp (issue P8).
121|- Thanh toán vẫn là mô phỏng.
122|- E2E Playwright trên URL công khai (#49) và APK Android kiểm trên thiết bị (#50) chưa làm; hai issue giữ mở.
123|- Chưa đạt các tiêu chuẩn mục tiêu `application/problem+json`, Bean Validation, `ddl-auto=validate`, ngân sách 5 giây cho Vision (xem Ruleset 05 mục 0).
124|- Bảng tin chưa mở cho khách chưa đăng nhập (rủi ro R14).
125|
126|---
127|
128|## 7. Trách nhiệm quy trình và bài học (PM accountability)
129|
130|- **Phát hiện chậm.** Thông báo ngày 08/11 về nhánh ONNX không dẫn đến issue hay CR nào; đến 15/11 PM mới đối chiếu. Khoảng cách 7 ngày là lỗi giám sát của PM, không riêng của thành viên.
131|- **Không có cổng đồng bộ WBS lúc khởi động việc.** Rule 06 chỉ kiểm lúc đóng thẻ.
132|- **PM tự cross-scope.** PR #55 chạm gói của Ngọc; nay áp dụng cùng một chuẩn cho mọi người (D7).
133|- **Hai ngăn xếp song song** là gốc kỹ thuật: khi chưa chốt một, mỗi người tích hợp vào ngăn xếp mình đang cầm.
134|- **Rà soát trước khi merge cứu được dự án.** Ba lỗi ở Mục 4.1 đều chỉ lộ ra khi chạy trong container hoặc trên dữ liệu thật, không lộ ra trong môi trường phát triển.
135|
136|---
137|
138|## 8. Phụ lục — phương pháp đối chiếu
139|
140|`gh pr`, `gh issue`, `gh run` (trạng thái, review, CI); `git log` theo tác giả trên mọi nhánh remote; `gh api` đọc commit `2425d01` (fork Đức) và `f6071c7` (repo Ngọc); đọc chuỗi trong `.pyc` bằng `strings` (không chạy, không import); `git merge-tree` thử merge; chạy lại toàn bộ bộ test trên bản hợp nhất; diễn tập nâng cấp trên stack Docker cô lập. Không có tệp PDF, ZIP, `.pyc` hay thông tin liên lạc cá nhân nào được đưa vào kho.
```

- `submission-2026-11-15:docs/reports/submission/02_WBS_and_WBS_Dictionary.md:164` — Đường găng và lịch

```text
162|**Nhận xét:** Sprint 4 có ít gói đóng vì 6 PR backend (#36 – #41) được mở gần như cùng lúc và dồn review sang đầu Sprint 5 — đây là nút thắt review mà nhóm đã rút kinh nghiệm (Báo cáo 4, Chương 7).
163|
164|# 5. LỊCH TRÌNH & ĐƯỜNG GĂNG (CPM)
165|
166|Đơn vị thời gian: tuần, tính từ đầu Sprint 1 (07/09/2026). ES/EF: bắt đầu/kết thúc sớm nhất; LS/LF: bắt đầu/kết thúc muộn nhất; Float = LS − ES.
167|
168|| Hoạt động | Phụ thuộc | Thời lượng | ES | EF | LS | LF | Float |
169||---|---|---|---|---|---|---|---|
170|| A. SRS (1.1.1) | — | 1 | 0 | 1 | 0 | 1 | 0 |
171|| B. Kiến trúc (1.1.2) | A | 1 | 1 | 2 | 1 | 2 | 0 |
172|| C. CSDL (1.1.3) | B | 1 | 2 | 3 | 2 | 3 | 0 |
173|| D. Xác thực (1.2.1) | C | 1 | 3 | 4 | 3 | 4 | 0 |
174|| E. Tiền xử lý + nhận diện (1.3.1–1.3.2) | B | 2 | 2 | 4 | 5 | 7 | 3 |
175|| F. Danh mục tour (1.4.2) | D | 2 | 4 | 6 | 4 | 6 | 0 |
176|| G. Giao diện kết quả AI (1.3.3) | E | 1 | 4 | 5 | 7 | 8 | 3 |
177|| H. Đặt chỗ & thanh toán (1.5.1) | F | 2 | 6 | 8 | 6 | 8 | 0 |
178|| I. Cộng đồng & chat (1.6.x) | D | 2 | 4 | 6 | 6 | 8 | 2 |
179|| J. Quản trị (1.7.x) | F | 1 | 6 | 7 | 7 | 8 | 1 |
180|| K. Đóng gói, CI/CD, triển khai (1.8.2–1.8.5) | G, H, I, J | 2 | 8 | 10 | 8 | 10 | 0 |
181|
182|**Đường găng:** A → B → C → D → F → H → K, tổng **10 tuần**. Phân hệ AI (E, G) có 3 tuần dự trữ nên được giao cho Technical Lead làm song song mà không chặn backend. Thực tế dự án hoàn thành đúng 10 tuần, sớm hơn kế hoạch 12 tuần ban đầu nhờ AI xong sớm ở Sprint 2 và CI/CD được tự động hóa.
183|
184|# 6. THAY ĐỔI ĐƯỜNG CƠ SỞ PHẠM VI
185|
186|| Mã | Ngày | Thay đổi | Ảnh hưởng đến WBS |
187||---|---|---|---|
```

### common-schedule-1130 — Lịch cuối: 23/11 xem video, 30/11 bảo vệ chính thức


**owner:** common

**category:** Lịch & phạm vi

**wbs:**

- 1.1.1

**priority:** must

**memorize:** Thứ Hai 23/11/2026: giảng viên chỉ xem video giới thiệu. Thứ Hai 30/11/2026: bảo vệ chính thức bằng slide khoảng 10 phút mỗi nhóm cộng hỏi đáp. Điều chỉnh này được ghi trong Charter bản 1.3 (20/11).

**explain:**

- Lịch cũ trong Charter bản 1.1 và 1.2 ghi bảo vệ sớm thứ Hai tuần 16/11/2026; đó là lịch cũ và chỉ đúng ở thời điểm nộp hồ sơ 15/11, không còn là lịch hiện hành.
- Sprint 6 (16/11 – 29/11) không còn là 'không cần dùng': nhóm dùng nó để làm video giới thiệu, slide trình bày và cập nhật sổ tay học, không thêm tính năng ngoài phạm vi.
- Hồ sơ đã nộp ngày 15/11 giữ nguyên làm bản ghi lịch sử; việc đổi lịch được ghi ở Charter bản 1.3 và dòng S6 của WBS. Phạm vi, ngân sách và tỷ lệ đóng góp không đổi.

**question:** Lịch bảo vệ đã thay đổi thế nào so với hồ sơ nộp ngày 15/11, và Sprint 6 được dùng ra sao?

**answer:** Hồ sơ 15/11 ghi lịch cũ là bảo vệ sớm vào thứ Hai tuần 16/11. Sau đó giảng viên điều chỉnh: thứ Hai 23/11 thầy xem video giới thiệu sản phẩm, còn thứ Hai 30/11 mới là buổi bảo vệ chính thức bằng slide. Vì vậy Sprint 6 từ 16/11 đến 29/11 không còn bỏ trống mà được dùng để chuẩn bị video, slide và tài liệu học. Phạm vi sản phẩm không đổi, thay đổi lịch được ghi có ngày trong Charter bản 1.3 và WBS, còn hồ sơ 15/11 vẫn là bản ghi lịch sử.

**pitfall:** Không nói 'bảo vệ sớm 16/11' như lịch hiện hành, không nói Sprint 6 'không cần dùng', và không sửa lại số liệu 15/11 như thể vừa đo lại.

**exercise:** Tự nói trong 30 giây: lịch cũ, lịch mới, Sprint 6 dùng để làm gì, rồi chỉ vào dòng 'Xem video giới thiệu' trong Charter.

**Nguồn trích sẵn:**

- `submission-2026-11-20:docs/reports/submission/01_Project_Charter.md:110` — Lịch bản 1.3

```text
110|| Sprint 4 | 19/10 – 01/11 | Khách sạn, đặt chỗ & thanh toán mô phỏng, đánh giá, chat, quản trị |
111|| Sprint 5 | 02/11 – 15/11 | Docker/CI/CD, tích hợp stack v2, triển khai công khai, hardening, báo cáo |
112|| Bảo vệ (lịch ở bản 1.1–1.2) | Thứ Hai tuần 16/11/2026 | Lịch cũ: trình bày sớm; đã được giảng viên điều chỉnh ngày 20/11 (hai dòng dưới) |
113|| Xem video giới thiệu | Thứ Hai 23/11/2026 | Giảng viên xem video giới thiệu sản phẩm (không phải buổi bảo vệ) |
114|| Bảo vệ chính thức | Thứ Hai 30/11/2026 | Nhóm trình bày bằng slide (~10 phút/nhóm) và trả lời câu hỏi; Sprint 6 (16/11 – 29/11) được dùng để chuẩn bị video, slide và tài liệu học |
115|
116|# 9. PHƯƠNG PHÁP LUẬN PHÁT TRIỂN & NHỊP LÀM VIỆC
```

- `submission-2026-11-20:docs/reports/submission/02_WBS_and_WBS_Dictionary.md:157` — Dòng S6 đã cập nhật

```text
157|| S5 | 02/11 – 15/11 | 8 | 1.3.4, 1.4.3, 1.4.4, 1.5.1, 1.5.2, 1.6.1 – 1.6.3, 1.7.1, 1.7.3 – 1.7.6, 1.8.2 – 1.8.5, 1.8.7 | xem Báo cáo 4 | Tích hợp v2, CI/CD, triển khai, hardening, hợp nhất |
158|| S6 | 16/11 – 29/11 | 5 | Đang dùng (cập nhật 20/11): video giới thiệu (xem 23/11), slide trình bày và sổ tay học cho buổi bảo vệ 30/11; không thêm tính năng ngoài phạm vi | — | Các gói còn lại vẫn là tùy chọn; cập nhật kết quả sau 30/11 |
159|
```

### common-pitch-flow — Luồng buổi trình bày ~10 phút: ai nói phần nào


**owner:** common

**category:** Buổi trình bày

**wbs:**

- 1.1.1

**priority:** must

**memorize:** 18 slide chính, khoảng 9.6 phút. Thuận mở và nối (G1, G2, G6; 1:35 gồm cả phần kết) rồi nói phần riêng (3:00); Ngọc 2:40; Đức 2:20. Mỗi người chỉ nói đúng slide của mình.

**explain:**

- Thuận (mở đầu và nối, nhãn Cả nhóm): G1 Đây là đâu?; G2 TravelAI; G6 Ba người, ba phần, một sản phẩm
- Ngọc: G3 Xong đồ án, cả nhóm rủ nhau đi chơi; G4 Bốn bước từ tấm ảnh đến chuyến đi; N1 Một ứng dụng chạy trên cả web và Android; N2 Chuyến đi của tôi, bảng tin và tin nhắn; N3 Kiểm thử giao diện và những việc còn mở
- Đức: G5 Thầy nhận được gì khi bàn giao; D1 Đặt tour: giá và chính sách hiện rõ trước khi trả tiền; D2 Đơn đi qua các bước rõ ràng, ai chỉ thấy đơn của mình; D3 Mô hình nhận diện: nói rõ phạm vi và giới hạn
- Thuận (phần riêng): T1 AI nhận ra địa danh trong vài giây; T2 Nhóm làm việc công khai, ai cũng kiểm tra được; T3 Mỗi lần sửa đều tự kiểm tra rồi mới lên web; T4 Thay đổi lớn đều được ghi lại rồi mới quyết định; T5 Giao diện quản trị mới (em làm thêm ngoài phân công)
- Phụ lục và Hỏi – Đáp không đọc; chỉ mở khi thầy hỏi, và người phụ trách phần đó là người trả lời.

**question:** Ai nói phần nào trong buổi trình bày, và vì sao nhóm chia như vậy?

**answer:** Buổi trình bày có mười tám slide chính, khoảng chín phút rưỡi. Thuận mở bằng câu hỏi Đây là đâu, giới thiệu nhóm, nêu ba người ba phần rồi nói phần riêng về nhận diện ảnh, cách nhóm làm việc công khai và phần quản trị làm thêm, sau đó kết bằng lời mời dùng thử. Ngọc kể câu chuyện người dùng và bốn bước từ tấm ảnh đến chuyến đi, rồi nói về ứng dụng web và Android. Đức nêu thầy nhận được gì khi bàn giao, rồi nói về đặt chỗ, quyền truy cập và giới hạn của mô hình nhận diện. Nhóm chia như vậy để thời gian nói cân bằng và mỗi người chỉ trả lời phần mình làm, giúp thầy dễ kiểm tra và hỏi đúng người.

**pitfall:** Không nói sang phần của người khác kể cả khi biết câu trả lời; nếu bị hỏi phần của bạn khác, chuyển đúng người.

**exercise:** Cả nhóm đọc thử hết 18 slide có bấm giờ; mỗi người ghi lại slide nào của mình vượt giờ và rút gọn lời.

**Nguồn trích sẵn:**

- `submission-2026-11-20:docs/reports/submission/deck/pitch.json:20` — Cấu trúc slide chính

```text
20| "main": [
21|  {
22|   "id": "G1",
23|   "block": "group",
24|   "layout": "cold",
25|   "title": "Đây là đâu?",
26|   "seconds": 20,
```

### ngoc-expo-stack — Kiến trúc giao diện v2: Expo Router và React Native Web


**owner:** ngoc

**category:** Giao diện và state

**wbs:**

- 1.2.2
- 1.3.3

**priority:** must

**memorize:** Bản nộp dùng Expo Router và React Native primitives, chạy web và hướng tới Android; không mô tả nó như SPA Vite cũ.

**explain:**

- Expo Router dùng thư mục app làm tuyến màn hình.
- Màn hình dùng component React Native để chia sẻ giao diện.
- React Native Web không chứng minh APK đã kiểm trên thiết bị.

**question:** Vì sao không thể lấy cấu trúc v1 Vite làm bằng chứng cho giao diện v2?

**answer:** Tôi tách rõ hai thế hệ: v1 là React/Vite được giữ làm tham chiếu; bản hợp nhất là Expo với Expo Router và React Native Web. Router ánh xạ file trong app thành màn hình. Mã dùng primitives React Native nên chia sẻ giữa web và mobile, nhưng chạy web không đồng nghĩa đã kiểm APK trên điện thoại.

**pitfall:** Nhầm stack lịch sử với stack bản nộp; khẳng định APK đã nghiệm thu.

**exercise:** Vẽ cây tuyến từ thư mục app và đối chiếu một URL với file màn hình.

**Nguồn trích sẵn:**

- `87bcc2e:apps/mobile/package.json:4` — Expo Router entry

```text
2|  "name": "travelai",
3|  "version": "1.0.0",
4|  "main": "expo-router/entry",
5|  "dependencies": {
6|    "@expo/ui": "~58.0.26",
7|    "@expo/vector-icons": "^15.0.2",
8|    "@stomp/stompjs": "^7.5.0",
9|    "expo": "~58.0.22",
10|    "expo-audio": "~58.0.11",
11|    "expo-camera": "~58.0.14",
12|    "expo-constants": "~58.0.14",
13|    "expo-crypto": "~58.0.7",
14|    "expo-file-system": "~58.0.13",
15|    "expo-font": "~58.0.11",
16|    "expo-glass-effect": "~58.0.5",
17|    "expo-image": "~58.0.18",
18|    "expo-image-manipulator": "~58.0.16",
19|    "expo-image-picker": "~58.0.10",
20|    "expo-linear-gradient": "~58.0.3",
21|    "expo-linking": "~58.0.15",
22|    "expo-router": "~58.0.29",
23|    "expo-secure-store": "~58.0.2",
24|    "expo-speech": "~58.0.3",
25|    "expo-splash-screen": "~58.0.12",
26|    "expo-status-bar": "~58.0.4",
27|    "expo-symbols": "~58.0.4",
```

- `87bcc2e:apps/mobile/src/app/_layout.tsx:1` — Root layout

```text
1|import { useHydrated } from "@/hooks/use-hydrated";
2|import { Ionicons } from "@expo/vector-icons";
3|import { Link, Stack, usePathname, type Href } from "expo-router";
4|import { StatusBar } from "expo-status-bar";
5|import { useEffect, useRef } from "react";
6|import {
7|  Pressable,
8|  ScrollView,
9|  StyleSheet,
10|  Text,
11|  useWindowDimensions,
12|  View,
13|} from "react-native";
14|import Animated, {
15|  useAnimatedStyle,
16|  useReducedMotion,
17|  useSharedValue,
18|  withSequence,
19|  withTiming,
20|} from "react-native-reanimated";
21|import {
22|  SafeAreaProvider,
23|  useSafeAreaInsets,
24|} from "react-native-safe-area-context";
```

- `submission-2026-11-15:docs/reports/submission/06_Bien_ban_xu_ly_cross_scope_va_chot_du_an.md:112` — Bản ghi đóng góp v2

```text
110|| **Trần Minh Thuận** | Điều lệ, WBS, Risk Register, báo cáo; kiến trúc và CSDL (1.1.1–1.1.3); tiền xử lý ảnh và nhận diện Google Vision + Wikipedia (1.3.1, 1.3.2); Docker, CI 8 job, CD pull-based có backup và rollback, triển khai công khai, seed dữ liệu (1.8.2–1.8.5); hardening bảo mật; nhập v2 (CR-01) và hợp nhất (CR-03, 1.8.7) | Hạ tầng, CI/CD, bản chạy công khai, luồng nhận diện, toàn bộ hồ sơ quản trị |
111|| **Hoàng Văn Đức** | 10 gói backend v1 (xác thực, danh mục, đặt chỗ, đánh giá, chat, quản trị; PR #29, #32, #35–#41, #54); dataset 17 địa danh, huấn luyện EfficientNetV2-S, xuất ONNX (commit `2425d01`); quy tắc chặn xóa dịch vụ đã có đặt chỗ (gói 1.7.3) | Mô hình nhận diện nội bộ (1.3.4); quy tắc toàn vẹn dữ liệu của danh mục (1.7.3); các thiết kế nghiệp vụ v1 được giữ làm tham chiếu ở tag `v1-vite-core-final` |
112|| **Lê Văn Ngọc** | Giao diện v1 (1.2.2, 1.3.3, 1.4.1, 1.5.2; PR #31, #34, #33, #43); viết lại TravelAI 2.0: ứng dụng Expo web/Android, backend 2.0 (đặt chỗ + thanh toán mô phỏng, đánh giá, bảng tin, chat mã hóa khi lưu, thống kê, cấu hình), dịch vụ AI; danh mục địa danh theo tỉnh (commit `f6071c7`); phát hiện lỗi nhận nhầm Cầu Rồng | Toàn bộ giao diện và nghiệp vụ người dùng đang chạy; danh mục tỉnh (1.4.4); bộ nạp mô hình (1.3.4) |
113|
114|**Ghi nhận trung thực.** Mã backend v1 của Đức không chạy trong bản nộp vì bản v2 của Ngọc đã thay thế chức năng tương đương; mã đó được giữ ở tag và lịch sử, và các ý tưởng đã được chuyển sang bản hợp nhất (chặn xóa, mô hình). Ngược lại, bản v2 là việc ngoài RACI của Ngọc (backend và AI) và không có issue ở thời điểm làm; việc này được hợp thức hóa bằng CR-01 và CR-03. Công sức nghiên cứu của mỗi người đều được ghi nhận trong bản nộp: không có thành phần nào bị loại vì "không đóng góp", chỉ bị thay thế vì chất lượng tích hợp.
115|
116|---
117|
118|## 6. Những gì chưa làm hoặc chưa đạt
119|
120|- Mô hình nội bộ **không bật mặc định** và chưa có độ chính xác được hiệu chỉnh; cần bộ ảnh độc lập gồm ảnh ngoài các lớp (issue P8).
121|- Thanh toán vẫn là mô phỏng.
122|- E2E Playwright trên URL công khai (#49) và APK Android kiểm trên thiết bị (#50) chưa làm; hai issue giữ mở.
123|- Chưa đạt các tiêu chuẩn mục tiêu `application/problem+json`, Bean Validation, `ddl-auto=validate`, ngân sách 5 giây cho Vision (xem Ruleset 05 mục 0).
124|- Bảng tin chưa mở cho khách chưa đăng nhập (rủi ro R14).
125|
126|---
127|
128|## 7. Trách nhiệm quy trình và bài học (PM accountability)
129|
130|- **Phát hiện chậm.** Thông báo ngày 08/11 về nhánh ONNX không dẫn đến issue hay CR nào; đến 15/11 PM mới đối chiếu. Khoảng cách 7 ngày là lỗi giám sát của PM, không riêng của thành viên.
131|- **Không có cổng đồng bộ WBS lúc khởi động việc.** Rule 06 chỉ kiểm lúc đóng thẻ.
132|- **PM tự cross-scope.** PR #55 chạm gói của Ngọc; nay áp dụng cùng một chuẩn cho mọi người (D7).
133|- **Hai ngăn xếp song song** là gốc kỹ thuật: khi chưa chốt một, mỗi người tích hợp vào ngăn xếp mình đang cầm.
134|- **Rà soát trước khi merge cứu được dự án.** Ba lỗi ở Mục 4.1 đều chỉ lộ ra khi chạy trong container hoặc trên dữ liệu thật, không lộ ra trong môi trường phát triển.
135|
```

### ngoc-session — Phiên đăng nhập đa nền tảng


**owner:** ngoc

**category:** Phiên và bảo mật

**wbs:**

- 1.2.1
- 1.2.2

**priority:** must

**memorize:** Client lưu token web trong localStorage, native dùng Expo SecureStore. Guard giao diện không thay thế phân quyền ở backend.

**explain:**

- Auth context khôi phục và lưu phiên theo nền tảng.
- HTTP client xử lý phiên hết hạn qua phản hồi 401.
- API server phải kiểm tra role cho từng endpoint.

**question:** Vì sao guard client không đủ bảo vệ trang quản trị?

**answer:** Client chọn localStorage trên web và SecureStore trên native để lưu token. Context khởi tạo người dùng; API gửi token và khi nhận 401 thì xử lý phiên hết hạn. Việc ẩn màn hình quản trị chỉ là UX, không phải bảo mật: endpoint phải tự kiểm tra role ở server.

**pitfall:** Nói rằng ẩn nút admin là đủ bảo vệ API.

**exercise:** Theo dấu login, persistToken, request, 401 và logout trong mã.

**Nguồn trích sẵn:**

- `87bcc2e:apps/mobile/src/context/auth.tsx:19` — Lưu token theo platform

```text
17|import type { User } from "@/services/types";
18|
19|async function storedToken() {
20|  return Platform.OS === "web"
21|    ? localStorage.getItem("travelai_token")
22|    : SecureStore.getItemAsync("travelai_token");
23|}
24|async function persistToken(token: string | null) {
25|  if (Platform.OS === "web") {
26|    if (token) localStorage.setItem("travelai_token", token);
27|    else localStorage.removeItem("travelai_token");
28|  } else if (token) await SecureStore.setItemAsync("travelai_token", token);
29|  else await SecureStore.deleteItemAsync("travelai_token");
30|}
31|interface Auth {
32|  user: User | null;
33|  loading: boolean;
34|  error: string;
35|  signIn(email: string, password: string, name?: string): Promise<void>;
36|  signOut(): Promise<void>;
37|  updateUser(user: User): void;
38|}
39|const AuthContext = createContext<Auth | null>(null);
40|export function AuthProvider({ children }: PropsWithChildren) {
41|  const [user, setUser] = useState<User | null>(null);
42|  const [loading, setLoading] = useState(true);
```

- `87bcc2e:apps/mobile/src/services/transport.ts:21` — HTTP và 401

```text
19|  const timer = setTimeout(cancel, timeoutMs);
20|  try {
21|    const response = await fetch(url, {
22|      ...options,
23|      signal: controller.signal,
24|    });
25|    const data = await response.json().catch(() => null);
26|    if (!response.ok) {
27|      if (response.status === 401) unauthorized();
28|      throw new ApiError(
29|        data?.message ||
30|          data?.detail ||
31|          `Yêu cầu thất bại (${response.status}).`,
32|        response.status,
33|      );
34|    }
35|    return data as T;
36|  } catch (error) {
37|    if (options.signal?.aborted || error instanceof ApiError) throw error;
38|    throw new ApiError(
39|      controller.signal.aborted
40|        ? "Backend phản hồi quá lâu. Nếu đã gửi thanh toán, thử lại cùng yêu cầu để truy vấn kết quả."
41|        : "Không kết nối được backend. Kiểm tra địa chỉ server và kết nối mạng.",
42|      0,
43|    );
44|  } finally {
```

- `87bcc2e:apps/mobile/src/context/authGuard.ts:1` — Guard giao diện

```text
1|type AuthUser = { role?: string } | null;
2|
3|/**
4| * Admin screen access gate. Auth must finish restoring (loading === false)
5| * before any role decision; while loading the UI must not flash the
6| * admin content or the denial message.
7| */
8|export function adminAccess({
9|  user,
10|  loading,
11|}: {
12|  user: AuthUser;
13|  loading: boolean;
14|}): "loading" | "denied" | "allowed" {
15|  if (loading) return "loading";
16|  if (!user || user.role !== "ADMIN") return "denied";
17|  return "allowed";
18|}
```

### ngoc-http — HTTP dùng chung: timeout, hủy và lỗi


**owner:** ngoc

**category:** Giao diện và state

**wbs:**

- 1.2.2
- 1.8.1

**priority:** must

**memorize:** requestJson tập trung timeout, AbortSignal và chuyển phản hồi lỗi thành ApiError. UI phải thể hiện loading, lỗi và retry phù hợp.

**explain:**

- AbortController truyền hủy và đặt timeout.
- Phản hồi JSON lỗi được đọc an toàn.
- 401 có callback hết phiên và lỗi giữ status/message.

**question:** Nếu API trả 503 hoặc request timeout, lớp nào xử lý gì?

**answer:** Lớp transport tạo AbortController, liên kết signal caller và đặt timeout. Nó đọc JSON an toàn, kiểm tra response.ok, gọi callback khi 401 và ném ApiError có status/message. Màn hình dùng hook/action để thể hiện đang tải, lỗi và thử lại; không biến lỗi thành dữ liệu thành công giả.

**pitfall:** Nuốt lỗi hoặc chỉ dựa vào status code cứng.

**exercise:** Viết test cho 200, 401, 503, JSON lỗi và timeout.

**Nguồn trích sẵn:**

- `87bcc2e:apps/mobile/src/services/transport.ts:9` — requestJson

```text
7|}
8|
9|export async function requestJson<T>(
10|  url: string,
11|  options: RequestInit = {},
12|  unauthorized: () => void = () => {},
13|  timeoutMs = 30_000,
14|): Promise<T> {
15|  const controller = new AbortController();
16|  const cancel = () => controller.abort();
17|  options.signal?.addEventListener("abort", cancel, { once: true });
18|  if (options.signal?.aborted) cancel();
19|  const timer = setTimeout(cancel, timeoutMs);
20|  try {
21|    const response = await fetch(url, {
22|      ...options,
23|      signal: controller.signal,
24|    });
25|    const data = await response.json().catch(() => null);
26|    if (!response.ok) {
27|      if (response.status === 401) unauthorized();
28|      throw new ApiError(
29|        data?.message ||
30|          data?.detail ||
31|          `Yêu cầu thất bại (${response.status}).`,
32|        response.status,
```

- `87bcc2e:apps/mobile/src/hooks/use-resource.ts:5` — Hook tải resource

```text
3|import { api } from "@/services/api";
4|
5|export function useResource<T>(path: string | null, pollMs = 0) {
6|  const [data, setData] = useState<T | null>(null);
7|  const [error, setError] = useState("");
8|  const [loading, setLoading] = useState(false);
9|  const refresh = useRef<() => void>(() => {});
10|  const reload = useCallback(() => refresh.current(), []);
11|  useFocusEffect(
12|    useCallback(() => {
13|      const controller = new AbortController();
14|      let pending = false;
15|      let refreshRequested = false;
16|      setData(null);
17|      if (!path) return () => controller.abort();
18|      async function load() {
19|        if (pending) {
20|          refreshRequested = true;
21|          return;
22|        }
23|        pending = true;
24|        setLoading(true);
25|        try {
26|          const value = await api<T>(path!, { signal: controller.signal });
27|          if (!controller.signal.aborted) {
28|            setData(value);
```

### ngoc-upload — Tải ảnh multipart trên Expo


**owner:** ngoc

**category:** Giao diện nhận diện

**wbs:**

- 1.3.3
- 1.8.1

**priority:** must

**memorize:** Ảnh được thêm vào FormData dưới dạng Blob/File thật; không tự đặt Content-Type multipart vì fetch phải tạo boundary.

**explain:**

- Hàm upload đọc URI bằng fetch rồi chuyển thành blob.
- Key file phải khớp hợp đồng API và endpoint yêu cầu consent.
- UI cần trạng thái lỗi và khả năng hủy phù hợp.

**question:** Tại sao dạng part {uri,name,type} có thể hỏng trên Expo?

**answer:** Một số runtime Expo không chấp nhận part React Native cũ. Hàm appendImagePart fetch URI, lấy blob rồi append vào FormData dưới key file; fetch tự dựng boundary multipart. API AI yêu cầu consent=true, vì vậy UI phải thể hiện đồng ý và phản hồi lỗi tải lên.

**pitfall:** Tự gắn Content-Type khiến thiếu boundary; giả lập kết quả AI như thật.

**exercise:** Theo dấu picker đến FormData và kiểm tra key file, consent, abort.

**Nguồn trích sẵn:**

- `87bcc2e:apps/mobile/src/services/recognitionForm.ts:1` — Multipart Blob

```text
1|/**
2| * Adds the picked image to a multipart body as a real Blob/File on every platform.
3| * Expo's fetch rejects React Native's legacy `{ uri, name, type }` part with
4| * "Unsupported FormDataPart implementation", so the file is read through fetch first.
5| */
6|export async function appendImagePart(
7|  body: FormData,
8|  uri: string,
9|  signal: AbortSignal,
10|  fetchImpl: typeof fetch = fetch,
11|): Promise<void> {
12|  const image = await fetchImpl(uri, { signal });
13|  body.append("file", await image.blob(), "recognition.jpg");
14|}
```

- `87bcc2e:ai-service/README.md:3` — Upload và consent

```text
1|# TravelAI image recognition
2|
3|Web and React Native share the multipart `POST /detect` API backed by Google Cloud Vision. Existing JSON result fields are preserved. Send `file` and `consent=true` after explicit upload consent.
4|
5|## Start the AI service
6|
7|Install Python dependencies with `python3 -m pip install -r ai-service/requirements.txt` in a virtual environment.
8|
9|From the repository root, in the Python environment containing FastAPI, uvicorn, python-multipart, requests and google-cloud-vision
10|
11|```bash
12|python3 -m uvicorn ai.main:app --app-dir ai-service --host 0.0.0.0 --port 8000
13|```
14|
15|The server loads `ai-service/ai/service-account.json` when `GOOGLE_APPLICATION_CREDENTIALS` is unset. Alternatively set that variable to an absolute credential path. The Google project needs the Vision API enabled and suitable permissions/quota. Keep JSON credentials on the server.
16|
17|`GET /` reports `googleVisionConfigured`, indicating client initialization. A successful `/detect` verifies actual provider access. Provider/configuration failures return 502/503. Valid unrecognized images return 200 with `recognitionStatus=unknown`.
18|
19|## Web
20|
21|Run `npm run dev:web` from the repository root to start or reuse the required services. Web and native targets share `apps/mobile` and call AI port 8000 on the development hostname. For deployment, set `EXPO_PUBLIC_AI_API_URL` before starting/building Expo. Configure the deployed Web origin in `AI_ALLOWED_ORIGINS`.
22|
23|## React Native
24|
25|Run `npm start` in `apps/mobile`. Open **Nhận diện AI**, choose/take a photo, review consent and submit. Phone formats including HEIC are normalized to JPEG with a maximum long edge of 1600 pixels using Expo ImageManipulator.
26|
```

### ngoc-recognition — Diễn giải kết quả AI không chắc chắn


**owner:** ngoc

**category:** Giao diện nhận diện

**wbs:**

- 1.3.3
- 1.3.4

**priority:** must

**memorize:** Kết quả mô hình nội bộ là dự đoán; bất đồng tín hiệu cần được trình bày rõ, không tự gắn dịch vụ theo kết quả yếu.

**explain:**

- 17 lớp đầu ra nhưng chỉ 14 lớp được phép tự chấp nhận khi đạt cả confidence và margin; vẫn cần đối chiếu tín hiệu.
- Tài liệu ghi nhận ảnh Cầu Rồng bị nhận nhầm.
- UI cần hướng dẫn người dùng kiểm tra khi không chắc chắn.

**question:** Nếu mô hình và Google trả địa danh khác nhau thì sao?

**answer:** Em giữ rõ trạng thái identified, predicted hoặc unknown và lý do, không dùng confidence để bảo đảm kết quả đúng. Model nội bộ tùy chọn có lớp bị tắt; chỉ model nhận ra thì chưa đủ để tự gắn dịch vụ. Một địa danh khác từ Google có thể phủ quyết việc xác nhận model; UI phải giữ cảnh báo và hướng dẫn người dùng kiểm tra/chụp lại. Đây là quy tắc xử lý bất định, không phải cam kết model đã đạt một tỷ lệ accuracy hay đang bật mặc định.

**pitfall:** Nói confidence cao luôn đúng hoặc mô hình đã bật mặc định.

**exercise:** Viết thông điệp UI cho ca đồng thuận, bất đồng và provider unavailable.

**Nguồn trích sẵn:**

- `87bcc2e:ai-service/ai/main.py:978` — Trạng thái dự đoán

```text
976|            row = catalog["best"]
977|            analysis = dict(exactName=row['name'], displayName=row['name'], category='place',
978|                recognitionStatus='predicted', searchQuery=None, locationHint=row['province'],
979|                description=row['description'] + ' Đây là dự đoán từ Google Vision, chưa phải xác minh tuyệt đối.',
980|                reason='Google Vision gợi ý một tên khớp địa danh trong danh mục; cần bạn xác nhận.')
981|
982|        local_used = False
983|        if local and local["accepted"]:
984|            row = LANDMARKS[local["code"]]
985|            generic = {'ha noi', 'da nang', 'sai gon', 'quan 1', 'song hong', 'song han', 'ho tay', 'nha nguyen', 'thoi ly', 'viet nam', 'quang nam', 'hue'}
986|            aliases = {normalize(row['name']), normalize(row['wikipediaTitle'])}
987|            aliases.update(normalize(a) for a in row['aliases'] if normalize(a) not in generic)
988|            aliases = {a for a in aliases if len(a.split()) >= 2}
989|            def aliases_match(label):
990|                return normalize(label) in aliases
991|            strong = [item for item in signals['landmarks'] if item['score'] >= .75]
992|            landmark_agrees = any(aliases_match(item['name']) for item in strong)
993|            ocr = ' ' + normalize(signals.get('ocr', '')) + ' '
994|            ocr_agrees = any(' ' + alias + ' ' in ocr for alias in aliases)
995|            cloud_name = analysis.get('exactName')
996|            # An unrelated strong cloud landmark or named cloud result vetoes the closed-set model.
997|            cloud_conflicts = ((cloud_name and not aliases_match(cloud_name)) or
998|                any(not aliases_match(item['name']) for item in strong))
999|            if not cloud_conflicts and (landmark_agrees or ocr_agrees):
1000|                local_used = True
1001|                analysis = dict(exactName=row['name'], displayName=row['name'], category='place',
```

- `submission-2026-11-15:docs/reports/submission/06_Bien_ban_xu_ly_cross_scope_va_chot_du_an.md:64` — Lỗi nhận nhầm và giới hạn

```text
62|### 3.3 Bằng chứng kỹ thuật dùng để quyết định
63|
64|- Báo cáo của Ngọc nêu ảnh **Cầu Rồng bị nhận nhầm thành Cầu Long Biên với điểm model cao**. Mô hình là bộ phân loại toàn ảnh với 17 lớp; ảnh ngoài lớp vẫn bị gán lớp gần nhất.
65|- Vì vậy bộ nạp của Ngọc đã có ba chốt an toàn mà bản hợp nhất giữ nguyên: chỉ 14 lớp được phép tự chấp nhận (loại Cầu Rồng, Văn Miếu, Hồ Hoàn Kiếm); kết quả chỉ có mô hình luôn là "dự đoán" và không gắn dịch vụ; một địa danh khác do Google trả về **phủ quyết** mô hình.
66|- Bản hợp nhất bổ sung chốt thứ tư: thiếu tệp mô hình thì dịch vụ chạy chỉ với Google Vision, kiểm bằng test.
67|
68|---
69|
70|## 4. Quyết định và cách thực hiện (CR-03)
71|
72|| # | Quyết định | Thực hiện | Bằng chứng |
73||---|---|---|---|
74|| D1 | v2 làm nền duy nhất (xác nhận CR-01) | Merge `origin/main` vào nhánh tích hợp để giữ lịch sử, giải 3 xung đột (compose, CI, env) theo phía v2 | PR #57, merge commit |
75|| D2 | Phần của Ngọc: lấy danh mục địa danh/tỉnh, dịch vụ cùng tỉnh, bộ nạp mô hình | `git cherry-pick -x f6071c7`, **giữ nguyên tác giả**; loại docs đề xuất, bỏ ảnh thử nghiệm | commit `feat(catalog)…` |
76|| D3 | Phần của Đức: quy tắc chặn xóa dịch vụ đã có đặt chỗ | Cài lại trên thực thể v2, test-first (5 test, đỏ trước xanh sau) | `CatalogDeleteGuardTest` |
77|| D4 | Mô hình ONNX của Đức: dùng làm tín hiệu phụ, không bật mặc định | Mô hình tải bằng script có kiểm SHA-256, không nằm trong image; cần bộ ảnh độc lập và hiệu chỉnh trước khi bật (issue P8) | `scripts/download-landmark-model.py` |
78|| D5 | Gỡ v1 khỏi cây mã nguồn | `git rm services client`; compose giữ tên dịch vụ và volume `-v2` để agent triển khai và DB sản xuất không bị ảnh hưởng | tag `v1-vite-core-final` |
79|| D6 | PR #45, #52, #53 đóng với ghi chú "thay thế bằng v2"; #56 đóng vì v1 đã gỡ | Issue #15/#17/#22 chỉ đóng sau khi tiêu chí nghiệm thu được kiểm chứng trên v2 bằng test | Mục 5 |
80|| D7 | Cổng WBS lúc bắt đầu việc: mọi việc ngoài RACI phải có issue và dòng CR trước khi làm | Ghi vào quy tắc quản trị | Mục 7 |
81|| D8 | Tỉ lệ đóng góp 34/33/33 giữ nguyên, bổ sung bảng minh bạch | Mục 5 | — |
82|
83|### 4.1 Lỗi phát hiện và sửa trong lúc hợp nhất
84|
85|Diễn tập nâng cấp trên stack cô lập (image đang chạy `sha-79ff4fd` + dữ liệu seed, sau đó image mới trên cùng DB) và các job CI đã phát hiện ba lỗi mà **bản của Ngọc chạy được trên máy phát triển nhưng sẽ hỏng khi triển khai**:
86|
87|1. Danh mục `shared/` nằm ngoài build context của hai image: cả backend lẫn AI service sẽ không khởi động. Sửa: build từ thư mục gốc, smoke test thêm kiểm tra "Chùa Cầu → Đà Nẵng, cùng tỉnh".
```

### ngoc-catalog — Danh mục tỉnh: không suy đoán địa lý


**owner:** ngoc

**category:** Danh mục và địa lý

**wbs:**

- 1.4.1
- 1.4.4

**priority:** must

**memorize:** Danh mục gắn địa danh với tỉnh; dịch vụ cùng tỉnh là lọc theo quan hệ dữ liệu, không phải tìm gần nhất. Địa chỉ không phân loại được thì không đoán.

**explain:**

- Alias tỉnh lịch sử được ánh xạ có chủ đích.
- Tỉnh là dữ liệu danh mục tường minh.
- Địa chỉ mơ hồ không cho phép suy ra dịch vụ.

**question:** Vì sao không gọi bộ lọc tỉnh là tìm dịch vụ gần nhất?

**answer:** Dữ liệu chia sẻ gắn tỉnh cho địa danh và có alias tên tỉnh cũ. Luồng khám phá lọc dịch vụ cùng tỉnh. Đây là lọc theo quan hệ danh mục, không phải phép tính tọa độ hay khoảng cách; địa chỉ mơ hồ thì không được tự đoán tỉnh.

**pitfall:** Khẳng định có tìm địa lý gần nhất khi không có bằng chứng tọa độ/khoảng cách.

**exercise:** Kiểm tra ca có tỉnh, alias và địa chỉ không rõ; ghi kết quả kỳ vọng.

**Nguồn trích sẵn:**

- `87bcc2e:apps/mobile/src/services/provinces.ts:1` — Alias tỉnh và quy tắc khớp

```text
1|// Resolution 202/2025/QH15: current province names and the former provinces merged into them.
2|// Only exact comma-delimited location components are mapped; unknown addresses remain unclassified.
3|export const provinces: Record<string, string[]> = {
4|  "An Giang": ["An Giang", "Kiên Giang"],
5|  "Bắc Ninh": ["Bắc Ninh", "Bắc Giang"],
6|  "Cà Mau": ["Cà Mau", "Bạc Liêu"],
7|  "Cao Bằng": ["Cao Bằng"],
8|  "Cần Thơ": ["Cần Thơ", "Sóc Trăng", "Hậu Giang"],
9|  "Đà Nẵng": ["Đà Nẵng", "Quảng Nam"],
10|  "Đắk Lắk": ["Đắk Lắk", "Phú Yên"],
11|  "Điện Biên": ["Điện Biên"],
12|  "Đồng Nai": ["Đồng Nai", "Bình Phước"],
13|  "Đồng Tháp": ["Đồng Tháp", "Tiền Giang"],
14|  "Gia Lai": ["Gia Lai", "Bình Định"],
15|  "Hà Nội": ["Hà Nội"],
16|  "Hà Tĩnh": ["Hà Tĩnh"],
17|  "Hải Phòng": ["Hải Phòng", "Hải Dương"],
18|  "Hồ Chí Minh": [
19|    "Hồ Chí Minh",
20|    "TP Hồ Chí Minh",
21|    "TP. Hồ Chí Minh",
22|    "TP.HCM",
23|    "Bà Rịa - Vũng Tàu",
24|    "Bình Dương",
```

- `87bcc2e:shared/landmarks.json:8` — Trường province

```text
6|      "code": "cau_long_bien",
7|      "name": "Cầu Long Biên",
8|      "province": "Hà Nội",
9|      "latitude": 21.0435,
10|      "longitude": 105.8573,
11|      "description": "Cây cầu thép lịch sử bắc qua sông Hồng tại Hà Nội, chứng nhân lịch sử kiên cường.",
12|      "aliases": [
13|        "Cầu Long Biên",
14|        "cầu long biên",
15|        "sông hồng",
16|        "long bien bridge",
17|        "hà nội"
18|      ],
19|      "localModelEnabled": true,
20|      "wikipediaTitle": "Cầu Long Biên",
21|      "sourceUrl": "https://vi.wikipedia.org/wiki/Cầu_Long_Biên",
22|      "webNames": [
23|        "Long Bien Bridge",
24|        "Cầu Long Biên"
25|      ]
26|    },
27|    {
28|      "code": "cau_rong",
29|      "name": "Cầu Rồng",
30|      "province": "Đà Nẵng",
31|      "latitude": 16.0611,
```

### ngoc-booking — Chuyến đi của tôi và quyền sở hữu đơn


**owner:** ngoc

**category:** Chuyến đi của tôi

**wbs:**

- 1.5.2

**priority:** must

**memorize:** ID trên URL không chứng minh quyền sở hữu. Backend phải cưỡng chế quyền xem/hủy đơn cho đúng actor.

**explain:**

- Route nhận id để định vị booking.
- Client không thể là hàng rào bảo mật duy nhất.
- Test cần kiểm tra user A không truy cập đơn user B.

**question:** Đổi id trên URL sang đơn người khác thì phải xảy ra gì?

**answer:** Client tải danh sách booking theo phiên và route dùng id để chọn đối tượng. Nhưng không thể tin id từ URL: server phải lọc theo actor hoặc từ chối nếu không sở hữu đơn. Tôi chứng minh bằng test âm tính truy cập chéo; UI chỉ báo thành công theo kết quả API.

**pitfall:** Chỉ ẩn id hoặc nút ở frontend.

**exercise:** Kịch bản hai tài khoản: A đọc/hủy booking của B phải bị API từ chối.

**Nguồn trích sẵn:**

- `87bcc2e:apps/mobile/src/app/bookings/[id]/index.tsx:26` — Route chi tiết booking

```text
24|  details: unknown;
25|}
26|export default function BookingDetail() {
27|  const { id } = useLocalSearchParams<{ id: string }>();
28|  const { user } = useAuth();
29|  const bookings = useResource<Booking[]>(user ? "/booking/bookings" : null);
30|  const history = useResource<History[]>(
31|    user ? `/booking/bookings/${encodeURIComponent(id)}/history` : null,
32|  );
33|  const booking = bookings.data?.find((item) => item.id === id);
34|  const action = useAction();
35|  const [confirm, setConfirm] = useState(false);
36|  const [refund, setRefund] = useState<{ refund: number; fee: number } | null>(
37|    null,
38|  );
39|  const key = useRef<string | null>(null);
40|  return (
41|    <Screen title="Chi tiết đặt chỗ" protected>
42|      <ErrorText message={bookings.error || history.error || action.error} />
43|      {booking && (
44|        <Card>
45|          <Text style={ui.heading}>
46|            {booking.itinerary.name} · {booking.status}
47|          </Text>
48|          <Text style={ui.text}>
49|            {booking.id} · {serviceTime(booking.itinerary.start)} →{" "}
```

- `submission-2026-11-15:docs/reports/submission/02_WBS_and_WBS_Dictionary.md:112` — Tiêu chí ownership

```text
110||---|---|---|---|---|---|---|
111|| 1.5.1 | Đặt tour/khách sạn, thanh toán mô phỏng, máy trạng thái đơn | Đức | 2 tuần (S4) | Test chuyển trạng thái đơn xanh; thanh toán gắn nhãn SIMULATED | #12, PR #39 | Hoàn thành 04/11 |
112|| 1.5.2 | Trang "Chuyến đi của tôi": lịch sử và hủy đặt chỗ | Ngọc | 1 tuần (S5) | Người dùng xem và hủy được đơn của mình, không thấy đơn người khác | #13, PR #43 | Hoàn thành 09/11 |
113|
114|## 3.6. Nhánh 1.6 — Cộng đồng
115|
116|| Mã | Gói công việc / Sản phẩm bàn giao | Phụ trách | Thời lượng | Tiêu chí nghiệm thu | Bằng chứng | Trạng thái |
117||---|---|---|---|---|---|---|
118|| 1.6.1 | Đánh giá 1–5 sao, điểm trung bình tự cập nhật | Đức | 1 tuần (S4) | Điểm trung bình tính lại đúng khi có đánh giá mới | #14, PR #36 | Hoàn thành 04/11 |
119|| 1.6.2 | Bảng tin bài viết có kiểm duyệt, thích, bình luận, chia sẻ | Ngọc (v2), Thuận (hardening) | 2 tuần (S5) | Bài chưa duyệt không lộ cho người khác; một người chỉ thích một lần | #15, PR #55 (v2) | Hoàn thành 15/11 trên v2 (`PostAccessPolicyIntegrationTest`, `PostLikeUniquenessTest`) |
120|| 1.6.3 | Nhắn tin thời gian thực qua WebSocket/STOMP | Đức | 2 tuần (S4) | Hai người dùng nhắn và nhận tin trong < 1 giây | #16, PR #41 | Hoàn thành 04/11 |
121|
122|## 3.7. Nhánh 1.7 — Quản trị hệ thống
123|
124|| Mã | Gói công việc / Sản phẩm bàn giao | Phụ trách | Thời lượng | Tiêu chí nghiệm thu | Bằng chứng | Trạng thái |
125||---|---|---|---|---|---|---|
126|| 1.7.1 | Bảng điều khiển thống kê doanh thu, đơn, người dùng | Ngọc (v2), Thuận (hardening) | 1 tuần (S5) | Số liệu tính từ CSDL, đúng theo tháng và múi giờ Việt Nam | #17, PR #55 (v2) | Hoàn thành 15/11 trên v2 (`AnalyticsAggregationIntegrationTest`) |
127|| 1.7.2 | Quản lý danh mục địa danh (CRUD) và dữ liệu mẫu | Đức | 1 tuần (S3) | CRUD + test xanh | #18, PR #32 | Hoàn thành 11/10 |
128|| 1.7.3 | Quản lý dịch vụ đối tác: tour và khách sạn | Đức | 1 tuần (S5) | Quản trị viên thêm/sửa/ẩn dịch vụ được; dịch vụ đã có đặt chỗ không thể bị xóa (409) | #19, PR #54, `CatalogDeleteGuardTest` | Hoàn thành 09/11 (v1); quy tắc chặn xóa cài lại trên v2 ngày 15/11 |
129|| 1.7.4 | Quản trị tài khoản & phân quyền | Đức | 1 tuần (S4) | Người dùng thường gọi API quản trị nhận 403 | #20, PR #37 | Hoàn thành 04/11 |
130|| 1.7.5 | Quản lý đơn đặt chỗ & đối soát giao dịch | Đức | 1 tuần (S4) | Đối soát khớp giữa đơn và giao dịch | #21, PR #40 | Hoàn thành 04/11 |
131|| 1.7.6 | Kiểm duyệt nội dung, cấu hình hệ thống, chế độ bảo trì | Ngọc (v2), Thuận (hardening) | 1 tuần (S5) | Chỉ quản trị viên sửa cấu hình; bảo trì chặn đặt chỗ mới nhưng không chặn đăng nhập | #22, PR #55 (v2) | Hoàn thành 15/11 trên v2 (`SystemSettingsIntegrationTest`, `MaintenancePolicyIntegrationTest`) |
132|
133|## 3.8. Nhánh 1.8 — Kiểm thử, Đóng gói & Triển khai
134|
135|| Mã | Gói công việc / Sản phẩm bàn giao | Phụ trách | Thời lượng | Tiêu chí nghiệm thu | Bằng chứng | Trạng thái |
```

### ngoc-feed — Bảng tin: kiểm duyệt và thích trùng


**owner:** ngoc

**category:** Cộng đồng

**wbs:**

- 1.6.2

**priority:** must

**memorize:** Bài chưa duyệt không lộ cho người khác và mỗi người chỉ thích một lần; kiểm soát cốt lõi nằm ở server/database.

**explain:**

- Feed UI tải bài và gửi thao tác tương tác.
- Khóa nút ở client không chống request giả/lặp.
- Nghiệm thu cần policy và uniqueness tests.

**question:** Làm sao chống người dùng gửi request thích trùng trực tiếp?

**answer:** Giao diện có thể khóa nút trong lúc gửi nhưng đó chỉ là UX. Server phải lọc bài theo trạng thái kiểm duyệt và database/API bảo đảm uniqueness người dùng-bài viết. Test xác nhận bài chờ duyệt không lộ và thao tác thích trùng bị xử lý đúng.

**pitfall:** Chỉ chống double-click bằng state client.

**exercise:** Đọc policy/like tests và nêu điều kiện, kết quả mong đợi.

**Nguồn trích sẵn:**

- `87bcc2e:apps/mobile/src/app/feed.tsx:1` — Màn hình feed

```text
1|import { useRealtime } from "@/hooks/use-realtime";
2|import { Image } from "expo-image";
3|import { Ionicons } from "@expo/vector-icons";
4|import * as ImagePicker from "expo-image-picker";
5|import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
6|import { useLocalSearchParams } from "expo-router";
7|import { useState } from "react";
8|import { Pressable, StyleSheet, Text, View } from "react-native";
9|import {
10|  Action,
11|  Card,
12|  ErrorText,
13|  Field,
14|  Nav,
15|  Screen,
16|  ui,
17|  useAction,
18|} from "@/components/ui";
19|import { useAuth } from "@/context/auth";
20|import { useResource } from "@/hooks/use-resource";
21|import { api } from "@/services/api";
22|import type { Post, User } from "@/services/types";
23|function PostCard({
24|  post,
```

- `submission-2026-11-15:docs/reports/submission/02_WBS_and_WBS_Dictionary.md:119` — Tiêu chí bảng tin

```text
117||---|---|---|---|---|---|---|
118|| 1.6.1 | Đánh giá 1–5 sao, điểm trung bình tự cập nhật | Đức | 1 tuần (S4) | Điểm trung bình tính lại đúng khi có đánh giá mới | #14, PR #36 | Hoàn thành 04/11 |
119|| 1.6.2 | Bảng tin bài viết có kiểm duyệt, thích, bình luận, chia sẻ | Ngọc (v2), Thuận (hardening) | 2 tuần (S5) | Bài chưa duyệt không lộ cho người khác; một người chỉ thích một lần | #15, PR #55 (v2) | Hoàn thành 15/11 trên v2 (`PostAccessPolicyIntegrationTest`, `PostLikeUniquenessTest`) |
120|| 1.6.3 | Nhắn tin thời gian thực qua WebSocket/STOMP | Đức | 2 tuần (S4) | Hai người dùng nhắn và nhận tin trong < 1 giây | #16, PR #41 | Hoàn thành 04/11 |
121|
122|## 3.7. Nhánh 1.7 — Quản trị hệ thống
123|
124|| Mã | Gói công việc / Sản phẩm bàn giao | Phụ trách | Thời lượng | Tiêu chí nghiệm thu | Bằng chứng | Trạng thái |
125||---|---|---|---|---|---|---|
126|| 1.7.1 | Bảng điều khiển thống kê doanh thu, đơn, người dùng | Ngọc (v2), Thuận (hardening) | 1 tuần (S5) | Số liệu tính từ CSDL, đúng theo tháng và múi giờ Việt Nam | #17, PR #55 (v2) | Hoàn thành 15/11 trên v2 (`AnalyticsAggregationIntegrationTest`) |
127|| 1.7.2 | Quản lý danh mục địa danh (CRUD) và dữ liệu mẫu | Đức | 1 tuần (S3) | CRUD + test xanh | #18, PR #32 | Hoàn thành 11/10 |
128|| 1.7.3 | Quản lý dịch vụ đối tác: tour và khách sạn | Đức | 1 tuần (S5) | Quản trị viên thêm/sửa/ẩn dịch vụ được; dịch vụ đã có đặt chỗ không thể bị xóa (409) | #19, PR #54, `CatalogDeleteGuardTest` | Hoàn thành 09/11 (v1); quy tắc chặn xóa cài lại trên v2 ngày 15/11 |
129|| 1.7.4 | Quản trị tài khoản & phân quyền | Đức | 1 tuần (S4) | Người dùng thường gọi API quản trị nhận 403 | #20, PR #37 | Hoàn thành 04/11 |
130|| 1.7.5 | Quản lý đơn đặt chỗ & đối soát giao dịch | Đức | 1 tuần (S4) | Đối soát khớp giữa đơn và giao dịch | #21, PR #40 | Hoàn thành 04/11 |
131|| 1.7.6 | Kiểm duyệt nội dung, cấu hình hệ thống, chế độ bảo trì | Ngọc (v2), Thuận (hardening) | 1 tuần (S5) | Chỉ quản trị viên sửa cấu hình; bảo trì chặn đặt chỗ mới nhưng không chặn đăng nhập | #22, PR #55 (v2) | Hoàn thành 15/11 trên v2 (`SystemSettingsIntegrationTest`, `MaintenancePolicyIntegrationTest`) |
132|
133|## 3.8. Nhánh 1.8 — Kiểm thử, Đóng gói & Triển khai
134|
135|| Mã | Gói công việc / Sản phẩm bàn giao | Phụ trách | Thời lượng | Tiêu chí nghiệm thu | Bằng chứng | Trạng thái |
136||---|---|---|---|---|---|---|
137|| 1.8.1 | Kiểm thử tích hợp & E2E: test backend trên PostgreSQL thật, E2E hai trình duyệt, smoke công khai | Thuận, Ngọc | 2 tuần (S5) | Test chạy trong CI; smoke công khai 15/15 | #23, #49, PR #55 | Phần lớn hoàn thành; E2E Playwright trên URL công khai còn mở |
138|| 1.8.2 | Docker Compose nhiều dịch vụ, healthcheck, CI GitHub Actions | Thuận | 2 tuần (S5) | `docker compose up` chạy được từ máy sạch; CI xanh | #24, PR #42, #57 | Hoàn thành 15/11 (compose của stack hợp nhất, CI 8 job) |
139|| 1.8.3 | Bộ dữ liệu demo: 12 địa danh, 8 tour, 8 khách sạn, tài khoản, đặt chỗ, bài viết | Thuận | 1 tuần (S5) | Chạy lại nhiều lần không nhân đôi dữ liệu | #44 | Hoàn thành 09/11 |
140|| 1.8.4 | CI hợp nhất cho stack v2 (8 job gồm xuất bản image) + quét secret | Thuận | 1 tuần (S5) | Mọi PR chạy đủ job | #46 | Hoàn thành 09/11 |
141|| 1.8.5 | CD tự động: ảnh Docker trên GHCR, agent tự triển khai, sao lưu DB, rollback; Caddy + Cloudflare Tunnel | Thuận | 1 tuần (S5) | Commit mới qua CI được tự triển khai; URL công khai HTTPS hoạt động | #47 | Hoàn thành 10/11 |
142|| 1.8.6 | Ứng dụng Android: kiểm thử thiết bị thật và APK ký | Ngọc | 1 tuần | Cài APK trên điện thoại, chạy luồng chính | #50 | Hướng mở rộng (tùy chọn, ngoài phạm vi bảo vệ) |
```

### ngoc-realtime — WebSocket là tín hiệu, API là trạng thái chuẩn


**owner:** ngoc

**category:** Đồng bộ thời gian thực

**wbs:**

- 1.6.3

**priority:** understand

**memorize:** WebSocket/STOMP báo thay đổi nhanh; polling và tải lại resource giúp phục hồi sự kiện bỏ lỡ sau reconnect.

**explain:**

- Client đăng ký topic khi có phiên.
- Reconnect không đảm bảo sự kiện không bị mất.
- API giúp UI hội tụ về trạng thái hiện tại.

**question:** Vì sao vẫn cần polling khi đã dùng WebSocket?

**answer:** WebSocket/STOMP thông báo thay đổi nhanh theo topic. Mất mạng hoặc disconnect có thể khiến client bỏ lỡ message; hook reconnect và polling resource tải lại trạng thái. Vì vậy notification là tín hiệu đồng bộ, còn API là nơi lấy dữ liệu hiện hành.

**pitfall:** Nói WebSocket bảo đảm mọi message luôn được giao đúng một lần.

**exercise:** Mô phỏng mất kết nối rồi mô tả cách UI lấy lại trạng thái.

**Nguồn trích sẵn:**

- `87bcc2e:apps/mobile/src/hooks/use-realtime.ts:7` — Polling phục hồi events

```text
5|import { apiBaseUrl, sessionToken } from "@/services/api";
6|
7|/** Polling in the resource hook also recovers missed events after reconnect. */
8|export function useRealtime(refresh: () => void, sharedTopic?: string) {
9|  const { user } = useAuth();
10|  const latest = useRef(refresh);
11|  useEffect(() => {
12|    latest.current = refresh;
13|  }, [refresh]);
14|  useFocusEffect(
15|    useCallback(() => {
16|      const token = sessionToken();
17|      if (!user || !token) return;
18|      const client = new Client({
19|        brokerURL: apiBaseUrl()
20|          .replace(/^http/, "ws")
21|          .replace(/\/api$/, "/ws-native"),
22|        connectHeaders: { Authorization: `Bearer ${token}` },
23|        reconnectDelay: 3000,
24|        onConnect: () => {
25|          for (const channel of ["messages", "notifications", "chat-unread"]) {
26|            client.subscribe(`/topic/${channel}/${user.id}`, () =>
27|              latest.current(),
28|            );
29|          }
30|          if (user.role === "ADMIN") client.subscribe("/topic/admin-notifications", () => latest.current());
```

- `87bcc2e:apps/mobile/src/hooks/use-realtime.ts:14` — Kết nối theo focus

```text
12|    latest.current = refresh;
13|  }, [refresh]);
14|  useFocusEffect(
15|    useCallback(() => {
16|      const token = sessionToken();
17|      if (!user || !token) return;
18|      const client = new Client({
19|        brokerURL: apiBaseUrl()
20|          .replace(/^http/, "ws")
21|          .replace(/\/api$/, "/ws-native"),
22|        connectHeaders: { Authorization: `Bearer ${token}` },
23|        reconnectDelay: 3000,
24|        onConnect: () => {
25|          for (const channel of ["messages", "notifications", "chat-unread"]) {
26|            client.subscribe(`/topic/${channel}/${user.id}`, () =>
27|              latest.current(),
28|            );
29|          }
30|          if (user.role === "ADMIN") client.subscribe("/topic/admin-notifications", () => latest.current());
31|          if (sharedTopic) client.subscribe(sharedTopic, () => latest.current());
32|          latest.current();
33|        },
34|      });
35|      client.activate();
36|      return () => {
37|        void client.deactivate();
```

### ngoc-analytics — Dashboard và múi giờ


**owner:** ngoc

**category:** Quản trị

**wbs:**

- 1.7.1

**priority:** must

**memorize:** Dashboard lấy thống kê backend; quy tắc gom tháng và múi giờ phải nhất quán. Không cộng một phần dữ liệu client rồi gọi là số toàn hệ thống.

**explain:**

- Admin UI tải resource /admin/stats.
- Mốc ngày/tháng cần thống nhất server và database.
- Phải kiểm thử timestamp sát ranh UTC và giờ Việt Nam.

**question:** Đơn sát nửa đêm UTC cần xác minh gì trong thống kê tháng?

**answer:** Dashboard lấy resource thống kê từ backend; frontend trình bày chứ không thay phép tổng hợp chuẩn. Cần xác định timezone gom ngày/tháng và kiểm thử ca biên gần nửa đêm UTC so với giờ Việt Nam. Không thể kết luận chuyển đổi ở giao diện là đủ nếu phép tính server sai.

**pitfall:** Cộng dữ liệu đang tải ở client rồi gọi là doanh thu toàn hệ thống.

**exercise:** Tạo test ngày cuối tháng có timestamp sát ranh UTC/Vietnamese time.

**Nguồn trích sẵn:**

- `87bcc2e:apps/mobile/src/app/admin.tsx:27` — Stats API

```text
25|  ["settings", "Hệ thống"],
26|] as const;
27|function Stats() {
28|  const resource = useResource<Record<string, number>>("/admin/stats");
29|  return (
30|    <>
31|      <ErrorText message={resource.error} />
32|      {resource.data && (
33|        <Card>
34|          {Object.entries(resource.data).map(([key, value]) => (
35|            <Text key={key} style={ui.text}>
36|              {key} · {value}
37|            </Text>
38|          ))}
39|        </Card>
40|      )}
41|    </>
42|  );
43|}
44|export default function Admin() {
45|  const { user, loading } = useAuth();
46|  const [section, setSection] = useState<string>("stats");
47|  const access = adminAccess({ user, loading });
48|  return (
49|    <Screen title="Quản trị TravelAI" protected>
50|      {access === "loading" ? (
```

- `submission-2026-11-15:docs/reports/submission/02_WBS_and_WBS_Dictionary.md:126` — Tiêu chí timezone

```text
124|| Mã | Gói công việc / Sản phẩm bàn giao | Phụ trách | Thời lượng | Tiêu chí nghiệm thu | Bằng chứng | Trạng thái |
125||---|---|---|---|---|---|---|
126|| 1.7.1 | Bảng điều khiển thống kê doanh thu, đơn, người dùng | Ngọc (v2), Thuận (hardening) | 1 tuần (S5) | Số liệu tính từ CSDL, đúng theo tháng và múi giờ Việt Nam | #17, PR #55 (v2) | Hoàn thành 15/11 trên v2 (`AnalyticsAggregationIntegrationTest`) |
127|| 1.7.2 | Quản lý danh mục địa danh (CRUD) và dữ liệu mẫu | Đức | 1 tuần (S3) | CRUD + test xanh | #18, PR #32 | Hoàn thành 11/10 |
128|| 1.7.3 | Quản lý dịch vụ đối tác: tour và khách sạn | Đức | 1 tuần (S5) | Quản trị viên thêm/sửa/ẩn dịch vụ được; dịch vụ đã có đặt chỗ không thể bị xóa (409) | #19, PR #54, `CatalogDeleteGuardTest` | Hoàn thành 09/11 (v1); quy tắc chặn xóa cài lại trên v2 ngày 15/11 |
129|| 1.7.4 | Quản trị tài khoản & phân quyền | Đức | 1 tuần (S4) | Người dùng thường gọi API quản trị nhận 403 | #20, PR #37 | Hoàn thành 04/11 |
130|| 1.7.5 | Quản lý đơn đặt chỗ & đối soát giao dịch | Đức | 1 tuần (S4) | Đối soát khớp giữa đơn và giao dịch | #21, PR #40 | Hoàn thành 04/11 |
131|| 1.7.6 | Kiểm duyệt nội dung, cấu hình hệ thống, chế độ bảo trì | Ngọc (v2), Thuận (hardening) | 1 tuần (S5) | Chỉ quản trị viên sửa cấu hình; bảo trì chặn đặt chỗ mới nhưng không chặn đăng nhập | #22, PR #55 (v2) | Hoàn thành 15/11 trên v2 (`SystemSettingsIntegrationTest`, `MaintenancePolicyIntegrationTest`) |
132|
133|## 3.8. Nhánh 1.8 — Kiểm thử, Đóng gói & Triển khai
134|
135|| Mã | Gói công việc / Sản phẩm bàn giao | Phụ trách | Thời lượng | Tiêu chí nghiệm thu | Bằng chứng | Trạng thái |
136||---|---|---|---|---|---|---|
137|| 1.8.1 | Kiểm thử tích hợp & E2E: test backend trên PostgreSQL thật, E2E hai trình duyệt, smoke công khai | Thuận, Ngọc | 2 tuần (S5) | Test chạy trong CI; smoke công khai 15/15 | #23, #49, PR #55 | Phần lớn hoàn thành; E2E Playwright trên URL công khai còn mở |
138|| 1.8.2 | Docker Compose nhiều dịch vụ, healthcheck, CI GitHub Actions | Thuận | 2 tuần (S5) | `docker compose up` chạy được từ máy sạch; CI xanh | #24, PR #42, #57 | Hoàn thành 15/11 (compose của stack hợp nhất, CI 8 job) |
139|| 1.8.3 | Bộ dữ liệu demo: 12 địa danh, 8 tour, 8 khách sạn, tài khoản, đặt chỗ, bài viết | Thuận | 1 tuần (S5) | Chạy lại nhiều lần không nhân đôi dữ liệu | #44 | Hoàn thành 09/11 |
140|| 1.8.4 | CI hợp nhất cho stack v2 (8 job gồm xuất bản image) + quét secret | Thuận | 1 tuần (S5) | Mọi PR chạy đủ job | #46 | Hoàn thành 09/11 |
141|| 1.8.5 | CD tự động: ảnh Docker trên GHCR, agent tự triển khai, sao lưu DB, rollback; Caddy + Cloudflare Tunnel | Thuận | 1 tuần (S5) | Commit mới qua CI được tự triển khai; URL công khai HTTPS hoạt động | #47 | Hoàn thành 10/11 |
142|| 1.8.6 | Ứng dụng Android: kiểm thử thiết bị thật và APK ký | Ngọc | 1 tuần | Cài APK trên điện thoại, chạy luồng chính | #50 | Hướng mở rộng (tùy chọn, ngoài phạm vi bảo vệ) |
143|| 1.8.7 | Hợp nhất mã nguồn thành một `main`: merge giữ lịch sử, cherry-pick giữ tác giả, gỡ stack v1 (còn ở tag), sửa build context, `.dockerignore` đệ quy, diễn tập nâng cấp trên dữ liệu seed | Thuận | 1 tuần (S5) | CI 8 job xanh; smoke test có kiểm tra catalog; diễn tập nâng cấp không trùng dữ liệu | #48, PR #57, biên bản 06 | Hoàn thành 15/11 |
144|
145|# 4. ƯỚC LƯỢNG & VẬN TỐC THEO SPRINT
146|
147|Mỗi gói WBS được ước lượng **kích thước tương đối** khi lập kế hoạch, ghi trực tiếp vào trường *Effort* trên bảng GitHub Projects theo hai mức: **1 tuần** (24 gói) và **1–2 tuần** (8 gói). Song song, mỗi gói được phân loại **MoSCoW**: 21 gói MVP và 11 gói Non-MVP, để khi thiếu thời gian nhóm biết gói nào được cắt trước. Không gói nào được ước lượng vượt 2 tuần, đúng quy tắc kích thước gói của WBS.
148|
149|Bảng dưới đối chiếu kế hoạch trên board (gói gán vào Sprint) với thực tế (lịch sử commit trên tất cả nhánh đã đẩy lên GitHub, không tính merge commit).
```

### ngoc-maintenance — Cấu hình và chế độ bảo trì


**owner:** ngoc

**category:** Quản trị

**wbs:**

- 1.7.6

**priority:** must

**memorize:** Chỉ admin được sửa cấu hình; bảo trì chặn booking mới nhưng không khóa đăng nhập theo tiêu chí dự án.

**explain:**

- AdminSettings tải cấu hình qua API.
- Backend phải xác thực quyền sửa.
- Maintenance cần test endpoint bị chặn và được phép.

**question:** Bảo trì bật thì luồng nào phải tiếp tục hoạt động?

**answer:** Cấu hình được tải ở màn quản trị nhưng quyền sửa phải được server giới hạn cho admin. Theo tiêu chí dự án, bảo trì chặn booking mới mà vẫn cho đăng nhập, để người dùng biết tình trạng và quản trị viên xử lý. Tôi kiểm tra cả nhánh bật/tắt và không vô tình chặn đăng nhập.

**pitfall:** Tắt toàn bộ API hoặc tin client-sent settings.

**exercise:** Đọc MaintenancePolicyIntegrationTest và phân loại endpoint.

**Nguồn trích sẵn:**

- `87bcc2e:apps/mobile/src/components/admin/settings.tsx:7` — Editor cấu hình

```text
5|import { api } from "@/services/api";
6|import type { Settings } from "@/services/types";
7|export function AdminSettings() {
8|  const resource = useResource<Settings>("/admin/system-settings");
9|  return (
10|    <>
11|      <ErrorText message={resource.error} />
12|      {resource.data && (
13|        <SettingsEditor
14|          key={JSON.stringify(resource.data)}
15|          settings={resource.data}
16|          reload={resource.reload}
17|        />
18|      )}
19|    </>
20|  );
21|}
22|function SettingsEditor({
23|  settings,
24|  reload,
25|}: {
26|  settings: Settings;
27|  reload: () => void;
28|}) {
29|  const [name, setName] = useState(settings.siteName);
30|  const [email, setEmail] = useState(settings.adminEmail);
```

- `submission-2026-11-15:docs/reports/submission/02_WBS_and_WBS_Dictionary.md:131` — Tiêu chí maintenance

```text
129|| 1.7.4 | Quản trị tài khoản & phân quyền | Đức | 1 tuần (S4) | Người dùng thường gọi API quản trị nhận 403 | #20, PR #37 | Hoàn thành 04/11 |
130|| 1.7.5 | Quản lý đơn đặt chỗ & đối soát giao dịch | Đức | 1 tuần (S4) | Đối soát khớp giữa đơn và giao dịch | #21, PR #40 | Hoàn thành 04/11 |
131|| 1.7.6 | Kiểm duyệt nội dung, cấu hình hệ thống, chế độ bảo trì | Ngọc (v2), Thuận (hardening) | 1 tuần (S5) | Chỉ quản trị viên sửa cấu hình; bảo trì chặn đặt chỗ mới nhưng không chặn đăng nhập | #22, PR #55 (v2) | Hoàn thành 15/11 trên v2 (`SystemSettingsIntegrationTest`, `MaintenancePolicyIntegrationTest`) |
132|
133|## 3.8. Nhánh 1.8 — Kiểm thử, Đóng gói & Triển khai
134|
135|| Mã | Gói công việc / Sản phẩm bàn giao | Phụ trách | Thời lượng | Tiêu chí nghiệm thu | Bằng chứng | Trạng thái |
136||---|---|---|---|---|---|---|
137|| 1.8.1 | Kiểm thử tích hợp & E2E: test backend trên PostgreSQL thật, E2E hai trình duyệt, smoke công khai | Thuận, Ngọc | 2 tuần (S5) | Test chạy trong CI; smoke công khai 15/15 | #23, #49, PR #55 | Phần lớn hoàn thành; E2E Playwright trên URL công khai còn mở |
138|| 1.8.2 | Docker Compose nhiều dịch vụ, healthcheck, CI GitHub Actions | Thuận | 2 tuần (S5) | `docker compose up` chạy được từ máy sạch; CI xanh | #24, PR #42, #57 | Hoàn thành 15/11 (compose của stack hợp nhất, CI 8 job) |
139|| 1.8.3 | Bộ dữ liệu demo: 12 địa danh, 8 tour, 8 khách sạn, tài khoản, đặt chỗ, bài viết | Thuận | 1 tuần (S5) | Chạy lại nhiều lần không nhân đôi dữ liệu | #44 | Hoàn thành 09/11 |
140|| 1.8.4 | CI hợp nhất cho stack v2 (8 job gồm xuất bản image) + quét secret | Thuận | 1 tuần (S5) | Mọi PR chạy đủ job | #46 | Hoàn thành 09/11 |
141|| 1.8.5 | CD tự động: ảnh Docker trên GHCR, agent tự triển khai, sao lưu DB, rollback; Caddy + Cloudflare Tunnel | Thuận | 1 tuần (S5) | Commit mới qua CI được tự triển khai; URL công khai HTTPS hoạt động | #47 | Hoàn thành 10/11 |
142|| 1.8.6 | Ứng dụng Android: kiểm thử thiết bị thật và APK ký | Ngọc | 1 tuần | Cài APK trên điện thoại, chạy luồng chính | #50 | Hướng mở rộng (tùy chọn, ngoài phạm vi bảo vệ) |
143|| 1.8.7 | Hợp nhất mã nguồn thành một `main`: merge giữ lịch sử, cherry-pick giữ tác giả, gỡ stack v1 (còn ở tag), sửa build context, `.dockerignore` đệ quy, diễn tập nâng cấp trên dữ liệu seed | Thuận | 1 tuần (S5) | CI 8 job xanh; smoke test có kiểm tra catalog; diễn tập nâng cấp không trùng dữ liệu | #48, PR #57, biên bản 06 | Hoàn thành 15/11 |
144|
145|# 4. ƯỚC LƯỢNG & VẬN TỐC THEO SPRINT
146|
147|Mỗi gói WBS được ước lượng **kích thước tương đối** khi lập kế hoạch, ghi trực tiếp vào trường *Effort* trên bảng GitHub Projects theo hai mức: **1 tuần** (24 gói) và **1–2 tuần** (8 gói). Song song, mỗi gói được phân loại **MoSCoW**: 21 gói MVP và 11 gói Non-MVP, để khi thiếu thời gian nhóm biết gói nào được cắt trước. Không gói nào được ước lượng vượt 2 tuần, đúng quy tắc kích thước gói của WBS.
148|
149|Bảng dưới đối chiếu kế hoạch trên board (gói gán vào Sprint) với thực tế (lịch sử commit trên tất cả nhánh đã đẩy lên GitHub, không tính merge commit).
150|
151|| Sprint | Thời gian | Gói lên kế hoạch (board) | Gói hoàn thành thực tế | Commit (Thuận / Đức / Ngọc) | Ghi chú |
152||---|---|---|---|---|---|
153|| S1 | 07/09 – 20/09 | 5 | — (tài liệu đang review) | 5 (3 / 2 / 0) | Khởi động: quy tắc quản trị, SRS, kiến trúc |
154|| S2 | 21/09 – 04/10 | 2 | 1.1.1 – 1.1.3, 1.2.1, 1.2.2, 1.3.1, 1.3.2 | 24 (18 / 2 / 4) | Tài liệu S1 và AI về đích cùng lúc |
```

### ngoc-crypto — Giới hạn tuyên bố mã hóa tin nhắn


**owner:** ngoc

**category:** Phiên và bảo mật

**wbs:**

- 1.6.3

**priority:** must

**memorize:** Mã hóa khi lưu không tự đồng nghĩa mã hóa đầu-cuối. Chỉ mô tả chính xác cơ chế và giới hạn đã kiểm chứng.

**explain:**

- At-rest bảo vệ dữ liệu lưu trữ theo threat model.
- E2EE cần khóa/giải mã ở thiết bị đầu cuối.
- Phải xác minh key lifecycle và plaintext exposure.

**question:** Mã hóa khi lưu khác E2EE thế nào?

**answer:** Mã hóa khi lưu bảo vệ dữ liệu ở tầng lưu trữ nhưng không tự chứng minh server không thể đọc nội dung. E2EE đòi hỏi chỉ thiết bị gửi/nhận có khả năng giải mã. Khi bảo vệ, tôi nêu đúng cơ chế và giới hạn đã kiểm chứng, không dùng hai thuật ngữ thay thế nhau.

**pitfall:** Gọi E2EE chỉ vì server có gọi hàm mã hóa.

**exercise:** Đọc test mật mã, mô tả key lifecycle và nơi plaintext có thể xuất hiện.

**Nguồn trích sẵn:**

- `87bcc2e:backend/src/test/java/com/travelai/backend/security/MessageCryptographyTest.java:1` — Test mật mã

```text
1|package com.travelai.backend.security;
2|
3|import org.junit.jupiter.api.Test;
4|import java.util.Base64;
5|import static org.junit.jupiter.api.Assertions.*;
6|
7|class MessageCryptographyTest {
8|    private final MessageCryptography cipher = new MessageCryptography(new byte[32]);
9|
10|    @Test void encryptsWithRandomNoncesAndDecryptsVietnameseText() {
11|        String first = cipher.encrypt("Tin nhắn thử nghiệm", 1L, 2L);
12|        String second = cipher.encrypt("Tin nhắn thử nghiệm", 1L, 2L);
13|        assertNotEquals(first, second);
14|        assertNotEquals("Tin nhắn thử nghiệm", first);
15|        assertEquals("Tin nhắn thử nghiệm", cipher.decrypt(first, 1L, 2L));
16|    }
17|    @Test void rejectsTamperingAndChangingParticipants() {
18|        String encrypted = cipher.encrypt("Synthetic", 1L, 2L);
19|        byte[] modified = Base64.getDecoder().decode(encrypted);
20|        modified[modified.length - 1] ^= 1;
21|        assertThrows(IllegalStateException.class, () -> cipher.decrypt(Base64.getEncoder().encodeToString(modified), 1L, 2L));
22|        assertThrows(IllegalStateException.class, () -> cipher.decrypt(encrypted, 1L, 3L));
23|    }
24|    @Test void validatesKeyLength() {
```

- `submission-2026-11-15:docs/reports/submission/06_Bien_ban_xu_ly_cross_scope_va_chot_du_an.md:112` — Mô tả phạm vi v2

```text
110|| **Trần Minh Thuận** | Điều lệ, WBS, Risk Register, báo cáo; kiến trúc và CSDL (1.1.1–1.1.3); tiền xử lý ảnh và nhận diện Google Vision + Wikipedia (1.3.1, 1.3.2); Docker, CI 8 job, CD pull-based có backup và rollback, triển khai công khai, seed dữ liệu (1.8.2–1.8.5); hardening bảo mật; nhập v2 (CR-01) và hợp nhất (CR-03, 1.8.7) | Hạ tầng, CI/CD, bản chạy công khai, luồng nhận diện, toàn bộ hồ sơ quản trị |
111|| **Hoàng Văn Đức** | 10 gói backend v1 (xác thực, danh mục, đặt chỗ, đánh giá, chat, quản trị; PR #29, #32, #35–#41, #54); dataset 17 địa danh, huấn luyện EfficientNetV2-S, xuất ONNX (commit `2425d01`); quy tắc chặn xóa dịch vụ đã có đặt chỗ (gói 1.7.3) | Mô hình nhận diện nội bộ (1.3.4); quy tắc toàn vẹn dữ liệu của danh mục (1.7.3); các thiết kế nghiệp vụ v1 được giữ làm tham chiếu ở tag `v1-vite-core-final` |
112|| **Lê Văn Ngọc** | Giao diện v1 (1.2.2, 1.3.3, 1.4.1, 1.5.2; PR #31, #34, #33, #43); viết lại TravelAI 2.0: ứng dụng Expo web/Android, backend 2.0 (đặt chỗ + thanh toán mô phỏng, đánh giá, bảng tin, chat mã hóa khi lưu, thống kê, cấu hình), dịch vụ AI; danh mục địa danh theo tỉnh (commit `f6071c7`); phát hiện lỗi nhận nhầm Cầu Rồng | Toàn bộ giao diện và nghiệp vụ người dùng đang chạy; danh mục tỉnh (1.4.4); bộ nạp mô hình (1.3.4) |
113|
114|**Ghi nhận trung thực.** Mã backend v1 của Đức không chạy trong bản nộp vì bản v2 của Ngọc đã thay thế chức năng tương đương; mã đó được giữ ở tag và lịch sử, và các ý tưởng đã được chuyển sang bản hợp nhất (chặn xóa, mô hình). Ngược lại, bản v2 là việc ngoài RACI của Ngọc (backend và AI) và không có issue ở thời điểm làm; việc này được hợp thức hóa bằng CR-01 và CR-03. Công sức nghiên cứu của mỗi người đều được ghi nhận trong bản nộp: không có thành phần nào bị loại vì "không đóng góp", chỉ bị thay thế vì chất lượng tích hợp.
115|
116|---
117|
118|## 6. Những gì chưa làm hoặc chưa đạt
119|
120|- Mô hình nội bộ **không bật mặc định** và chưa có độ chính xác được hiệu chỉnh; cần bộ ảnh độc lập gồm ảnh ngoài các lớp (issue P8).
121|- Thanh toán vẫn là mô phỏng.
122|- E2E Playwright trên URL công khai (#49) và APK Android kiểm trên thiết bị (#50) chưa làm; hai issue giữ mở.
123|- Chưa đạt các tiêu chuẩn mục tiêu `application/problem+json`, Bean Validation, `ddl-auto=validate`, ngân sách 5 giây cho Vision (xem Ruleset 05 mục 0).
124|- Bảng tin chưa mở cho khách chưa đăng nhập (rủi ro R14).
125|
126|---
127|
128|## 7. Trách nhiệm quy trình và bài học (PM accountability)
129|
130|- **Phát hiện chậm.** Thông báo ngày 08/11 về nhánh ONNX không dẫn đến issue hay CR nào; đến 15/11 PM mới đối chiếu. Khoảng cách 7 ngày là lỗi giám sát của PM, không riêng của thành viên.
131|- **Không có cổng đồng bộ WBS lúc khởi động việc.** Rule 06 chỉ kiểm lúc đóng thẻ.
132|- **PM tự cross-scope.** PR #55 chạm gói của Ngọc; nay áp dụng cùng một chuẩn cho mọi người (D7).
133|- **Hai ngăn xếp song song** là gốc kỹ thuật: khi chưa chốt một, mỗi người tích hợp vào ngăn xếp mình đang cầm.
134|- **Rà soát trước khi merge cứu được dự án.** Ba lỗi ở Mục 4.1 đều chỉ lộ ra khi chạy trong container hoặc trên dữ liệu thật, không lộ ra trong môi trường phát triển.
135|
```

### ngoc-testing — Tháp kiểm thử và ranh giới bằng chứng


**owner:** ngoc

**category:** Kiểm thử

**wbs:**

- 1.8.1

**priority:** must

**memorize:** Smoke công khai 15/15 không thay thế public Playwright E2E hay APK kiểm thiết bị; hai hạng mục đó còn mở.

**explain:**

- Unit test xác nhận logic nhỏ; integration kiểm phối hợp thành phần.
- E2E phụ thuộc luồng và môi trường thực tế.
- Phải nói rõ test nào đã chạy ở đâu.

**question:** Có thể khẳng định public E2E và Android đã nghiệm thu không?

**answer:** Không. Hồ sơ ghi smoke công khai 15/15, nhưng Playwright E2E trên URL công khai và APK kiểm trên thiết bị chưa làm. Tôi phân biệt test nội bộ, smoke và E2E theo môi trường; chỉ khẳng định kết quả có bằng chứng chạy thật.

**pitfall:** Đồng nhất browser cục bộ với public E2E hoặc web build với APK thiết bị.

**exercise:** Lập bảng test suite, môi trường, phạm vi và trạng thái bằng chứng.

**Nguồn trích sẵn:**

- `submission-2026-11-15:docs/reports/submission/06_Bien_ban_xu_ly_cross_scope_va_chot_du_an.md:122` — Hạng mục còn mở

```text
120|- Mô hình nội bộ **không bật mặc định** và chưa có độ chính xác được hiệu chỉnh; cần bộ ảnh độc lập gồm ảnh ngoài các lớp (issue P8).
121|- Thanh toán vẫn là mô phỏng.
122|- E2E Playwright trên URL công khai (#49) và APK Android kiểm trên thiết bị (#50) chưa làm; hai issue giữ mở.
123|- Chưa đạt các tiêu chuẩn mục tiêu `application/problem+json`, Bean Validation, `ddl-auto=validate`, ngân sách 5 giây cho Vision (xem Ruleset 05 mục 0).
124|- Bảng tin chưa mở cho khách chưa đăng nhập (rủi ro R14).
125|
126|---
127|
128|## 7. Trách nhiệm quy trình và bài học (PM accountability)
129|
130|- **Phát hiện chậm.** Thông báo ngày 08/11 về nhánh ONNX không dẫn đến issue hay CR nào; đến 15/11 PM mới đối chiếu. Khoảng cách 7 ngày là lỗi giám sát của PM, không riêng của thành viên.
131|- **Không có cổng đồng bộ WBS lúc khởi động việc.** Rule 06 chỉ kiểm lúc đóng thẻ.
132|- **PM tự cross-scope.** PR #55 chạm gói của Ngọc; nay áp dụng cùng một chuẩn cho mọi người (D7).
133|- **Hai ngăn xếp song song** là gốc kỹ thuật: khi chưa chốt một, mỗi người tích hợp vào ngăn xếp mình đang cầm.
134|- **Rà soát trước khi merge cứu được dự án.** Ba lỗi ở Mục 4.1 đều chỉ lộ ra khi chạy trong container hoặc trên dữ liệu thật, không lộ ra trong môi trường phát triển.
135|
136|---
137|
138|## 8. Phụ lục — phương pháp đối chiếu
139|
140|`gh pr`, `gh issue`, `gh run` (trạng thái, review, CI); `git log` theo tác giả trên mọi nhánh remote; `gh api` đọc commit `2425d01` (fork Đức) và `f6071c7` (repo Ngọc); đọc chuỗi trong `.pyc` bằng `strings` (không chạy, không import); `git merge-tree` thử merge; chạy lại toàn bộ bộ test trên bản hợp nhất; diễn tập nâng cấp trên stack Docker cô lập. Không có tệp PDF, ZIP, `.pyc` hay thông tin liên lạc cá nhân nào được đưa vào kho.
```

- `87bcc2e:apps/mobile/e2e/recognition-upload.browser.js:1` — Browser E2E

```text
1|// Run in the browser console on /ai-detection (or via a browser automation evaluator).
2|// Uses the real picker, manipulator and preview; never sends an image to the AI API.
3|(async () => {
4|  const waitFor = async (read, description) => {
5|    for (let attempt = 0; attempt < 200; attempt++) {
6|      const value = read();
7|      if (value) return value;
8|      await new Promise((resolve) => setTimeout(resolve, 50));
9|    }
10|    throw new Error(`Timed out: ${description}`);
11|  };
12|  const results = [];
13|  for (const [width, height, expectedWidth, expectedHeight] of [
14|    [2400, 1200, 1600, 800],
15|    [1200, 2400, 800, 1600],
16|    [2000, 2000, 1600, 1600],
17|    [1600, 800, 1600, 800],
18|    [640, 480, 640, 480],
19|  ]) {
20|    const canvas = document.createElement("canvas");
21|    canvas.width = width;
22|    canvas.height = height;
23|    const context = canvas.getContext("2d");
24|    context.fillStyle = "#2563eb";
```

### ngoc-contribution — Trình bày đóng góp và thay đổi phạm vi trung thực


**owner:** ngoc

**category:** Phạm vi đóng góp

**wbs:**

- 1.2.2
- 1.3.4
- 1.4.4
- 1.6.2
- 1.7.1
- 1.7.6

**priority:** must

**memorize:** Ngọc làm giao diện v1 và viết lại v2; cross-scope được hợp thức hóa qua CR-01/CR-03. Phân biệt phần mình làm, hardening của nhóm và việc còn mở.

**explain:**

- Tỷ lệ nhóm thống nhất theo khối lượng WBS, không theo số commit.
- Snapshot/import khiến lịch sử commit không phản ánh toàn bộ công sức.
- E2E công khai và APK thiết bị còn mở.

**question:** Mô tả đóng góp v2 thế nào để không nhận nhầm phần người khác?

**answer:** Tôi nêu mình làm giao diện v1 và viết lại TravelAI 2.0; việc đổi nền được thông qua CR-01 và hợp nhất theo CR-03. Các phần hardening/merge có đóng góp của thành viên khác cần ghi riêng. Tỷ lệ nhóm thống nhất dựa trên WBS, không phải số commit; APK và public E2E vẫn còn mở.

**pitfall:** Đếm commit để suy luận công sức hoặc nhận toàn bộ hardening là cá nhân.

**exercise:** Tập trả lời 60 giây: phạm vi mình làm, change control, phần nhóm, phần chưa hoàn thành.

**Nguồn trích sẵn:**

- `submission-2026-11-15:docs/reports/submission/06_Bien_ban_xu_ly_cross_scope_va_chot_du_an.md:106` — Phân bổ đóng góp

```text
104|## 5. Danh mục công việc và đóng góp của từng thành viên
105|
106|Tỉ lệ **34 / 33 / 33** đã được cả nhóm đồng thuận dựa trên khối lượng gói WBS. Bảng dưới liệt kê sản phẩm bàn giao có thật của từng người và vị trí của nó trong bản nộp. Số commit chỉ là chỉ báo phụ vì bản v2 của Ngọc được phát triển ở repo riêng và nhập bằng một commit.
107|
108|| Thành viên | Sản phẩm bàn giao có bằng chứng | Có trong bản nộp ở đâu |
109||---|---|---|
110|| **Trần Minh Thuận** | Điều lệ, WBS, Risk Register, báo cáo; kiến trúc và CSDL (1.1.1–1.1.3); tiền xử lý ảnh và nhận diện Google Vision + Wikipedia (1.3.1, 1.3.2); Docker, CI 8 job, CD pull-based có backup và rollback, triển khai công khai, seed dữ liệu (1.8.2–1.8.5); hardening bảo mật; nhập v2 (CR-01) và hợp nhất (CR-03, 1.8.7) | Hạ tầng, CI/CD, bản chạy công khai, luồng nhận diện, toàn bộ hồ sơ quản trị |
111|| **Hoàng Văn Đức** | 10 gói backend v1 (xác thực, danh mục, đặt chỗ, đánh giá, chat, quản trị; PR #29, #32, #35–#41, #54); dataset 17 địa danh, huấn luyện EfficientNetV2-S, xuất ONNX (commit `2425d01`); quy tắc chặn xóa dịch vụ đã có đặt chỗ (gói 1.7.3) | Mô hình nhận diện nội bộ (1.3.4); quy tắc toàn vẹn dữ liệu của danh mục (1.7.3); các thiết kế nghiệp vụ v1 được giữ làm tham chiếu ở tag `v1-vite-core-final` |
112|| **Lê Văn Ngọc** | Giao diện v1 (1.2.2, 1.3.3, 1.4.1, 1.5.2; PR #31, #34, #33, #43); viết lại TravelAI 2.0: ứng dụng Expo web/Android, backend 2.0 (đặt chỗ + thanh toán mô phỏng, đánh giá, bảng tin, chat mã hóa khi lưu, thống kê, cấu hình), dịch vụ AI; danh mục địa danh theo tỉnh (commit `f6071c7`); phát hiện lỗi nhận nhầm Cầu Rồng | Toàn bộ giao diện và nghiệp vụ người dùng đang chạy; danh mục tỉnh (1.4.4); bộ nạp mô hình (1.3.4) |
113|
114|**Ghi nhận trung thực.** Mã backend v1 của Đức không chạy trong bản nộp vì bản v2 của Ngọc đã thay thế chức năng tương đương; mã đó được giữ ở tag và lịch sử, và các ý tưởng đã được chuyển sang bản hợp nhất (chặn xóa, mô hình). Ngược lại, bản v2 là việc ngoài RACI của Ngọc (backend và AI) và không có issue ở thời điểm làm; việc này được hợp thức hóa bằng CR-01 và CR-03. Công sức nghiên cứu của mỗi người đều được ghi nhận trong bản nộp: không có thành phần nào bị loại vì "không đóng góp", chỉ bị thay thế vì chất lượng tích hợp.
115|
116|---
117|
118|## 6. Những gì chưa làm hoặc chưa đạt
119|
120|- Mô hình nội bộ **không bật mặc định** và chưa có độ chính xác được hiệu chỉnh; cần bộ ảnh độc lập gồm ảnh ngoài các lớp (issue P8).
121|- Thanh toán vẫn là mô phỏng.
122|- E2E Playwright trên URL công khai (#49) và APK Android kiểm trên thiết bị (#50) chưa làm; hai issue giữ mở.
123|- Chưa đạt các tiêu chuẩn mục tiêu `application/problem+json`, Bean Validation, `ddl-auto=validate`, ngân sách 5 giây cho Vision (xem Ruleset 05 mục 0).
124|- Bảng tin chưa mở cho khách chưa đăng nhập (rủi ro R14).
125|
126|---
127|
128|## 7. Trách nhiệm quy trình và bài học (PM accountability)
129|
```

- `submission-2026-11-15:docs/reports/submission/06_Bien_ban_xu_ly_cross_scope_va_chot_du_an.md:114` — Ghi nhận cross-scope

```text
112|| **Lê Văn Ngọc** | Giao diện v1 (1.2.2, 1.3.3, 1.4.1, 1.5.2; PR #31, #34, #33, #43); viết lại TravelAI 2.0: ứng dụng Expo web/Android, backend 2.0 (đặt chỗ + thanh toán mô phỏng, đánh giá, bảng tin, chat mã hóa khi lưu, thống kê, cấu hình), dịch vụ AI; danh mục địa danh theo tỉnh (commit `f6071c7`); phát hiện lỗi nhận nhầm Cầu Rồng | Toàn bộ giao diện và nghiệp vụ người dùng đang chạy; danh mục tỉnh (1.4.4); bộ nạp mô hình (1.3.4) |
113|
114|**Ghi nhận trung thực.** Mã backend v1 của Đức không chạy trong bản nộp vì bản v2 của Ngọc đã thay thế chức năng tương đương; mã đó được giữ ở tag và lịch sử, và các ý tưởng đã được chuyển sang bản hợp nhất (chặn xóa, mô hình). Ngược lại, bản v2 là việc ngoài RACI của Ngọc (backend và AI) và không có issue ở thời điểm làm; việc này được hợp thức hóa bằng CR-01 và CR-03. Công sức nghiên cứu của mỗi người đều được ghi nhận trong bản nộp: không có thành phần nào bị loại vì "không đóng góp", chỉ bị thay thế vì chất lượng tích hợp.
115|
116|---
117|
118|## 6. Những gì chưa làm hoặc chưa đạt
119|
120|- Mô hình nội bộ **không bật mặc định** và chưa có độ chính xác được hiệu chỉnh; cần bộ ảnh độc lập gồm ảnh ngoài các lớp (issue P8).
121|- Thanh toán vẫn là mô phỏng.
122|- E2E Playwright trên URL công khai (#49) và APK Android kiểm trên thiết bị (#50) chưa làm; hai issue giữ mở.
123|- Chưa đạt các tiêu chuẩn mục tiêu `application/problem+json`, Bean Validation, `ddl-auto=validate`, ngân sách 5 giây cho Vision (xem Ruleset 05 mục 0).
124|- Bảng tin chưa mở cho khách chưa đăng nhập (rủi ro R14).
125|
126|---
127|
128|## 7. Trách nhiệm quy trình và bài học (PM accountability)
129|
130|- **Phát hiện chậm.** Thông báo ngày 08/11 về nhánh ONNX không dẫn đến issue hay CR nào; đến 15/11 PM mới đối chiếu. Khoảng cách 7 ngày là lỗi giám sát của PM, không riêng của thành viên.
131|- **Không có cổng đồng bộ WBS lúc khởi động việc.** Rule 06 chỉ kiểm lúc đóng thẻ.
132|- **PM tự cross-scope.** PR #55 chạm gói của Ngọc; nay áp dụng cùng một chuẩn cho mọi người (D7).
133|- **Hai ngăn xếp song song** là gốc kỹ thuật: khi chưa chốt một, mỗi người tích hợp vào ngăn xếp mình đang cầm.
134|- **Rà soát trước khi merge cứu được dự án.** Ba lỗi ở Mục 4.1 đều chỉ lộ ra khi chạy trong container hoặc trên dữ liệu thật, không lộ ra trong môi trường phát triển.
135|
136|---
137|
```

- `submission-2026-11-15:docs/reports/submission/02_WBS_and_WBS_Dictionary.md:188` — CR-01/CR-03

```text
186|| Mã | Ngày | Thay đổi | Ảnh hưởng đến WBS |
187||---|---|---|---|
188|| CR-01 | 08–09/11/2026 | Chuyển bản nộp sang stack v2 (Expo web/Android + Spring Boot 3.5 + FastAPI) do Lê Văn Ngọc viết lại; stack v1 (React/Vite) được đóng băng bằng tag `v1-vite-core-final` | Thêm 1.8.3 – 1.8.6; gói 1.6.2, 1.7.1, 1.7.6 được hoàn thiện trên v2 thay vì v1 |
189|| CR-03 | 15/11/2026 | Hợp nhất mã nguồn: một `main` duy nhất từ stack v2, đưa vào phần tốt nhất của ba thành viên (catalog tỉnh, mô hình ONNX tùy chọn, quy tắc chặn xóa), gỡ v1 khỏi cây mã nguồn; hợp thức hóa việc vượt phạm vi của Đức và Ngọc | Thêm 1.3.4, 1.4.4, 1.8.7; tỷ trọng các nhánh được cân lại (Mục 2); chi tiết ở biên bản 06 |
190|| CR-02 | 09/11/2026 | Hạ tầng: bỏ tiêu chí "cloud trả phí (AWS/RDS)" trong 1.8.2, thay bằng máy của nhóm + Cloudflare Tunnel | 1.8.5 thay cho phần triển khai cloud; chi phí hạ tầng giữ ở 0 đồng |
191|
192|Hồ sơ phân tích và phê duyệt chi tiết: Báo cáo 4, Mục 6.2 (Scope Change Control Record).
193|
194|# 7. TỔNG HỢP TIẾN ĐỘ
195|
196|| Nhánh | Tổng gói | Hoàn thành | Còn mở |
197||---|---|---|---|
198|| 1.1 Quản lý & Kiến trúc | 4 | 3 | 1.1.4 (đang hoàn tất) |
199|| 1.2 Tài khoản | 2 | 2 | — |
200|| 1.3 AI Vision | 4 | 4 | — |
201|| 1.4 Khám phá | 4 | 4 | — |
202|| 1.5 Đặt chỗ | 2 | 2 | — |
203|| 1.6 Cộng đồng | 3 | 3 | — |
204|| 1.7 Quản trị | 6 | 6 | — |
205|| 1.8 Triển khai | 7 | 5 | 1.8.1 (E2E Playwright trên URL công khai chưa làm), 1.8.6 (Android chưa kiểm thiết bị) |
206|| **Tổng** | **32** | **29 (91%)** | **3 (9%)** |
207|
208|Các gói 1.6.2, 1.7.1, 1.7.6 chỉ được tính hoàn thành sau khi tiêu chí nghiệm thu được kiểm chứng bằng test trên bản v2 hợp nhất (cột Bằng chứng ở Mục 3); các PR React cũ (#45, #52, #53) được đóng vì đã được thay thế.
```

### ngoc-resource-lifecycle — State, lifecycle và tránh ghi đè dữ liệu lỗi thời


**owner:** ngoc

**category:** Giao diện và state

**wbs:**

- 1.2.2
- 1.4.1
- 1.8.1

**priority:** must

**memorize:** useResource quản lý data/error/loading theo path và focus; cleanup abort request và dừng polling. Cờ loading chỉ là UX; cần kiểm request hủy không cập nhật state sau khi màn hình đổi.

**explain:**

- Khi path thay đổi, hook xóa dữ liệu cũ rồi tải mới; không hiển thị resource A như thể là resource B.
- Nếu đang pending mà reload tới, refreshRequested ghi nhu cầu tải lại thay vì phát request song song vô hạn.
- Khi nhận dữ liệu/lỗi, hook kiểm AbortSignal trước khi setState; cleanup abort và clearInterval.
- Polling bổ sung WebSocket để khôi phục trạng thái khi bỏ lỡ tín hiệu, không bảo đảm giao mọi event đúng một lần.
- Nên test đổi path nhanh, rời màn hình lúc đang tải, nhiều reload liên tiếp và lỗi provider; không gọi useEffect/useFocusEffect là background job bền.

**question:** Người dùng chuyển màn hình khi request chưa xong thì làm sao tránh dữ liệu cũ ghi vào màn hình mới?

**answer:** Hook tạo AbortController theo vòng đời path/focus và truyền signal vào API. Cleanup hủy request, dừng interval, bỏ hàm refresh cũ; trước khi set data/error/loading đều kiểm đã abort chưa. Khi đổi path, dữ liệu cũ được đặt lại để không hiển thị sai resource. Nếu refresh tới trong lúc request đang pending, hook ghi cờ để tải tiếp sau đó thay vì tạo nhiều request không kiểm soát. Em sẽ chứng minh bằng ca chuyển path nhanh và rời màn hình giữa request.

**pitfall:** Không nghĩ abort mạng luôn đủ: code vẫn phải tránh setState từ promise cũ; không biến polling thành bảo đảm delivery.

**exercise:** Vẽ timeline A request chậm → chuyển B → B xong → A về muộn; giải thích tại sao state cuối vẫn phải là B.

**Nguồn trích sẵn:**

- `87bcc2e:apps/mobile/src/hooks/use-resource.ts:5` — State, pending và AbortController

```text
3|import { api } from "@/services/api";
4|
5|export function useResource<T>(path: string | null, pollMs = 0) {
6|  const [data, setData] = useState<T | null>(null);
7|  const [error, setError] = useState("");
8|  const [loading, setLoading] = useState(false);
9|  const refresh = useRef<() => void>(() => {});
10|  const reload = useCallback(() => refresh.current(), []);
11|  useFocusEffect(
12|    useCallback(() => {
13|      const controller = new AbortController();
14|      let pending = false;
15|      let refreshRequested = false;
16|      setData(null);
17|      if (!path) return () => controller.abort();
18|      async function load() {
19|        if (pending) {
20|          refreshRequested = true;
21|          return;
22|        }
23|        pending = true;
24|        setLoading(true);
25|        try {
26|          const value = await api<T>(path!, { signal: controller.signal });
27|          if (!controller.signal.aborted) {
28|            setData(value);
```

- `87bcc2e:apps/mobile/src/hooks/use-resource.ts:49` — Reload, interval và cleanup

```text
47|        }
48|      }
49|      refresh.current = () => {
50|        void load();
51|      };
52|      void load();
53|      const interval = pollMs > 0 ? setInterval(load, pollMs) : undefined;
54|      return () => {
55|        controller.abort();
56|        clearInterval(interval);
57|        refresh.current = () => {};
58|      };
59|    }, [path, pollMs]),
60|  );
61|  return { data, error, loading, reload };
62|}
```

### ngoc-accessibility — UX và accessibility phải được kiểm chứng, không chỉ nhìn đẹp


**owner:** ngoc

**category:** Giao diện và state

**wbs:**

- 1.2.2
- 1.3.3
- 1.4.1
- 1.8.1

**priority:** understand

**memorize:** Form phải có nhãn, action có trạng thái disabled/busy và lỗi phải đọc được. Accessibility props là điểm khởi đầu; không đủ để tuyên bố toàn ứng dụng đạt chuẩn tiếp cận khi chưa kiểm bàn phím, focus, screen reader và mobile.

**explain:**

- Component Field dùng accessibilityLabel theo label; Action đặt accessibilityRole=button và disabled; ErrorText dùng alert.
- Thông báo lỗi phải nói hành động tiếp theo: kiểm kết nối, chọn lại ảnh hoặc đăng nhập lại, không nuốt lỗi thành danh sách rỗng thành công.
- Loading cần chặn gửi trùng hợp lý nhưng backend vẫn phải chống request giả/lặp; form disabled không là transaction hay authorization.
- Kích thước màn hình, focus, màu tương phản và đọc lỗi cần kiểm thực tế; một bộ props không chứng minh WCAG hoàn chỉnh.
- Phải phân biệt bản web và native: một control hoạt động trong browser chưa chứng minh quyền camera/file picker trên thiết bị.

**question:** Em chứng minh UI dễ dùng và hỗ trợ accessibility bằng cách nào?

**answer:** Em chỉ ra các component chung: Field có nhãn truy cập, Action có role và disabled, ErrorText có alert. Sau đó kiểm bằng thao tác thật: đi qua form bằng bàn phím, focus khi lỗi, đọc thông báo, thử màn hình nhỏ và trạng thái loading/empty/error. Những props này chưa đủ để tuyên bố đạt toàn bộ tiêu chuẩn accessibility, và test web không thay kiểm native. Em sẽ tách phần đã kiểm với phần còn cần đánh giá thay vì lấy ảnh giao diện làm bằng chứng duy nhất.

**pitfall:** Không đồng nhất giao diện đẹp với usability/accessibility đạt chuẩn; không nói có compliance chính thức khi chưa audit.

**exercise:** Chọn form đăng nhập hoặc upload; kiểm label, tab order, focus, lỗi, loading và responsive bằng checklist.

**Nguồn trích sẵn:**

- `87bcc2e:apps/mobile/src/components/ui.tsx:156` — Field label và Action role

```text
154|  );
155|}
156|export function Field({ label, ...props }: TextInputProps & { label: string }) {
157|  return (
158|    <View style={{ gap: 6 }}>
159|      <Text style={ui.label}>{label}</Text>
160|      <TextInput
161|        accessibilityLabel={label}
162|        placeholderTextColor="#64748b"
163|        {...props}
164|        style={[ui.input, props.style]}
165|      />
166|    </View>
167|  );
168|}
169|export function Action({
170|  title,
171|  onPress,
172|  disabled = false,
173|  secondary = false,
174|}: {
175|  title: string;
176|  onPress: () => void;
177|  disabled?: boolean;
178|  secondary?: boolean;
179|}) {
```

- `87bcc2e:apps/mobile/src/components/ui.tsx:196` — ErrorText alert

```text
194|  );
195|}
196|export function ErrorText({ message }: { message?: string }) {
197|  return message ? (
198|    <Text accessibilityRole="alert" style={ui.error}>
199|      {message}
200|    </Text>
201|  ) : null;
202|}
203|export function useAction() {
204|  const locked = useRef(false);
205|  const [busy, setBusy] = useState(false);
206|  const [error, setError] = useState("");
207|  async function run(work: () => Promise<unknown>) {
208|    if (locked.current) return;
209|    locked.current = true;
210|    setBusy(true);
211|    setError("");
212|    try {
213|      await work();
214|    } catch (failure) {
215|      setError(
216|        failure instanceof Error ? failure.message : "Thao tác thất bại.",
217|      );
218|    } finally {
219|      locked.current = false;
```

### ngoc-slide-script — Kịch bản slide của Ngọc (~2.7 phút)


**owner:** ngoc

**category:** Kịch bản trình bày

**wbs:**

- 1.5.2
- 1.8.1

**priority:** must

**memorize:** Bạn nói đúng 5 slide, khoảng 2:40: G3 Xong đồ án, cả nhóm rủ nhau đi chơi → G4 Bốn bước từ tấm ảnh đến chuyến đi → N1 Một ứng dụng chạy trên cả web và Android → N2 Chuyến đi của tôi, bảng tin và tin nhắn → N3 Kiểm thử giao diện và những việc còn mở.

**explain:**

- Slide G3 (~35 giây): Xong đồ án, cả nhóm rủ nhau đi chơi. Ý chính: Một bạn gửi vào nhóm tấm ảnh rất đẹp; Không ai biết đó là ở đâu; Mở TravelAI, chọn ảnh, vài giây có câu trả lời.
- Slide G4 (~35 giây): Bốn bước từ tấm ảnh đến chuyến đi. Ý chính: 1; Chọn ảnh; 2; AI cho biết; 3; Chọn dịch vụ; 4; Đặt và đi.
- Slide N1 (~35 giây): Một ứng dụng chạy trên cả web và Android. Ý chính: Chọn địa danh, thấy ngay tour và khách sạn cùng tỉnh; Cùng một mã nguồn cho web và điện thoại; Giao diện tiếng Việt, dễ dùng.
- Slide N2 (~30 giây): Chuyến đi của tôi, bảng tin và tin nhắn. Ý chính: Đơn đặt xem được ngay trong hồ sơ cá nhân; Bài viết cộng đồng được quản trị viên duyệt; Nhắn tin hỗ trợ trong ứng dụng.
- Slide N3 (~25 giây): Kiểm thử giao diện và những việc còn mở. Ý chính: 14/14 bài kiểm tra ứng dụng đạt (đo 15/11/2026); Cài thử bản Android trên điện thoại thật còn mở; Kiểm thử trình duyệt trên địa chỉ công khai còn mở.

**question:** Hãy trình bày phần của Ngọc trong khoảng 3 phút, chỉ nói đúng phần mình phụ trách.

**answer:** Câu chuyện của chính nhóm em. Bảo vệ xong đồ án, cả nhóm bàn chuyện đi chơi. Một bạn gửi vào nhóm tấm ảnh này. Đẹp thật, nhưng chẳng ai biết ở đâu. Đây là tình huống rất đời thường mà TravelAI muốn giải quyết: từ một tấm ảnh đến một chuyến đi. Toàn bộ sản phẩm là bốn bước. Chọn ảnh. AI cho biết đó là đâu. Xem tour và khách sạn ở đó. Đặt chỗ và chuyến đi nằm sẵn trong lịch trình của mình. Lát nữa từng bạn sẽ cho thầy xem phần của mình trong bốn bước này. Phần của em là ứng dụng người dùng. Sau khi AI nhận ra địa danh, người dùng chọn đúng địa điểm trong danh mục và thấy ngay tour, khách sạn cùng tỉnh. Cùng một mã nguồn chạy trên web và Android. Sau khi đặt, chuyến đi nằm ngay trong hồ sơ của người dùng. Ngoài ra ứng dụng có bảng tin cộng đồng, bài viết được quản trị viên duyệt trước khi hiện, và tin nhắn hỗ trợ. Em báo cáo trung thực: bộ kiểm tra giao diện đạt 14 trên 14 tại mốc 15 tháng 11. Hai việc còn mở là cài thử bản Android trên điện thoại thật và kiểm thử trình duyệt trên địa chỉ công khai. Nhóm ghi rõ chứ không giấu.

**pitfall:** Không nói sang phần của người khác, không nêu số liệu mà không nói mốc ngày, và nhắc rõ thanh toán chỉ là mô phỏng.

**exercise:** Đọc to hai lần có bấm giờ, mỗi slide không vượt giờ ghi trên slide; sau đó nhờ một bạn hỏi ba câu từ slide Hỏi – Đáp của bạn.

**Nguồn trích sẵn:**

- `submission-2026-11-20:docs/reports/submission/deck/pitch.json:48` — Slide đầu của Ngọc

```text
48|   "id": "G3",
49|   "block": "ngoc",
50|   "layout": "story",
51|   "title": "Xong đồ án, cả nhóm rủ nhau đi chơi",
52|   "seconds": 35,
53|   "bullets": [
54|    "Một bạn gửi vào nhóm tấm ảnh rất đẹp",
55|    "Không ai biết đó là ở đâu",
56|    "Mở TravelAI, chọn ảnh, vài giây có câu trả lời"
57|   ],
58|   "media": {
59|    "type": "art",
60|    "file": "chat",
```

- `submission-2026-11-20:docs/reports/submission/deck/pitch.json:365` — Slide cuối của Ngọc

```text
365|   "id": "N3",
366|   "block": "ngoc",
367|   "layout": "honest",
368|   "title": "Kiểm thử giao diện và những việc còn mở",
369|   "seconds": 25,
370|   "bullets": [
371|    "14/14 bài kiểm tra ứng dụng đạt (đo 15/11/2026)",
372|    "Cài thử bản Android trên điện thoại thật còn mở",
373|    "Kiểm thử trình duyệt trên địa chỉ công khai còn mở"
374|   ],
375|   "notes": "Em báo cáo trung thực: bộ kiểm tra giao diện đạt 14 trên 14 tại mốc 15 tháng 11. Hai việc còn mở là cài thử bản Android trên điện thoại thật và kiểm thử trình duyệt trên địa chỉ công khai. Nhóm ghi rõ chứ không giấu."
376|  },
377|  {
```

## Các khác biệt sau đối chiếu source

1. Study nói multipart Blob đã sửa ở pin 87bcc2e, T có recognitionForm; L vẫn RN descriptor. Cần chỉ đúng build.
2. Study dashboard/timezone là kiến thức/tiêu chí; L getStats counts, không chứng minh báo cáo tháng/doanh thu.
3. Study còn dùng route path trước khi UI L chuyển `(tabs)`, nên file:line nguồn không thể áp trực tiếp lên L.
4. Study/p17 “APK/public E2E mở” phải giữ mốc ngày; muốn đóng cần evidence mới, không dựa portable 30/30.
5. Study ngày bảo vệ mới khác user prompt; 09/10 giữ câu hỏi xác nhận.
