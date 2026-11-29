# TravelAI — audit toàn bộ 48 trang slide

Ngày audit: 22/11/2026, Asia/Ho_Chi_Minh. Chuẩn bị theo yêu cầu cho 23/11/2026.

Nguồn PDF: [https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf). Tải thành công; 48 trang, 960×540 pt, tạo 20/11/2026 bởi Impress/LibreOffice. Đã trích text từng trang và render tất cả trang, xem ảnh contact sheet 1–48. Bố cục chính dùng nền tối; phụ lục/hỏi đáp nền sáng. Không thực hiện chỉnh slide. Text extraction không thay QA layout chi tiết ở kích thước trình chiếu.

## Phân công Ngọc được nguồn xác nhận

Study `ngoc-slide-script` và nhãn PDF thống nhất: **p3 G3 (35s), p4 G4 (35s), p15 N1 (35s), p16 N2 (30s), p17 N3 (25s)** = 160 giây = 2:40. Phụ lục Ngọc p30–32, hỏi đáp Ngọc p46–48 dùng khi hỏi; không tự gán slide của Thuận/Đức. Không soạn lời thoại mới.

## Claim audit theo từng trang

Bằng chứng `L:`/`T:` theo 00; những path rút gọn trong bảng là tên lớp trong `backend/src/main/java/com/travelai/backend/` và được mở rộng trong 03. VERIFIED-SOURCE chỉ xác nhận source, không tự là DEPLOYED/TESTED.

| PDF page | Tiêu đề / loại | Đánh giá | Đối chiếu và cách trình bày an toàn | Nguồn |
|---|---|---|---|---|
| 1 | Đây là đâu? | CONTEXT | Ảnh Cầu Vàng làm hook, không là kết quả inference/test. | PDF p1 |
| 2 | TravelAI / Chụp một tấm ảnh. Biết ngay đó là đâu. / | PARTIAL | Tagline “biết ngay” là thông điệp sản phẩm; phải có unknown/provider-unavailable. Phân công đơn giản hóa, không bao quát v2/cross-scope. | Study common-roles; SessionService/AI flow ở 03 |
| 3 | Xong đồ án, cả nhóm rủ / nhau đi chơi / | PARTIAL | Story giả định, không gọi là user study hay mọi ảnh vài giây. Ngọc G3 ~35s. | Study ngoc-slide-script; FR-005 evaluation thiếu |
| 4 | Bốn bước từ tấm ảnh đến chuyến đi /  / | PARTIAL | Flow có code; “Đặt và đi” cần điều kiện availability, SIMULATED và confirmation. Cùng vùng phải nói cùng tỉnh theo catalog. Ngọc G4 ~35s. | L:catalog/LandmarkCatalog.java:80; L:booking/BookingService.java:184 |
| 5 | Thầy nhận được gì khi bàn giao /  /  ✓    Web và Android chạy thật | RISK | “Web và Android chạy thật” quá rộng: p17 còn APK thiết bị chưa nghiệm thu; có báo cáo Waydroid/Expo Go nhưng không thay APK thực. | T:docs/integration/ngoc-2.0-test-report.md; PDF p17 |
| 6 | Ba người, ba phần, một sản phẩm /  / | PARTIAL | Vai trò baseline phù hợp nhưng v2 backend do Ngọc viết lại và admin mới Thuận làm thêm. Không nhận lẫn nhau. | Study common-roles/ngoc-contribution; PR #57/#67–71 |
| 7 | AI nhận ra địa danh trong vài giây /  / | PARTIAL | Nhận diện/provenance có code; vài giây chưa có p95 benchmark; ảnh bất kỳ có thể unknown. | FR-005:454; ai-service/tests/test_detection_api.py |
| 8 | Nhóm làm việc công khai, ai cũng kiểm tra được /  / | UNKNOWN | 31 issue closed/29 PR merged được API audit xác nhận lại; 134 nonmerge commit chưa kiểm đủ lịch sử. Đây vẫn là snapshot 20/11 trên slide, không gọi mọi số là live. Board public chưa kiểm quyền trực tiếp. | GitHub API ở 00; PDF p8 |
| 9 | Mỗi lần sửa đều tự kiểm tra rồi mới lên web /  / | PARTIAL | 88/18/15 số lịch sử 15/11, không phải lần audit này; CI source 8 jobs có. 0 đồng là chi phí cloud trực tiếp theo kế hoạch, không phải điện/mạng/công lao động bằng 0. | Study common-evidence; T:.github/workflows/ci.yml; T:docs/deploy/RUNBOOK.md |
| 10 | Thay đổi lớn đều được ghi lại rồi mới quyết định /  / | RISK | CR có ghi nhận theo study; tiêu đề “ghi rồi mới quyết định” không chứng minh mọi việc đều control trước. CR-03 hợp thức hóa sau công việc. | Study common-changes/ngoc-contribution; issue #58/#59 |
| 11 | Giao diện quản trị mới (em làm thêm ngoài phân công) /  / | VERIFIED-SOURCE | Admin mới do Thuận: PR #67–71 đã merged, active-state sync + catalog/dashboard/bookings/settings có source. Runtime mới chưa kiểm. | GitHub PR #67–71; T apps/mobile admin components |
| 12 | Đặt tour: giá và chính sách hiện rõ trước khi trả tiền /  / | RISK | Code tạo HOLD trước pay; pay thành công mới CONFIRMED/debit/allocation chính thức. Không diễn đạt không có giữ chỗ trước pay. Chỉ SIMULATED. | L:BookingService.review:184/pay:293; T cùng cơ chế; FR-023/024/025 |
| 13 | Đơn đi qua các bước rõ ràng, ai chỉ thấy đơn của mình /  / | PARTIAL | Sơ đồ tuyến tính giản lược; BookingReview PENDING→PAID, Reservation CONFIRMED→CANCELLED và failure/expiry là state riêng, không cùng một cột DB. Ownership có actor. | L:BookingService:184,293,351; SessionService.Actor:17 |
| 14 | Mô hình nhận diện: nói rõ phạm vi và giới hạn /  / | VERIFIED-LIMIT | 17 logits, 14 enable và optional model phù hợp loader/catalog. “chưa có kiểm thử độc lập” nên hiểu chưa có evaluation accuracy độc lập, vẫn có unit/contract tests. | L:ai-service/ai/landmark_model.py:23; GitHub #58 |
| 15 | Một ứng dụng chạy trên cả web và Android /  / | PARTIAL | Cùng code web/native có; Android APK acceptance chưa có. Same-province có, “dễ dùng” cần usability/a11y test. Ngọc N1 ~35s. | L:apps/mobile/package.json:4; LandmarkCatalog:80; PDF p17 |
| 16 | Chuyến đi của tôi, bảng tin và tin nhắn /  / | VERIFIED-SOURCE | MyBookings/moderation/chat có API/UI; test runtime mới chưa chạy. Ngọc N2 ~30s. | L:ChatController:27; PostController:51; BookingService.bookings |
| 17 | Kiểm thử giao diện và những việc còn mở /  / | VERIFIED-DISCLOSURE | 14/14 là historical 15/11; mở APK/public browser E2E nói đúng giới hạn study. Audit mới 30/30 portable L không thay số gốc. Ngọc N3 ~25s. | Study ngoc-testing/ngoc-slide-script; kết quả audit 00 |
| 18 | Mời thầy dùng thử ngay /  /       travelai.minhthuan.dev | UNKNOWN-RUNTIME | Link/QR mời dùng thử có; audit không chạy giao dịch production/ảnh ngoài. Phải test đường demo riêng trước buổi trình bày. | T:docs/deploy/RUNBOOK.md public URL |
| 19 | PHỤ LỤC A1 · Thuận /  / | VERIFIED-SOURCE | Ranh giới backend/AI/DB/UI/proxy đúng T; không HA/microservices mọi module. | T:deploy/Caddyfile; docker-compose.yml |
| 20 | PHỤ LỤC A2 · Thuận /  / | VERIFIED-LIMIT | Phân biệt byte, pixel và resize đúng; pixel gate local chỉ sau model loaded. v1 preprocessing không mô tả mặc định v2. | L:ai-service/ai/main.py:922; landmark_model.py:78 |
| 21 | PHỤ LỤC A3 · Thuận /  / | PARTIAL | Runbook có SHA/backup/smoke/rollback; chưa kiểm agent production thực chạy và restore mới. | T:docs/deploy/RUNBOOK.md:15; scripts/deploy-agent.sh |
| 22 | PHỤ LỤC A4 · Thuận /  / | VERIFIED-LIMIT | DDL v1 chỉ minh họa; không gọi authoritative schema v2/migration. | T:docs/deploy/RUNBOOK.md Known limitation; V1 services/core schema |
| 23 | PHỤ LỤC A5 · Thuận /  / | PARTIAL | Secret build-context và mục tiêu chưa đạt là claim lịch sử; source ignore/CI đọc được, biên bản gốc chỉ excerpt study. Không công bố giá trị khóa. | Study excerpt 06_Bien_ban…:83; T:.dockerignore |
| 24 | PHỤ LỤC A6 · Cả nhóm /  / | VERIFIED-DEFINITION | WBS 100% là quy tắc scope, 32 gói là snapshot báo cáo không là runtime. | Study common-wbs excerpt WBS:11 |
| 25 | PHỤ LỤC A7 · Cả nhóm /  / | PARTIAL | Attribution 34/33/33 theo hồ sơ/nhóm, không tính bằng commit; original biên bản chưa có. | Study common-roles/ngoc-contribution; issues #58/#59 |
| 26 | PHỤ LỤC A8 · Cả nhóm /  / | PARTIAL | Risk definition hợp lý; R2/key decision là hồ sơ lịch sử, không xác nhận đã rotate hay hiện an toàn. | Study common-risk excerpts |
| 27 | PHỤ LỤC A9 · Đức /  / | VERIFIED-LIMIT | Đã phân biệt v1/v2 nhưng phải nói HOLD trước pay; chưa hứa concurrency beyond tests. | L:BookingService:184,293; V1 BookingServiceImpl |
| 28 | PHỤ LỤC A10 · Đức /  / | VERIFIED-SOURCE | Actor owner/admin có ở v2; client guard không thay API. | L:SessionService.java:17; ApiSecurity.java:27 |
| 29 | PHỤ LỤC A11 · Đức /  / | VERIFIED-LIMIT | Confidence không phải accuracy, 17/14 hợp catalog. | L:landmark_model.py:23; shared/landmarks.json |
| 30 | PHỤ LỤC A12 · Ngọc /  / | VERIFIED-SOURCE | Expo routes/primitives có; không xác nhận native APK. | L:apps/mobile/package.json:4; app/_layout.tsx |
| 31 | PHỤ LỤC A13 · Ngọc /  / | RISK | Chủ đề timezone/aggregation đúng nhưng L/T getStats chỉ counts, không chứng minh monthly revenue implementation. Không lấy yêu cầu làm tính năng đã có. | L:controller/AdminController.java:47; T cùng endpoint |
| 32 | PHỤ LỤC A14 · Ngọc /  / | VERIFIED-DISCLOSURE | Smoke ≠ public browser E2E ≠ APK thiết bị. | Study common-evidence/ngoc-testing; PDF p17 |
| 33 | HỎI – ĐÁP · Cả nhóm · 1 /  / | QA-REFERENCE | Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng. | Study lesson cùng chủ đề; 03/04 |
| 34 | HỎI – ĐÁP · Cả nhóm · 2 /  / | QA-REFERENCE | Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng. | Study lesson cùng chủ đề; 03/04 |
| 35 | HỎI – ĐÁP · Cả nhóm · 3 /  / | QA-REFERENCE | Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng. | Study lesson cùng chủ đề; 03/04 |
| 36 | HỎI – ĐÁP · Cả nhóm · 4 /  / | QA-REFERENCE | Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng. | Study lesson cùng chủ đề; 03/04 |
| 37 | HỎI – ĐÁP · Thuận · 1 /  / | QA-REFERENCE | Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng. | Study lesson cùng chủ đề; 03/04 |
| 38 | HỎI – ĐÁP · Thuận · 2 /  / | QA-REFERENCE | Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng. | Study lesson cùng chủ đề; 03/04 |
| 39 | HỎI – ĐÁP · Thuận · 3 /  / | QA-REFERENCE | Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng. | Study lesson cùng chủ đề; 03/04 |
| 40 | HỎI – ĐÁP · Thuận · 4 /  / | QA-REFERENCE | Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng. | Study lesson cùng chủ đề; 03/04 |
| 41 | HỎI – ĐÁP · Đức · 1 /  / | QA-REFERENCE | Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng. | Study lesson cùng chủ đề; 03/04 |
| 42 | HỎI – ĐÁP · Đức · 2 /  / | QA-REFERENCE | Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng. | Study lesson cùng chủ đề; 03/04 |
| 43 | HỎI – ĐÁP · Đức · 3 /  / | QA-REFERENCE | Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng. | Study lesson cùng chủ đề; 03/04 |
| 44 | HỎI – ĐÁP · Đức · 4 /  / | QA-REFERENCE | Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng. | Study lesson cùng chủ đề; 03/04 |
| 45 | HỎI – ĐÁP · Ngọc · 1 /  / | QA-REFERENCE | Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng. | Study lesson cùng chủ đề; 03/04 |
| 46 | HỎI – ĐÁP · Ngọc · 2 /  / | QA-REFERENCE | Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng. | Study lesson cùng chủ đề; 03/04 |
| 47 | HỎI – ĐÁP · Ngọc · 3 /  / | QA-REFERENCE | Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng. | Study lesson cùng chủ đề; 03/04 |
| 48 | HỎI – ĐÁP · Ngọc · 4 /  / | QA-REFERENCE | Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng. | Study lesson cùng chủ đề; 03/04 |

## Nội dung PDF trích theo trang

Giữ nội dung gốc, không thêm lời thoại; ảnh/sơ đồ mô tả trong bảng và phần nhận xét dưới mỗi trang.

### PDF trang 1

```text
Đây là đâu?
```

Audit: Ảnh Cầu Vàng làm hook, không là kết quả inference/test.

### PDF trang 2

```text
TravelAI
Chụp một tấm ảnh. Biết ngay đó là đâu.


 Trần Minh Thuận                       Hoàng Văn Đức                     Lê Văn Ngọc
 quản lý dự án, AI, đưa sản phẩm lên   máy chủ, đặt chỗ, thanh toán mô   ứng dụng web và Android
 web                                   phỏng




   Cả nhóm                                                                                         2 / 18
```

Audit: Tagline “biết ngay” là thông điệp sản phẩm; phải có unknown/provider-unavailable. Phân công đơn giản hóa, không bao quát v2/cross-scope.

### PDF trang 3

```text
Xong đồ án, cả nhóm rủ
nhau đi chơi

 Một bạn gửi vào nhóm tấm ảnh rất
 đẹp

 Không ai biết đó là ở đâu
 Mở TravelAI, chọn ảnh, vài giây có
 câu trả lời




 Phần của Ngọc                        3 / 18
```

Audit: Story giả định, không gọi là user study hay mọi ảnh vài giây. Ngọc G3 ~35s.

### PDF trang 4

```text
Bốn bước từ tấm ảnh đến chuyến đi


  1                    2                       3                      4

Chọn ảnh             AI cho biết             Chọn dịch vụ           Đặt và đi

Chụp hoặc chọn một   Tên và mô tả địa danh   Tour, khách sạn cùng   Chuyến đi nằm trong lịch
ảnh                                          vùng                   trình




 Phần của Ngọc                                                                        4 / 18
```

Audit: Flow có code; “Đặt và đi” cần điều kiện availability, SIMULATED và confirmation. Cùng vùng phải nói cùng tỉnh theo catalog. Ngọc G4 ~35s.

### PDF trang 5

```text
Thầy nhận được gì khi bàn giao

 ✓    Web và Android chạy thật

 ✓    Trang quản trị đơn hàng

 ✓    Mã nguồn công khai trên GitHub

 ✓    Bộ tài liệu quản lý dự án

 ✓    Tự kiểm tra, tự đưa lên web


 Phần của Đức                          5 / 18
```

Audit: “Web và Android chạy thật” quá rộng: p17 còn APK thiết bị chưa nghiệm thu; có báo cáo Waydroid/Expo Go nhưng không thay APK thực.

### PDF trang 6

```text
Ba người, ba phần, một sản phẩm


Thuận                        Đức                         Ngọc
Quản lý dự án                Máy chủ                     Ứng dụng

Nhận diện ảnh bằng AI, đưa   Tài khoản, đặt chỗ, thanh   Giao diện web và Android,
sản phẩm lên web, quản lý    toán mô phỏng, mô hình      chuyến đi của tôi, bảng tin
thay đổi và rủi ro           nhận diện




  Cả nhóm                                                                              6 / 18
```

Audit: Vai trò baseline phù hợp nhưng v2 backend do Ngọc viết lại và admin mới Thuận làm thêm. Không nhận lẫn nhau.

### PDF trang 7

```text
AI nhận ra địa danh trong vài giây


 Gửi ảnh, vài giây có tên địa danh và mô tả


 AI nói rõ mình chưa chắc chắn tuyệt đối


 Kết quả kèm nguồn để đọc thêm




 Phần của Thuận                               7 / 18
```

Audit: Nhận diện/provenance có code; vài giây chưa có p95 benchmark; ảnh bất kỳ có thể unknown.

### PDF trang 8

```text
Nhóm làm việc công khai, ai cũng kiểm tra được




Bảng Kanban                                      Roadmap

  Bảng Kanban: việc cần làm, đang làm, đã xong
                                                           31                    29                134
  Roadmap: kế hoạch theo từng đợt 2 tuần                   Issue đã đóng         Pull Request đã   commit (không
                                                                                 gộp               tính merge)
                                                           GitHub, số liệu ngày 20/11/2026
  Ai có đường dẫn cũng mở xem được

  Phần của Thuận                                                                                              8 / 18
```

Audit: 31 issue closed/29 PR merged được API audit xác nhận lại; 134 nonmerge commit chưa kiểm đủ lịch sử. Đây vẫn là snapshot 20/11 trên slide, không gọi mọi số là live. Board public chưa kiểm quyền trực tiếp.

### PDF trang 9

```text
Mỗi lần sửa đều tự kiểm tra rồi mới lên web


                                                                Máy tự chạy bộ kiểm tra sau
                                                                mỗi thay đổi

                                                                Xanh mới được đưa lên web,
                                                                đỏ thì dừng

                                                                Chi phí vận hành: 0 đồng




88/88                                                18/18     15/15
test máy chủ                                         test AI   kiểm tra sau khi lên web

Số test: đo ngày 15/11/2026 theo báo cáo tổng kết.

    Phần của Thuận                                                                         9 / 18
```

Audit: 88/18/15 số lịch sử 15/11, không phải lần audit này; CI source 8 jobs có. 0 đồng là chi phí cloud trực tiếp theo kế hoạch, không phải điện/mạng/công lao động bằng 0.

### PDF trang 10

```text
Thay đổi lớn đều được ghi lại rồi mới quyết định


    CR-01                CR-02                    CR-03


 Chuyển sang bản 2.0   Bỏ cloud trả phí        Hợp nhất mã nguồn

 Cả web và Android     Dùng máy nhóm, 0 đồng   Ba phần thành một bản




  Phần của Thuận                                                       10 / 18
```

Audit: CR có ghi nhận theo study; tiêu đề “ghi rồi mới quyết định” không chứng minh mọi việc đều control trước. CR-03 hợp thức hóa sau công việc.

### PDF trang 11

```text
Giao diện quản trị mới (em làm thêm ngoài phân công)


                                           Chủ dịch vụ thấy đơn
                                           mới ngay trên trang tổng
                                           quan

                                           Lọc đơn theo tour để
                                           chuẩn bị đón khách

                                           Tour tạm ngưng tự ẩn
                                           khỏi khách




 Phần của Thuận                                                   11 / 18
```

Audit: Admin mới do Thuận: PR #67–71 đã merged, active-state sync + catalog/dashboard/bookings/settings có source. Runtime mới chưa kiểm.

### PDF trang 12

```text
Đặt tour: giá và chính sách hiện rõ trước khi trả tiền


                                               Chọn ngày và số khách,
                                               thấy ngay giá và chính
                                               sách hủy

                                               Thanh toán mô phỏng
                                               bằng thẻ đã liên kết

                                               Chỉ giữ chỗ khi thanh
                                               toán thành công




  Phần của Đức                                                         12 / 18
```

Audit: Code tạo HOLD trước pay; pay thành công mới CONFIRMED/debit/allocation chính thức. Không diễn đạt không có giữ chỗ trước pay. Chỉ SIMULATED.

### PDF trang 13

```text
Đơn đi qua các bước rõ ràng, ai chỉ thấy đơn của mình



 Chờ thanh toán   →   Thành công   →   Đã xác nhận   →   Đã hủy



 Máy chủ kiểm tra quyền
 Mỗi người chỉ thấy đơn của mình
 Chỉ quản trị viên sửa danh mục




  Phần của Đức                                                    13 / 18
```

Audit: Sơ đồ tuyến tính giản lược; BookingReview PENDING→PAID, Reservation CONFIRMED→CANCELLED và failure/expiry là state riêng, không cùng một cột DB. Ownership có actor.

### PDF trang 14

```text
Mô hình nhận diện: nói rõ phạm vi và giới hạn



  ✓        Mô hình thử nghiệm học 17 địa danh, cấu hình dùng 14



   !       Gói tùy chọn, tắt mặc định, chưa có kiểm thử độc lập



   i       Ứng dụng dựa chính vào Google Cloud Vision




  Phần của Đức                                                    14 / 18
```

Audit: 17 logits, 14 enable và optional model phù hợp loader/catalog. “chưa có kiểm thử độc lập” nên hiểu chưa có evaluation accuracy độc lập, vẫn có unit/contract tests.

### PDF trang 15

```text
Một ứng dụng chạy trên cả web và Android


 Chọn địa danh, thấy ngay tour và khách sạn
 cùng tỉnh

 Cùng một mã nguồn cho web và điện thoại


 Giao diện tiếng Việt, dễ dùng




 Phần của Ngọc                                15 / 18
```

Audit: Cùng code web/native có; Android APK acceptance chưa có. Same-province có, “dễ dùng” cần usability/a11y test. Ngọc N1 ~35s.

### PDF trang 16

```text
Chuyến đi của tôi, bảng tin và tin nhắn


                                          Đơn đặt xem được ngay
                                          trong hồ sơ cá nhân

                                          Bài viết cộng đồng được
                                          quản trị viên duyệt


                                          Nhắn tin hỗ trợ trong ứng
                                          dụng




 Phần của Ngọc                                                16 / 18
```

Audit: MyBookings/moderation/chat có API/UI; test runtime mới chưa chạy. Ngọc N2 ~30s.

### PDF trang 17

```text
Kiểm thử giao diện và những việc còn mở



  ✓       14/14 bài kiểm tra ứng dụng đạt (đo 15/11/2026)



  !       Cài thử bản Android trên điện thoại thật còn mở



  i       Kiểm thử trình duyệt trên địa chỉ công khai còn mở




 Phần của Ngọc                                                 17 / 18
```

Audit: 14/14 là historical 15/11; mở APK/public browser E2E nói đúng giới hạn study. Audit mới 30/30 portable L không thay số gốc. Ngọc N3 ~25s.

### PDF trang 18

```text
Mời thầy dùng thử ngay

      travelai.minhthuan.dev

 Quét mã hoặc mở đường dẫn, chọn một tấm ảnh bất
 kỳ

 Cảm ơn thầy đã lắng nghe. Nhóm sẵn sàng trả lời câu
 hỏi.




                                                       18 / 18
```

Audit: Link/QR mời dùng thử có; audit không chạy giao dịch production/ảnh ngoài. Phải test đường demo riêng trước buổi trình bày.

### PDF trang 19

```text
PHỤ LỤC A1 · Thuận


Giải thích ranh giới dịch vụ và reverse proxy

   Core business nằm trong backend Java; AI tách thành service Python; PostgreSQL lưu dữ liệu nghiệp vụ;
   Expo phục vụ giao diện. Caddy định tuyến cùng origin, Tunnel đưa máy nhóm ra Internet; không có nghĩa hệ
   thống là HA hay mọi module đều là microservice.

• Tách AI cho phép quản lý SDK/provider, dependency Python và lỗi AI riêng với booking/auth.
• Production có /api và /ai; trình duyệt dùng endpoint cùng origin qua proxy thay vì phải biết từng cổng container.
• depends_on với service_healthy trong compose dùng để chờ PostgreSQL sẵn sàng; tên DNS là tên dịch vụ trong network,
không dùng localhost để gọi container khác.
• Volume PostgreSQL là dữ liệu bền; image/container thay được không có nghĩa được xóa volume khi deploy.




Nguồn: docker-compose.yml:10 (mốc 87bcc2e)
```

Audit: Ranh giới backend/AI/DB/UI/proxy đúng T; không HA/microservices mọi module.

### PDF trang 20

```text
PHỤ LỤC A2 · Thuận


Tiền xử lý ảnh: phân biệt ba loại giới hạn


   Tên file/MIME client không chứng minh ảnh thật; kiểm magic bytes và khả năng giải mã. Phân biệt giới hạn
   byte upload, số pixel sau giải nén và kích thước ảnh đưa vào model. Không bê thông số v1 sang v2.


• v1 ImagePreprocessor đọc chunk 64 KB, chặn quá giới hạn, sniff JPEG/PNG/WEBP rồi Pillow decode, sửa EXIF, RGB và resize
giữ tỷ lệ tối đa 2048 px theo cấu hình.
• v2 /detect đọc tối đa MAX_IMAGE_SIZE+1, chặn quá 10 MB và kiểm signature; với model có sẵn, predict còn chặn ảnh quá 25
megapixel rồi resize 224×224 để suy luận.
• README v2 ghi phía Expo chuẩn hóa ảnh điện thoại sang JPEG cạnh dài tối đa 1600 px. Đây là bước client, không thay kiểm
tra server.
• Giới hạn pixel trong predict chỉ chạy sau khi model nạp thành công; không được tuyên bố v2 mặc định đã cưỡng chế cùng giới
hạn decode ở mọi nhánh.




Nguồn: services/ai/app/services/preprocessor.py:68 (mốc v1-ff905c6)
```

Audit: Phân biệt byte, pixel và resize đúng; pixel gate local chỉ sau model loaded. v1 preprocessing không mô tả mặc định v2.

### PDF trang 21

```text
PHỤ LỤC A3 · Thuận


CI/CD có provenance, backup, smoke và rollback


   CI chứng minh commit qua các cổng kiểm tra; CD chỉ phát hành artifact gắn với commit đã qua CI. Triển khai
   an toàn còn cần backup trước thay đổi, smoke sau deploy và rollback nếu kiểm tra thất bại.


• Runbook mô tả pull-based deploy agent và image tag theo SHA.
• Agent lấy bản mới sau CI xanh, sao lưu DB, chạy release rồi smoke-test.
• Smoke lỗi thì khởi động lại tag trước đó và ghi nhận commit lỗi để tránh vòng lặp.
• Máy chủ là PC nhóm nên điện/mạng là rủi ro vận hành đã chấp nhận, không phải HA cloud.




Nguồn: docs/deploy/RUNBOOK.md:15 (mốc 87bcc2e)
```

Audit: Runbook có SHA/backup/smoke/rollback; chưa kiểm agent production thực chạy và restore mới.

### PDF trang 22

```text
PHỤ LỤC A4 · Thuận


DDL, khóa ngoại, index và giới hạn quản lý schema

   PK định danh; FK bảo vệ tham chiếu; UNIQUE chống trùng; NOT NULL chặn thiếu dữ liệu; index tối ưu truy
   vấn nhưng có chi phí ghi. DDL và entity/runtime phải đồng bộ; không tuyên bố có migration chỉ vì Hibernate
   tự cập nhật schema.

• DDL v1 roles/users/refresh_tokens/locations minh họa PK, UNIQUE và FK; users.role_id dùng ON DELETE RESTRICT, refresh
token của user dùng CASCADE.
• Lựa chọn RESTRICT/CASCADE là quyết định bảo toàn dữ liệu, không dùng cascade-delete đại trà cho booking hay lịch sử giao
dịch.
• Index nên theo đường truy vấn như email, tên/tỉnh; index không tự thay kiểm uniqueness hay phân quyền.
• DDL v1 không phải schema authoritative của backend v2 đã thay thế; muốn nói số bảng phải xác định đúng phiên bản.




Nguồn: services/core/src/main/resources/db/init_schema.sql:7 (mốc v1-ff905c6)
```

Audit: DDL v1 chỉ minh họa; không gọi authoritative schema v2/migration.

### PDF trang 23

```text
PHỤ LỤC A5 · Thuận


Secret, build context và khác biệt tiêu chuẩn với thực trạng

   Secret không nằm trong git, chat, image, build args hay EXPO_PUBLIC_*. Bind mount read-only và quét git
   chưa chứng minh image sạch; phải kiểm build context, .dockerignore và artifact. Nói rõ chuẩn mục tiêu nào
   bản nộp chưa đạt.

• Đổi build context từ service sang root khiến .dockerignore riêng có thể không còn tác dụng; diễn tập đã phát hiện khóa giả lọt
image và sửa bằng ignore đệ quy.
• CI cần kiểm commit và artifact thực tạo ra; secret runtime được mount riêng, không đóng gói vào web bundle hay image công
khai.
• JWT key hardening thuộc v1; không mang lỗi/chốt JWT đó làm mô tả cơ chế session v2.
• Biên bản ghi một số mục tiêu còn thiếu: application/problem+json, Bean Validation, ddl-auto=validate và ngân sách Vision 5 giây.




Nguồn: docs/reports/submission/06_Bien_ban_xu_ly_cross_scope_va_chot_du_an.md:83 (mốc submission-2026-11-15)
```

Audit: Secret build-context và mục tiêu chưa đạt là claim lịch sử; source ignore/CI đọc được, biên bản gốc chỉ excerpt study. Không công bố giá trị khóa.

### PDF trang 24

```text
PHỤ LỤC A6 · Cả nhóm


WBS, work package và quy tắc 100%


   WBS phân rã theo sản phẩm bàn giao, không phải danh sách việc làm. Quy tắc 100%: không sót phạm vi,
   không trùng công việc, không thêm việc chưa được duyệt; bao gồm cả quản lý và kiểm thử.


• Mỗi work package có mã, sản phẩm bàn giao, chủ, thời lượng, tiêu chí nghiệm thu và bằng chứng.
• TravelAI giữ gói 1–2 tuần; Issue mang mã WBS và được thực hiện qua PR.
• Bản báo cáo sau CR-03 có 8 nhánh cấp hai và 32 work package.
• WBS là phân rã phạm vi; backlog là danh sách công việc ưu tiên; lịch trình thêm phụ thuộc và thời gian.




Nguồn: docs/reports/submission/02_WBS_and_WBS_Dictionary.md:11 (mốc submission-2026-11-15)
```

Audit: WBS 100% là quy tắc scope, 32 gói là snapshot báo cáo không là runtime.

### PDF trang 25

```text
PHỤ LỤC A7 · Cả nhóm


Vai trò, RACI và đóng góp của cả ba người

   Thuận: PM/Tech Lead, AI và DevOps (34%); Đức: backend v1 và nghiên cứu mô hình ONNX (33%); Ngọc:
   frontend/UX và tác giả stack v2 (33%). R = thực hiện; A = chịu trách nhiệm cuối/phê duyệt; C = tham vấn; I =
   được thông báo.

• Baseline RACI giao Thuận 1.1.1–1.1.3, 1.3.1–1.3.2, 1.8.2; Đức 10 gói backend; Ngọc 8 gói frontend/QA.
• CR-01 và CR-03 ghi nhận phần thực tế ngoài baseline: v2 của Ngọc, mô hình của Đức và hardening/tích hợp của Thuận.
• Backend v1 của Đức được giữ trong lịch sử/tag; không nói nó vẫn chạy trong bản nộp v2.
• ONNX: Đức huấn luyện và xuất; Ngọc viết loader/quy tắc hợp nhất; Thuận tích hợp image/CI/test.




Nguồn: .agents/rules/02_team_topology_and_role_boundaries.md:21 (mốc v1-ff905c6)
```

Audit: Attribution 34/33/33 theo hồ sơ/nhóm, không tính bằng commit; original biên bản chưa có.

### PDF trang 26

```text
PHỤ LỤC A8 · Cả nhóm


Risk, issue và bốn kiểu ứng phó


   Risk là sự kiện bất định; issue là vấn đề đã xảy ra. Trong Risk Register của nhóm: P và I chấm 1–5, điểm = P ×
   I; Avoid tránh, Mitigate giảm, Transfer chuyển giao, Accept chấp nhận có chủ và theo dõi.


• Điểm P×I là cách xếp ưu tiên theo thang định tính, không phải xác suất chính xác hay phép tính tổn thất tiền.
• Ví dụ R7: sáu PR dồn review đã xảy ra, nhóm rút kinh nghiệm PR nhỏ/WIP; R16 phát hiện lỗi trong diễn tập nâng cấp.
• R2 ghi khóa từng chia sẻ qua chat và quyết định chấp nhận/chưa xoay ở mốc báo cáo; không nói sự cố đã xử lý chỉ vì khóa
không vào git.
• Ứng phó cần owner, trigger, hành động, trạng thái và risk còn lại; chuyển giao không có nghĩa tự động hết trách nhiệm.




Nguồn: docs/reports/submission/risks.json:1 (mốc submission-2026-11-15)
```

Audit: Risk definition hợp lý; R2/key decision là hồ sơ lịch sử, không xác nhận đã rotate hay hiện an toàn.

### PDF trang 27

```text
PHỤ LỤC A9 · Đức


Đặt chỗ và thanh toán mô phỏng là máy trạng thái

   v1 createBooking tạo PENDING booking và PENDING payment trong @Transactional; process payment mô
   phỏng chuyển payment SUCCESS/FAILED và booking PAID khi thành công. Hủy booking v1 chỉ đổi trạng
   thái, không tự cập nhật/refund payment ở luồng này. v2 tại 87bcc2e có luồng khác, gồm
   CONFIRMED/CANCELLED và kiểm tra ledger trước hủy; không tuyên bố guarantee concurrency ngoài bằng
   chứng.
• v1 tạo booking ở trạng thái chờ và payment record.
• Hủy, xử lý payment và kiểm tra hợp lệ được điều phối bởi BookingServiceImpl.
• v2 có bước review/giữ chỗ trước khi chuyển PAID sau xác nhận payment.
• v2 kiểm tra lại quote/availability; hủy kiểm tra đối soát paid ledger.




Nguồn: services/core/src/main/java/com/travelai/core/service/impl/BookingServiceImpl.java:136 (mốc v1-ff905c6)
```

Audit: Đã phân biệt v1/v2 nhưng phải nói HOLD trước pay; chưa hứa concurrency beyond tests.

### PDF trang 28

```text
PHỤ LỤC A10 · Đức


RBAC ở máy chủ và kiểm tra quyền sở hữu tài nguyên


   Ẩn nút ở giao diện không phải kiểm soát truy cập. Máy chủ phải chặn thao tác theo vai trò và, với tài nguyên
   cá nhân, xác minh người gọi là chủ sở hữu hoặc quản trị viên.


• v1 hotel mutations dùng @PreAuthorize với ADMIN.
• Các thao tác review v1 giới hạn sửa/xóa cho chủ review hoặc admin.
• v2 dùng Actor.requireAdmin cho một số thao tác quản trị.
• Kiểm tra quyền phải diễn ra trước khi ghi thay đổi.




Nguồn: services/core/src/main/java/com/travelai/core/controller/HotelController.java:68 (mốc v1-ff905c6)
```

Audit: Actor owner/admin có ở v2; client guard không thay API.

### PDF trang 29

```text
PHỤ LỤC A11 · Đức


17 lớp đầu ra, 14 lớp được phép và confidence không phải
accuracy
   Model có 17 lớp nhưng cấu hình chỉ cho phép 14 lớp; ba lớp bị vô hiệu hóa. Softmax confidence là điểm của
   dự đoán, không phải độ chính xác đã đo trên tập kiểm thử độc lập.


• Mapping ONNX có 17 class.
• Cấu hình landmarks cho phép 14, tắt Cầu Rồng, Văn Miếu, Hồ Hoàn Kiếm.
• Model-only result phải được gọi là dự đoán và không tự gắn dịch vụ.
• Báo cáo nói chưa có accuracy hiệu chỉnh; cần bộ ảnh độc lập.




Nguồn: ai-service/models/classes.json:1 (mốc 87bcc2e)
```

Audit: Confidence không phải accuracy, 17/14 hợp catalog.

### PDF trang 30

```text
PHỤ LỤC A12 · Ngọc


Kiến trúc giao diện v2: Expo Router và React Native Web


   Bản nộp dùng Expo Router và React Native primitives, chạy web và hướng tới Android; không mô tả nó như
   SPA Vite cũ.


• Expo Router dùng thư mục app làm tuyến màn hình.
• Màn hình dùng component React Native để chia sẻ giao diện.
• React Native Web không chứng minh APK đã kiểm trên thiết bị.




Nguồn: apps/mobile/package.json:4 (mốc 87bcc2e)
```

Audit: Expo routes/primitives có; không xác nhận native APK.

### PDF trang 31

```text
PHỤ LỤC A13 · Ngọc


Dashboard và múi giờ


   Dashboard lấy thống kê backend; quy tắc gom tháng và múi giờ phải nhất quán. Không cộng một phần dữ
   liệu client rồi gọi là số toàn hệ thống.


• Admin UI tải resource /admin/stats.
• Mốc ngày/tháng cần thống nhất server và database.
• Phải kiểm thử timestamp sát ranh UTC và giờ Việt Nam.




Nguồn: apps/mobile/src/app/admin.tsx:27 (mốc 87bcc2e)
```

Audit: Chủ đề timezone/aggregation đúng nhưng L/T getStats chỉ counts, không chứng minh monthly revenue implementation. Không lấy yêu cầu làm tính năng đã có.

### PDF trang 32

```text
PHỤ LỤC A14 · Ngọc


Tháp kiểm thử và ranh giới bằng chứng


   Smoke công khai 15/15 không thay thế public Playwright E2E hay APK kiểm thiết bị; hai hạng mục đó còn
   mở.


• Unit test xác nhận logic nhỏ; integration kiểm phối hợp thành phần.
• E2E phụ thuộc luồng và môi trường thực tế.
• Phải nói rõ test nào đã chạy ở đâu.




Nguồn: docs/reports/submission/06_Bien_ban_xu_ly_cross_scope_va_chot_du_an.md:122 (mốc submission-2026-11-15)
```

Audit: Smoke ≠ public browser E2E ≠ APK thiết bị.

### PDF trang 33

```text
HỎI – ĐÁP · Cả nhóm · 1


Dự án giải quyết vấn đề gì và tại sao không chỉ là một ứng dụng nhận diện
ảnh?


  TravelAI giải quyết khoảng cách từ một tấm ảnh tới kế hoạch đi du lịch. Người dùng tải ảnh để tìm hiểu địa danh, xem thông
  tin và tìm tour hoặc khách sạn liên quan rồi đặt chỗ mô phỏng trong cùng luồng. Nhóm còn có cộng đồng và quản trị. Với học
  phần này, giá trị bàn giao gồm cả sản phẩm chạy được và bằng chứng quản lý như Charter, WBS, Risk Register, Issue, PR
  và CI; không chỉ là một màn hình AI.




  Dễ nói sai: Không giới thiệu như một nền tảng thanh toán thật hoặc khẳng định đã có khách hàng thương mại.
```

Audit: Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng.

### PDF trang 34

```text
HỎI – ĐÁP · Cả nhóm · 2


Nếu được hỏi một tính năng nhóm chưa làm hoặc chưa kiểm chứng, nên
trả lời thế nào?


  Em nêu đúng trạng thái thay vì cố bảo vệ bằng một tuyên bố quá mức: tính năng nào chạy, cái nào mô phỏng và cái nào còn
  mở. Chẳng hạn smoke công khai có kết quả trong hồ sơ nhưng Playwright E2E công khai và APK thiết bị chưa hoàn tất ở
  mốc đó. Sau đó giải thích tác động, lý do ưu tiên phạm vi và bước kiểm chứng tiếp theo. Với phần ngoài ownership, em giới
  thiệu luồng chung rồi mời đúng thành viên trả lời chi tiết.




  Dễ nói sai: Không đọc đáp án mẫu như kịch bản có thể thay hiểu biết; phải tự chỉ được code/test hoặc bằng chứng liên quan.
```

Audit: Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng.

### PDF trang 35

```text
HỎI – ĐÁP · Cả nhóm · 3


Nếu giảng viên yêu cầu demo VNPay thật hoặc iOS, nhóm trả lời thế nào?



  Nhóm đối chiếu Charter: bản cam kết có booking với thanh toán mô phỏng, không tích hợp VNPay/Momo thật và không cam
  kết ứng dụng iOS. Nếu bổ sung, đó là thay đổi phạm vi cần phân tích thời gian, chi phí, rủi ro rồi xin phê duyệt và cập nhật
  WBS. Chúng em sẽ demo luồng đã cam kết và nói rõ nhãn SIMULATED, không dùng mô phỏng để tạo ấn tượng có giao dịch
  tiền thật.




  Dễ nói sai: Nhầm ngoài phạm vi với lỗi chưa sửa; ngoài phạm vi đã được thống nhất, còn tiêu chí đã cam kết mà chưa đạt phải ghi là hạn chế.
```

Audit: Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng.

### PDF trang 36

```text
HỎI – ĐÁP · Cả nhóm · 4


Viết lại cả backend ngoài phân công có phải thành tích hoàn toàn tích cực
không?


  Sáng kiến có thể tạo ra sản phẩm tốt hơn, nhưng nếu không có Issue, WBS và phê duyệt kịp thời sẽ gây tích hợp trùng và
  sai lệch trách nhiệm. TravelAI ghi nhận điều đó thay vì che giấu: v2 được chấp thuận qua CR-01, còn CR-03 hợp nhất và
  phân rõ đóng góp. Bài học chung là đánh giá thay đổi trước khi đầu tư làm; PM cũng chịu trách nhiệm vì đã phát hiện muộn
  và tự chạm phạm vi thành viên khác.




  Dễ nói sai: Không trình bày CR lập sau như bằng chứng nhóm đã kiểm soát trước hoàn hảo; phải nhận điểm yếu quy trình.
```

Audit: Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng.

### PDF trang 37

```text
HỎI – ĐÁP · Thuận · 1


Nếu được hỏi AI của TravelAI chính xác bao nhiêu phần trăm, bạn trả lời
sao?


  Tôi sẽ không suy ra accuracy phần trăm từ một ảnh demo hoặc confidence score của mô hình. Báo cáo có một kiểm thử ảnh
  Tháp Rùa với điểm 0.42 và hệ thống phải cảnh báo độ tin cậy thấp; đó là bằng chứng cho ca cụ thể, không đại diện cho toàn
  bộ dữ liệu. Mô hình ONNX nội bộ được giữ tắt mặc định, có vấn đề nhận nhầm ảnh ngoài lớp và chưa được hiệu chỉnh bằng
  bộ ảnh độc lập.




  Dễ nói sai: Đánh đồng confidence/softmax với accuracy hoặc trả lời một tỷ lệ không có benchmark.
```

Audit: Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng.

### PDF trang 38

```text
HỎI – ĐÁP · Thuận · 2


So sánh ba CR của TravelAI và nêu vì sao nhóm cần lập CR trước khi làm.



  CR-01 xử lý thay stack bản nộp sang TravelAI 2.0, với tác động tới phạm vi, tích hợp và lịch. CR-02 đổi hạ tầng từ cloud trả
  phí sang máy của nhóm cộng Cloudflare Tunnel để giữ chi phí thấp, nhưng chấp nhận phụ thuộc điện và mạng. CR-03 giải
  quyết hai stack và nhiều đường tích hợp bằng một main dựa trên v2, thêm 1.3.4, 1.4.4, 1.8.7 và lưu v1 ở tag.




  Dễ nói sai: Chỉ ghi CR lúc đóng thẻ, làm cho đội đã đầu tư vào phương án chưa được duyệt.
```

Audit: Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng.

### PDF trang 39

```text
HỎI – ĐÁP · Thuận · 3


Hãy nêu ba giới hạn quan trọng của bản nộp và cách trả lời khi bị hỏi vì sao
chưa làm.


  Thứ nhất, thanh toán chỉ mô phỏng; không có giao dịch tiền thật và giao diện/API phải thể hiện rõ SIMULATED. Thứ hai, mô
  hình ONNX nội bộ chưa hiệu chỉnh và tắt mặc định, vì dữ liệu ngoài lớp có thể bị gán nhầm; cần tập ảnh độc lập và đánh giá
  trước khi bật. Thứ ba, tại snapshot báo cáo ngày 15/11, E2E Playwright trên URL công khai và APK thử trên thiết bị chưa
  hoàn tất; bảng tin cho khách cũng còn hạn chế.




  Dễ nói sai: Biến roadmap thành tuyên bố đã giao hoặc dùng chữ 'end-to-end' để ngụ ý giao dịch tài chính thật.
```

Audit: Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng.

### PDF trang 40

```text
HỎI – ĐÁP · Thuận · 4


Vì sao khóa API bị chia sẻ qua chat không còn chỉ là risk, và tại sao trạng
thái Accept không có nghĩa là an toàn?


  Trước sự kiện, khả năng khóa bị lộ là rủi ro. Khi tài liệu ghi khóa đã được chia sẻ qua chat ngày 3/11, đó là sự kiện đã xảy ra:
  cần xử lý như issue/sự cố, đánh giá phạm vi truy cập và quyết định xoay khóa. Risk Register vẫn hữu ích để ghi hậu quả còn
  lại hoặc nguy cơ tái diễn.




  Dễ nói sai: Gọi một sự cố đã xảy ra là risk mở để né trách nhiệm xử lý, hoặc coi Accept là đóng sự cố.
```

Audit: Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng.

### PDF trang 41

```text
HỎI – ĐÁP · Đức · 1


Bạn chịu trách nhiệm phần nào, và phần nào không phải do bạn triển khai
trong sản phẩm cuối?


  Phần chính của tôi là các gói backend v1 và quy tắc nghiệp vụ như chặn xóa dịch vụ đã có đặt chỗ. Báo cáo phân bổ đóng
  góp theo khối lượng WBS là 34/33/33, trong đó Đức 33%, không phải đếm commit. Backend v1 được lưu ở tag nhưng không
  chạy trong bản nộp vì v2 thay thế chức năng. Ngoài phạm vi RACI ban đầu, tôi làm dataset 17 địa danh, huấn luyện và xuất
  ONNX; nhóm hợp thức hóa phần này thành WBS 1.3.4. Loader, quy tắc hợp nhất và tích hợp CI có chủ sở hữu khác, nên tôi
  phân biệt rõ phần mình với phần phối hợp.




  Dễ nói sai: Không nói v1 là sản phẩm đang triển khai hoặc nhận ownership cho loader/danh mục tỉnh v2.
```

Audit: Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng.

### PDF trang 42

```text
HỎI – ĐÁP · Đức · 2


Bạn huấn luyện gì và hệ thống đang làm gì khi nhận ảnh?



  Phần tôi phụ trách là dataset gồm 17 địa danh, huấn luyện EfficientNetV2-S và xuất mô hình ONNX, được báo cáo gắn với
  commit 2425d01. Đó là công việc huấn luyện ngoài runtime. Khi dịch vụ chạy, bộ nạp ONNX tạo inference session, tiền xử lý
  ảnh rồi suy luận nhãn. Gói này được tích hợp như mô hình tùy chọn và tắt mặc định; nếu file mô hình thiếu, dịch vụ vẫn phải
  chạy theo luồng cũ. Tôi không mô tả inference trực tuyến là huấn luyện.




  Dễ nói sai: Không tuyên bố mô hình tự học từ ảnh người dùng trong production.
```

Audit: Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng.

### PDF trang 43

```text
HỎI – ĐÁP · Đức · 3


Bạn chứng minh tính đúng đắn của một luồng booking như thế nào?



  Tôi bắt đầu từ một fixture có người dùng, dịch vụ và trạng thái ban đầu rõ ràng. Sau đó thực hiện tạo booking, xác nhận
  thanh toán mô phỏng hoặc hủy, rồi đọc lại booking, payment và lịch sử để so sánh trạng thái mong đợi. Tôi bổ sung ca âm
  như actor không phải chủ, không đủ chỗ hoặc xóa dịch vụ đang được dùng. Nếu viện dẫn kết quả báo cáo, tôi ghi rõ đó là
  snapshot 15/11/2026 và revision tương ứng; con số kiểm thử không tự chứng minh mọi trường hợp đã được bao phủ.




  Dễ nói sai: Không trình bày số test cũ như kết quả vừa chạy hôm nay.
```

Audit: Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng.

### PDF trang 44

```text
HỎI – ĐÁP · Đức · 4


Đối soát booking/payment của v1 và v2 khác nhau thế nào?



  Ở v1, BookingAuditServiceImpl.updateBookingStatus cập nhật trạng thái và ghi note nhưng code được kiểm tra không lưu
  status-history record riêng. reconcilePayment cập nhật reconciliation status và thời điểm, có thể lưu transaction
  reference/audit note; thống kê dựa vào payment được đánh dấu RECONCILED. Đây không phải phép so khớp với sổ ledger
  độc lập. Ở v2 revision 87bcc2e, khi hủy booking, dịch vụ tính tổng CHARGE từ BankTransaction và yêu cầu bằng totalPaid;
  nếu lệch thì từ chối tiếp tục. Sau đó ghi REFUND và CANCELLATION_FEE cùng ReservationHistory. Đây là kiểm tra cụ thể
  tại luồng hủy, không nên suy rộng thành bảo đảm mọi giao dịch hay đồng thời.




  Dễ nói sai: Không đồng nhất note/cờ reconciliation v1 với đối soát ledger v2; không nói lịch sử trạng thái v1 được lưu thành entity riêng.
```

Audit: Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng.

### PDF trang 45

```text
HỎI – ĐÁP · Ngọc · 1


Nếu mô hình và Google trả địa danh khác nhau thì sao?



  Em giữ rõ trạng thái identified, predicted hoặc unknown và lý do, không dùng confidence để bảo đảm kết quả đúng. Model
  nội bộ tùy chọn có lớp bị tắt; chỉ model nhận ra thì chưa đủ để tự gắn dịch vụ. Một địa danh khác từ Google có thể phủ quyết
  việc xác nhận model; UI phải giữ cảnh báo và hướng dẫn người dùng kiểm tra/chụp lại. Đây là quy tắc xử lý bất định, không
  phải cam kết model đã đạt một tỷ lệ accuracy hay đang bật mặc định.




  Dễ nói sai: Nói confidence cao luôn đúng hoặc mô hình đã bật mặc định.
```

Audit: Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng.

### PDF trang 46

```text
HỎI – ĐÁP · Ngọc · 2


Mô tả đóng góp v2 thế nào để không nhận nhầm phần người khác?



  Tôi nêu mình làm giao diện v1 và viết lại TravelAI 2.0; việc đổi nền được thông qua CR-01 và hợp nhất theo CR-03. Các
  phần hardening/merge có đóng góp của thành viên khác cần ghi riêng. Tỷ lệ nhóm thống nhất dựa trên WBS, không phải số
  commit; APK và public E2E vẫn còn mở.




  Dễ nói sai: Đếm commit để suy luận công sức hoặc nhận toàn bộ hardening là cá nhân.
```

Audit: Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng.

### PDF trang 47

```text
HỎI – ĐÁP · Ngọc · 3


Có thể khẳng định public E2E và Android đã nghiệm thu không?



  Không. Hồ sơ ghi smoke công khai 15/15, nhưng Playwright E2E trên URL công khai và APK kiểm trên thiết bị chưa làm. Tôi
  phân biệt test nội bộ, smoke và E2E theo môi trường; chỉ khẳng định kết quả có bằng chứng chạy thật.




  Dễ nói sai: Đồng nhất browser cục bộ với public E2E hoặc web build với APK thiết bị.
```

Audit: Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng.

### PDF trang 48

```text
HỎI – ĐÁP · Ngọc · 4


Mã hóa khi lưu khác E2EE thế nào?



  Mã hóa khi lưu bảo vệ dữ liệu ở tầng lưu trữ nhưng không tự chứng minh server không thể đọc nội dung. E2EE đòi hỏi chỉ
  thiết bị gửi/nhận có khả năng giải mã. Khi bảo vệ, tôi nêu đúng cơ chế và giới hạn đã kiểm chứng, không dùng hai thuật ngữ
  thay thế nhau.




  Dễ nói sai: Gọi E2EE chỉ vì server có gọi hàm mã hóa.
```

Audit: Đây là đáp án hướng dẫn lịch sử, đối chiếu 07 và source; không xem là test result hay lời thoại cuối cùng.
