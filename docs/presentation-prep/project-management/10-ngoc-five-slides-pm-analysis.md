# Năm slide Ngọc: kiến thức quản trị, trách nhiệm và evidence

Ngày đối chiếu: 22/11/2026 (Asia/Ho_Chi_Minh). Theo xác nhận cuối của Ngọc trong chat: **23/11 lên trình bày trước; nếu pass thì không cần dự buổi chính thức 30/11**. Đây là thông tin người dùng xác nhận, chưa có thông báo giảng viên đính kèm. Không dùng lịch cũ 16/11 trong hồ sơ 15/11 làm lịch hiện hành.

Quy ước nguồn: `L:` là working tree `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c78759701675f23e8f7b512ef56a07c0dc7` **cộng sửa đổi chưa commit**. `T:` là bản main nhóm đã lưu ở `/tmp/travelai-audit/team-current`, revision `1810727e2a31370655c138ddfdaea14c010ab6f2`. `V1:` là `/home/ngoc49/WorkSpace/travelai-team-work`, HEAD `a43436d`. `GV:` là tài liệu gốc trong `/home/ngoc49/Downloads`; số p là **trang vật lý PDF**, không phải số in ở footer. `HS:` là hồ sơ TravelAI trong Downloads, cũng dùng trang vật lý. Mọi file: dòng `L:` phải mở trên working tree này; không gắn dòng local cho production.

VERIFIED = xác nhận trong phạm vi nêu rõ; PARTIAL = có một phần bằng chứng; NOT FOUND = chưa tìm được trong nguồn đã khảo sát; UNKNOWN = chưa xác định được. “Có source”, “test PASS”, “đã merge”, “đã deploy”, “được stakeholder nghiệm thu” là các kết luận riêng. Kiến thức diễn giải bổ sung và prompt tái dựng luôn được ghi nhãn, không phải lời giảng hay lịch sử đã phục hồi.

## Phần học của Ngọc, không phải bài nói cuối cùng

Theo study `ngoc-slide-script`, phân bổ 35+35+35+30+25=160 giây(2 phút 40 giây). Đây là thời lượng phần Ngọc trong deck, không tự áp cho Q&A. Mục đích bên dưới là kiến thức và evidence để hiểu và bảo vệ; chưa soạn lời thuyết trình cuối cùng.

## PDF p3 — G3: Xong đồ án, cả nhóm rủ nhau đi chơi

1. **Nội dung chính xác từ PDF: **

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

2. **Mục tiêu: ** Nêu bối cảnh người dùng, khoảng trống và business case trước giải pháp.
3. **Kiến thức môn học: ** Nhu cầu thực: có ảnh không biết tên; giá trị gom luồng; chưa có user timing study đủ. Nguồn GV: Week 02 p4–5, Week 03 p4–5, Week 06 p24–25/33–36, Week 11 p4, Week 13 p4; chi tiếtở 01.
4. **Liên hệ có căn cứ: ** HSCharterp 3; GV Week 02 p5; không lấy thuật ngữ PM để trang trí claim không có evidence.
5. **Ngọc có thể nhận trách nhiệm: ** Em phụ trách biến kết quả thành trải nghiệm; không nhận thuật toán AI Thuận/Đức.
6. **Kỹ thuật tối thiểu: ** Upload/response/status uncertainty chỉ đủ để kết nối value flow.
7. **Điểm phản biện: ** Tình huống story khác validation đã đo; tại sao không chỉ dùng Google Lens?
8. **Trả lời có bằng chứng: ** Em trình bày đây là tình huống mô tả nhu cầu; Charterp 3 ghi khoảng trống từ ảnh đến dịch vụ. Nhóm có người dùng thử nhưng chưa có benchmark định lượng chứng minh tiết kiệm thời gian. Nguồn: HSCharterp 3; GV Week 02 p5; chuỗi chi tiết ở 09.
9. **Không nên khẳng định: ** Không nói mọi ảnh đều trả đúng trong vài giây.
10. **Khung ý và thời lượng: ** 35 giây; Tìnhhuống→nhu cầu→giá trị(3 ý); không mở rộng sang mô hình. Đây là gợi ý ôn tập, không lời thoại cuối.

## PDF p4 — G4: Bốn bước từ tấm ảnh đến chuyến đi

1. **Nội dung chính xác từ PDF: **

```text
Bốn bước từ tấm ảnh đến chuyến đi


  1                    2                       3                      4

Chọn ảnh             AI cho biết             Chọn dịch vụ           Đặt và đi

Chụp hoặc chọn một   Tên và mô tả địa danh   Tour, khách sạn cùng   Chuyến đi nằm trong lịch
ảnh                                          vùng                   trình




 Phần của Ngọc                                                                        4 / 18
```

2. **Mục tiêu: ** Định nghĩa phạm vi sản phẩm bằng luồng 4 bước và giao diện bàn giao giữa các gói.
3. **Kiến thức môn học: ** WBS 1.3.3→1.4.1/1.4.4→1.5.1/1.5.2; integration dependency và AC. Nguồn GV: Week 02 p4–5, Week 03 p4–5, Week 06 p24–25/33–36, Week 11 p4, Week 13 p4; chi tiếtở 01.
4. **Liên hệ có căn cứ: ** HSCharterp 4–5; issue 8/9/13; không lấy thuật ngữ PM để trang trí claim không có evidence.
5. **Ngọc có thể nhận trách nhiệm: ** UI kết quả/catalog/MyBookings; bookingbackend v1 Đức, v2 Ngọc+nhóm.
6. **Kỹ thuật tối thiểu: ** identified/predicted/unknown; SAME_PROVINCE; review/HOLD/CONFIRMED; SIMULATED.
7. **Điểm phản biện: ** Có phải nhận ảnh xong tự đặt tour?Dịch vụ gần nhất hay cùng tỉnh?
8. **Trả lời có bằng chứng: ** Bốn bước là user journey đã chia WBS. AI không chắc phải báo rõ; dịch vụ lọc cùng tỉnh; người dùng review và xác nhận trước thanh toán mô phỏng, không tự đặt. Nguồn: HSCharterp 4–5; issue 8/9/13; chuỗi chi tiết ở 09.
9. **Không nên khẳng định: ** Không gọi thanh toán thật, tự lên kế hoạch hoặc geospatial nearest.
10. **Khung ý và thời lượng: ** 35 giây; Bốn bước→gói/owner handoff→mô phỏng/uncertainty(3 ý). Đây là gợi ý ôn tập, không lời thoại cuối.

## PDF p15 — N1: Một ứng dụng web và Android

1. **Nội dung chính xác từ PDF: **

```text
Một ứng dụng chạy trên cả web và Android


 Chọn địa danh, thấy ngay tour và khách sạn
 cùng tỉnh

 Cùng một mã nguồn cho web và điện thoại


 Giao diện tiếng Việt, dễ dùng




 Phần của Ngọc                                15 / 18
```

2. **Mục tiêu: ** Giải thích quyết định tái sử dụng client và ranh giới acceptance nền tảng.
3. **Kiến thức môn học: ** Resource/reuse, CR-01/03, platform quality, scope iOS nộp vs development. Nguồn GV: Week 02 p4–5, Week 03 p4–5, Week 06 p24–25/33–36, Week 11 p4, Week 13 p4; chi tiếtở 01.
4. **Liên hệ có căn cứ: ** Issue 59; Expo; HSWBS 1.8.6; không lấy thuật ngữ PM để trang trí claim không có evidence.
5. **Ngọc có thể nhận trách nhiệm: ** ExpoUIv 2, catalog 1.4.4, loader 1.3.4 khác training; không nhận seed/CI.
6. **Kỹ thuật tối thiểu: ** ExpoRouter, ReactNativeWeb, API shared, web/nativeadapters; camera/upload/security storage khác platform.
7. **Điểm phản biện: ** Cùng source có đồng nghĩa đã chạy native?Tại sao chưa có APK test?
8. **Trả lời có bằng chứng: ** Dùng chung mã giảm trùng lặp nhưng mỗi platform có permission/upload/lifecycle khác. Hồ sơ vẫn giữ APK thiết bị mở; em chỉ khẳng định source/runtime có evidence riêng. Nguồn: Issue 59; Expo; HSWBS 1.8.6; chuỗi chi tiết ở 09.
9. **Không nên khẳng định: ** Không nhận iOS đã giao, APK đã ký/đã kiểm hay mọi platform đồng nhất.
10. **Khung ý và thời lượng: ** 35 giây; Sharedclient→dịch vụ cùng tỉnh→giới hạn native(3 ý). Đây là gợi ý ôn tập, không lời thoại cuối.

## PDF p16 — N2: Chuyến đi, bảng tin và tin nhắn

1. **Nội dung chính xác từ PDF: **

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

2. **Mục tiêu: ** Liên hệ giá trị sau booking với work packages, privacy và moderation.
3. **Kiến thức môn học: ** WBS 1.5.2/1.6.2/1.6.3/1.7.6; quality/security/R14; cross-scope attribution. Nguồn GV: Week 02 p4–5, Week 03 p4–5, Week 06 p24–25/33–36, Week 11 p4, Week 13 p4; chi tiếtở 01.
4. **Liên hệ có căn cứ: ** #13/#15; BookingService/PostController/ChatDeliveryService; không lấy thuật ngữ PM để trang trí claim không có evidence.
5. **Ngọc có thể nhận trách nhiệm: ** MyBookings/feedUI; v2 backendtheoCR; Thuận hardening; Đứcv 1 chat/booking.
6. **Kỹ thuật tối thiểu: ** Server owner/auth, postPENDING→APPROVED; realtimeeventvsRESTsource; atrestnotE2EE.
7. **Điểm phản biện: ** Khách chưa login có xem feed?Biết ID booking có đọc được?Messages mã hóa kiểu gì?
8. **Trả lời có bằng chứng: ** API kiểm owner chứ không chỉ ẩn UI; post chưa duyệt không được lộ. Bảng tin cho khách còn hạn chếR 14. Messages có server encryption không đồng nghĩa E2EE. Nguồn: #13/#15; BookingService/PostController/ChatDeliveryService; chuỗi chi tiết ở 09.
9. **Không nên khẳng định: ** Không nhận full guest feed/exactly-once/E2EE hay full UI local đã merge.
10. **Khung ý và thời lượng: ** 30 giây; MyBookings→moderation→messages; chọn một negative case để hiểu. Đây là gợi ý ôn tập, không lời thoại cuối.

## PDF p17 — N3: Kiểm thử UI và việc còn mở

1. **Nội dung chính xác từ PDF: **

```text
Kiểm thử giao diện và những việc còn mở



  ✓       14/14 bài kiểm tra ứng dụng đạt (đo 15/11/2026)



  !       Cài thử bản Android trên điện thoại thật còn mở



  i       Kiểm thử trình duyệt trên địa chỉ công khai còn mở




 Phần của Ngọc                                                 17 / 18
```

2. **Mục tiêu: ** Báo cáo chất lượng có mốc và nêu việc còn mở trung thực.
3. **Kiến thức môn học: ** QC/DoD, verification vs validation, acceptance/closing, risk/remaining work. Nguồn GV: Week 02 p4–5, Week 03 p4–5, Week 06 p24–25/33–36, Week 11 p4, Week 13 p4; chi tiếtở 01.
4. **Liên hệ có căn cứ: ** HS Report p 14–15; #49/#50; 30 portable audit; không lấy thuật ngữ PM để trang trí claim không có evidence.
5. **Ngọc có thể nhận trách nhiệm: ** QA 1.8.1 được giao chưa đủ public E2E; hỗ trợ portable/logicv 2.
6. **Kỹ thuật tối thiểu: ** Unit portable≠UI component≠integration≠E2E≠smoke≠native; test count không coverage.
7. **Điểm phản biện: ** 14/14 làgì?Tại sao 30 local pass vẫn còn hai test mở?Có đóng dự án được chưa?
8. **Trả lời có bằng chứng: ** 14/14 là app unit tại 15/11 trong hồ sơ, 30 portable là local audit mới. Cả hai không thay public journey và Android thiết bị.#49/#50 cònmở; nghiệm thu giảng viên chưa có chữ ký trong PDF. Nguồn: HS Report p 14–15; #49/#50; 30 portable audit; chuỗi chi tiết ở 09.
9. **Không nên khẳng định: ** Không gọi 14/14 là 14 luồngUIE2Ehoặc 30/30 là mọi FR PASS.
10. **Khung ý và thời lượng: ** 25 giây; Số test+mốc→2 việc open→giới hạn evidence, không đọc dài. Đây là gợi ý ôn tập, không lời thoại cuối.
