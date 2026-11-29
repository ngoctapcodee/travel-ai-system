# Kiến thức môn Quản trị dự án theo tài liệu giảng viên

Ngày đối chiếu: 22/11/2026 (Asia/Ho_Chi_Minh). Theo xác nhận cuối của Ngọc trong chat: **23/11 lên trình bày trước; nếu pass thì không cần dự buổi chính thức 30/11**. Đây là thông tin người dùng xác nhận, chưa có thông báo giảng viên đính kèm. Không dùng lịch cũ 16/11 trong hồ sơ 15/11 làm lịch hiện hành.

Quy ước nguồn: `L:` là working tree `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c78759701675f23e8f7b512ef56a07c0dc7` **cộng sửa đổi chưa commit**. `T:` là bản main nhóm đã lưu ở `/tmp/travelai-audit/team-current`, revision `1810727e2a31370655c138ddfdaea14c010ab6f2`. `V1:` là `/home/ngoc49/WorkSpace/travelai-team-work`, HEAD `a43436d`. `GV:` là tài liệu gốc trong `/home/ngoc49/Downloads`; số p là **trang vật lý PDF**, không phải số in ở footer. `HS:` là hồ sơ TravelAI trong Downloads, cũng dùng trang vật lý. Mọi file: dòng `L:` phải mở trên working tree này; không gắn dòng local cho production.

VERIFIED = xác nhận trong phạm vi nêu rõ; PARTIAL = có một phần bằng chứng; NOT FOUND = chưa tìm được trong nguồn đã khảo sát; UNKNOWN = chưa xác định được. “Có source”, “test PASS”, “đã merge”, “đã deploy”, “được stakeholder nghiệm thu” là các kết luận riêng. Kiến thức diễn giải bổ sung và prompt tái dựng luôn được ghi nhãn, không phải lời giảng hay lịch sử đã phục hồi.

## Cách học theo nguồn

Đây là diễn giải tiếng Việt từ các trang đã xác định; nhãn GV phân biệt với HS (hồ sơ nhóm). Các ví dụ giả định được ghi rõ. Những số %/threshold của slide là kiến thức môn học, không tự thành số đo TravelAI. Không mượn kiến thức ngoài để lấp slide bị thiếu.

## 01. Dự án phần mềm và giá trị học phần

- **Nguồn giảng viên: ** `GV:Week-01-Overview p5,13–14.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Sản phẩm vô hình, yêu cầu thay đổi, ước lượng bất định; môn học chấm quy trình quản trị quanh một dự án thật.
- **Mục đích: ** Giữ bài bảo vệ tập trung vào quyết định, trách nhiệm và bằng chứng.
- **Ví dụ TravelAI / tình huống học: ** TravelAI có repo, sản phẩm công khai và sự kiện thay stack qua CR-01/03.
- **Phân biệt và giới hạn: ** Một demo đẹp không tự chứng minh dự án được quản trị tốt.
- **Câu hỏi có thể gặp: ** Vì sao đây là đồ án quản trị dự án chứ không chỉ lập trình?

## 02. Triple Constraint và vai trò PM

- **Nguồn giảng viên: ** `GV:Week-01-Overview p7–8.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** PM cân bằng Scope, Time, Cost, đưa trade-off ra quyết định rõ ràng.
- **Mục đích: ** Tránh nhận thêm phạm vi mà không đổi kế hoạch hoặc nguồn lực.
- **Ví dụ TravelAI / tình huống học: ** CR-02 giảm tiền hạ tầng nhưng chấp nhận phụ thuộc điện/mạng; CR-01 tăng việc tích hợp.
- **Phân biệt và giới hạn: ** 0 đồng hạ tầng không có nghĩa không tốn công sức.
- **Câu hỏi có thể gặp: ** Nếu deadline cố định mà thêm tính năng, em xử lý thế nào?

## 03. Brooks và chi phí phối hợp

- **Nguồn giảng viên: ** `GV:Week-01-Overview p8; QLDA-On-Tap-Tuan-01-06 p6.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Thêm người vào dự án trễ có thể làm trễ hơn vì onboarding, giao tiếp và phối hợp.
- **Mục đích: ** Không coi tăng nhân lực là giải pháp tức thì.
- **Ví dụ TravelAI / tình huống học: ** Tình huống học: thêm người sát 23/11 phải đọc hai baseline và contract trước khi giúp được.
- **Phân biệt và giới hạn: ** Đây là tình huống minh họa, không có bằng chứng TravelAI đã thêm người.
- **Câu hỏi có thể gặp: ** Vì sao không thêm người để giải quyết trễ?

## 04. Waterfall / Agile / Hybrid

- **Nguồn giảng viên: ** `GV:Week-01-Overview p10–11; Week-02-Initiation p11.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Waterfall tuần tự; Agile lặp ngắn và phản hồi; Hybrid giữ mốc tổng thể nhưng triển khai lặp.
- **Mục đích: ** Chọn theo constraint và khả năng stakeholder phản hồi.
- **Ví dụ TravelAI / tình huống học: ** Charter PDF p6 chọn Scrum hai tuần kết hợp Kanban.
- **Phân biệt và giới hạn: ** Có board không đủ chứng minh đầy đủ Scrum events.
- **Câu hỏi có thể gặp: ** Vì sao TravelAI chọn Scrum thay Waterfall?

## 05. Project Charter

- **Nguồn giảng viên: ** `GV:Week-02-Initiation p4–5.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Tài liệu trao quyền sử dụng thời gian/nguồn lực và thống nhất mục đích, scope, stakeholder, timeline, constraints, success criteria.
- **Mục đích: ** Xác định vì sao làm và thế nào là thành công.
- **Ví dụ TravelAI / tình huống học: ** HS Charter p3–9 ghi FR-01…06, iOS ngoài scope, mốc và phê duyệt.
- **Phân biệt và giới hạn: ** PDF dài 9 trang khác khuyến nghị ngắn 1–2 trang; ô giảng viên ký còn trống.
- **Câu hỏi có thể gặp: ** Charter khác spec.md như thế nào?

## 06. SMART và tiêu chí thành công

- **Nguồn giảng viên: ** `GV:Week-02-Initiation p5; QLDA-On-Tap-Tuan-01-06 p10–11.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Mục tiêu phải cụ thể, đo được, khả thi, liên quan và có thời hạn.
- **Mục đích: ** Tạo căn cứ kiểm tra kết quả.
- **Ví dụ TravelAI / tình huống học: ** HS Charter p4: O5 ≥85% gói WBS trước bảo vệ; hồ sơ ghi 29/32.
- **Phân biệt và giới hạn: ** 29/32 là tỷ lệ đếm gói; không là tỷ lệ effort, coverage hay mọi FR PASS.
- **Câu hỏi có thể gặp: ** 29/32 có chứng minh hoàn thành 91% mọi yêu cầu không?

## 07. Stakeholder và Power–Interest

- **Nguồn giảng viên: ** `GV:Week-02-Initiation p7–8.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Stakeholder có thể ảnh hưởng hoặc chịu ảnh hưởng; power/interest giúp chọn cách tương tác.
- **Mục đích: ** Giữ đúng người phê duyệt và đúng mức thông tin.
- **Ví dụ TravelAI / tình huống học: ** HS Charter p5: giảng viên phê duyệt/nghiệm thu, PM điều phối, thành viên và người dùng thử.
- **Phân biệt và giới hạn: ** Không suy diễn PM phê duyệt nội bộ đồng nghĩa giảng viên sign-off.
- **Câu hỏi có thể gặp: ** Ai có quyền nghiệm thu TravelAI?

## 08. Feasibility

- **Nguồn giảng viên: ** `GV:Week-02-Initiation p10.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Xem khả thi kỹ thuật, lịch, nguồn lực, giá trị trước cam kết.
- **Mục đích: ** Cắt phạm vi sớm nếu thiếu điều kiện.
- **Ví dụ TravelAI / tình huống học: ** Charter p5 loại iOS vì không có Mac/tài khoản Apple; PDF p17 vẫn mở APK thiết bị.
- **Phân biệt và giới hạn: ** Spec cá nhân lại yêu cầu iOS: đây là xung đột cần xác định baseline.
- **Câu hỏi có thể gặp: ** Tại sao iOS không nằm trong bản nộp?

## 09. Elicitation và functional/NFR

- **Nguồn giảng viên: ** `GV:Week-03-Scope-WBS p8; QLDA-On-Tap-Tuan-01-06 p13–16.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Khai thác yêu cầu qua trao đổi/quan sát/hệ thống; functional nói hành vi, NFR nói thuộc tính chất lượng.
- **Mục đích: ** Tránh AI tự suy ra nhu cầu hoặc gắn metric chưa được duyệt.
- **Ví dụ TravelAI / tình huống học: ** FR-005 mô tả nhận diện; metric accuracy/p95 là acceptance trong spec cá nhân.
- **Phân biệt và giới hạn: ** Chưa có raw interview transcript hoặc evaluation đủ ngưỡng.
- **Câu hỏi có thể gặp: ** p95 năm giây là chức năng hay thuộc tính chất lượng?

## 10. MoSCoW và Value/Effort

- **Nguồn giảng viên: ** `GV:Week-03-Scope-WBS p9.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Must/Should/Could/Won’t this time; hoặc so giá trị với công sức để ưu tiên.
- **Mục đích: ** Bảo vệ MVP khi thiếu thời gian.
- **Ví dụ TravelAI / tình huống học: ** Issue #13 Should; #15 Could; #17 Must; report p12 ghi 21 MVP/11 Non-MVP.
- **Phân biệt và giới hạn: ** Không đổi yêu cầu đã cam kết thành Could để che thiếu nghiệm thu.
- **Câu hỏi có thể gặp: ** Nếu sát hạn còn nhiều việc, em chọn bỏ gì?

## 11. WBS và 100% rule

- **Nguồn giảng viên: ** `GV:Week-03-Scope-WBS p4–6.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Phân rã toàn bộ phạm vi theo deliverable thành work package; bao phủ đủ, không trùng, không thêm scope chưa duyệt.
- **Mục đích: ** Ước lượng, giao trách nhiệm, theo dõi và kiểm soát thay đổi.
- **Ví dụ TravelAI / tình huống học: ** HS WBS p3–4 có 8 nhánh, 32 gói sau CR-03.
- **Phân biệt và giới hạn: ** Tổng tỷ trọng 100% chỉ là kiểm số học; chưa chứng minh scope không sót/trùng.
- **Câu hỏi có thể gặp: ** WBS khác task list và timeline thế nào?

## 12. Work package và WBS Dictionary

- **Nguồn giảng viên: ** `GV:Week-03-Scope-WBS p5; QLDA-On-Tap-Tuan-01-06 p18–19.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Gói có deliverable đủ nhỏ để ước lượng và giao; từ điển mô tả owner, effort, acceptance/dependency.
- **Mục đích: ** Giảm việc mơ hồ và giao chồng chéo.
- **Ví dụ TravelAI / tình huống học: ** Issue #13 ghi WBS 1.5.2, Ngọc, 1 tuần, phụ thuộc 1.5.1, owner-only/cancel.
- **Phân biệt và giới hạn: ** Tài liệu WBS mới và issue cũ khác sprint: giữ cả phiên bản.
- **Câu hỏi có thể gặp: ** Một gói xong cần có những bằng chứng nào?

## 13. Scope baseline và RTM

- **Nguồn giảng viên: ** `GV:QLDA-On-Tap-Tuan-01-06 p17–19.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Scope baseline gồm scope statement/WBS/dictionary; RTM nối mục tiêu→requirement→feature/module→test.
- **Mục đích: ** So thay đổi với bản đã thống nhất và tìm lỗ hổng coverage.
- **Ví dụ TravelAI / tình huống học: ** FR-003/004 nối WBS 1.4.1/1.4.4, task T011/012, LandmarkCatalog và test.
- **Phân biệt và giới hạn: ** Mapping trong audit là đối chiếu bổ sung, chưa là RTM được nhóm duyệt.
- **Câu hỏi có thể gặp: ** FR trong Spec Kit có đồng nhất mã FR trong Charter không?

## 14. Product/Sprint backlog

- **Nguồn giảng viên: ** `GV:Week-03-Scope-WBS p11.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Product backlog là danh sách có thứ tự toàn sản phẩm; sprint backlog là phần chọn vào sprint hiện tại.
- **Mục đích: ** Tách nhu cầu tổng thể khỏi cam kết đợt ngắn.
- **Ví dụ TravelAI / tình huống học: ** Issue WBS là đầu vào backlog; #49/#50 giữ việc E2E/APK còn mở.
- **Phân biệt và giới hạn: ** Không có board event export để chứng minh mọi lần chuyển cột.
- **Câu hỏi có thể gặp: ** WBS chuyển thành backlog bằng cách nào?

## 15. Analogous / bottom-up / cone uncertainty

- **Nguồn giảng viên: ** `GV:QLDA-On-Tap-Tuan-01-06 p21–22.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Ước lượng tương tự dựa dự án trước; bottom-up cộng từng gói; bất định cao ở đầu dự án.
- **Mục đích: ** Đưa assumption và độ bất định vào kế hoạch.
- **Ví dụ TravelAI / tình huống học: ** Report p12 ghi TravelAI dùng effort thô 1–2 tuần/gói.
- **Phân biệt và giới hạn: ** Không có O/M/P thực tế hoặc bảng giờ công; không gọi TravelAI đã dùng PERT.
- **Câu hỏi có thể gặp: ** Ước lượng một tuần dựa vào đâu?

## 16. PERT

- **Nguồn giảng viên: ** `GV:QLDA-On-Tap-Tuan-01-06 p22–23.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** E=(O+4 M+P)/6; σ=(P−O)/6; ba ước lượng diễn đạt bất định.
- **Mục đích: ** Thay một con số lạc quan bằng range có cơ sở.
- **Ví dụ TravelAI / tình huống học: ** Ví dụ của tài liệu: O4 M7 P 16 → E 8 ngày, σ 2 ngày.
- **Phân biệt và giới hạn: ** Ví dụ giảng viên, không phải số liệu thực tế TravelAI.
- **Câu hỏi có thể gặp: ** Nếu O2 M5 P 14 thì PERT ra bao nhiêu?

## 17. Story points / Planning Poker / velocity

- **Nguồn giảng viên: ** `GV:QLDA-On-Tap-Tuan-01-06 p23–25.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Points là kích thước tương đối; poker làm lộ assumption khác nhau; velocity là điểm Done mỗi sprint.
- **Mục đích: ** Dự báo dựa dữ liệu đội và khuyến khích làm rõ.
- **Ví dụ TravelAI / tình huống học: ** Report p21 thừa nhận draft points không có nguồn đã bị loại; thực tế dùng effort/gói.
- **Phân biệt và giới hạn: ** Không đổi commit/gói thành story-point velocity; không dùng points làm KPI cá nhân.
- **Câu hỏi có thể gặp: ** AI viết nhanh hơn có nghĩa velocity tăng không?

## 18. Dependency, CPM và float

- **Nguồn giảng viên: ** `GV:QLDA-On-Tap-Tuan-01-06 p25–26.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Dependency FS/SS/FF; critical path là chuỗi phụ thuộc dài nhất; TF=LS−ES=LF−EF.
- **Mục đích: ** Tập trung nguồn lực vào hoạt động quyết định hạn hoàn thành.
- **Ví dụ TravelAI / tình huống học: ** HS WBS p10–11 công bố A–B–C–D–F–H–K=10 tuần.
- **Phân biệt và giới hạn: ** Đây là mô hình kế hoạch, không chứng minh đường găng thực tế hoặc tài nguyên đã được cân bằng.
- **Câu hỏi có thể gặp: ** AI có phải đường găng TravelAI không?

## 19. Fast-tracking / crashing

- **Nguồn giảng viên: ** `GV:QLDA-On-Tap-Tuan-01-06 p26–27.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Fast-track chồng việc vốn tuần tự; crash thêm nguồn lực có chi phí để rút thời gian.
- **Mục đích: ** So đánh đổi rework/cost trước khi rút lịch.
- **Ví dụ TravelAI / tình huống học: ** Tình huống học: dùng mock contract cho UI trong khi backend đang làm có thể giảm chờ.
- **Phân biệt và giới hạn: ** Không có bằng chứng nhóm đã chính thức áp dụng hai kỹ thuật này.
- **Câu hỏi có thể gặp: ** Chạy song song hai task có luôn rút deadline không?

## 20. Scrum roles/events/artifacts

- **Nguồn giảng viên: ** `GV:Week-05-Agile-Scrum p5–7.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** PO ưu tiên backlog; SM gỡ blocker; Developers xây increment; planning/daily/review/retro tạo vòng phản hồi.
- **Mục đích: ** Đưa nhịp kiểm tra và cải tiến vào dự án.
- **Ví dụ TravelAI / tình huống học: ** Charter p6 ghi Scrum/trao đổi hằng ngày; report p24–25 retro là tổng hợp sau từ chat/issue/PR.
- **Phân biệt và giới hạn: ** Không gọi retro tổng hợp là biên bản họp có chữ ký; role PM không tự bằng PO/SM formal.
- **Câu hỏi có thể gặp: ** Sprint Review khác Retrospective thế nào?

## 21. Kanban, WIP, cumulative flow

- **Nguồn giảng viên: ** `GV:Week-05-Agile-Scrum p9.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Luồng liên tục; WIP giới hạn số việc đang làm; CFD cho thấy việc tích tụ ở cột.
- **Mục đích: ** Phát hiện bottleneck và finish trước khi start.
- **Ví dụ TravelAI / tình huống học: ** R7: 6 PR chờ review, nhóm đề xuất PR nhỏ/review trong 48 h.
- **Phân biệt và giới hạn: ** Không có CFD/WIP export xác thực đang được enforce.
- **Câu hỏi có thể gặp: ** Vì sao S4 không có gói Done dù vẫn có code?

## 22. Risk vs issue và lifecycle

- **Nguồn giảng viên: ** `GV:Week-06-Risk-Quality p4–6.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Risk là sự kiện bất định; issue là việc đã xảy ra; trigger kích hoạt contingency.
- **Mục đích: ** Phòng ngừa trước, xử lý và containment khi xảy ra.
- **Ví dụ TravelAI / tình huống học: ** R2 key chia sẻ qua chat đã là issue; residual exposure vẫn cần theo dõi.
- **Phân biệt và giới hạn: ** Không tiết lộ key và không coi Accept là đã an toàn/đã xoay.
- **Câu hỏi có thể gặp: ** R2 còn gọi là risk được không?

## 23. RBS và kỹ thuật nhận diện

- **Nguồn giảng viên: ** `GV:Week-06-Risk-Quality p8–9.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** RBS nhóm kỹ thuật, thực thi, con người, môi trường; brainstorming, assumptions, 5 Whys, spike giúp nhận diện.
- **Mục đích: ** Tránh chỉ theo dõi lỗi code mà bỏ phụ thuộc người/hạ tầng.
- **Ví dụ TravelAI / tình huống học: ** R3 AI/DevOps một người, R7 review, R12 điện/mạng, R16 nâng cấp.
- **Phân biệt và giới hạn: ** WBS phân rã công việc; RBS phân loại rủi ro.
- **Câu hỏi có thể gặp: ** RBS khác WBS như thế nào?

## 24. P×I và EMV

- **Nguồn giảng viên: ** `GV:Week-06-Risk-Quality p11–14.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** P/I 1–5 xếp hạng định tính; EMV dùng xác suất thực×tổn thất tiền, hai đại lượng khác nhau.
- **Mục đích: ** Ưu tiên ứng phó và so quyết định có chi phí.
- **Ví dụ TravelAI / tình huống học: ** R2 D7=4 E 7=5 →20 trong sheet cập nhật 2.
- **Phân biệt và giới hạn: ** Workbook dùng low 1–6, medium 8–12, high 15–25; slide p13 dùng low 1–4, med 5–9, high 10–14, critical 15–25. Phải nêu khác thang, không tráo nhãn.
- **Câu hỏi có thể gặp: ** Điểm 20 có nghĩa 80% khả năng mất tiền không?

## 25. Response, reserve và residual/secondary risk

- **Nguồn giảng viên: ** `GV:Week-06-Risk-Quality p15–18.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Threats: Avoid/Mitigate/Transfer/Accept; contingency cho known-unknown, management reserve cho unforeseen; residual còn lại, secondary do biện pháp sinh ra.
- **Mục đích: ** Có owner, trigger, contingency và đánh giá tác dụng phụ.
- **Ví dụ TravelAI / tình huống học: ** CR-02 giảm cloud bill nhưng sinh/phơi bày R12 phụ thuộc máy nhóm.
- **Phân biệt và giới hạn: ** Không có ngân sách reserve hoặc EMV dự án thực tế được xác minh.
- **Câu hỏi có thể gặp: ** Chuyển lên máy nhóm có làm hết rủi ro không?

## 26. Living Risk Register

- **Nguồn giảng viên: ** `GV:Week-06-Risk-Quality p19–20,40–41.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Log phải có ID/category/statement/trigger/score/response/action/contingency/owner/status và tiến hóa.
- **Mục đích: ** Chứng minh quản trị chủ động qua các mốc.
- **Ví dụ TravelAI / tình huống học: ** Workbook có 5→6→16 risk và sheet Tiến hóa.
- **Phân biệt và giới hạn: ** Workbook thiếu cột trigger/contingency tách riêng, không coi đủ chỉ vì có 16 dòng.
- **Câu hỏi có thể gặp: ** Register thay đổi cụ thể ra sao?

## 27. Chất lượng và ISO/IEC 25010 trong slide

- **Nguồn giảng viên: ** `GV:Week-06-Risk-Quality p22–23.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Chất lượng gồm đáp ứng yêu cầu/kỳ vọng và các thuộc tính chức năng, hiệu năng, tương thích, usability, reliability, security, maintainability, portability.
- **Mục đích: ** Không đánh giá chất lượng chỉ bằng không crash.
- **Ví dụ TravelAI / tình huống học: ** TravelAI cần đúng owner, payment state, consent, native và khả năng dùng.
- **Phân biệt và giới hạn: ** Đây là mô hình 8 đặc tính đúng theo slide; không khẳng định là bản tiêu chuẩn mới nhất hay chứng nhận ISO của nhóm.
- **Câu hỏi có thể gặp: ** App đẹp và build được đã đủ chất lượng chưa?

## 28. QA vs QC; verification vs validation

- **Nguồn giảng viên: ** `GV:Week-06-Risk-Quality p24–25.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** QA ngừa lỗi qua quy trình; QC phát hiện lỗi trên sản phẩm. Verification kiểm làm đúng đặc tả; validation kiểm đúng nhu cầu.
- **Mục đích: ** Phân biệt quy định với kết quả thực thi.
- **Ví dụ TravelAI / tình huống học: ** Constitution/DoD là QA; 30 portable test là QC/verification; stakeholder acceptance là validation.
- **Phân biệt và giới hạn: ** Cùng một agent BA/Dev/QC vẫn là self-review, không review độc lập.
- **Câu hỏi có thể gặp: ** Skill QC có thay kiểm thử hay người review không?

## 29. Cost of Quality và defect escalation

- **Nguồn giảng viên: ** `GV:Week-06-Risk-Quality p26–28.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Conformance gồm prevention/appraisal; non-conformance gồm lỗi nội bộ/ngoài; sửa muộn tốn hơn là heuristic của slide.
- **Mục đích: ** Đầu tư review/test sớm để giảm rework.
- **Ví dụ TravelAI / tình huống học: ** R16 diễn tập phát hiện lỗi packaging/seed trước release; công audit là appraisal.
- **Phân biệt và giới hạn: ** Không dùng tỷ lệ 1: 10: 100 làm số tiền TravelAI thật; DRE/MTTR chưa đo → UNKNOWN.
- **Câu hỏi có thể gặp: ** CI/test là chi phí hay giá trị quản trị?

## 30. Technical debt và quality gates/DoD

- **Nguồn giảng viên: ** `GV:Week-06-Risk-Quality p30–36.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Debt có principal và interest; gate local→PR→deploy chặn lỗi; DoD là hợp đồng chất lượng.
- **Mục đích: ** Đặt chuẩn Done có thể thực thi.
- **Ví dụ TravelAI / tình huống học: ** HS Charter p8 có test, PR, peer review, CI, merge, deploy, acceptance; tasks vẫn mở.
- **Phân biệt và giới hạn: ** Có YAML chưa chứng minh branch protection buộc mọi PR; không nói 100% review từ merged_at.
- **Câu hỏi có thể gặp: ** Một task có source nhưng test fail được Done không?

## 31. Testing pyramid

- **Nguồn giảng viên: ** `GV:Week-06-Risk-Quality p33.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Nhiều unit nhanh, ít integration, E2E chọn luồng quan trọng; slide minh họa 70/20/10.
- **Mục đích: ** Cân coverage, chi phí và độ tin cậy.
- **Ví dụ TravelAI / tình huống học: ** 14 app/88 backend/18 AI/15 smoke là các tầng khác nhau ở snapshot 15/11.
- **Phân biệt và giới hạn: ** Không cộng số test thành phần trăm chất lượng hoặc dùng 30 portable thay E2E.
- **Câu hỏi có thể gặp: ** Smoke 15/15 khác E2E công khai thế nào?

## 32. Resource/team/communication

- **Nguồn giảng viên: ** `GV:Week-07-Resources-Team p4,6–9.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Phân theo thế mạnh; visibility qua board/blocker, không vi mô hóa; trao đổi sớm khi không đạt; async và ghi quyết định.
- **Mục đích: ** Giảm chồng việc và phản ứng muộn.
- **Ví dụ TravelAI / tình huống học: ** Ngọc UI/v2, Đức backend/model, Thuận PM/AI/DevOps; cross-scope được CR ghi nhận.
- **Phân biệt và giới hạn: ** Không có log chứng minh đúng mọi daily; khi chậm hỏi blocker, hỗ trợ/pair, cập nhật dependency/CR.
- **Câu hỏi có thể gặp: ** Nếu bạn cùng nhóm trễ thì em làm gì?

## 33. Failure case analysis

- **Nguồn giảng viên: ** `GV:Week-08-Midterm-Case-Study p8–11.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Phân tích charter, phương pháp, risk, change, communication và thời điểm có thể can thiệp.
- **Mục đích: ** Dùng framework tìm root cause thay đổ lỗi cá nhân.
- **Ví dụ TravelAI / tình huống học: ** R15 hai stack/ba tích hợp: gate WBS quá muộn, phát hiện trễ 7 ngày theo study.
- **Phân biệt và giới hạn: ** Tên case giảng viên chọn còn placeholder, không bịa case.
- **Câu hỏi có thể gặp: ** Bài học cross-scope của TravelAI là gì?

## 34. Prompting và agentic PM

- **Nguồn giảng viên: ** `GV:Week-09-AI-in-PM-I p8–9,13,15.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Prompt có context/output rõ, iterate; agent đọc/thực thi nhiều bước; evidence phải có prompt thật+output+correction.
- **Mục đích: ** Kiểm soát chất lượng báo cáo AI và có bằng chứng sử dụng.
- **Ví dụ TravelAI / tình huống học: ** Spec lưu Input/Clarifications nhưng không có đủ transcript raw toàn chuỗi.
- **Phân biệt và giới hạn: ** Prompt minh họa trong audit không thỏa milestone prompt/output thật.
- **Câu hỏi có thể gặp: ** Làm sao chứng minh nhóm thật sự dùng AI?

## 35. AI velocity/review/accountability

- **Nguồn giảng viên: ** `GV:Week-10-AI-Coding-Agent-Impact p5,7,9,12.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** AI tăng code nha nhưng có lỗi logic, dependency giả, debt; người chấp nhận/merge chịu trách nhiệm.
- **Mục đích: ** Ước lượng cả review và test, giới hạn quyền agent.
- **Ví dụ TravelAI / tình huống học: ** TravelAI constitution test-first/privacy, analyze và converge hỗ trợ gate.
- **Phân biệt và giới hạn: ** Không viện AI viết để miễn trách nhiệm; không có dữ liệu chứng minh tiết kiệm giờ cụ thể.
- **Câu hỏi có thể gặp: ** Ai chịu trách nhiệm khi code AI sai?

## 36. Change / Git flow / release

- **Nguồn giảng viên: ** `GV:Week-11-Change-Management p4,7,9.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Log→assess impact→decide→update charter/WBS/schedule/risk; team nhỏ main+short feature PR; version/changelog giữ baseline.
- **Mục đích: ** Ngăn thay đổi không được kiểm soát và có trace release.
- **Ví dụ TravelAI / tình huống học: ** CR-01 v2, CR-02 hạ tầng, CR-03 một main; #72 cấm merge trước demo 23/11.
- **Phân biệt và giới hạn: ** CR lập sau hợp thức hóa không chứng minh kiểm soát trước hoàn hảo.
- **Câu hỏi có thể gặp: ** Git merge có phải phê duyệt thay đổi nghiệp vụ không?

## 37. Burndown/burnup/dashboard/retro

- **Nguồn giảng viên: ** `GV:Week-12-Monitoring-Control p4,8,10.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Burndown việc còn; burnup việc xong và total scope; dashboard chọn số phục vụ quyết định; retro phải cụ thể.
- **Mục đích: ** Phân biệt tiến độ chậm với scope tăng/board stale.
- **Ví dụ TravelAI / tình huống học: ** CR-03 tăng 29→32 gói; S4 review nghẽn; có bảng sprint snapshot trong report.
- **Phân biệt và giới hạn: ** Snapshot cuối của board không là history; chưa có daily event data nên không dựng burndown giả.
- **Câu hỏi có thể gặp: ** Vì sao không vẽ burndown từ số commit?

## 38. PV/EV/AC và SV/CV

- **Nguồn giảng viên: ** `GV:Week-12-Monitoring-Control p6.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** PV việc dự kiến theo giá kế hoạch; EV việc hoàn thành theo giá kế hoạch; AC chi thực; SV=EV−PV, CV=EV−AC.
- **Mục đích: ** Đọc sai lệch lịch/cost trên cùng đơn vị và baseline.
- **Ví dụ TravelAI / tình huống học: ** TravelAI thiếu time-phased budget/actual effort; PV/EV/AC/SV/CV đều UNKNOWN.
- **Phân biệt và giới hạn: ** 0 đồng cloud không đồng nghĩa AC=0 toàn dự án; slide nói không yêu cầu full CPI/SPI/EAC.
- **Câu hỏi có thể gặp: ** Có tính EVM TravelAI được không?

## 39. Acceptance/closure/handover

- **Nguồn giảng viên: ** `GV:Week-13-Project-Closure p4,6–7,9,11.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Đóng dự án cần stakeholder xác nhận theo success criteria, lessons cụ thể, handover vận hành/owner.
- **Mục đích: ** Phân biệt ngừng code với hoàn thành nghĩa vụ.
- **Ví dụ TravelAI / tình huống học: ** HS report p24 đánh dấu acceptance chờ chữ ký; p25 ô giảng viên trống; APK/E2E còn mở.
- **Phân biệt và giới hạn: ** Không nói đã đóng đầy đủ hoặc 100% thành công; cần sign-off kèm ngoại lệ rõ.
- **Câu hỏi có thể gặp: ** Vì sao viết xong code vẫn chưa đóng dự án?

## 40. Evidence package

- **Nguồn giảng viên: ** `GV:Week-14-Report-Finalization p3–5.pdf` (tên gốc đầy đủ ở 00; ký hiệu p nằm sau tên, không phải một tên file mới).
- **Khái niệm theo tài liệu, diễn giải: ** Tổng hợp báo cáo, repo history, board history, risk 2 đợt, retro, CR, AI usage và acceptance; record quá khứ chứ không kế hoạch giả.
- **Mục đích: ** Chuẩn bị đủ bằng chứng để audit/defense.
- **Ví dụ TravelAI / tình huống học: ** Có PDF hồ sơ và code; thiếu raw board history, prompt-output đầy đủ, stakeholder sign-off.
- **Phân biệt và giới hạn: ** Không tạo lại bằng chứng lịch sử như thể đã tồn tại đúng thời điểm.
- **Câu hỏi có thể gặp: ** Bộ nộp còn thiếu bằng chứng gì?

## Công thức cần tự tính, không gán dữ liệu giả cho dự án

- PERT O=2, M=5, P=14 → E=(2+20+14)/6=6 ngày; σ=2 ngày. Đây là ví dụ học ở tài liệu ôn p48–49.
- CPM ví dụ ôn p26: A–B–D–F=9 ngày; A–C–E–F=11 ngày → đường găng 11 ngày. Không nhầm ví dụ này với 10 tuần của hồ sơ TravelAI.
- EMV=probability×monetary impact. Slide Week 06 p14: 0.30 × 4, 000=1, 200 USD; cộng base 800→2, 000 USD. Đây là ví dụ slide, không phải budget TravelAI.
- TDR, defect density, DRE, MTTD/MTTR được giới thiệu ở Week 06 p28, 32; chưa có input đo TravelAI nên UNKNOWN. Một số công thức/threshold là ảnh hoặc bị cắt trong PDF nguồn: không tự khôi phục chữ/số mất bằng trí nhớ.

## Bổ sung ngoài lời giảng

Phân biệt checksum artifact với độ chính xác mô hình; opaque session với JWT; at-rest với E2EE; Spec Kit template với agent thực thi là giải thích kỹ thuật bổ trợ của audit. Không tuyên bố các chi tiết này đều có trong slide môn học. Định nghĩa chính thức về Spec Kit được đối chiếu riêng ở 04–07.

## Ba thang risk: không gộp thành một chuẩn duy nhất

Nguồn GV Week-06-Risk-Quality p13 dùng Low1–4, Medium5–9, High10–14, Critical15–25. Nguồn GV QLDA-On-Tap-Tuan-01-06 p36 dùng Low1–6, Medium8–14, Critical15–25. Workbook nhóm Tổng quan!B7 dùng Thấp1–6, Trung bình8–12, Cao15–25. Đây là khác biệt giữa các tài liệu đã đọc, không chỉ giữa dự án và môn học; khi trả lời luôn nêu nguồn/phiên bản, không gọi cùng một nhãn mà không giải thích. P/I1–5 là thứ bậc định tính; điểm20 không tương đương80% xác suất.
