# Phân tích riêng từng trang trong 48 trangPDF

Ngày đối chiếu: 22/11/2026 (Asia/Ho_Chi_Minh). Theo xác nhận cuối của Ngọc trong chat: **23/11 lên trình bày trước; nếu pass thì không cần dự buổi chính thức 30/11**. Đây là thông tin người dùng xác nhận, chưa có thông báo giảng viên đính kèm. Không dùng lịch cũ 16/11 trong hồ sơ 15/11 làm lịch hiện hành.

Quy ước nguồn: `L:` là working tree `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c78759701675f23e8f7b512ef56a07c0dc7` **cộng sửa đổi chưa commit**. `T:` là bản main nhóm đã lưu ở `/tmp/travelai-audit/team-current`, revision `1810727e2a31370655c138ddfdaea14c010ab6f2`. `V1:` là `/home/ngoc49/WorkSpace/travelai-team-work`, HEAD `a43436d`. `GV:` là tài liệu gốc trong `/home/ngoc49/Downloads`; số p là **trang vật lý PDF**, không phải số in ở footer. `HS:` là hồ sơ TravelAI trong Downloads, cũng dùng trang vật lý. Mọi file: dòng `L:` phải mở trên working tree này; không gắn dòng local cho production.

VERIFIED = xác nhận trong phạm vi nêu rõ; PARTIAL = có một phần bằng chứng; NOT FOUND = chưa tìm được trong nguồn đã khảo sát; UNKNOWN = chưa xác định được. “Có source”, “test PASS”, “đã merge”, “đã deploy”, “được stakeholder nghiệm thu” là các kết luận riêng. Kiến thức diễn giải bổ sung và prompt tái dựng luôn được ghi nhãn, không phải lời giảng hay lịch sử đã phục hồi.

## Ma trận đủ 48 trang: 18 chính +14 phụ lục +16 hỏi đáp

Mã G3/G4/N1/N2/N3 và A1…A14 được xác định từ yêu cầu/study/PDF. Mã có dấu`*` chỉ là **nhãn tra cứu của audit** vì PDF không hiện ID G/T/D tương ứng; không bịa ID gốc. Các Q là ký tự tra cứu theo owner/thứ tự trong PDF. Nội dung text đầy đủ từng trang được giữ ở cuối file để học không cần bản web.

| Trang | Mã slide | Nội dung | Thuật ngữ quản trị | Bằng chứng | Ai phụ trách | Claim cần giới hạn / câu hỏi |
|---|---|---|---|---|---|---|
| 1 | G1 | Đây là đâu? | Business case / elicitation | HSCharterp 3–4 | Cả nhóm | Ảnh minh họa không là bằng chứng nhóm đã interview user; Có bằng chứng nhu cầu nào? |
| 2 | G2 | TravelAI và ba thành viên | Charter / stakeholder / role | HSCharterp 3, p7 | Cả nhóm | Mô tả vai trò không gán mọi dòng code theo tên; Ngọc chịu phần nào? |
| 3 | G3 | Xong đồ án, cả nhóm rủ nhau đi chơi | Problem statement / business case | HSCharterp 3; GV Week 02 p5 | Ngọc | Vài giây là story value, chưa đo lại p 95; Nhu cầu này được xác minh thế nào? |
| 4 | G4 | Bốn bước từ tấm ảnh đến chuyến đi | Scope / deliverables / dependency | HSCharterp 4–5; issue 8/9/13 | Ngọc | Booking/payment mô phỏng; không hứa AI luôn đúng; Mỗi bước liên quan WBS nào? |
| 5 | D1* | Thầy nhận được gì khi bàn giao | Acceptance / handover | HSCharterp 8; #49/#50 OPEN | Đức | Web và Android chạy thật cần đổi thành shared source, APK chưa nghiệm thu; Android đã kiểm thiết bị chưa? |
| 6 | G6* | Ba người, ba phần, một sản phẩm | Resource / RACI | HS Report p 9–10; #58/#59 | Cả nhóm | Backendv 1 Đức được thay bằng v 2 Ngọc; hardening Thuận; Vì sao backend bản nộp không là toàn bộ code Đức? |
| 7 | T1* | AI nhận ra địa danh trong vài giây | Quality / risk / NFR | FR-005; HS Report p 20 | Thuận | Chưacóp 95 benchmark, không gọi accuracy; Vài giây đã đo trong điều kiện nào? |
| 8 | T2* | Nhóm làm việc công khai | Kanban / monitoring / configuration | GitHub issues/PR; HS Report p 13–14 | Thuận | 31/29/134 snapshot 20/11; count không là progress/effort; Closed khác merged thế nào? |
| 9 | T3* | Mỗi lần sửa đều tự kiểm tra | QA gates / cost | HS Report p 14–16; GV Week 06 p34 | Thuận | 88/18/15 lịch sử 15/11; 0 đ hạ tầng không phải tổng cost; CI xanh có chứng minh mọi FR PASS không? |
| 10 | T4* | Thay đổi lớn ghi lại rồi quyết định | Change / baseline | HS Report p 18–19 | Thuận | Cross-scope đã làm trước một số CR; không nói kiểm soát trước hoàn hảo; Ba CR khác nhau thế nào? |
| 11 | T5* | Giao diện quản trị mới | Change / attribution | PR67–71; issue 8 | Thuận | Ngọc không nhận giao diện admin mới của Thuận; Làm thêm có qua thay đổi phạm vi không? |
| 12 | D2* | Giá và chính sách trước khi trả tiền | Quality / AC / transaction risk | BookingService: 184, 293; contract booking | Đức | Có HOLD trước pay; chỉ CONFIRMED sau pay, nên claim chỉ giữ chỗ sau pay cần sửa; HOLD khác CONFIRMED thế nào? |
| 13 | D3* | Đơn qua các bước, ai thấy đơn mình | Quality / security acceptance | BookingService: 351, 540; FR-025 | Đức | Không trộn payment state với reservation state v 1/v2; Ai thực thi ownership? |
| 14 | D4* | Mô hình: phạm vi và giới hạn | Scope / risk / acceptance | Issue 58; classes/shared config; FR-005/006 | Đức | 17 landmark không là 5 culturalYOLO; model tắt mặc định; 14 lớp có nghĩa accuracy bao nhiêu? |
| 15 | N1 | Một ứng dụng web và Android | Reuse / resource / platform quality | Issue 59; Expo; HSWBS 1.8.6 | Ngọc | Shared code không chứng minh native parity; same province không nearest; Vì sao chưa thể nói APK nghiệm thu? |
| 16 | N2 | Chuyến đi, bảng tin và tin nhắn | Work package / quality / privacy | #13/#15; BookingService/PostController/ChatDeliveryService | Ngọc | R14 guest feed mở; at-rest không E2EE; Bài chưa duyệt có bị lộ không? |
| 17 | N3 | Kiểm thử UI và việc còn mở | QC / DoD / closing | HS Report p 14–15; #49/#50; 30 portable audit | Ngọc | 14/14 snapshot 15/11; 30 local không thay E2E/APK; Test nào đã chạy, test nào chưa? |
| 18 | G18* | Mời thầy dùng thử | Handover / stakeholder validation | PublicURL; GV Week 13 p9 | Cả nhóm | Dùng synthetic/demo, không hứa production current đã được audit; Nếu mạng hoặc AI lỗi thì xử lý thế nào? |
| 19 | A1 | Ranh giới dịch vụ và reverse proxy | Architecture risk / ownership | T: docker-compose.yml: 10 | Thuận | Tách service không tự là HA/microservices; Caddy/Tunnel giải quyết risk gì? |
| 20 | A2 | Tiền xử lý ảnh: ba giới hạn | Risk / quality / security | V 1 preprocessor: 68; Lmain.py: 926 | Thuận | Byte/pixel/model input khác nhau; không trộn version; 10 MB có chặn ảnh giải nén lớn không? |
| 21 | A3 | Provenance, backup, smoke, rollback | Release / risk response | T: docs/deploy/RUNBOOK.md: 15 | Thuận | Runbook không là evidence vừa deploy; Có rollback đã kiểm được chưa? |
| 22 | A4 | DDL, khóa ngoại, index, schema | Quality / migration control | V 1 db/init_schema.sql: 7; Lstoragecontract | Thuận | DDL v1 không author it at iv ev 2; update không reviewed migration; Có SQL nghĩa là đã apply chưa? |
| 23 | A5 | Secret và build context | Security / QA / residual risk | Study biên bản 06: 83; R16 | Thuận | Không git không đồng nghĩa không lộ chat/image; R2 chưa xoay theo hồ sơ; Secret scan kiểm những lớp nào? |
| 24 | A6 | WBS và 100% rule | Scope / WBS | HSWBSp 3–4; GV Week 03 p4–5 | Cả nhóm | 100% tỷ trọng không chứng minh 100% scope; Work package khác task thế nào? |
| 25 | A7 | Vai trò/RACI/đóng góp | Resource / accountability | HS Report p 9–10; issue 58/59 | Cả nhóm | 34/33/33 theo thỏa thuận không theo commit; Ai R/A/C/I cho thay đổi? |
| 26 | A8 | Risk, issue, bốn ứng phó | Risk lifecycle | Workbook Cập nhật 2 A6: K 21; GV Week 06 p5, 16 | Cả nhóm | Scale workbook khác slide; Accept không safe; Risk nào đã thành issue? |
| 27 | A9 | Booking/payment state machine | Quality / integration risk | V 1 BookingServiceImpl: 136; LBookingService: 293 | Đức | Phân biệt state v 1/v2, ledger assertion không bao phủ mọi concurrency; Hủy có luôn refund không? |
| 28 | A10 | RBAC và ownership | Security / acceptance | V 1 HotelController: 68; LApiSecurity: 29 | Đức | Ẩn nút không là authorization; Biết booking ID có đọc được không? |
| 29 | A11 | 17/14 và confidence≠accuracy | AI quality / release eligibility | Issue 58; FR-005/007; classes.json | Đức | Thiếu dataset độc lập; đừng suy accuracy từ softmax; Cần gì trước bật model? |
| 30 | A12 | ExpoRouter/ReactNativeWeb | Reuse / technical resource | Lapps/mobile/package.json: 4 | Ngọc | Code chia sẻ không thay native journey; Web và Android khác nhau ở đâu? |
| 31 | A13 | Dashboard/múi giờ | Quality / AC / measurement | LAdminController: 48; HSWBS 1.7.1 | Ngọc | Local có count không có monthly revenue; mockv 1 không bù được; Gom tháng theo múi giờ nào? |
| 32 | A14 | Tháp kiểm thử/ranh giới | Quality / closing | HS Report p 14–15; GV Week 06 p33 | Ngọc | Smoke 15/15 không đủ public E2E/native; Vì sao còn việc QA sau CI? |
| 33 | Q-Cả nhóm-1 | Vấn đề và giá trị quản trị | Charter / business case | HSCharterp 3–4 | Cả nhóm | Không tự gán khách hàng thương mại; Dự án chỉ là nhận diện ảnh? |
| 34 | Q-Cả nhóm-2 | Cách nói điều chưa làm | DoD / risk transparency | #49/#50; HSWBSp 11–12 | Cả nhóm | Nêu đúng snapshot và evidence; Thiếu test thì báo cáo sao? |
| 35 | Q-Cả nhóm-3 | VNPay thật/iOS ngoài scope | Scope / change | HSCharterp 5 | Cả nhóm | Spec cá nhân iOS khác bản nộp; Ngoài phạm vi khác lỗi thế nào? |
| 36 | Q-Cả nhóm-4 | Viết lại ngoài phân công | RACI / change / accountability | CR-01/03; Report p 21 | Cả nhóm | Không hợp thức hóa thành prior approval; Làm thêm có luôn là tốt? |
| 37 | Q-Thuận-1 | Accuracy của AI | Quality / acceptance | FR-005; issue 58 | Thuận | Confidence không accuracy; AI chính xác bao nhiêu? |
| 38 | Q-Thuận-2 | So ba CR | Change control | HS Report p 18–19 | Thuận | Nêu tác động và thẩm quyền; Tại sao cần CR trước làm? |
| 39 | Q-Thuận-3 | Ba giới hạn bản nộp | Scope / quality / closing | #49/#50/#58; HS Report p 20–22 | Thuận | Roadmap không là delivered; Những gì chưa hoàn tất? |
| 40 | Q-Thuận-4 | Key chia sẻ và Accept | Risk vs issue / security | Workbook Cập nhật 2 A7: K 7 | Thuận | Không nói risk đã đóng/đã xoay; Accept có nghĩa an toàn? |
| 41 | Q-Đức-1 | Đóng góp và v1/v2 | Resource / configuration | HS Report p 9–10 | Đức | Không gọi backend v 1 đang chạy; Công sức được ghi nhận thế nào? |
| 42 | Q-Đức-2 | Training khác inference | Scope / technical risk | Issue 58; FR-007 | Đức | Không nói tự học trên user ảnh; Ai huấn luyện, ai tích hợp? |
| 43 | Q-Đức-3 | Chứng minh booking đúng | Quality / acceptance | BookingTransactionsTest; HS Report p 14 | Đức | Tên Test không là PASS mới; Fixture và ca âm là gì? |
| 44 | Q-Đức-4 | Đối soát v1/v2 | Quality / auditability | V 1 BookingAuditService; LBookingService: 351 | Đức | Note/cờ không là ledger proof; Đối soát chứng minh ở đâu? |
| 45 | Q-Ngọc-1 | Model khác Google | AI risk / honest UX | Issue 58; Lmain.py: 964 | Ngọc | Không bật mặc định/không confidence guarantee; Mâu thuẫn provider xử lý sao? |
| 46 | Q-Ngọc-2 | Đóng góp v2 | RACI / CR / attribution | CR-01/03; issue 59; Report p 9–10 | Ngọc | Không nhận hardening/training của người khác; Vì sao commit Ngọc ít? |
| 47 | Q-Ngọc-3 | Public E2E/Android nghiệm thu | QC / closure | Issue 49/50 OPEN; HS Report p 24–25 | Ngọc | Không đồng nhất web build/device; Có nghiệm thu Android chưa? |
| 48 | Q-Ngọc-4 | At-rest khác E2EE | Privacy / security / truthful claim | LMessageEncryption; GV Week 10 p12 | Ngọc | Server giải mã được thì không là E2EE; Mã hóa bảo vệ khỏi ai? |

## Trang 01 — G1: Đây là đâu?

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p1; ảnh bảng/QR cần mở PDF):

```text
Đây là đâu?
```

**Phân tích quản trị: ** Business case / elicitation. Nguồn đối chiếu: HSCharterp 3–4. Người phụ trách: Cả nhóm. **Giới hạn claim: ** Ảnh minh họa không là bằng chứng nhóm đã interview user. **Câu hỏi: ** Có bằng chứng nhu cầu nào?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 02 — G2: TravelAI và ba thành viên

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p2; ảnh bảng/QR cần mở PDF):

```text
TravelAI
Chụp một tấm ảnh. Biết ngay đó là đâu.


 Trần Minh Thuận                       Hoàng Văn Đức                     Lê Văn Ngọc
 quản lý dự án, AI, đưa sản phẩm lên   máy chủ, đặt chỗ, thanh toán mô   ứng dụng web và Android
 web                                   phỏng




   Cả nhóm                                                                                         2 / 18
```

**Phân tích quản trị: ** Charter / stakeholder / role. Nguồn đối chiếu: HSCharterp 3, p7. Người phụ trách: Cả nhóm. **Giới hạn claim: ** Mô tả vai trò không gán mọi dòng code theo tên. **Câu hỏi: ** Ngọc chịu phần nào?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 03 — G3: Xong đồ án, cả nhóm rủ nhau đi chơi

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p3; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Problem statement / business case. Nguồn đối chiếu: HSCharterp 3; GV Week 02 p5. Người phụ trách: Ngọc. **Giới hạn claim: ** Vài giây là story value, chưa đo lại p 95. **Câu hỏi: ** Nhu cầu này được xác minh thế nào?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 04 — G4: Bốn bước từ tấm ảnh đến chuyến đi

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p4; ảnh bảng/QR cần mở PDF):

```text
Bốn bước từ tấm ảnh đến chuyến đi


  1                    2                       3                      4

Chọn ảnh             AI cho biết             Chọn dịch vụ           Đặt và đi

Chụp hoặc chọn một   Tên và mô tả địa danh   Tour, khách sạn cùng   Chuyến đi nằm trong lịch
ảnh                                          vùng                   trình




 Phần của Ngọc                                                                        4 / 18
```

**Phân tích quản trị: ** Scope / deliverables / dependency. Nguồn đối chiếu: HSCharterp 4–5; issue 8/9/13. Người phụ trách: Ngọc. **Giới hạn claim: ** Booking/payment mô phỏng; không hứa AI luôn đúng. **Câu hỏi: ** Mỗi bước liên quan WBS nào?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 05 — D1*: Thầy nhận được gì khi bàn giao

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p5; ảnh bảng/QR cần mở PDF):

```text
Thầy nhận được gì khi bàn giao

 ✓    Web và Android chạy thật

 ✓    Trang quản trị đơn hàng

 ✓    Mã nguồn công khai trên GitHub

 ✓    Bộ tài liệu quản lý dự án

 ✓    Tự kiểm tra, tự đưa lên web


 Phần của Đức                          5 / 18
```

**Phân tích quản trị: ** Acceptance / handover. Nguồn đối chiếu: HSCharterp 8; #49/#50 OPEN. Người phụ trách: Đức. **Giới hạn claim: ** Web và Android chạy thật cần đổi thành shared source, APK chưa nghiệm thu. **Câu hỏi: ** Android đã kiểm thiết bị chưa?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 06 — G6*: Ba người, ba phần, một sản phẩm

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p6; ảnh bảng/QR cần mở PDF):

```text
Ba người, ba phần, một sản phẩm


Thuận                        Đức                         Ngọc
Quản lý dự án                Máy chủ                     Ứng dụng

Nhận diện ảnh bằng AI, đưa   Tài khoản, đặt chỗ, thanh   Giao diện web và Android,
sản phẩm lên web, quản lý    toán mô phỏng, mô hình      chuyến đi của tôi, bảng tin
thay đổi và rủi ro           nhận diện




  Cả nhóm                                                                              6 / 18
```

**Phân tích quản trị: ** Resource / RACI. Nguồn đối chiếu: HS Report p 9–10; #58/#59. Người phụ trách: Cả nhóm. **Giới hạn claim: ** Backendv 1 Đức được thay bằng v 2 Ngọc; hardening Thuận. **Câu hỏi: ** Vì sao backend bản nộp không là toàn bộ code Đức?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 07 — T1*: AI nhận ra địa danh trong vài giây

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p7; ảnh bảng/QR cần mở PDF):

```text
AI nhận ra địa danh trong vài giây


 Gửi ảnh, vài giây có tên địa danh và mô tả


 AI nói rõ mình chưa chắc chắn tuyệt đối


 Kết quả kèm nguồn để đọc thêm




 Phần của Thuận                               7 / 18
```

**Phân tích quản trị: ** Quality / risk / NFR. Nguồn đối chiếu: FR-005; HS Report p 20. Người phụ trách: Thuận. **Giới hạn claim: ** Chưacóp 95 benchmark, không gọi accuracy. **Câu hỏi: ** Vài giây đã đo trong điều kiện nào?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 08 — T2*: Nhóm làm việc công khai

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p8; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Kanban / monitoring / configuration. Nguồn đối chiếu: GitHub issues/PR; HS Report p 13–14. Người phụ trách: Thuận. **Giới hạn claim: ** 31/29/134 snapshot 20/11; count không là progress/effort. **Câu hỏi: ** Closed khác merged thế nào?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 09 — T3*: Mỗi lần sửa đều tự kiểm tra

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p9; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** QA gates / cost. Nguồn đối chiếu: HS Report p 14–16; GV Week 06 p34. Người phụ trách: Thuận. **Giới hạn claim: ** 88/18/15 lịch sử 15/11; 0 đ hạ tầng không phải tổng cost. **Câu hỏi: ** CI xanh có chứng minh mọi FR PASS không?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 10 — T4*: Thay đổi lớn ghi lại rồi quyết định

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p10; ảnh bảng/QR cần mở PDF):

```text
Thay đổi lớn đều được ghi lại rồi mới quyết định


    CR-01                CR-02                    CR-03


 Chuyển sang bản 2.0   Bỏ cloud trả phí        Hợp nhất mã nguồn

 Cả web và Android     Dùng máy nhóm, 0 đồng   Ba phần thành một bản




  Phần của Thuận                                                       10 / 18
```

**Phân tích quản trị: ** Change / baseline. Nguồn đối chiếu: HS Report p 18–19. Người phụ trách: Thuận. **Giới hạn claim: ** Cross-scope đã làm trước một số CR; không nói kiểm soát trước hoàn hảo. **Câu hỏi: ** Ba CR khác nhau thế nào?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 11 — T5*: Giao diện quản trị mới

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p11; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Change / attribution. Nguồn đối chiếu: PR67–71; issue 8. Người phụ trách: Thuận. **Giới hạn claim: ** Ngọc không nhận giao diện admin mới của Thuận. **Câu hỏi: ** Làm thêm có qua thay đổi phạm vi không?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 12 — D2*: Giá và chính sách trước khi trả tiền

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p12; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Quality / AC / transaction risk. Nguồn đối chiếu: BookingService: 184, 293; contract booking. Người phụ trách: Đức. **Giới hạn claim: ** Có HOLD trước pay; chỉ CONFIRMED sau pay, nên claim chỉ giữ chỗ sau pay cần sửa. **Câu hỏi: ** HOLD khác CONFIRMED thế nào?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 13 — D3*: Đơn qua các bước, ai thấy đơn mình

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p13; ảnh bảng/QR cần mở PDF):

```text
Đơn đi qua các bước rõ ràng, ai chỉ thấy đơn của mình



 Chờ thanh toán   →   Thành công   →   Đã xác nhận   →   Đã hủy



 Máy chủ kiểm tra quyền
 Mỗi người chỉ thấy đơn của mình
 Chỉ quản trị viên sửa danh mục




  Phần của Đức                                                    13 / 18
```

**Phân tích quản trị: ** Quality / security acceptance. Nguồn đối chiếu: BookingService: 351, 540; FR-025. Người phụ trách: Đức. **Giới hạn claim: ** Không trộn payment state với reservation state v 1/v2. **Câu hỏi: ** Ai thực thi ownership?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 14 — D4*: Mô hình: phạm vi và giới hạn

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p14; ảnh bảng/QR cần mở PDF):

```text
Mô hình nhận diện: nói rõ phạm vi và giới hạn



  ✓        Mô hình thử nghiệm học 17 địa danh, cấu hình dùng 14



   !       Gói tùy chọn, tắt mặc định, chưa có kiểm thử độc lập



   i       Ứng dụng dựa chính vào Google Cloud Vision




  Phần của Đức                                                    14 / 18
```

**Phân tích quản trị: ** Scope / risk / acceptance. Nguồn đối chiếu: Issue 58; classes/shared config; FR-005/006. Người phụ trách: Đức. **Giới hạn claim: ** 17 landmark không là 5 culturalYOLO; model tắt mặc định. **Câu hỏi: ** 14 lớp có nghĩa accuracy bao nhiêu?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 15 — N1: Một ứng dụng web và Android

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p15; ảnh bảng/QR cần mở PDF):

```text
Một ứng dụng chạy trên cả web và Android


 Chọn địa danh, thấy ngay tour và khách sạn
 cùng tỉnh

 Cùng một mã nguồn cho web và điện thoại


 Giao diện tiếng Việt, dễ dùng




 Phần của Ngọc                                15 / 18
```

**Phân tích quản trị: ** Reuse / resource / platform quality. Nguồn đối chiếu: Issue 59; Expo; HSWBS 1.8.6. Người phụ trách: Ngọc. **Giới hạn claim: ** Shared code không chứng minh native parity; same province không nearest. **Câu hỏi: ** Vì sao chưa thể nói APK nghiệm thu?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 16 — N2: Chuyến đi, bảng tin và tin nhắn

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p16; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Work package / quality / privacy. Nguồn đối chiếu: #13/#15; BookingService/PostController/ChatDeliveryService. Người phụ trách: Ngọc. **Giới hạn claim: ** R14 guest feed mở; at-rest không E2EE. **Câu hỏi: ** Bài chưa duyệt có bị lộ không?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 17 — N3: Kiểm thử UI và việc còn mở

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p17; ảnh bảng/QR cần mở PDF):

```text
Kiểm thử giao diện và những việc còn mở



  ✓       14/14 bài kiểm tra ứng dụng đạt (đo 15/11/2026)



  !       Cài thử bản Android trên điện thoại thật còn mở



  i       Kiểm thử trình duyệt trên địa chỉ công khai còn mở




 Phần của Ngọc                                                 17 / 18
```

**Phân tích quản trị: ** QC / DoD / closing. Nguồn đối chiếu: HS Report p 14–15; #49/#50; 30 portable audit. Người phụ trách: Ngọc. **Giới hạn claim: ** 14/14 snapshot 15/11; 30 local không thay E2E/APK. **Câu hỏi: ** Test nào đã chạy, test nào chưa?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 18 — G18*: Mời thầy dùng thử

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p18; ảnh bảng/QR cần mở PDF):

```text
Mời thầy dùng thử ngay

      travelai.minhthuan.dev

 Quét mã hoặc mở đường dẫn, chọn một tấm ảnh bất
 kỳ

 Cảm ơn thầy đã lắng nghe. Nhóm sẵn sàng trả lời câu
 hỏi.




                                                       18 / 18
```

**Phân tích quản trị: ** Handover / stakeholder validation. Nguồn đối chiếu: PublicURL; GV Week 13 p9. Người phụ trách: Cả nhóm. **Giới hạn claim: ** Dùng synthetic/demo, không hứa production current đã được audit. **Câu hỏi: ** Nếu mạng hoặc AI lỗi thì xử lý thế nào?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 19 — A1: Ranh giới dịch vụ và reverse proxy

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p19; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Architecture risk / ownership. Nguồn đối chiếu: T: docker-compose.yml: 10. Người phụ trách: Thuận. **Giới hạn claim: ** Tách service không tự là HA/microservices. **Câu hỏi: ** Caddy/Tunnel giải quyết risk gì?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 20 — A2: Tiền xử lý ảnh: ba giới hạn

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p20; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Risk / quality / security. Nguồn đối chiếu: V 1 preprocessor: 68; Lmain.py: 926. Người phụ trách: Thuận. **Giới hạn claim: ** Byte/pixel/model input khác nhau; không trộn version. **Câu hỏi: ** 10 MB có chặn ảnh giải nén lớn không?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 21 — A3: Provenance, backup, smoke, rollback

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p21; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Release / risk response. Nguồn đối chiếu: T: docs/deploy/RUNBOOK.md: 15. Người phụ trách: Thuận. **Giới hạn claim: ** Runbook không là evidence vừa deploy. **Câu hỏi: ** Có rollback đã kiểm được chưa?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 22 — A4: DDL, khóa ngoại, index, schema

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p22; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Quality / migration control. Nguồn đối chiếu: V 1 db/init_schema.sql: 7; Lstoragecontract. Người phụ trách: Thuận. **Giới hạn claim: ** DDL v1 không author it at iv ev 2; update không reviewed migration. **Câu hỏi: ** Có SQL nghĩa là đã apply chưa?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 23 — A5: Secret và build context

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p23; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Security / QA / residual risk. Nguồn đối chiếu: Study biên bản 06: 83; R16. Người phụ trách: Thuận. **Giới hạn claim: ** Không git không đồng nghĩa không lộ chat/image; R2 chưa xoay theo hồ sơ. **Câu hỏi: ** Secret scan kiểm những lớp nào?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 24 — A6: WBS và 100% rule

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p24; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Scope / WBS. Nguồn đối chiếu: HSWBSp 3–4; GV Week 03 p4–5. Người phụ trách: Cả nhóm. **Giới hạn claim: ** 100% tỷ trọng không chứng minh 100% scope. **Câu hỏi: ** Work package khác task thế nào?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 25 — A7: Vai trò/RACI/đóng góp

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p25; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Resource / accountability. Nguồn đối chiếu: HS Report p 9–10; issue 58/59. Người phụ trách: Cả nhóm. **Giới hạn claim: ** 34/33/33 theo thỏa thuận không theo commit. **Câu hỏi: ** Ai R/A/C/I cho thay đổi?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 26 — A8: Risk, issue, bốn ứng phó

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p26; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Risk lifecycle. Nguồn đối chiếu: Workbook Cập nhật 2 A6: K 21; GV Week 06 p5, 16. Người phụ trách: Cả nhóm. **Giới hạn claim: ** Scale workbook khác slide; Accept không safe. **Câu hỏi: ** Risk nào đã thành issue?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 27 — A9: Booking/payment state machine

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p27; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Quality / integration risk. Nguồn đối chiếu: V 1 BookingServiceImpl: 136; LBookingService: 293. Người phụ trách: Đức. **Giới hạn claim: ** Phân biệt state v 1/v2, ledger assertion không bao phủ mọi concurrency. **Câu hỏi: ** Hủy có luôn refund không?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 28 — A10: RBAC và ownership

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p28; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Security / acceptance. Nguồn đối chiếu: V 1 HotelController: 68; LApiSecurity: 29. Người phụ trách: Đức. **Giới hạn claim: ** Ẩn nút không là authorization. **Câu hỏi: ** Biết booking ID có đọc được không?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 29 — A11: 17/14 và confidence≠accuracy

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p29; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** AI quality / release eligibility. Nguồn đối chiếu: Issue 58; FR-005/007; classes.json. Người phụ trách: Đức. **Giới hạn claim: ** Thiếu dataset độc lập; đừng suy accuracy từ softmax. **Câu hỏi: ** Cần gì trước bật model?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 30 — A12: ExpoRouter/ReactNativeWeb

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p30; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Reuse / technical resource. Nguồn đối chiếu: Lapps/mobile/package.json: 4. Người phụ trách: Ngọc. **Giới hạn claim: ** Code chia sẻ không thay native journey. **Câu hỏi: ** Web và Android khác nhau ở đâu?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 31 — A13: Dashboard/múi giờ

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p31; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Quality / AC / measurement. Nguồn đối chiếu: LAdminController: 48; HSWBS 1.7.1. Người phụ trách: Ngọc. **Giới hạn claim: ** Local có count không có monthly revenue; mockv 1 không bù được. **Câu hỏi: ** Gom tháng theo múi giờ nào?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 32 — A14: Tháp kiểm thử/ranh giới

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p32; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Quality / closing. Nguồn đối chiếu: HS Report p 14–15; GV Week 06 p33. Người phụ trách: Ngọc. **Giới hạn claim: ** Smoke 15/15 không đủ public E2E/native. **Câu hỏi: ** Vì sao còn việc QA sau CI?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 33 — Q-Cả nhóm-1: Vấn đề và giá trị quản trị

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p33; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Charter / business case. Nguồn đối chiếu: HSCharterp 3–4. Người phụ trách: Cả nhóm. **Giới hạn claim: ** Không tự gán khách hàng thương mại. **Câu hỏi: ** Dự án chỉ là nhận diện ảnh?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 34 — Q-Cả nhóm-2: Cách nói điều chưa làm

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p34; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** DoD / risk transparency. Nguồn đối chiếu: #49/#50; HSWBSp 11–12. Người phụ trách: Cả nhóm. **Giới hạn claim: ** Nêu đúng snapshot và evidence. **Câu hỏi: ** Thiếu test thì báo cáo sao?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 35 — Q-Cả nhóm-3: VNPay thật/iOS ngoài scope

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p35; ảnh bảng/QR cần mở PDF):

```text
HỎI – ĐÁP · Cả nhóm · 3


Nếu giảng viên yêu cầu demo VNPay thật hoặc iOS, nhóm trả lời thế nào?



  Nhóm đối chiếu Charter: bản cam kết có booking với thanh toán mô phỏng, không tích hợp VNPay/Momo thật và không cam
  kết ứng dụng iOS. Nếu bổ sung, đó là thay đổi phạm vi cần phân tích thời gian, chi phí, rủi ro rồi xin phê duyệt và cập nhật
  WBS. Chúng em sẽ demo luồng đã cam kết và nói rõ nhãn SIMULATED, không dùng mô phỏng để tạo ấn tượng có giao dịch
  tiền thật.




  Dễ nói sai: Nhầm ngoài phạm vi với lỗi chưa sửa; ngoài phạm vi đã được thống nhất, còn tiêu chí đã cam kết mà chưa đạt phải ghi là hạn chế.
```

**Phân tích quản trị: ** Scope / change. Nguồn đối chiếu: HSCharterp 5. Người phụ trách: Cả nhóm. **Giới hạn claim: ** Spec cá nhân iOS khác bản nộp. **Câu hỏi: ** Ngoài phạm vi khác lỗi thế nào?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 36 — Q-Cả nhóm-4: Viết lại ngoài phân công

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p36; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** RACI / change / accountability. Nguồn đối chiếu: CR-01/03; Report p 21. Người phụ trách: Cả nhóm. **Giới hạn claim: ** Không hợp thức hóa thành prior approval. **Câu hỏi: ** Làm thêm có luôn là tốt?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 37 — Q-Thuận-1: Accuracy của AI

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p37; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Quality / acceptance. Nguồn đối chiếu: FR-005; issue 58. Người phụ trách: Thuận. **Giới hạn claim: ** Confidence không accuracy. **Câu hỏi: ** AI chính xác bao nhiêu?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 38 — Q-Thuận-2: So ba CR

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p38; ảnh bảng/QR cần mở PDF):

```text
HỎI – ĐÁP · Thuận · 2


So sánh ba CR của TravelAI và nêu vì sao nhóm cần lập CR trước khi làm.



  CR-01 xử lý thay stack bản nộp sang TravelAI 2.0, với tác động tới phạm vi, tích hợp và lịch. CR-02 đổi hạ tầng từ cloud trả
  phí sang máy của nhóm cộng Cloudflare Tunnel để giữ chi phí thấp, nhưng chấp nhận phụ thuộc điện và mạng. CR-03 giải
  quyết hai stack và nhiều đường tích hợp bằng một main dựa trên v2, thêm 1.3.4, 1.4.4, 1.8.7 và lưu v1 ở tag.




  Dễ nói sai: Chỉ ghi CR lúc đóng thẻ, làm cho đội đã đầu tư vào phương án chưa được duyệt.
```

**Phân tích quản trị: ** Change control. Nguồn đối chiếu: HS Report p 18–19. Người phụ trách: Thuận. **Giới hạn claim: ** Nêu tác động và thẩm quyền. **Câu hỏi: ** Tại sao cần CR trước làm?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 39 — Q-Thuận-3: Ba giới hạn bản nộp

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p39; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Scope / quality / closing. Nguồn đối chiếu: #49/#50/#58; HS Report p 20–22. Người phụ trách: Thuận. **Giới hạn claim: ** Roadmap không là delivered. **Câu hỏi: ** Những gì chưa hoàn tất?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 40 — Q-Thuận-4: Key chia sẻ và Accept

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p40; ảnh bảng/QR cần mở PDF):

```text
HỎI – ĐÁP · Thuận · 4


Vì sao khóa API bị chia sẻ qua chat không còn chỉ là risk, và tại sao trạng
thái Accept không có nghĩa là an toàn?


  Trước sự kiện, khả năng khóa bị lộ là rủi ro. Khi tài liệu ghi khóa đã được chia sẻ qua chat ngày 3/11, đó là sự kiện đã xảy ra:
  cần xử lý như issue/sự cố, đánh giá phạm vi truy cập và quyết định xoay khóa. Risk Register vẫn hữu ích để ghi hậu quả còn
  lại hoặc nguy cơ tái diễn.




  Dễ nói sai: Gọi một sự cố đã xảy ra là risk mở để né trách nhiệm xử lý, hoặc coi Accept là đóng sự cố.
```

**Phân tích quản trị: ** Risk vs issue / security. Nguồn đối chiếu: Workbook Cập nhật 2 A7: K 7. Người phụ trách: Thuận. **Giới hạn claim: ** Không nói risk đã đóng/đã xoay. **Câu hỏi: ** Accept có nghĩa an toàn?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 41 — Q-Đức-1: Đóng góp và v1/v2

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p41; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Resource / configuration. Nguồn đối chiếu: HS Report p 9–10. Người phụ trách: Đức. **Giới hạn claim: ** Không gọi backend v 1 đang chạy. **Câu hỏi: ** Công sức được ghi nhận thế nào?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 42 — Q-Đức-2: Training khác inference

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p42; ảnh bảng/QR cần mở PDF):

```text
HỎI – ĐÁP · Đức · 2


Bạn huấn luyện gì và hệ thống đang làm gì khi nhận ảnh?



  Phần tôi phụ trách là dataset gồm 17 địa danh, huấn luyện EfficientNetV2-S và xuất mô hình ONNX, được báo cáo gắn với
  commit 2425d01. Đó là công việc huấn luyện ngoài runtime. Khi dịch vụ chạy, bộ nạp ONNX tạo inference session, tiền xử lý
  ảnh rồi suy luận nhãn. Gói này được tích hợp như mô hình tùy chọn và tắt mặc định; nếu file mô hình thiếu, dịch vụ vẫn phải
  chạy theo luồng cũ. Tôi không mô tả inference trực tuyến là huấn luyện.




  Dễ nói sai: Không tuyên bố mô hình tự học từ ảnh người dùng trong production.
```

**Phân tích quản trị: ** Scope / technical risk. Nguồn đối chiếu: Issue 58; FR-007. Người phụ trách: Đức. **Giới hạn claim: ** Không nói tự học trên user ảnh. **Câu hỏi: ** Ai huấn luyện, ai tích hợp?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 43 — Q-Đức-3: Chứng minh booking đúng

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p43; ảnh bảng/QR cần mở PDF):

```text
HỎI – ĐÁP · Đức · 3


Bạn chứng minh tính đúng đắn của một luồng booking như thế nào?



  Tôi bắt đầu từ một fixture có người dùng, dịch vụ và trạng thái ban đầu rõ ràng. Sau đó thực hiện tạo booking, xác nhận
  thanh toán mô phỏng hoặc hủy, rồi đọc lại booking, payment và lịch sử để so sánh trạng thái mong đợi. Tôi bổ sung ca âm
  như actor không phải chủ, không đủ chỗ hoặc xóa dịch vụ đang được dùng. Nếu viện dẫn kết quả báo cáo, tôi ghi rõ đó là
  snapshot 15/11/2026 và revision tương ứng; con số kiểm thử không tự chứng minh mọi trường hợp đã được bao phủ.




  Dễ nói sai: Không trình bày số test cũ như kết quả vừa chạy hôm nay.
```

**Phân tích quản trị: ** Quality / acceptance. Nguồn đối chiếu: BookingTransactionsTest; HS Report p 14. Người phụ trách: Đức. **Giới hạn claim: ** Tên Test không là PASS mới. **Câu hỏi: ** Fixture và ca âm là gì?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 44 — Q-Đức-4: Đối soát v1/v2

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p44; ảnh bảng/QR cần mở PDF):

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

**Phân tích quản trị: ** Quality / auditability. Nguồn đối chiếu: V 1 BookingAuditService; LBookingService: 351. Người phụ trách: Đức. **Giới hạn claim: ** Note/cờ không là ledger proof. **Câu hỏi: ** Đối soát chứng minh ở đâu?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 45 — Q-Ngọc-1: Model khác Google

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p45; ảnh bảng/QR cần mở PDF):

```text
HỎI – ĐÁP · Ngọc · 1


Nếu mô hình và Google trả địa danh khác nhau thì sao?



  Em giữ rõ trạng thái identified, predicted hoặc unknown và lý do, không dùng confidence để bảo đảm kết quả đúng. Model
  nội bộ tùy chọn có lớp bị tắt; chỉ model nhận ra thì chưa đủ để tự gắn dịch vụ. Một địa danh khác từ Google có thể phủ quyết
  việc xác nhận model; UI phải giữ cảnh báo và hướng dẫn người dùng kiểm tra/chụp lại. Đây là quy tắc xử lý bất định, không
  phải cam kết model đã đạt một tỷ lệ accuracy hay đang bật mặc định.




  Dễ nói sai: Nói confidence cao luôn đúng hoặc mô hình đã bật mặc định.
```

**Phân tích quản trị: ** AI risk / honest UX. Nguồn đối chiếu: Issue 58; Lmain.py: 964. Người phụ trách: Ngọc. **Giới hạn claim: ** Không bật mặc định/không confidence guarantee. **Câu hỏi: ** Mâu thuẫn provider xử lý sao?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 46 — Q-Ngọc-2: Đóng góp v2

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p46; ảnh bảng/QR cần mở PDF):

```text
HỎI – ĐÁP · Ngọc · 2


Mô tả đóng góp v2 thế nào để không nhận nhầm phần người khác?



  Tôi nêu mình làm giao diện v1 và viết lại TravelAI 2.0; việc đổi nền được thông qua CR-01 và hợp nhất theo CR-03. Các
  phần hardening/merge có đóng góp của thành viên khác cần ghi riêng. Tỷ lệ nhóm thống nhất dựa trên WBS, không phải số
  commit; APK và public E2E vẫn còn mở.




  Dễ nói sai: Đếm commit để suy luận công sức hoặc nhận toàn bộ hardening là cá nhân.
```

**Phân tích quản trị: ** RACI / CR / attribution. Nguồn đối chiếu: CR-01/03; issue 59; Report p 9–10. Người phụ trách: Ngọc. **Giới hạn claim: ** Không nhận hardening/training của người khác. **Câu hỏi: ** Vì sao commit Ngọc ít?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 47 — Q-Ngọc-3: Public E2E/Android nghiệm thu

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p47; ảnh bảng/QR cần mở PDF):

```text
HỎI – ĐÁP · Ngọc · 3


Có thể khẳng định public E2E và Android đã nghiệm thu không?



  Không. Hồ sơ ghi smoke công khai 15/15, nhưng Playwright E2E trên URL công khai và APK kiểm trên thiết bị chưa làm. Tôi
  phân biệt test nội bộ, smoke và E2E theo môi trường; chỉ khẳng định kết quả có bằng chứng chạy thật.




  Dễ nói sai: Đồng nhất browser cục bộ với public E2E hoặc web build với APK thiết bị.
```

**Phân tích quản trị: ** QC / closure. Nguồn đối chiếu: Issue 49/50 OPEN; HS Report p 24–25. Người phụ trách: Ngọc. **Giới hạn claim: ** Không đồng nhất web build/device. **Câu hỏi: ** Có nghiệm thu Android chưa?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.

## Trang 48 — Q-Ngọc-4: At-rest khác E2EE

**Nội dung PDF nguyên văn dạng text** ([nguồn](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf), p48; ảnh bảng/QR cần mở PDF):

```text
HỎI – ĐÁP · Ngọc · 4


Mã hóa khi lưu khác E2EE thế nào?



  Mã hóa khi lưu bảo vệ dữ liệu ở tầng lưu trữ nhưng không tự chứng minh server không thể đọc nội dung. E2EE đòi hỏi chỉ
  thiết bị gửi/nhận có khả năng giải mã. Khi bảo vệ, tôi nêu đúng cơ chế và giới hạn đã kiểm chứng, không dùng hai thuật ngữ
  thay thế nhau.




  Dễ nói sai: Gọi E2EE chỉ vì server có gọi hàm mã hóa.
```

**Phân tích quản trị: ** Privacy / security / truthful claim. Nguồn đối chiếu: LMessageEncryption; GV Week 10 p12. Người phụ trách: Ngọc. **Giới hạn claim: ** Server giải mã được thì không là E2EE. **Câu hỏi: ** Mã hóa bảo vệ khỏi ai?

**Cách bảo vệ: ** bắt đầu từ cam kết và owner, chỉ nguồn đúng revision/ngày, rồi nói phần còn mở. Không dùng ảnh UI thay test/approval. Tham chiếu 02–03 cho quy trình quản trị, 08–09 cho requirement/code/test và 12 cho đáp án ngắn/sâu.
