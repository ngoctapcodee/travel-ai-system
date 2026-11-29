# WBS, Charter, thay đổi và trách nhiệm của Ngọc

Ngày đối chiếu: 22/11/2026 (Asia/Ho_Chi_Minh). Theo xác nhận cuối của Ngọc trong chat: **23/11 lên trình bày trước; nếu pass thì không cần dự buổi chính thức 30/11**. Đây là thông tin người dùng xác nhận, chưa có thông báo giảng viên đính kèm. Không dùng lịch cũ 16/11 trong hồ sơ 15/11 làm lịch hiện hành.

Quy ước nguồn: `L:` là working tree `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c78759701675f23e8f7b512ef56a07c0dc7` **cộng sửa đổi chưa commit**. `T:` là bản main nhóm đã lưu ở `/tmp/travelai-audit/team-current`, revision `1810727e2a31370655c138ddfdaea14c010ab6f2`. `V1:` là `/home/ngoc49/WorkSpace/travelai-team-work`, HEAD `a43436d`. `GV:` là tài liệu gốc trong `/home/ngoc49/Downloads`; số p là **trang vật lý PDF**, không phải số in ở footer. `HS:` là hồ sơ TravelAI trong Downloads, cũng dùng trang vật lý. Mọi file: dòng `L:` phải mở trên working tree này; không gắn dòng local cho production.

VERIFIED = xác nhận trong phạm vi nêu rõ; PARTIAL = có một phần bằng chứng; NOT FOUND = chưa tìm được trong nguồn đã khảo sát; UNKNOWN = chưa xác định được. “Có source”, “test PASS”, “đã merge”, “đã deploy”, “được stakeholder nghiệm thu” là các kết luận riêng. Kiến thức diễn giải bổ sung và prompt tái dựng luôn được ghi nhãn, không phải lời giảng hay lịch sử đã phục hồi.

## Charter: quyết định, phiên bản, thẩm quyền

| Phiên bản | Bằng chứng | Thay đổi | Giới hạn |
|---|---|---|---|
|1.0 –07/09|HS Charter p3|Khởi tạo|Không có bản 1.0 riêng để diff nguyên văn|
|1.1 –10/11|HS Charter p3, p9|Stack nộp và lịch bảo vệsớm|Nhóm ký; giảng viên chưa ký trong PDF|
|1.2 –15/11|HS Charter p3, p9|Số liệu, vai trò, WBS theo CR-03|Nói scope/lịch/tỷ lệ giữ nguyên; bản lịch nay cũ|
|1.3 –20/11|Study common-schedule-1130, excerpt Charter: 110–114|23/11 video, 30/11 formal, S6 chuẩn bị|Chỉ có excerpt; user nay xác nhận 23/11 được trình bày trước và pass thì miễn 30/11|

Charter trả lời **vì sao, phạm vi cấp cao, ai, nguồn lực, mốc và thành công**; constitution là nguyên tắc làm việc kỹ thuật/AI; spec là yêu cầu tính năng. Ba tài liệu không thay nhau. Mục 12 Charter yêu cầu 100% chức năng trong scope và nghiệm thu văn bản, trong khi O5≥85% gói là mục tiêu riêng. Đạt O5 không tự đủ closing.

## Cây WBS thực tế sau CR-03

Tham chiếu cây gốc HS WBS p3–4; danh mục tái trình bày từ từ điển:

| Mã | Deliverable | Tỷ trọng hồ sơ | Số gói |
|---|---|---|---|
| 1.1 | Quản lý, yêu cầu, kiến trúc | 10% | 4 |
| 1.2 | Tài khoản/bảo mật | 10% | 2 |
| 1.3 | AI Vision | 17% | 4 |
| 1.4 | Khám phá | 13% | 4 |
| 1.5 | Booking/payment | 9% | 2 |
| 1.6 | Cộng đồng | 9% | 3 |
| 1.7 | Admin | 13% | 6 |
| 1.8 | QA/đóng gói/triển khai | 19% | 7 |

Tỷ trọng cộng 100%; 32 gói cộng đúng 4+2+4+4+2+3+6+7. Đây không phải phép kiểm đủ 100% phạm vi về nội dung. Theo GV Week 03 p5 cần đối chiếu từng scope→leaf, kể cả management và test, tránh đếm phần backend v1 đã thay thế hai lần.

WBS ≠ task list ≠ timeline. Ví dụ work package 1.5.2 là My Bookings; tasks kỹ thuật gồm route, gọi API, xử lý 403, hiển thị history, tests. Lịch bổ sung duration/dependency/calendar. Spec Kit T022 có thể phục vụ nhiều FR và nằm trong 1.5.2; không tự gán T022 thành WBS 1.5.2 đã được baseline phê duyệt.

## Ngọc: yêu cầu → phân công → ước lượng → thực hiện → nghiệm thu

| WBS | Issue | Được giao / bổ sung | Estimate tài liệu | Git bằng chứng | Giới hạn |
|---|---|---|---|---|---|
| 1.2.2 | [#5](https://github.com/AtelierMizumi/TravelAI/issues/5) | Hồ sơ, avatar, password | 1 tuần | PR31 merged | S3 avatar trong issue chưa có bằng chứng trênv 2; current-device acceptance thiếu |
| 1.3.3 | [#8](https://github.com/AtelierMizumi/TravelAI/issues/8) | Kết quảAI và dịch vụ | 1 tuần | PR34 merged | Confidence khác accuracy; native multipart local khác main nhóm |
| 1.4.1 | [#9](https://github.com/AtelierMizumi/TravelAI/issues/9) | Danh mục/lọc/chi tiết | 1 tuần | PR33 merged | Issue yêu cầu phân trang server nhưng local lọc/findAll; không gọi full AC đạt |
| 1.5.2 | [#13](https://github.com/AtelierMizumi/TravelAI/issues/13) | My Bookings/hủy | 1 tuần | PR43 merged | Có owner/backend+history display; fullE2E/current DB chưa chạy |
| 1.6.2 | [#15](https://github.com/AtelierMizumi/TravelAI/issues/15) | Feed/like/comment/follow | 1–2 tuần | PR45 closed unmerged; v2 PR55/57 | Ngọc source v 2; Thuận hardening; guest feed cònR 14 |
| 1.7.1 | [#17](https://github.com/AtelierMizumi/TravelAI/issues/17) | Dashboard | 1 tuần | PR52 closed unmerged; v2 PR55/57 | Local stats count không chứng minh doanh thu theo tháng; không nhận admin mới Thuận |
| 1.7.6 | [#22](https://github.com/AtelierMizumi/TravelAI/issues/22) | Moderation/settings | 1 tuần | PR53 closed unmerged; v2 PR55/57 | Cần test maintenance; Thuận hardening và PR67–71 |
| 1.8.1 | [#23](https://github.com/AtelierMizumi/TravelAI/issues/23) | Integration/E2E | 1–2 tuần | IssueOPEN; #49 OPEN | Body ghi Ngọc; assignee hiện thời cần đối chiếu; public E2Echưa có |
| 1.4.4 | [#59](https://github.com/AtelierMizumi/TravelAI/issues/59) | Catalog tỉnh | 1 tuần S5 theo dictionary | f6071c7, PR57 | Ngọc catalog; Thuận seed/đóng gói |
| 1.3.4 | [#58](https://github.com/AtelierMizumi/TravelAI/issues/58) | Loader/fusionONNX | 1 tuần S5 chung | f6071c7, PR57 | Đức tra in/export; Ngọc loader; Thuận tích hợp; tắt mặc định |

### Gói 1.2.2 — Hồ sơ, avatar, password

- **Yêu cầu / giao việc: ** issue #5; Ngọc phụ trách phần ghi trong body hoặc chia vai issue #58/#59. Ước lượng 1 tuần, không có time sheet actual.
- **Triển khai / theo dõi: ** PR31 merged; xem diff đúngv 1/v2 và trạng thái issue. WBS dictionary mới thay đổi sprint so issue cũ; không tự suy thời gian trễ từ ngày merge.
- **Test / review: ** acceptance issue là chuẩn cần kiểm; test phải gắn source/môi trường. PR merged chỉ chứng minh tích hợp, không đủ chỉ ra ai review/có sign off.
- **Nghiệm thu / còn mở: ** S3 avatar trong issue chưa có bằng chứng trênv 2; current-device acceptance thiếu. Phần đối chiếu hiện tại là PARTIAL; trạng thái “Hoàn thành” trong WBS 15/11 là claim hồ sơ cần giữ mốc.

### Gói 1.3.3 — Kết quảAI và dịch vụ

- **Yêu cầu / giao việc: ** issue #8; Ngọc phụ trách phần ghi trong body hoặc chia vai issue #58/#59. Ước lượng 1 tuần, không có time sheet actual.
- **Triển khai / theo dõi: ** PR34 merged; xem diff đúngv 1/v2 và trạng thái issue. WBS dictionary mới thay đổi sprint so issue cũ; không tự suy thời gian trễ từ ngày merge.
- **Test / review: ** acceptance issue là chuẩn cần kiểm; test phải gắn source/môi trường. PR merged chỉ chứng minh tích hợp, không đủ chỉ ra ai review/có sign off.
- **Nghiệm thu / còn mở: ** Confidence khác accuracy; native multipart local khác main nhóm. Phần đối chiếu hiện tại là PARTIAL; trạng thái “Hoàn thành” trong WBS 15/11 là claim hồ sơ cần giữ mốc.

### Gói 1.4.1 — Danh mục/lọc/chi tiết

- **Yêu cầu / giao việc: ** issue #9; Ngọc phụ trách phần ghi trong body hoặc chia vai issue #58/#59. Ước lượng 1 tuần, không có time sheet actual.
- **Triển khai / theo dõi: ** PR33 merged; xem diff đúngv 1/v2 và trạng thái issue. WBS dictionary mới thay đổi sprint so issue cũ; không tự suy thời gian trễ từ ngày merge.
- **Test / review: ** acceptance issue là chuẩn cần kiểm; test phải gắn source/môi trường. PR merged chỉ chứng minh tích hợp, không đủ chỉ ra ai review/có sign off.
- **Nghiệm thu / còn mở: ** Issue yêu cầu phân trang server nhưng local lọc/findAll; không gọi full AC đạt. Phần đối chiếu hiện tại là PARTIAL; trạng thái “Hoàn thành” trong WBS 15/11 là claim hồ sơ cần giữ mốc.

### Gói 1.5.2 — My Bookings/hủy

- **Yêu cầu / giao việc: ** issue #13; Ngọc phụ trách phần ghi trong body hoặc chia vai issue #58/#59. Ước lượng 1 tuần, không có time sheet actual.
- **Triển khai / theo dõi: ** PR43 merged; xem diff đúngv 1/v2 và trạng thái issue. WBS dictionary mới thay đổi sprint so issue cũ; không tự suy thời gian trễ từ ngày merge.
- **Test / review: ** acceptance issue là chuẩn cần kiểm; test phải gắn source/môi trường. PR merged chỉ chứng minh tích hợp, không đủ chỉ ra ai review/có sign off.
- **Nghiệm thu / còn mở: ** Có owner/backend+history display; fullE2E/current DB chưa chạy. Phần đối chiếu hiện tại là PARTIAL; trạng thái “Hoàn thành” trong WBS 15/11 là claim hồ sơ cần giữ mốc.

### Gói 1.6.2 — Feed/like/comment/follow

- **Yêu cầu / giao việc: ** issue #15; Ngọc phụ trách phần ghi trong body hoặc chia vai issue #58/#59. Ước lượng 1–2 tuần, không có time sheet actual.
- **Triển khai / theo dõi: ** PR45 closed unmerged; v2 PR55/57; xem diff đúngv 1/v2 và trạng thái issue. WBS dictionary mới thay đổi sprint so issue cũ; không tự suy thời gian trễ từ ngày merge.
- **Test / review: ** acceptance issue là chuẩn cần kiểm; test phải gắn source/môi trường. PR merged chỉ chứng minh tích hợp, không đủ chỉ ra ai review/có sign off.
- **Nghiệm thu / còn mở: ** Ngọc source v 2; Thuận hardening; guest feed cònR 14. Phần đối chiếu hiện tại là PARTIAL; trạng thái “Hoàn thành” trong WBS 15/11 là claim hồ sơ cần giữ mốc.

### Gói 1.7.1 — Dashboard

- **Yêu cầu / giao việc: ** issue #17; Ngọc phụ trách phần ghi trong body hoặc chia vai issue #58/#59. Ước lượng 1 tuần, không có time sheet actual.
- **Triển khai / theo dõi: ** PR52 closed unmerged; v2 PR55/57; xem diff đúngv 1/v2 và trạng thái issue. WBS dictionary mới thay đổi sprint so issue cũ; không tự suy thời gian trễ từ ngày merge.
- **Test / review: ** acceptance issue là chuẩn cần kiểm; test phải gắn source/môi trường. PR merged chỉ chứng minh tích hợp, không đủ chỉ ra ai review/có sign off.
- **Nghiệm thu / còn mở: ** Local stats count không chứng minh doanh thu theo tháng; không nhận admin mới Thuận. Phần đối chiếu hiện tại là PARTIAL; trạng thái “Hoàn thành” trong WBS 15/11 là claim hồ sơ cần giữ mốc.

### Gói 1.7.6 — Moderation/settings

- **Yêu cầu / giao việc: ** issue #22; Ngọc phụ trách phần ghi trong body hoặc chia vai issue #58/#59. Ước lượng 1 tuần, không có time sheet actual.
- **Triển khai / theo dõi: ** PR53 closed unmerged; v2 PR55/57; xem diff đúngv 1/v2 và trạng thái issue. WBS dictionary mới thay đổi sprint so issue cũ; không tự suy thời gian trễ từ ngày merge.
- **Test / review: ** acceptance issue là chuẩn cần kiểm; test phải gắn source/môi trường. PR merged chỉ chứng minh tích hợp, không đủ chỉ ra ai review/có sign off.
- **Nghiệm thu / còn mở: ** Cần test maintenance; Thuận hardening và PR67–71. Phần đối chiếu hiện tại là PARTIAL; trạng thái “Hoàn thành” trong WBS 15/11 là claim hồ sơ cần giữ mốc.

### Gói 1.8.1 — Integration/E2E

- **Yêu cầu / giao việc: ** issue #23; Ngọc phụ trách phần ghi trong body hoặc chia vai issue #58/#59. Ước lượng 1–2 tuần, không có time sheet actual.
- **Triển khai / theo dõi: ** IssueOPEN; #49 OPEN; xem diff đúngv 1/v2 và trạng thái issue. WBS dictionary mới thay đổi sprint so issue cũ; không tự suy thời gian trễ từ ngày merge.
- **Test / review: ** acceptance issue là chuẩn cần kiểm; test phải gắn source/môi trường. PR merged chỉ chứng minh tích hợp, không đủ chỉ ra ai review/có sign off.
- **Nghiệm thu / còn mở: ** Body ghi Ngọc; assignee hiện thời cần đối chiếu; public E2Echưa có. Phần đối chiếu hiện tại là PARTIAL; trạng thái “Hoàn thành” trong WBS 15/11 là claim hồ sơ cần giữ mốc.

### Gói 1.4.4 — Catalog tỉnh

- **Yêu cầu / giao việc: ** issue #59; Ngọc phụ trách phần ghi trong body hoặc chia vai issue #58/#59. Ước lượng 1 tuần S5 theo dictionary, không có time sheet actual.
- **Triển khai / theo dõi: ** f6071c7, PR57; xem diff đúngv 1/v2 và trạng thái issue. WBS dictionary mới thay đổi sprint so issue cũ; không tự suy thời gian trễ từ ngày merge.
- **Test / review: ** acceptance issue là chuẩn cần kiểm; test phải gắn source/môi trường. PR merged chỉ chứng minh tích hợp, không đủ chỉ ra ai review/có sign off.
- **Nghiệm thu / còn mở: ** Ngọc catalog; Thuận seed/đóng gói. Phần đối chiếu hiện tại là PARTIAL; trạng thái “Hoàn thành” trong WBS 15/11 là claim hồ sơ cần giữ mốc.

### Gói 1.3.4 — Loader/fusionONNX

- **Yêu cầu / giao việc: ** issue #58; Ngọc phụ trách phần ghi trong body hoặc chia vai issue #58/#59. Ước lượng 1 tuần S5 chung, không có time sheet actual.
- **Triển khai / theo dõi: ** f6071c7, PR57; xem diff đúngv 1/v2 và trạng thái issue. WBS dictionary mới thay đổi sprint so issue cũ; không tự suy thời gian trễ từ ngày merge.
- **Test / review: ** acceptance issue là chuẩn cần kiểm; test phải gắn source/môi trường. PR merged chỉ chứng minh tích hợp, không đủ chỉ ra ai review/có sign off.
- **Nghiệm thu / còn mở: ** Đức tra in/export; Ngọc loader; Thuận tích hợp; tắt mặc định. Phần đối chiếu hiện tại là PARTIAL; trạng thái “Hoàn thành” trong WBS 15/11 là claim hồ sơ cần giữ mốc.

## Change Control: ba sự kiện thật và chuỗi cập nhật

| CR | Request / quyết định | Tác động | Evidence | Chưa chứng minh |
|---|---|---|---|---|
|CR-01|08/11→09/11, Ngọc đề xuất v 2; PM phê duyệt nội bộ|Thêm 1.8.3–1.8.6, +3–4 ngày công tích hợp, 2 stackR 8|HS Report p 18; import 018dcd6; PR55|Phê duyệt trước lúc viết lại v 2; stakeholder ký|
|CR-02|09/11, chuyển hạ tầng|Cloud→PC+Tunnel; R12 điện/mạng; không cloud bill|HS Report p 19; WBS p11; R12|Tổng cost vòng đời/EMV/actual giờ|
|CR-03|15/11, PM sau đối chiếu vai trò|Thêm 1.3.4/1.4.4/1.8.7, một main, tagv 1, 1 ngày công ước lượng|HS Report p 18–19; PR57; issue 58/59|Thẩm quyền giảng viên và thời gian approval raw|

Quy trình nên trình bày đúng bài giảng Week 11 p4: **ghi request → phân tích scope/time/cost/risk/dependency → đúng người quyết định → cập nhật Charter/WBS/schedule/risk/spec → triển khai/test/PR → xác minh và bàn giao**. TravelAI có bằng chứng khắc phục và hồ sơ hóa sau khi làm; không nói mọi cross-scope được duyệt trước. CR không phải “xin phép dùng Git”, Git không tự quyết định scope.

## CPM có thật trong hồ sơ, kiểm lại số học

HS WBS p10–11: A1→B 1→C 1→D1→F 2→H 2→K 2 =10 tuần. E 2 đứngsauB; G1 sauE; I 2 sauD; J 1 sauF; KchờG/H/I/J. E/Gfloat 3, If lo at 2, Jfloat 1 khớp network này. Nhưng đây là giản lược theo nhánh, chưa cân tài nguyên một người nhiều việc; phạm vi Kkhôngbao hết acceptanceAPK/E2E. Không suy số học đúng thành dự án thực tếsớm 2 tuần đầy đủ.

## Vì sao commit không đo được tỷ lệ đóng góp

HS WBS p10 ghi v2 nhập 210 tệp bằng một commit 018dcd6; các sửa DevOps nhỏ tạo nhiều commit. Squash/import/cherry-pick/merge và công sức thiết kế/test/review không tỷ lệ với số commit. Nhóm thống nhất 34/33/33 theoWBS trongCharterp 7; không tính tỷ lệ Ngọc bằng đếm commit, cũng không gán thành quả mọi dòng cho người bấm import.

## Riêng công việc Spec Kit của Ngọc

VERIFIED: bộ local cá nhân có metadata 1.0.6, constitution 2.0.0, specs 001/002, 10 skills và hướng dẫn Việt. PARTIAL attribution: thư mục/file không ghi đủ tác giả mọi lần AI/chỉnh người; không có raw prompt/diff đủ để gán từng dòng cho Ngọc. Bằng chứng liên hệ: #72 ghi“spec của Ngọc”vàđưa sang 003, giữ constitution nhóm. Không nhận bộ quản trị nhóm hay toàn bộ CI của Thuận là Ngọc.
