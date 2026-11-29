# 74 câu hỏi phản biện có đáp án ngắn, sâu và nguồn

Ngày đối chiếu: 22/11/2026 (Asia/Ho_Chi_Minh). Theo xác nhận cuối của Ngọc trong chat: **23/11 lên trình bày trước; nếu pass thì không cần dự buổi chính thức 30/11**. Đây là thông tin người dùng xác nhận, chưa có thông báo giảng viên đính kèm. Không dùng lịch cũ 16/11 trong hồ sơ 15/11 làm lịch hiện hành.

Quy ước nguồn: `L:` là working tree `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c78759701675f23e8f7b512ef56a07c0dc7` **cộng sửa đổi chưa commit**. `T:` là bản main nhóm đã lưu ở `/tmp/travelai-audit/team-current`, revision `1810727e2a31370655c138ddfdaea14c010ab6f2`. `V1:` là `/home/ngoc49/WorkSpace/travelai-team-work`, HEAD `a43436d`. `GV:` là tài liệu gốc trong `/home/ngoc49/Downloads`; số p là **trang vật lý PDF**, không phải số in ở footer. `HS:` là hồ sơ TravelAI trong Downloads, cũng dùng trang vật lý. Mọi file: dòng `L:` phải mở trên working tree này; không gắn dòng local cho production.

VERIFIED = xác nhận trong phạm vi nêu rõ; PARTIAL = có một phần bằng chứng; NOT FOUND = chưa tìm được trong nguồn đã khảo sát; UNKNOWN = chưa xác định được. “Có source”, “test PASS”, “đã merge”, “đã deploy”, “được stakeholder nghiệm thu” là các kết luận riêng. Kiến thức diễn giải bổ sung và prompt tái dựng luôn được ghi nhãn, không phải lời giảng hay lịch sử đã phục hồi.

## Cách dùng bộ 74 câu

Câu trả lời ngắn là khung nội dung cho 20–40 giây, tùy tốc độ nói; đừng đọc máy móc. Mỗi câu có phần sâu, nguồn và điều tránh. Các câu gắn GV chỉ dùng chủ đề thực sự có tài liệu; prompt minh họa không được gọi là historical evidence. Nếu câu hỏi vượt ownership, nêu contract/chủ và mời đúng thành viên.

## Q01. Vì sao đây là đồ án quản trị dự án chứ không chỉ lập trình?

**Nhóm: ** Kiến thức môn học / Dự án phần mềm và giá trị học phần.

**Trả lời ngắn (20–40 giây): ** Em hiểu dự án phần mềm và giá trị học phần như sau: Sản phẩm vô hình, yêu cầu thay đổi, ước lượng bất định; môn học chấm quy trình quản trị quanh một dự án thật. Trong TravelAI, TravelAI có repo, sản phẩm công khai và sự kiện thay stack qua CR-01/03. Khi bảo vệ em cần nêu đúng giới hạn: Một demo đẹp không tự chứng minh dự án được quản trị tốt.

**Nếu hỏi sâu: ** Hoạt động này nhằm giữ bài bảo vệ tập trung vào quyết định, trách nhiệm và bằng chứng. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Một demo đẹp không tự chứng minh dự án được quản trị tốt. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-01-Overview p5, 13–14; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Một demo đẹp không tự chứng minh dự án được quản trị tốt.

## Q02. Nếu deadline cố định mà thêm tính năng, em xử lý thế nào?

**Nhóm: ** Kiến thức môn học / Triple Constraint và vai trò PM.

**Trả lời ngắn (20–40 giây): ** Em hiểu triple constraint và vai trò pm như sau: PM cân bằng Scope, Time, Cost, đưa trade-off ra quyết định rõ ràng. Trong TravelAI, CR-02 giảm tiền hạ tầng nhưng chấp nhận phụ thuộc điện/mạng; CR-01 tăng việc tích hợp. Khi bảo vệ em cần nêu đúng giới hạn: 0 đồng hạ tầng không có nghĩa không tốn công sức.

**Nếu hỏi sâu: ** Hoạt động này nhằm tránh nhận thêm phạm vi mà không đổi kế hoạch hoặc nguồn lực. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. 0 đồng hạ tầng không có nghĩa không tốn công sức. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-01-Overview p7–8; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. 0 đồng hạ tầng không có nghĩa không tốn công sức.

## Q03. Vì sao không thêm người để giải quyết trễ?

**Nhóm: ** Kiến thức môn học / Brooks và chi phí phối hợp.

**Trả lời ngắn (20–40 giây): ** Em hiểu brooks và chi phí phối hợp như sau: Thêm người vào dự án trễ có thể làm trễ hơn vì onboarding, giao tiếp và phối hợp. Trong TravelAI, Tình huống học: thêm người sát 23/11 phải đọc hai baseline và contract trước khi giúp được. Khi bảo vệ em cần nêu đúng giới hạn: Đây là tình huống minh họa, không có bằng chứng TravelAI đã thêm người.

**Nếu hỏi sâu: ** Hoạt động này nhằm không coi tăng nhân lực là giải pháp tức thì. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Đây là tình huống minh họa, không có bằng chứng TravelAI đã thêm người. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-01-Overview p8; QLDA-On-Tap-Tuan-01-06 p6; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Đây là tình huống minh họa, không có bằng chứng TravelAI đã thêm người.

## Q04. Vì sao TravelAI chọn Scrum thay Waterfall?

**Nhóm: ** Kiến thức môn học / Waterfall / Agile / Hybrid.

**Trả lời ngắn (20–40 giây): ** Em hiểu waterfall / agile / hybrid như sau: Waterfall tuần tự; Agile lặp ngắn và phản hồi; Hybrid giữ mốc tổng thể nhưng triển khai lặp. Trong TravelAI, Charter PDF p6 chọn Scrum hai tuần kết hợp Kanban. Khi bảo vệ em cần nêu đúng giới hạn: Có board không đủ chứng minh đầy đủ Scrum events.

**Nếu hỏi sâu: ** Hoạt động này nhằm chọn theo constraint và khả năng stakeholder phản hồi. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Có board không đủ chứng minh đầy đủ Scrum events. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-01-Overview p10–11; Week-02-Initiation p11; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Có board không đủ chứng minh đầy đủ Scrum events.

## Q05. Charter khác spec.md như thế nào?

**Nhóm: ** Kiến thức môn học / Project Charter.

**Trả lời ngắn (20–40 giây): ** Em hiểu project charter như sau: Tài liệu trao quyền sử dụng thời gian/nguồn lực và thống nhất mục đích, scope, stakeholder, timeline, constraints, success criteria. Trong TravelAI, HS Charter p3–9 ghi FR-01…06, iOS ngoài scope, mốc và phê duyệt. Khi bảo vệ em cần nêu đúng giới hạn: PDF dài 9 trang khác khuyến nghị ngắn 1–2 trang; ô giảng viên ký còn trống.

**Nếu hỏi sâu: ** Hoạt động này nhằm xác định vì sao làm và thế nào là thành công. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. PDF dài 9 trang khác khuyến nghị ngắn 1–2 trang; ô giảng viên ký còn trống. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-02-Initiation p4–5; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. PDF dài 9 trang khác khuyến nghị ngắn 1–2 trang; ô giảng viên ký còn trống.

## Q06. 29/32 có chứng minh hoàn thành 91% mọi yêu cầu không?

**Nhóm: ** Kiến thức môn học / SMART và tiêu chí thành công.

**Trả lời ngắn (20–40 giây): ** Em hiểu smart và tiêu chí thành công như sau: Mục tiêu phải cụ thể, đo được, khả thi, liên quan và có thời hạn. Trong TravelAI, HS Charter p4: O5 ≥85% gói WBS trước bảo vệ; hồ sơ ghi 29/32. Khi bảo vệ em cần nêu đúng giới hạn: 29/32 là tỷ lệ đếm gói; không là tỷ lệ effort, coverage hay mọi FR PASS.

**Nếu hỏi sâu: ** Hoạt động này nhằm tạo căn cứ kiểm tra kết quả. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. 29/32 là tỷ lệ đếm gói; không là tỷ lệ effort, coverage hay mọi FR PASS. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-02-Initiation p5; QLDA-On-Tap-Tuan-01-06 p10–11; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. 29/32 là tỷ lệ đếm gói; không là tỷ lệ effort, coverage hay mọi FR PASS.

## Q07. Ai có quyền nghiệm thu TravelAI?

**Nhóm: ** Kiến thức môn học / Stakeholder và Power–Interest.

**Trả lời ngắn (20–40 giây): ** Em hiểu stakeholder và power–interest như sau: Stakeholder có thể ảnh hưởng hoặc chịu ảnh hưởng; power/interest giúp chọn cách tương tác. Trong TravelAI, HS Charter p5: giảng viên phê duyệt/nghiệm thu, PM điều phối, thành viên và người dùng thử. Khi bảo vệ em cần nêu đúng giới hạn: Không suy diễn PM phê duyệt nội bộ đồng nghĩa giảng viên sign-off.

**Nếu hỏi sâu: ** Hoạt động này nhằm giữ đúng người phê duyệt và đúng mức thông tin. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Không suy diễn PM phê duyệt nội bộ đồng nghĩa giảng viên sign-off. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-02-Initiation p7–8; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Không suy diễn PM phê duyệt nội bộ đồng nghĩa giảng viên sign-off.

## Q08. Tại sao iOS không nằm trong bản nộp?

**Nhóm: ** Kiến thức môn học / Feasibility.

**Trả lời ngắn (20–40 giây): ** Em hiểu feasibility như sau: Xem khả thi kỹ thuật, lịch, nguồn lực, giá trị trước cam kết. Trong TravelAI, Charter p5 loại iOS vì không có Mac/tài khoản Apple; PDF p17 vẫn mở APK thiết bị. Khi bảo vệ em cần nêu đúng giới hạn: Spec cá nhân lại yêu cầu iOS: đây là xung đột cần xác định baseline.

**Nếu hỏi sâu: ** Hoạt động này nhằm cắt phạm vi sớm nếu thiếu điều kiện. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Spec cá nhân lại yêu cầu iOS: đây là xung đột cần xác định baseline. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-02-Initiation p10; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Spec cá nhân lại yêu cầu iOS: đây là xung đột cần xác định baseline.

## Q09. p95 năm giây là chức năng hay thuộc tính chất lượng?

**Nhóm: ** Kiến thức môn học / Elicitation và functional/NFR.

**Trả lời ngắn (20–40 giây): ** Em hiểu elicitation và functional/nfr như sau: Khai thác yêu cầu qua trao đổi/quan sát/hệ thống; functional nói hành vi, NFR nói thuộc tính chất lượng. Trong TravelAI, FR-005 mô tả nhận diện; metric accuracy/p95 là acceptance trong spec cá nhân. Khi bảo vệ em cần nêu đúng giới hạn: Chưa có raw interview transcript hoặc evaluation đủ ngưỡng.

**Nếu hỏi sâu: ** Hoạt động này nhằm tránh ai tự suy ra nhu cầu hoặc gắn metric chưa được duyệt. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Chưa có raw interview transcript hoặc evaluation đủ ngưỡng. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-03-Scope-WBS p8; QLDA-On-Tap-Tuan-01-06 p13–16; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Chưa có raw interview transcript hoặc evaluation đủ ngưỡng.

## Q10. Nếu sát hạn còn nhiều việc, em chọn bỏ gì?

**Nhóm: ** Kiến thức môn học / MoSCoW và Value/Effort.

**Trả lời ngắn (20–40 giây): ** Em hiểu moscow và value/effort như sau: Must/Should/Could/Won’t this time; hoặc so giá trị với công sức để ưu tiên. Trong TravelAI, Issue #13 Should; #15 Could; #17 Must; report p12 ghi 21 MVP/11 Non-MVP. Khi bảo vệ em cần nêu đúng giới hạn: Không đổi yêu cầu đã cam kết thành Could để che thiếu nghiệm thu.

**Nếu hỏi sâu: ** Hoạt động này nhằm bảo vệ mvp khi thiếu thời gian. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Không đổi yêu cầu đã cam kết thành Could để che thiếu nghiệm thu. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-03-Scope-WBS p9; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Không đổi yêu cầu đã cam kết thành Could để che thiếu nghiệm thu.

## Q11. WBS khác task list và timeline thế nào?

**Nhóm: ** Kiến thức môn học / WBS và 100% rule.

**Trả lời ngắn (20–40 giây): ** Em hiểu wbs và 100% rule như sau: Phân rã toàn bộ phạm vi theo deliverable thành work package; bao phủ đủ, không trùng, không thêm scope chưa duyệt. Trong TravelAI, HS WBS p3–4 có 8 nhánh, 32 gói sau CR-03. Khi bảo vệ em cần nêu đúng giới hạn: Tổng tỷ trọng 100% chỉ là kiểm số học; chưa chứng minh scope không sót/trùng.

**Nếu hỏi sâu: ** Hoạt động này nhằm ước lượng, giao trách nhiệm, theo dõi và kiểm soát thay đổi. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Tổng tỷ trọng 100% chỉ là kiểm số học; chưa chứng minh scope không sót/trùng. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-03-Scope-WBS p4–6; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Tổng tỷ trọng 100% chỉ là kiểm số học; chưa chứng minh scope không sót/trùng.

## Q12. Một gói xong cần có những bằng chứng nào?

**Nhóm: ** Kiến thức môn học / Work package và WBS Dictionary.

**Trả lời ngắn (20–40 giây): ** Em hiểu work package và wbs dictionary như sau: Gói có deliverable đủ nhỏ để ước lượng và giao; từ điển mô tả owner, effort, acceptance/dependency. Trong TravelAI, Issue #13 ghi WBS 1.5.2, Ngọc, 1 tuần, phụ thuộc 1.5.1, owner-only/cancel. Khi bảo vệ em cần nêu đúng giới hạn: Tài liệu WBS mới và issue cũ khác sprint: giữ cả phiên bản.

**Nếu hỏi sâu: ** Hoạt động này nhằm giảm việc mơ hồ và giao chồng chéo. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Tài liệu WBS mới và issue cũ khác sprint: giữ cả phiên bản. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-03-Scope-WBS p5; QLDA-On-Tap-Tuan-01-06 p18–19; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Tài liệu WBS mới và issue cũ khác sprint: giữ cả phiên bản.

## Q13. FR trong Spec Kit có đồng nhất mã FR trong Charter không?

**Nhóm: ** Kiến thức môn học / Scope baseline và RTM.

**Trả lời ngắn (20–40 giây): ** Em hiểu scope baseline và rtm như sau: Scope baseline gồm scope statement/WBS/dictionary; RTM nối mục tiêu→requirement→feature/module→test. Trong TravelAI, FR-003/004 nối WBS 1.4.1/1.4.4, task T011/012, LandmarkCatalog và test. Khi bảo vệ em cần nêu đúng giới hạn: Mapping trong audit là đối chiếu bổ sung, chưa là RTM được nhóm duyệt.

**Nếu hỏi sâu: ** Hoạt động này nhằm so thay đổi với bản đã thống nhất và tìm lỗ hổng coverage. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Mapping trong audit là đối chiếu bổ sung, chưa là RTM được nhóm duyệt. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: QLDA-On-Tap-Tuan-01-06 p17–19; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Mapping trong audit là đối chiếu bổ sung, chưa là RTM được nhóm duyệt.

## Q14. WBS chuyển thành backlog bằng cách nào?

**Nhóm: ** Kiến thức môn học / Product/Sprint backlog.

**Trả lời ngắn (20–40 giây): ** Em hiểu product/sprint backlog như sau: Product backlog là danh sách có thứ tự toàn sản phẩm; sprint backlog là phần chọn vào sprint hiện tại. Trong TravelAI, Issue WBS là đầu vào backlog; #49/#50 giữ việc E2E/APK còn mở. Khi bảo vệ em cần nêu đúng giới hạn: Không có board event export để chứng minh mọi lần chuyển cột.

**Nếu hỏi sâu: ** Hoạt động này nhằm tách nhu cầu tổng thể khỏi cam kết đợt ngắn. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Không có board event export để chứng minh mọi lần chuyển cột. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-03-Scope-WBS p11; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Không có board event export để chứng minh mọi lần chuyển cột.

## Q15. Ước lượng một tuần dựa vào đâu?

**Nhóm: ** Kiến thức môn học / Analogous / bottom-up / cone uncertainty.

**Trả lời ngắn (20–40 giây): ** Em hiểu analogous / bottom-up / cone uncertainty như sau: Ước lượng tương tự dựa dự án trước; bottom-up cộng từng gói; bất định cao ở đầu dự án. Trong TravelAI, Report p12 ghi TravelAI dùng effort thô 1–2 tuần/gói. Khi bảo vệ em cần nêu đúng giới hạn: Không có O/M/P thực tế hoặc bảng giờ công; không gọi TravelAI đã dùng PERT.

**Nếu hỏi sâu: ** Hoạt động này nhằm đưa assumption và độ bất định vào kế hoạch. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Không có O/M/P thực tế hoặc bảng giờ công; không gọi TravelAI đã dùng PERT. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: QLDA-On-Tap-Tuan-01-06 p21–22; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Không có O/M/P thực tế hoặc bảng giờ công; không gọi TravelAI đã dùng PERT.

## Q16. Nếu O2 M5 P 14 thì PERT ra bao nhiêu?

**Nhóm: ** Kiến thức môn học / PERT.

**Trả lời ngắn (20–40 giây): ** Em hiểu pert như sau: E=(O+4 M+P)/6; σ=(P−O)/6; ba ước lượng diễn đạt bất định. Trong TravelAI, Ví dụ của tài liệu: O4 M7 P 16 → E 8 ngày, σ 2 ngày. Khi bảo vệ em cần nêu đúng giới hạn: Ví dụ giảng viên, không phải số liệu thực tế TravelAI.

**Nếu hỏi sâu: ** Hoạt động này nhằm thay một con số lạc quan bằng range có cơ sở. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Ví dụ giảng viên, không phải số liệu thực tế TravelAI. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: QLDA-On-Tap-Tuan-01-06 p22–23; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Ví dụ giảng viên, không phải số liệu thực tế TravelAI.

## Q17. AI viết nhanh hơn có nghĩa velocity tăng không?

**Nhóm: ** Kiến thức môn học / Story points / Planning Poker / velocity.

**Trả lời ngắn (20–40 giây): ** Em hiểu story points / planning poker / velocity như sau: Points là kích thước tương đối; poker làm lộ assumption khác nhau; velocity là điểm Done mỗi sprint. Trong TravelAI, Report p21 thừa nhận draft points không có nguồn đã bị loại; thực tế dùng effort/gói. Khi bảo vệ em cần nêu đúng giới hạn: Không đổi commit/gói thành story-point velocity; không dùng points làm KPI cá nhân.

**Nếu hỏi sâu: ** Hoạt động này nhằm dự báo dựa dữ liệu đội và khuyến khích làm rõ. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Không đổi commit/gói thành story-point velocity; không dùng points làm KPI cá nhân. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: QLDA-On-Tap-Tuan-01-06 p23–25; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Không đổi commit/gói thành story-point velocity; không dùng points làm KPI cá nhân.

## Q18. AI có phải đường găng TravelAI không?

**Nhóm: ** Kiến thức môn học / Dependency, CPM và float.

**Trả lời ngắn (20–40 giây): ** Em hiểu dependency, cpm và float như sau: Dependency FS/SS/FF; critical path là chuỗi phụ thuộc dài nhất; TF=LS−ES=LF−EF. Trong TravelAI, HS WBS p10–11 công bố A–B–C–D–F–H–K=10 tuần. Khi bảo vệ em cần nêu đúng giới hạn: Đây là mô hình kế hoạch, không chứng minh đường găng thực tế hoặc tài nguyên đã được cân bằng.

**Nếu hỏi sâu: ** Hoạt động này nhằm tập trung nguồn lực vào hoạt động quyết định hạn hoàn thành. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Đây là mô hình kế hoạch, không chứng minh đường găng thực tế hoặc tài nguyên đã được cân bằng. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: QLDA-On-Tap-Tuan-01-06 p25–26; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Đây là mô hình kế hoạch, không chứng minh đường găng thực tế hoặc tài nguyên đã được cân bằng.

## Q19. Chạy song song hai task có luôn rút deadline không?

**Nhóm: ** Kiến thức môn học / Fast-tracking / crashing.

**Trả lời ngắn (20–40 giây): ** Em hiểu fast-tracking / crashing như sau: Fast-track chồng việc vốn tuần tự; crash thêm nguồn lực có chi phí để rút thời gian. Trong TravelAI, Tình huống học: dùng mock contract cho UI trong khi backend đang làm có thể giảm chờ. Khi bảo vệ em cần nêu đúng giới hạn: Không có bằng chứng nhóm đã chính thức áp dụng hai kỹ thuật này.

**Nếu hỏi sâu: ** Hoạt động này nhằm so đánh đổi rework/cost trước khi rút lịch. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Không có bằng chứng nhóm đã chính thức áp dụng hai kỹ thuật này. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: QLDA-On-Tap-Tuan-01-06 p26–27; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Không có bằng chứng nhóm đã chính thức áp dụng hai kỹ thuật này.

## Q20. Sprint Review khác Retrospective thế nào?

**Nhóm: ** Kiến thức môn học / Scrum roles/events/artifacts.

**Trả lời ngắn (20–40 giây): ** Em hiểu scrum roles/events/artifacts như sau: PO ưu tiên backlog; SM gỡ blocker; Developers xây increment; planning/daily/review/retro tạo vòng phản hồi. Trong TravelAI, Charter p6 ghi Scrum/trao đổi hằng ngày; report p24–25 retro là tổng hợp sau từ chat/issue/PR. Khi bảo vệ em cần nêu đúng giới hạn: Không gọi retro tổng hợp là biên bản họp có chữ ký; role PM không tự bằng PO/SM formal.

**Nếu hỏi sâu: ** Hoạt động này nhằm đưa nhịp kiểm tra và cải tiến vào dự án. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Không gọi retro tổng hợp là biên bản họp có chữ ký; role PM không tự bằng PO/SM formal. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-05-Agile-Scrum p5–7; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Không gọi retro tổng hợp là biên bản họp có chữ ký; role PM không tự bằng PO/SM formal.

## Q21. Vì sao S4 không có gói Done dù vẫn có code?

**Nhóm: ** Kiến thức môn học / Kanban, WIP, cumulative flow.

**Trả lời ngắn (20–40 giây): ** Em hiểu kanban, wip, cumulative flow như sau: Luồng liên tục; WIP giới hạn số việc đang làm; CFD cho thấy việc tích tụ ở cột. Trong TravelAI, R7: 6 PR chờ review, nhóm đề xuất PR nhỏ/review trong 48 h. Khi bảo vệ em cần nêu đúng giới hạn: Không có CFD/WIP export xác thực đang được enforce.

**Nếu hỏi sâu: ** Hoạt động này nhằm phát hiện bottleneck và finish trước khi start. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Không có CFD/WIP export xác thực đang được enforce. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-05-Agile-Scrum p9; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Không có CFD/WIP export xác thực đang được enforce.

## Q22. R2 còn gọi là risk được không?

**Nhóm: ** Kiến thức môn học / Risk vs issue và lifecycle.

**Trả lời ngắn (20–40 giây): ** Em hiểu risk vs issue và lifecycle như sau: Risk là sự kiện bất định; issue là việc đã xảy ra; trigger kích hoạt contingency. Trong TravelAI, R2 key chia sẻ qua chat đã là issue; residual exposure vẫn cần theo dõi. Khi bảo vệ em cần nêu đúng giới hạn: Không tiết lộ key và không coi Accept là đã an toàn/đã xoay.

**Nếu hỏi sâu: ** Hoạt động này nhằm phòng ngừa trước, xử lý và containment khi xảy ra. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Không tiết lộ key và không coi Accept là đã an toàn/đã xoay. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-06-Risk-Quality p4–6; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Không tiết lộ key và không coi Accept là đã an toàn/đã xoay.

## Q23. RBS khác WBS như thế nào?

**Nhóm: ** Kiến thức môn học / RBS và kỹ thuật nhận diện.

**Trả lời ngắn (20–40 giây): ** Em hiểu rbs và kỹ thuật nhận diện như sau: RBS nhóm kỹ thuật, thực thi, con người, môi trường; brainstorming, assumptions, 5 Whys, spike giúp nhận diện. Trong TravelAI, R3 AI/DevOps một người, R7 review, R12 điện/mạng, R16 nâng cấp. Khi bảo vệ em cần nêu đúng giới hạn: WBS phân rã công việc; RBS phân loại rủi ro.

**Nếu hỏi sâu: ** Hoạt động này nhằm tránh chỉ theo dõi lỗi code mà bỏ phụ thuộc người/hạ tầng. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. WBS phân rã công việc; RBS phân loại rủi ro. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-06-Risk-Quality p8–9; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. WBS phân rã công việc; RBS phân loại rủi ro.

## Q24. Điểm 20 có nghĩa 80% khả năng mất tiền không?

**Nhóm: ** Kiến thức môn học / P×I và EMV.

**Trả lời ngắn (20–40 giây): ** Em hiểu p×i và emv như sau: P/I 1–5 xếp hạng định tính; EMV dùng xác suất thực×tổn thất tiền, hai đại lượng khác nhau. Trong TravelAI, R2 D7=4 E 7=5 →20 trong sheet cập nhật 2. Khi bảo vệ em cần nêu đúng giới hạn: Workbook dùng low 1–6, medium 8–12, high 15–25; slide p13 dùng low 1–4, med 5–9, high 10–14, critical 15–25. Phải nêu khác thang, không tráo nhãn.

**Nếu hỏi sâu: ** Hoạt động này nhằm ưu tiên ứng phó và so quyết định có chi phí. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Workbook dùng low 1–6, medium 8–12, high 15–25; slide p13 dùng low 1–4, med 5–9, high 10–14, critical 15–25. Phải nêu khác thang, không tráo nhãn. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-06-Risk-Quality p11–14; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Workbook dùng low 1–6, medium 8–12, high 15–25; slide p13 dùng low 1–4, med 5–9, high 10–14, critical 15–25. Phải nêu khác thang, không tráo nhãn.

## Q25. Chuyển lên máy nhóm có làm hết rủi ro không?

**Nhóm: ** Kiến thức môn học / Response, reserve và residual/secondary risk.

**Trả lời ngắn (20–40 giây): ** Em hiểu response, reserve và residual/secondary risk như sau: Threats: Avoid/Mitigate/Transfer/Accept; contingency cho known-unknown, management reserve cho unforeseen; residual còn lại, secondary do biện pháp sinh ra. Trong TravelAI, CR-02 giảm cloud bill nhưng sinh/phơi bày R12 phụ thuộc máy nhóm. Khi bảo vệ em cần nêu đúng giới hạn: Không có ngân sách reserve hoặc EMV dự án thực tế được xác minh.

**Nếu hỏi sâu: ** Hoạt động này nhằm có owner, trigger, contingency và đánh giá tác dụng phụ. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Không có ngân sách reserve hoặc EMV dự án thực tế được xác minh. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-06-Risk-Quality p15–18; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Không có ngân sách reserve hoặc EMV dự án thực tế được xác minh.

## Q26. Register thay đổi cụ thể ra sao?

**Nhóm: ** Kiến thức môn học / Living Risk Register.

**Trả lời ngắn (20–40 giây): ** Em hiểu living risk register như sau: Log phải có ID/category/statement/trigger/score/response/action/contingency/owner/status và tiến hóa. Trong TravelAI, Workbook có 5→6→16 risk và sheet Tiến hóa. Khi bảo vệ em cần nêu đúng giới hạn: Workbook thiếu cột trigger/contingency tách riêng, không coi đủ chỉ vì có 16 dòng.

**Nếu hỏi sâu: ** Hoạt động này nhằm chứng minh quản trị chủ động qua các mốc. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Workbook thiếu cột trigger/contingency tách riêng, không coi đủ chỉ vì có 16 dòng. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-06-Risk-Quality p19–20, 40–41; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Workbook thiếu cột trigger/contingency tách riêng, không coi đủ chỉ vì có 16 dòng.

## Q27. App đẹp và build được đã đủ chất lượng chưa?

**Nhóm: ** Kiến thức môn học / Chất lượng và ISO/IEC 25010 trong slide.

**Trả lời ngắn (20–40 giây): ** Em hiểu chất lượng và iso/iec 25010 trong slide như sau: Chất lượng gồm đáp ứng yêu cầu/kỳ vọng và các thuộc tính chức năng, hiệu năng, tương thích, usability, reliability, security, maintainability, portability. Trong TravelAI, TravelAI cần đúng owner, payment state, consent, native và khả năng dùng. Khi bảo vệ em cần nêu đúng giới hạn: Đây là mô hình 8 đặc tính đúng theo slide; không khẳng định là bản tiêu chuẩn mới nhất hay chứng nhận ISO của nhóm.

**Nếu hỏi sâu: ** Hoạt động này nhằm không đánh giá chất lượng chỉ bằng không crash. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Đây là mô hình 8 đặc tính đúng theo slide; không khẳng định là bản tiêu chuẩn mới nhất hay chứng nhận ISO của nhóm. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-06-Risk-Quality p22–23; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Đây là mô hình 8 đặc tính đúng theo slide; không khẳng định là bản tiêu chuẩn mới nhất hay chứng nhận ISO của nhóm.

## Q28. Skill QC có thay kiểm thử hay người review không?

**Nhóm: ** Kiến thức môn học / QA vs QC; verification vs validation.

**Trả lời ngắn (20–40 giây): ** Em hiểu qa vs qc; verification vs validation như sau: QA ngừa lỗi qua quy trình; QC phát hiện lỗi trên sản phẩm. Verification kiểm làm đúng đặc tả; validation kiểm đúng nhu cầu. Trong TravelAI, Constitution/DoD là QA; 30 portable test là QC/verification; stakeholder acceptance là validation. Khi bảo vệ em cần nêu đúng giới hạn: Cùng một agent BA/Dev/QC vẫn là self-review, không review độc lập.

**Nếu hỏi sâu: ** Hoạt động này nhằm phân biệt quy định với kết quả thực thi. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Cùng một agent BA/Dev/QC vẫn là self-review, không review độc lập. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-06-Risk-Quality p24–25; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Cùng một agent BA/Dev/QC vẫn là self-review, không review độc lập.

## Q29. CI/test là chi phí hay giá trị quản trị?

**Nhóm: ** Kiến thức môn học / Cost of Quality và defect escalation.

**Trả lời ngắn (20–40 giây): ** Em hiểu cost of quality và defect escalation như sau: Conformance gồm prevention/appraisal; non-conformance gồm lỗi nội bộ/ngoài; sửa muộn tốn hơn là heuristic của slide. Trong TravelAI, R16 diễn tập phát hiện lỗi packaging/seed trước release; công audit là appraisal. Khi bảo vệ em cần nêu đúng giới hạn: Không dùng tỷ lệ 1: 10: 100 làm số tiền TravelAI thật; DRE/MTTR chưa đo → UNKNOWN.

**Nếu hỏi sâu: ** Hoạt động này nhằm đầu tư review/test sớm để giảm rework. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Không dùng tỷ lệ 1: 10: 100 làm số tiền TravelAI thật; DRE/MTTR chưa đo → UNKNOWN. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-06-Risk-Quality p26–28; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Không dùng tỷ lệ 1: 10: 100 làm số tiền TravelAI thật; DRE/MTTR chưa đo → UNKNOWN.

## Q30. Một task có source nhưng test fail được Done không?

**Nhóm: ** Kiến thức môn học / Technical debt và quality gates/DoD.

**Trả lời ngắn (20–40 giây): ** Em hiểu technical debt và quality gates/dod như sau: Debt có principal và interest; gate local→PR→deploy chặn lỗi; DoD là hợp đồng chất lượng. Trong TravelAI, HS Charter p8 có test, PR, peer review, CI, merge, deploy, acceptance; tasks vẫn mở. Khi bảo vệ em cần nêu đúng giới hạn: Có YAML chưa chứng minh branch protection buộc mọi PR; không nói 100% review từ merged_at.

**Nếu hỏi sâu: ** Hoạt động này nhằm đặt chuẩn done có thể thực thi. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Có YAML chưa chứng minh branch protection buộc mọi PR; không nói 100% review từ merged_at. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-06-Risk-Quality p30–36; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Có YAML chưa chứng minh branch protection buộc mọi PR; không nói 100% review từ merged_at.

## Q31. Smoke 15/15 khác E2E công khai thế nào?

**Nhóm: ** Kiến thức môn học / Testing pyramid.

**Trả lời ngắn (20–40 giây): ** Em hiểu testing pyramid như sau: Nhiều unit nhanh, ít integration, E2E chọn luồng quan trọng; slide minh họa 70/20/10. Trong TravelAI, 14 app/88 backend/18 AI/15 smoke là các tầng khác nhau ở snapshot 15/11. Khi bảo vệ em cần nêu đúng giới hạn: Không cộng số test thành phần trăm chất lượng hoặc dùng 30 portable thay E2E.

**Nếu hỏi sâu: ** Hoạt động này nhằm cân coverage, chi phí và độ tin cậy. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Không cộng số test thành phần trăm chất lượng hoặc dùng 30 portable thay E2E. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-06-Risk-Quality p33; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Không cộng số test thành phần trăm chất lượng hoặc dùng 30 portable thay E2E.

## Q32. Nếu bạn cùng nhóm trễ thì em làm gì?

**Nhóm: ** Kiến thức môn học / Resource/team/communication.

**Trả lời ngắn (20–40 giây): ** Em hiểu resource/team/communication như sau: Phân theo thế mạnh; visibility qua board/blocker, không vi mô hóa; trao đổi sớm khi không đạt; async và ghi quyết định. Trong TravelAI, Ngọc UI/v2, Đức backend/model, Thuận PM/AI/DevOps; cross-scope được CR ghi nhận. Khi bảo vệ em cần nêu đúng giới hạn: Không có log chứng minh đúng mọi daily; khi chậm hỏi blocker, hỗ trợ/pair, cập nhật dependency/CR.

**Nếu hỏi sâu: ** Hoạt động này nhằm giảm chồng việc và phản ứng muộn. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Không có log chứng minh đúng mọi daily; khi chậm hỏi blocker, hỗ trợ/pair, cập nhật dependency/CR. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-07-Resources-Team p4, 6–9; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Không có log chứng minh đúng mọi daily; khi chậm hỏi blocker, hỗ trợ/pair, cập nhật dependency/CR.

## Q33. Bài học cross-scope của TravelAI là gì?

**Nhóm: ** Kiến thức môn học / Failure case analysis.

**Trả lời ngắn (20–40 giây): ** Em hiểu failure case analysis như sau: Phân tích charter, phương pháp, risk, change, communication và thời điểm có thể can thiệp. Trong TravelAI, R15 hai stack/ba tích hợp: gate WBS quá muộn, phát hiện trễ 7 ngày theo study. Khi bảo vệ em cần nêu đúng giới hạn: Tên case giảng viên chọn còn placeholder, không bịa case.

**Nếu hỏi sâu: ** Hoạt động này nhằm dùng framework tìm root cause thay đổ lỗi cá nhân. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Tên case giảng viên chọn còn placeholder, không bịa case. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-08-Midterm-Case-Study p8–11; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Tên case giảng viên chọn còn placeholder, không bịa case.

## Q34. Làm sao chứng minh nhóm thật sự dùng AI?

**Nhóm: ** Kiến thức môn học / Prompting và agentic PM.

**Trả lời ngắn (20–40 giây): ** Em hiểu prompting và agentic pm như sau: Prompt có context/output rõ, iterate; agent đọc/thực thi nhiều bước; evidence phải có prompt thật+output+correction. Trong TravelAI, Spec lưu Input/Clarifications nhưng không có đủ transcript raw toàn chuỗi. Khi bảo vệ em cần nêu đúng giới hạn: Prompt minh họa trong audit không thỏa milestone prompt/output thật.

**Nếu hỏi sâu: ** Hoạt động này nhằm kiểm soát chất lượng báo cáo ai và có bằng chứng sử dụng. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Prompt minh họa trong audit không thỏa milestone prompt/output thật. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-09-AI-in-PM-I p8–9, 13, 15; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Prompt minh họa trong audit không thỏa milestone prompt/output thật.

## Q35. Ai chịu trách nhiệm khi code AI sai?

**Nhóm: ** Kiến thức môn học / AI velocity/review/accountability.

**Trả lời ngắn (20–40 giây): ** Em hiểu ai velocity/review/accountability như sau: AI tăng code nha nhưng có lỗi logic, dependency giả, debt; người chấp nhận/merge chịu trách nhiệm. Trong TravelAI, TravelAI constitution test-first/privacy, analyze và converge hỗ trợ gate. Khi bảo vệ em cần nêu đúng giới hạn: Không viện AI viết để miễn trách nhiệm; không có dữ liệu chứng minh tiết kiệm giờ cụ thể.

**Nếu hỏi sâu: ** Hoạt động này nhằm ước lượng cả review và test, giới hạn quyền agent. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Không viện AI viết để miễn trách nhiệm; không có dữ liệu chứng minh tiết kiệm giờ cụ thể. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-10-AI-Coding-Agent-Impact p5, 7, 9, 12; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Không viện AI viết để miễn trách nhiệm; không có dữ liệu chứng minh tiết kiệm giờ cụ thể.

## Q36. Git merge có phải phê duyệt thay đổi nghiệp vụ không?

**Nhóm: ** Kiến thức môn học / Change / Git flow / release.

**Trả lời ngắn (20–40 giây): ** Em hiểu change / git flow / release như sau: Log→assess impact→decide→update charter/WBS/schedule/risk; team nhỏ main+short feature PR; version/changelog giữ baseline. Trong TravelAI, CR-01 v2, CR-02 hạ tầng, CR-03 một main; #72 cấm merge trước demo 23/11. Khi bảo vệ em cần nêu đúng giới hạn: CR lập sau hợp thức hóa không chứng minh kiểm soát trước hoàn hảo.

**Nếu hỏi sâu: ** Hoạt động này nhằm ngăn thay đổi không được kiểm soát và có trace release. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. CR lập sau hợp thức hóa không chứng minh kiểm soát trước hoàn hảo. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-11-Change-Management p4, 7, 9; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. CR lập sau hợp thức hóa không chứng minh kiểm soát trước hoàn hảo.

## Q37. Vì sao không vẽ burndown từ số commit?

**Nhóm: ** Kiến thức môn học / Burndown/burnup/dashboard/retro.

**Trả lời ngắn (20–40 giây): ** Em hiểu burndown/burnup/dashboard/retro như sau: Burndown việc còn; burnup việc xong và total scope; dashboard chọn số phục vụ quyết định; retro phải cụ thể. Trong TravelAI, CR-03 tăng 29→32 gói; S4 review nghẽn; có bảng sprint snapshot trong report. Khi bảo vệ em cần nêu đúng giới hạn: Snapshot cuối của board không là history; chưa có daily event data nên không dựng burndown giả.

**Nếu hỏi sâu: ** Hoạt động này nhằm phân biệt tiến độ chậm với scope tăng/board stale. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Snapshot cuối của board không là history; chưa có daily event data nên không dựng burndown giả. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-12-Monitoring-Control p4, 8, 10; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Snapshot cuối của board không là history; chưa có daily event data nên không dựng burndown giả.

## Q38. Có tính EVM TravelAI được không?

**Nhóm: ** Kiến thức môn học / PV/EV/AC và SV/CV.

**Trả lời ngắn (20–40 giây): ** Em hiểu pv/ev/ac và sv/cv như sau: PV việc dự kiến theo giá kế hoạch; EV việc hoàn thành theo giá kế hoạch; AC chi thực; SV=EV−PV, CV=EV−AC. Trong TravelAI, TravelAI thiếu time-phased budget/actual effort; PV/EV/AC/SV/CV đều UNKNOWN. Khi bảo vệ em cần nêu đúng giới hạn: 0 đồng cloud không đồng nghĩa AC=0 toàn dự án; slide nói không yêu cầu full CPI/SPI/EAC.

**Nếu hỏi sâu: ** Hoạt động này nhằm đọc sai lệch lịch/cost trên cùng đơn vị và baseline. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. 0 đồng cloud không đồng nghĩa AC=0 toàn dự án; slide nói không yêu cầu full CPI/SPI/EAC. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-12-Monitoring-Control p6; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. 0 đồng cloud không đồng nghĩa AC=0 toàn dự án; slide nói không yêu cầu full CPI/SPI/EAC.

## Q39. Vì sao viết xong code vẫn chưa đóng dự án?

**Nhóm: ** Kiến thức môn học / Acceptance/closure/handover.

**Trả lời ngắn (20–40 giây): ** Em hiểu acceptance/closure/handover như sau: Đóng dự án cần stakeholder xác nhận theo success criteria, lessons cụ thể, handover vận hành/owner. Trong TravelAI, HS report p24 đánh dấu acceptance chờ chữ ký; p25 ô giảng viên trống; APK/E2E còn mở. Khi bảo vệ em cần nêu đúng giới hạn: Không nói đã đóng đầy đủ hoặc 100% thành công; cần sign-off kèm ngoại lệ rõ.

**Nếu hỏi sâu: ** Hoạt động này nhằm phân biệt ngừng code với hoàn thành nghĩa vụ. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Không nói đã đóng đầy đủ hoặc 100% thành công; cần sign-off kèm ngoại lệ rõ. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-13-Project-Closure p4, 6–7, 9, 11; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Không nói đã đóng đầy đủ hoặc 100% thành công; cần sign-off kèm ngoại lệ rõ.

## Q40. Bộ nộp còn thiếu bằng chứng gì?

**Nhóm: ** Kiến thức môn học / Evidence package.

**Trả lời ngắn (20–40 giây): ** Em hiểu evidence package như sau: Tổng hợp báo cáo, repo history, board history, risk 2 đợt, retro, CR, AI usage và acceptance; record quá khứ chứ không kế hoạch giả. Trong TravelAI, Có PDF hồ sơ và code; thiếu raw board history, prompt-output đầy đủ, stakeholder sign-off. Khi bảo vệ em cần nêu đúng giới hạn: Không tạo lại bằng chứng lịch sử như thể đã tồn tại đúng thời điểm.

**Nếu hỏi sâu: ** Hoạt động này nhằm chuẩn bị đủ bằng chứng để audit/defense. Cách kiểm là lần từ cam kết/đầu vào sang deliverable, owner và evidence. Không tạo lại bằng chứng lịch sử như thể đã tồn tại đúng thời điểm. Nếu chưa có dữ liệu thì em ghi UNKNOWN thay vì suy ra từ UI hoặc trạng thái issue.

**Nguồn bằng chứng: ** GV: Week-14-Report-Finalization p3–5; HS/issue liên quan nêu ở 01–03. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không trình bày ví dụ minh họa hoặc quy định môn học thành kết quả thực tế đã đạt. Không tạo lại bằng chứng lịch sử như thể đã tồn tại đúng thời điểm.

## Q41. Khi nào dùng speckit-constitution, nó đọc/ghi gì và kiểm hoàn thành ra sao?

**Nhóm: ** Spec Kit / từng skill.

**Trả lời ngắn (20–40 giây): ** Skill này dùng để đặt/sửa nguyên tắc. Đầu vào là Yêu cầu quản trị+repo+constitution cũ. Nó đọc constitution hiện tại, template, ngữ cảnh repo, rồi tạo hoặc cập nhật Chỉ constitution.md. Hoàn thành phải xét Đúng version/date, nguyên tắcMUSTrõ, không placeholder bị bỏ qua; không chỉ kiểm file đã tồn tại. Ở TravelAI cần giữ constitution và feature context đúng, đồng thời ghi phần chưa kiểm chứng.

**Nếu hỏi sâu: ** Tool/script liên quan là resolve-template.sh constitution-template --json. Cách kiểm kết quả: Kiểm semantic version, governance, phạm vi sửa; không code. Liên hệ quản trị là Policy/quality governance; lỗi cần tránh là Tự đổi constitution để vượt gate. Trước khi thực thi phải đọc thêm workflow.en.md; audit này chỉ đọc để giải thích, không chạy bước có mutation.

**Nguồn bằng chứng: ** L: .agents/skills/speckit-constitution/SKILL.md: 1; 05/06. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Tự đổi constitution để vượt gate

## Q42. Khi nào dùng speckit-specify, nó đọc/ghi gì và kiểm hoàn thành ra sao?

**Nhóm: ** Spec Kit / từng skill.

**Trả lời ngắn (20–40 giây): ** Skill này dùng để tạo what/who/why. Đầu vào là Mô tả tính năng, các constraint và decisions. Nó đọc Constitution, spec-template, source bối cảnh, rồi tạo hoặc cập nhật Feature/spec.md, checklists/requirements.md, feature.json. Hoàn thành phải xét FR/US/ACrõ, scope edge case, checklist trung thực; không chỉ kiểm file đã tồn tại. Ở TravelAI cần giữ constitution và feature context đúng, đồng thời ghi phần chưa kiểm chứng.

**Nếu hỏi sâu: ** Tool/script liên quan là Template resolver; con trỏ feature/numbering; không mặc định script branch. Cách kiểm kết quả: Kiểm ID/acceptance/clarifications/feature đúng. Liên hệ quản trị là Requirements/scope; lỗi cần tránh là Nhầm WHAT/HOW, tạo spec nhầm 002, ghi đè feature. Trước khi thực thi phải đọc thêm workflow.en.md; audit này chỉ đọc để giải thích, không chạy bước có mutation.

**Nguồn bằng chứng: ** L: .agents/skills/speckit-specify/SKILL.md: 1; 05/06. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Nhầm WHAT/HOW, tạo spec nhầm 002, ghi đè feature

## Q43. Khi nào dùng speckit-clarify, nó đọc/ghi gì và kiểm hoàn thành ra sao?

**Nhóm: ** Spec Kit / từng skill.

**Trả lời ngắn (20–40 giây): ** Skill này dùng để giải quyết mơ hồ. Đầu vào là Spec hiện tại và quyết định ảnh hưởng scope/test. Nó đọc Constitution, spec, checklist, rồi tạo hoặc cập nhật Clarifications và nghiệp vụ trong spec; checklist tích hợp. Hoàn thành phải xét Tốiđa 5 câu, từng câu được trả lời và tích hợp; không chỉ kiểm file đã tồn tại. Ở TravelAI cần giữ constitution và feature context đúng, đồng thời ghi phần chưa kiểm chứng.

**Nếu hỏi sâu: ** Tool/script liên quan là check-prerequisites.sh --json --paths-only. Cách kiểm kết quả: Đọc mục tác động không chỉQ&A; không mâu thuẫn. Liên hệ quản trị là Risk/decision log/change; lỗi cần tránh là Tự bịa user approval, xóa marker thay cho quyết định. Trước khi thực thi phải đọc thêm workflow.en.md; audit này chỉ đọc để giải thích, không chạy bước có mutation.

**Nguồn bằng chứng: ** L: .agents/skills/speckit-clarify/SKILL.md: 1; 05/06. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Tự bịa user approval, xóa marker thay cho quyết định

## Q44. Khi nào dùng speckit-plan, nó đọc/ghi gì và kiểm hoàn thành ra sao?

**Nhóm: ** Spec Kit / từng skill.

**Trả lời ngắn (20–40 giây): ** Skill này dùng để lập how/thiết kế. Đầu vào là Spec đã rõ, source/constitution. Nó đọc Spec, constitution, existing code/template, rồi tạo hoặc cập nhật plan, research, data-model, contracts, quickstart. Hoàn thành phải xét Constitution check trước và sau; research giải quyết blocker; không chỉ kiểm file đã tồn tại. Ở TravelAI cần giữ constitution và feature context đúng, đồng thời ghi phần chưa kiểm chứng.

**Nếu hỏi sâu: ** Tool/script liên quan là setup-plan.sh --json. Cách kiểm kết quả: Đốich iếuFR/platform/transaction và test strategy. Liên hệ quản trị là Technical planning/risk; lỗi cần tránh là ĐểNEEDS CLARIFICATION nhưng vẫn code. Trước khi thực thi phải đọc thêm workflow.en.md; audit này chỉ đọc để giải thích, không chạy bước có mutation.

**Nguồn bằng chứng: ** L: .agents/skills/speckit-plan/SKILL.md: 1; 05/06. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** ĐểNEEDS CLARIFICATION nhưng vẫn code

## Q45. Khi nào dùng speckit-checklist, nó đọc/ghi gì và kiểm hoàn thành ra sao?

**Nhóm: ** Spec Kit / từng skill.

**Trả lời ngắn (20–40 giây): ** Skill này dùng để đánh giá chất lượng yêu cầu. Đầu vào là Domain/scope/reviewer context. Nó đọc Spec/plan/tasks/constitution/template, rồi tạo hoặc cập nhật checklists/<domain>.md, append nếu tồn tại. Hoàn thành phải xét Câu hỏi rõ/đủ/nhất quán, ≥80% có trace/gap; không chỉ kiểm file đã tồn tại. Ở TravelAI cần giữ constitution và feature context đúng, đồng thời ghi phần chưa kiểm chứng.

**Nếu hỏi sâu: ** Tool/script liên quan là check-prerequisites.sh --json --template checklist-template. Cách kiểm kết quả: Không nhầm câu hỏi spec với test app; không tự tick reviewer. Liên hệ quản trị là QA/review readiness; lỗi cần tránh là Checklist toàn dấu x nhưng không có runtime evidence. Trước khi thực thi phải đọc thêm workflow.en.md; audit này chỉ đọc để giải thích, không chạy bước có mutation.

**Nguồn bằng chứng: ** L: .agents/skills/speckit-checklist/SKILL.md: 1; 05/06. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Checklist toàn dấu x nhưng không có runtime evidence

## Q46. Khi nào dùng speckit-tasks, nó đọc/ghi gì và kiểm hoàn thành ra sao?

**Nhóm: ** Spec Kit / từng skill.

**Trả lời ngắn (20–40 giây): ** Skill này dùng để phân việc theo dependency. Đầu vào là Spec+plan+artifact design. Nó đọc Spec, plan, constitution, model/contracts/research/quickstart, rồi tạo hoặc cập nhật tasks.md. Hoàn thành phải xét TaskID/path/FR/US/dependency/DoD và test-first; không chỉ kiểm file đã tồn tại. Ở TravelAI cần giữ constitution và feature context đúng, đồng thời ghi phần chưa kiểm chứng.

**Nếu hỏi sâu: ** Tool/script liên quan là setup-tasks.sh --json. Cách kiểm kết quả: Coverage FR và graph; [P]chỉ việc độc lập khác file. Liên hệ quản trị là WBS/backlog/execution plan; lỗi cần tránh là Dùng[P]bỏ dependency hoặc bỏ test. Trước khi thực thi phải đọc thêm workflow.en.md; audit này chỉ đọc để giải thích, không chạy bước có mutation.

**Nguồn bằng chứng: ** L: .agents/skills/speckit-tasks/SKILL.md: 1; 05/06. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Dùng[P]bỏ dependency hoặc bỏ test

## Q47. Khi nào dùng speckit-analyze, nó đọc/ghi gì và kiểm hoàn thành ra sao?

**Nhóm: ** Spec Kit / từng skill.

**Trả lời ngắn (20–40 giây): ** Skill này dùng để review nhất quán chỉ đọc. Đầu vào là Spec+plan+tasks. Nó đọc Constitution, spec, plan, tasks, checklist liên quan, rồi tạo hoặc cập nhật Báo cáo trong chat; không sửa file. Hoàn thành phải xét FindingsID/severity/source/coverage; MUSTviolationCRITICAL; không chỉ kiểm file đã tồn tại. Ở TravelAI cần giữ constitution và feature context đúng, đồng thời ghi phần chưa kiểm chứng.

**Nếu hỏi sâu: ** Tool/script liên quan là check-prerequisites.sh --json --require-spec --require-tasks --include-tasks. Cách kiểm kết quả: Kiểm FR không task, task không FR, ambiguity, contradiction. Liên hệ quản trị là Quality gate/traceability; lỗi cần tránh là Tự sửa spec/code, làm analyze mà suy runtime PASS. Trước khi thực thi phải đọc thêm workflow.en.md; audit này chỉ đọc để giải thích, không chạy bước có mutation.

**Nguồn bằng chứng: ** L: .agents/skills/speckit-analyze/SKILL.md: 1; 05/06. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Tự sửa spec/code, làm analyze mà suy runtime PASS

## Q48. Khi nào dùng speckit-implement, nó đọc/ghi gì và kiểm hoàn thành ra sao?

**Nhóm: ** Spec Kit / từng skill.

**Trả lời ngắn (20–40 giây): ** Skill này dùng để thực thi task được phép. Đầu vào là Plan/tasks+sự ủy quyền hợp lệ. Nó đọc Tasks, plan, constitution, model/contracts/research/quickstart, AGENTS, rồi tạo hoặc cập nhật Code/tests/doc liên quan và task status có bằng chứng. Hoàn thành phải xét Gate hợp lệ, test/DoD/ACđủ; fail giữ mở; không chỉ kiểm file đã tồn tại. Ở TravelAI cần giữ constitution và feature context đúng, đồng thời ghi phần chưa kiểm chứng.

**Nếu hỏi sâu: ** Tool/script liên quan là check-prerequisites.sh --json --require-tasks --include-tasks; test tools phù hợp. Cách kiểm kết quả: Test trước hành vi, chạy sau task, review diff và regression. Liên hệ quản trị là Execution/QC/progress; lỗi cần tránh là Tự tick để vượt gate, cố tick x khi NOT RUN. Trước khi thực thi phải đọc thêm workflow.en.md; audit này chỉ đọc để giải thích, không chạy bước có mutation.

**Nguồn bằng chứng: ** L: .agents/skills/speckit-implement/SKILL.md: 1; 05/06. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Tự tick để vượt gate, cố tick x khi NOT RUN

## Q49. Khi nào dùng speckit-converge, nó đọc/ghi gì và kiểm hoàn thành ra sao?

**Nhóm: ** Spec Kit / từng skill.

**Trả lời ngắn (20–40 giây): ** Skill này dùng để so source với ý định, tìm gap. Đầu vào là Đã có tasks đầy đủ và implement đã chạy. Nó đọc Spec, plan, tasks, constitution và source đúng scope, rồi tạo hoặc cập nhật Chỉ append Phase N: Convergence và new tasks; không sửa code. Hoàn thành phải xét Findingsmissing/partial/contradicts/unrequested; không duplicate task mở; không chỉ kiểm file đã tồn tại. Ở TravelAI cần giữ constitution và feature context đúng, đồng thời ghi phần chưa kiểm chứng.

**Nếu hỏi sâu: ** Tool/script liên quan là check-prerequisites.sh --json --require-spec --require-tasks --include-tasks. Cách kiểm kết quả: Không gap thì tasks byte unchanged; TravelAI vẫn cần current test evidence. Liên hệ quản trị là Monitoring/gap remediation; lỗi cần tránh là Gọi CONVERGED chỉ vì source đủ/build pass. Trước khi thực thi phải đọc thêm workflow.en.md; audit này chỉ đọc để giải thích, không chạy bước có mutation.

**Nguồn bằng chứng: ** L: .agents/skills/speckit-converge/SKILL.md: 1; 05/06. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Gọi CONVERGED chỉ vì source đủ/build pass

## Q50. Khi nào dùng speckit-taskstoissues, nó đọc/ghi gì và kiểm hoàn thành ra sao?

**Nhóm: ** Spec Kit / từng skill.

**Trả lời ngắn (20–40 giây): ** Skill này dùng để chuyển tasks thành issue khi được yêu cầu. Đầu vào là Tasks+GitHubremote+quyền tạo issue. Nó đọc Tasks, constitution, existing issues open và closed, rồi tạo hoặc cập nhật Issue GitHub đúng repo, chống trùng ID. Hoàn thành phải xét Đúng remote, phân trang đủ, report link/skipped/errors; không chỉ kiểm file đã tồn tại. Ở TravelAI cần giữ constitution và feature context đúng, đồng thời ghi phần chưa kiểm chứng.

**Nếu hỏi sâu: ** Tool/script liên quan là check-prerequisites.sh --json --require-tasks --include-tasks; git remote; GitHubMCP. Cách kiểm kết quả: RegexT\d{3, }, re run không trùng. Liên hệ quản trị là Work tracking/assignment; lỗi cần tránh là Tạo issue nhầm origin repo cá nhân hoặc tự tạo khi đang review. Trước khi thực thi phải đọc thêm workflow.en.md; audit này chỉ đọc để giải thích, không chạy bước có mutation.

**Nguồn bằng chứng: ** L: .agents/skills/speckit-taskstoissues/SKILL.md: 1; 05/06. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Tạo issue nhầm origin repo cá nhân hoặc tự tạo khi đang review

## Q51. constitution.md khác Charter thế nào?

**Nhóm: ** Nội dung Markdown và config.

**Trả lời ngắn (20–40 giây): ** Charter trao quyền và phạm vi/mục tiêu/timeline cấp dự án. Constitution đặt nguyên tắc làm việc bắt buộc cho các bước kỹ thuật và AI: test-first, privacy, dependency, quality gate, convergence. TravelAI có hai nguồn riêng, không dùng constitution thay chữ ký stakeholder.

**Nếu hỏi sâu: ** Nếu constitution và plan mâu thuẫn, phải báo vi phạm/gate và quyết định đúng thẩm quyền; không sửa constitution để hợp thức hóa code.

**Nguồn bằng chứng: ** GV Week 02 p4–5; L: .specify/memory/constitution.md: 5; HSCharterp 3–9. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Gọi constitution là toàn bộ Project Charter.

## Q52. spec.md khác plan.md thế nào?

**Nhóm: ** Nội dung Markdown và config.

**Trả lời ngắn (20–40 giây): ** Spec mô tả người dùng cần gì, vì sao, phạm vi và acceptance. Plan mô tả cách triển khai trong ràng buộc source, dữ liệu, giao dịch và test. Ví dụ FR-008 yêu cầu booking đúng; plan chọn transactionbarrier và authoritative review để thực hiện.

**Nếu hỏi sâu: ** Có thể đáp ứng cùng một spec bằng thiết kế khác nếu được review. Thay hành vi/phạm vi phải quay về spec và CR, không chỉ sửa plan.

**Nguồn bằng chứng: ** L: specs/001-travelai-cross-platform/spec.md: 502; plan.md: 1. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Nói spec là code hoặc plan là timeline dự án đầy đủ.

## Q53. plan.md khác tasks.md thế nào?

**Nhóm: ** Nội dung Markdown và config.

**Trả lời ngắn (20–40 giây): ** Plan giải thích thiết kế và lựa chọn kỹ thuật; tasks chia thành việc nhỏ có file, FR, dependency và DoD. Trong 001, plan chọn opaque session và barrier lock; T008–010 triển khai account, T013–019 triển khai booking.

**Nếu hỏi sâu: ** Task phải đủ nhỏ/kiểm được; điều chỉnh task không tự cho phép đổi thiết kế hay policy. Nhiều task chưa tick dù code tồn tại, nên cần đối chiếu evidence trước cập nhật.

**Nguồn bằng chứng: ** L: specs/001-travelai-cross-platform/plan.md: 13; tasks.md: 21. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Đồng nhất tasks với WBS được phê duyệt hoặc schedule có actual.

## Q54. research.md giúp quyết định gì?

**Nhóm: ** Nội dung Markdown và config.

**Trả lời ngắn (20–40 giây): ** Nó lưu quyết định, lý do và phương án đã cân nhắc. TravelAI chọn PostgreSQL test cô lập và opaque session, cân nhắc khả năng giữ source/service cũ. Vì vậy reviewer hiểu tại sao chọn giải pháp và rủi ro của phương án khác.

**Nếu hỏi sâu: ** Nghiên cứu không phải acceptance. Câu nói dependency có trong cache hay hostJava là bối cảnh lần ghi; khi chạy sau phải kiểm môi trường hiện tại.

**Nguồn bằng chứng: ** L: specs/001-travelai-cross-platform/research.md: 7. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Coi mọi research note là thiết kế đã nghiệm thu.

## Q55. data-model.md có phải schema production không?

**Nhóm: ** Nội dung Markdown và config.

**Trả lời ngắn (20–40 giây): ** Không. Nó mô tả entity, trường, invariant và chuyển trạng thái dự kiến. TravelAI ghi held+confirmed không vượt capacity, tiền SIMULATED VND và retry idempotent. Phải đối chiếu entity/SQL/schema thực tế và transaction test để biết ràng buộc được bảo vệ ở đâu.

**Nếu hỏi sâu: ** Model dùng tên SimulatedAccount còn code là BankAccount là mapping cần giải thích; không tự tạo một repository hay table không tồn tại chỉ vì diagram.

**Nguồn bằng chứng: ** L: specs/001-travelai-cross-platform/data-model.md: 9; contracts/storage.md: 1. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Có bảng Markdown nghĩa DB đã tạo và đúng.

## Q56. contracts/ chứa gì và dùng khi nào?

**Nhóm: ** Nội dung Markdown và config.

**Trả lời ngắn (20–40 giây): ** Contracts mô tả ranh giới giữa thành phần. 001 có booking-api và storage; 002 có navigation, storage, ui-interactions. Người làm client/backend/test dùng chúng để thống nhất request, response, auth, error, invariant, route và lifecycle trước khi implement.

**Nếu hỏi sâu: ** Contract có endpoint không chứng minh endpoint đã chạy. Nếu source khác contract, cần xem version, requirement/approval rồi ghi finding; không tự coi source luôn đúng.

**Nguồn bằng chứng: ** L: specs/001-travelai-cross-platform/contracts/booking-api.md: 13; specs/002-cinematic-3 d/contracts/navigation.md: 1. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Gọi tất cả contract là APIHTTP hoặc runtimePASS.

## Q57. quickstart.md là test report hay hướng dẫn?

**Nhóm: ** Nội dung Markdown và config.

**Trả lời ngắn (20–40 giây): ** Quickstart giúp tái lập setup/run/verify và biết expected outcome. 001 hướng dẫn test postgres cô lập và các journey booking/ownership. Nó là hướng dẫn, chỉ mục ghi command/result/source thực thi mới có thể làm test evidence.

**Nếu hỏi sâu: ** Chạy lệnh production có thể mutation hoặc external call nên phải chọn đúng fixture/environment. Audit chỉ chạy portable synthetic, không chạy seed/deploy lên máy nhóm.

**Nguồn bằng chứng: ** L: specs/001-travelai-cross-platform/quickstart.md: 1. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Có lệnh trong file là đã thực hiện thành công.

## Q58. Checklist 21/23 nói lên điều gì?

**Nhóm: ** Nội dung Markdown và config.

**Trả lời ngắn (20–40 giây): ** Nó có 21 mục tài liệu được đánh giá và 2 gate còn mở: kết quả tính năng được xác minh thực tế và toàn checklist. Đây là mix ed checklist, không phải 21 chức năng đã code trên 23. Chấp nhận quyết địnhQ 1–Q3 không đủ đóng runtime/model/device gate.

**Nếu hỏi sâu: ** Plan ghi ngoại lệ ủy quyền 6 bước để thu evidence, nhưng haiô giữmở. Cần đọc scope approval đó, không suy thành mọi FR đã đạt.

**Nguồn bằng chứng: ** L: specs/001-travelai-cross-platform/checklists/requirements.md: 35, 49; plan.md: 28. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Đổi 21/23 thành 91% code hoặc tự tick để pass.

## Q59. tasks.md nhắc validation.md mà file thiếu thì sao?

**Nhóm: ** Nội dung Markdown và config.

**Trả lời ngắn (20–40 giây): ** T038/T039 dự kiến ghi evaluation/full coverage vào validation.md, nhưng feature 001 hiện không có file đó. Em ghiNOT FOUND và tìm evidence tương đương theo source/runtime. Em không tạo báo cáo PASS giả để làm tài liệu trông đủ.

**Nếu hỏi sâu: ** Thiếu file không tự chứng minh không có test ở bất kỳ nơi nào; cần search và xác định evidence cần thiết. Hiện chưa thấy đủ acceptance 30 FR nên NOT CONVERGED.

**Nguồn bằng chứng: ** L: specs/001-travelai-cross-platform/tasks.md: 90–98; 05 inventory. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Bịa file validation hoặc nói không file nghĩa toàn code không có.

## Q60. AGENTS.md và SKILL.md khác nhau thế nào?

**Nhóm: ** Nội dung Markdown và config.

**Trả lời ngắn (20–40 giây): ** AGENTS đặt quy tắc áp dụng repo và cách chọn vai trò/skill. SKILL hướng dẫn một hoạt động cụ thể, gồm đầu vào, script, output, gate và giới hạn. TravelAI BA/Dev/QC là các vai trò tuần tự của agent chứ không ba process agent hoặc USER/ADMIN.

**Nếu hỏi sâu: ** Với thư mục con có AGENTS thì phải đọc thêm. Skill instruction không tự là permission chạy mutation; yêu cầu người dùng và constitution vẫn giới hạn phạm vi.

**Nguồn bằng chứng: ** L: AGENTS.md: 1; .agents/roles/ba.md: 1; 05. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Nói BA/Dev/QC là tài khoản app hoặc agent tự động độc lập.

## Q61. Template/script có tự sinh toàn bộ code không?

**Nhóm: ** Nội dung Markdown và config.

**Trả lời ngắn (20–40 giây): ** Template tạo khung cho tài liệu; Ba sh resolve path/copy template/trả JSON hoặc scaffold feature. Agent mới đọc ý định và source để viết triển khai. Người review cần kiểm code đúng spec và test thực, không tin vào việc file được toolkit tạo.

**Nếu hỏi sâu: ** setup-plan có thể copy plan-template; setup-tasks resolve input/template chứ không thực hiện nghiệp vụ booking. Cầ n kiểm script được dùng trước khi mô tả sideeffect.

**Nguồn bằng chứng: ** L: .specify/scripts/bash/setup-plan.sh: 30; setup-tasks.sh: 31. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Nói specifyCLI là model tự lập trình/kiểm thử/nghiệm thu.

## Q62. Tại sao feature.json quan trọng?

**Nhóm: ** Nội dung Markdown và config.

**Trả lời ngắn (20–40 giây): ** Nó trỏ feature đang được các script resolve. Local hiện trỏ 002-cinematic-3 d trong khi nhiều bài học dùng 001. Nếu gọi skill mà không xác định feature, agent có thể tạo plan/tasks nhầm thư mục. Branch name không đủ để đoán feature.

**Nếu hỏi sâu: ** common.sh xử lý explicitoverride/con trỏ và có nhánh persist; paths-only được đánh no-persist. Audit không thay featurepointer để làm tài liệu nhất quán giả.

**Nguồn bằng chứng: ** L: .specify/feature.json: 1; .specify/scripts/bash/common.sh: 163. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Mặc định mọi skill đều sửa 001.

## Q63. Tại sao Ngọc ít commit nhưng vẫn 33%?

**Nhóm: ** Đóng góp Ngọc.

**Trả lời ngắn (20–40 giây): ** V 2 được phát triển ởrepo riêng rồi import 210 tệp qua một commit, còn nhiều công việc nhóm được chia thành commit nhỏ.33% là thỏa thuận nhóm theo WBS, không phải phép chia commit. Em nêu deliverable có nguồn: UIv 1, v2, catalog tỉnh và loader, tách training Đức/seed/CI/hardening Thuận.

**Nếu hỏi sâu: ** XemHSWBS p10 vàReport p 9–10; import author không tự thành tác giả mọi dòng. Chưa có time sheet nên không quy 33% thành giờ đo thực.

**Nguồn bằng chứng: ** HSWBS p10; Report p 9–10; issue 58/59. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Đếm commit để chứng minh công sức tuyệt đối.

## Q64. Những phần nào Ngọc không nên nhận?

**Nhóm: ** Đóng góp Ngọc.

**Trả lời ngắn (20–40 giây): ** Ngọc không nhận backend v 1 Đức, huấn luyện/export ONNX Đức, DevOps/seed/hardening Thuận hay UI admin mới PR67–71 của Thuận. Em nhận phần v2/catalog/loader theoCR-01/03 và issue 58/59, vẫn nói có phối hợp. UI local 22/11 đang issue 72 không gọi đã production.

**Nếu hỏi sâu: ** Phân trách nhiệm theo artifact/diff/issue/WBS, không theo tên folder hoặc commit import. Attribution một mắt xích thiếu thì ghiPARTIAL.

**Nguồn bằng chứng: ** HS Report p 9–10; issue 58/59/72; PR67–71. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Tôi làm toàn bộ hệ thống.

## Q65. G3: vì sao chọn tình huống ảnh đi du lịch?

**Nhóm: ** Năm slide Ngọc.

**Trả lời ngắn (20–40 giây): ** Đó là cách trình bày business case: người dùng có ảnh không biết nơi, tra cứu và tìm dịch vụ rời rạc. Charter ghi cùng nhu cầu. Nó giúp giải thích giá trị sản phẩm trước code. Tuy vậy đây là story minh họa; nhóm chưa có user timing study để khẳng định tiết kiệm bao nhiêu phút.

**Nếu hỏi sâu: ** Khi hỏi validation, chỉ bằng chứng user feedback thật nếu có; không dùng story để bịa mẫu nghiên cứu hay khách hàng.

**Nguồn bằng chứng: ** Pitchp 3; HSCharterp 3–4; GV Week 02 p5. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Câu chuyện đã chứng minh thị trường/ROI.

## Q66. G4: bốn bước liên hệ WBS thế nào?

**Nhóm: ** Năm slide Ngọc.

**Trả lời ngắn (20–40 giây): ** Chọn ảnh và nhận diện thuộc 1.3; hiển thị kết quả 1.3.3; danh mục/dịch vụ 1.4.1/1.4.4; đặt chỗ 1.5.1 và MyBookings 1.5.2. Đó là dependency giao giữa owner, không một người làm toàn luồng. Thanh toán chỉ SIMULATED và AI không chắc cần báo rõ.

**Nếu hỏi sâu: ** Mỗi chuyển bước cần contract/input/output và test lỗi, tạo nên integration risk.#23/#49 cònmở nên chưa gọi đủE2E public.

**Nguồn bằng chứng: ** Pitchp 4; issue 8/9/13/59/23. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** AI tự chọn và thanh toán tour thật.

## Q67. N1: dịch vụ cùng tỉnh có phải gần nhất không?

**Nhóm: ** Năm slide Ngọc.

**Trả lời ngắn (20–40 giây): ** Không. Code LandmarkCatalog chuẩn hóa alias và chỉ lọc tour/hotel active cùng tỉnh; nếu không xác định được tỉnh thì trả rỗng. Output nêu SAME_PROVINCE. Không có phép tính distance hay ranking gần nhất, dù record có tọa độ. Đây là giới hạn phạm vi cần trình bày đúng.

**Nếu hỏi sâu: ** Test backend có ca địa chỉ mơ hồ/inactive; tỉnh portable PASS mới không thay test end to end.

**Nguồn bằng chứng: ** Pitchp 15; L: backend/src/main/java/com/travelai/backend/catalog/LandmarkCatalog.java: 34, 80; issue 59. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Nói nearest/GPS theo khoảng cách.

## Q68. N2: hệ thống bảo vệ bài chưa duyệt thế nào?

**Nhóm: ** Năm slide Ngọc.

**Trả lời ngắn (20–40 giây): ** Chính sách phải ở backend: post chưa APPROVED chỉ actor/authorized admin được xem, và các route comment/media/share liên quan cũng phải bảo vệ. UIẩn bài là chưa đủ. V 2 có hardening PR55 của Thuận; em nhận phần UI/v2 và tách đóng góp này. GuestfeedR 14 vẫn là hạn chế.

**Nếu hỏi sâu: ** Test hai user/guest/admin và read bypass là cần thiết. TesthistoricalPR 55 không là lần audit current runtime.

**Nguồn bằng chứng: ** Pitchp 16; HS Report p 14–15; R11/R14; LPostController: 52. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Chỉ ẩn nút là an toàn/guest feed đã xong.

## Q69. N3: 14/14 và 30/30 có mâu thuẫn không?

**Nhóm: ** Năm slide Ngọc.

**Trả lời ngắn (20–40 giây): ** Không nếu ghi đúng mốc/bộ test/source.14/14 là app unit theo báo cáo 15/11 trên bản hợp nhất; 30/30 là portable logic ở workingtree local được chạy lại trong audit. Cả hai không thay public E2E hoặc Android thiết bị; hai issue 49/50 vẫn OPEN.

**Nếu hỏi sâu: ** Không cộng hai bộ hoặc đổi tên portable thành UI E2E. Nếu hỏi coverage thì cần requirement/path metric riêng.

**Nguồn bằng chứng: ** Pitchp 17; HS Report p 14–15; audit command; issue 49/50. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Đã test mọi UI trên Android vì 30 test pass.

## Q70. Có thể nói TravelAI đã đóng dự án chưa?

**Nhóm: ** Điểm yếu và giới hạn.

**Trả lời ngắn (20–40 giây): ** Hồ sơ tự ghi đóng 15/11 và 29/32 gói, cóUAT/lessons/runbook. Nhưng phụ lục A tự ghi acceptance chờ chữ ký, ô giảng viên ở phụ lục D trống; APK/public E2E/guest feed vẫn thiếu. Em chỉ khẳng định đã có bản để nghiệm thu, kèm ngoại lệ; chưa chứng minh closing đầy đủ.

**Nếu hỏi sâu: ** Đối chiếu Charter success criteria 100% và written acceptance, không lấy mục tiêu 85% gói thay toàn bộ điều kiện.

**Nguồn bằng chứng: ** GV Week 13 p4; HS Report p 20, p24–25; HSCharterp 8. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Đóng issue/đủ báo cáo là nghiệm thu.

## Q71. Làm sao phát hiện AI viết code đúng test nhưng sai spec?

**Nhóm: ** AI-assisted development.

**Trả lời ngắn (20–40 giây): ** Em không chỉ dựa unit pass mà map FR/AC→task/code/test, kiểm negative case/invariant và journey. Analyze đối chiếu tài liệu, converge so source với ý định. Người review cần hiểu code và feedback stakeholder để validation. Nếu test cũng do AI viết theo assumptions ai, cả code và test có thể cùng sai.

**Nếu hỏi sâu: ** Chọn case payment timeout không được báo success, owner B không hủy A, model only không gắn dịch vụ. Test phải từ requirement/fixture độc lập.

**Nguồn bằng chứng: ** GV Week 10 p7, 9, 12; LconstitutionI/VII/IX; case 09. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** AI đã tự test nên con người không cần hiểu.

## Q72. PR closed có nghĩa đã merge chưa?

**Nhóm: ** Git / PR / tiến độ.

**Trả lời ngắn (20–40 giây): ** Không. Phải đọc merged_at và merge commit. TravelAIPR 45/52/53 closed nhưng merged_at null; v2 hoàn thiện qua PR55/57. Em không gọi code PR cũ đã vào main chỉ vì chức năng tương tự hiện diện. LocalUIissue 72 vẫn OPEN và cấm merge trước demo.

**Nếu hỏi sâu: ** Issue closed là tracking state; tách merged/test/deploy/accepted. Current API đã đọc 35 PRvà 37 issue non PR nhưng không thay review timeline/branch protection.

**Nguồn bằng chứng: ** GitHubPR 45/52/53/55/57; issue 72; API read 22/11. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Mọi PR closed đều đã tích hợp.

## Q73. Bảng CPM TravelAI có vấn đề gì cần giải thích?

**Nhóm: ** Schedule / evidence.

**Trả lời ngắn (20–40 giây): ** Hồ sơ có mô hình đường găng A–B–C–D–F–H–K 10 tuần, số học network khớp. Nhưng đó là mô hình giản lược chưa bảo đảm cân nguồn lực và không thay actual timeline. KhiAPK/E2Ecònmở, em không gọi toàn bộ nghĩa vụ dự án đã hoàn thành sớm 2 tuần.

**Nếu hỏi sâu: ** Cần thời điểm baseline approval, actual start/finish/resource calendar to đánh variance. Chỉ có commit dates không đủ effort.

**Nguồn bằng chứng: ** HSWBSp 10–11; GVÔnp 25–27; #49/#50. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Không tìm thấy CPM, hoặc CPM đúng nên actual chắc đúng.

## Q74. Lịch 23/11 và 30/11 phải trình bày thế nào?

**Nhóm: ** Lịch bảo vệ.

**Trả lời ngắn (20–40 giây): ** Theo xác nhận cuối của Ngọc trong chat, 30/11 là lịch chính thức, 23/11 lên trình bày trước và nếu pass thì không cần dự 30/11. Trang study ghi 23/11 xem video/30/11 formal, PDF 15/11 còn lịch cũ tuần 16/11. Em giữ nguồn và phiên bản, tập trung chuẩn bị sẵn sàng 23/11.

**Nếu hỏi sâu: ** Đây là thông tin người dùng xác nhận, chưa có thông báo giảng viên đính kèm; không sửa lịch sử PDF hay khẳng định quy định chấm khác.

**Nguồn bằng chứng: ** User chat lần xác nhận cuối; Study common-schedule-1130; HSCharterp 6. Đường dẫn đầy đủ ở 00/05 và mapping ở 08–09.

**Tránh trả lời: ** Chắc chắn chỉ xem video 23/11 hoặc đã pass trước khi trình bày.
