# Lộ trình ôn tập trước lượt trình bày 23/11

Ngày đối chiếu: 22/11/2026 (Asia/Ho_Chi_Minh). Theo xác nhận cuối của Ngọc trong chat: **23/11 lên trình bày trước; nếu pass thì không cần dự buổi chính thức 30/11**. Đây là thông tin người dùng xác nhận, chưa có thông báo giảng viên đính kèm. Không dùng lịch cũ 16/11 trong hồ sơ 15/11 làm lịch hiện hành.

Quy ước nguồn: `L:` là working tree `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c78759701675f23e8f7b512ef56a07c0dc7` **cộng sửa đổi chưa commit**. `T:` là bản main nhóm đã lưu ở `/tmp/travelai-audit/team-current`, revision `1810727e2a31370655c138ddfdaea14c010ab6f2`. `V1:` là `/home/ngoc49/WorkSpace/travelai-team-work`, HEAD `a43436d`. `GV:` là tài liệu gốc trong `/home/ngoc49/Downloads`; số p là **trang vật lý PDF**, không phải số in ở footer. `HS:` là hồ sơ TravelAI trong Downloads, cũng dùng trang vật lý. Mọi file: dòng `L:` phải mở trên working tree này; không gắn dòng local cho production.

VERIFIED = xác nhận trong phạm vi nêu rõ; PARTIAL = có một phần bằng chứng; NOT FOUND = chưa tìm được trong nguồn đã khảo sát; UNKNOWN = chưa xác định được. “Có source”, “test PASS”, “đã merge”, “đã deploy”, “được stakeholder nghiệm thu” là các kết luận riêng. Kiến thức diễn giải bổ sung và prompt tái dựng luôn được ghi nhãn, không phải lời giảng hay lịch sử đã phục hồi.

## Thứ tự ưu tiên trước lượt trình bày 23/11

Lịch được Ngọc xác nhận: 30/11 formal; 23/11 trình bày trước và nếu pass không cần 30/11. Không tự đặt giờ học cụ thể khi chưa biết giờ trình bày. Đây là kế hoạch học, không tạo automation hay thay deadline nhóm.

| Ưu tiên | Thời gian gợi ý | Đọc / làm | Tự kiểm được gì |
|---|---|---|---|
|P 0|20 phút|14 handoff+10 năm slide|Nói được owner, scope, mốc test, 2 việc QA open|
|P 0|35 phút|01: Charter/WBS/DoD/change/risk; 03 WBS/CR|Phân biệt WBS/task/schedule, risk/issue, closed/merged|
|P 0|35 phút|04–06: Spec Kit và 10 bước; 07 so sánh 7 file chính|Chỉ được Input/output/gate của mỗi bước; không bịa prompt|
|P 0|25 phút|0830 FR, checklist 21/23; 09 hai case|FR→WBS→task→code→test→Git, đọc đúng phần thiếu|
|P 0|20 phút|12: chọn 20 câu phản biện nguy hiểm|Trả lời 20–40 giây+chỉ nguồn, không nói quá|
|P 1|25 phút|11 đủ 48 trang, chúýp 5, p9, p10, p12, p15–17, p24–26, p31–32|Giới hạn Android, 0 đồng, HOLD, revenue, closure|
|P 1|15 phút|Tự mở file trên repo; không sửa artifact gốc|Tìm nha nhconstitution, featurepointer, FR, T038, checklist, case code/test|
|P 1|10 phút|Bấmgiờ 5 slide 160 giây, nhờ bạn hỏi tiếp|Giữ ngắn, không lấn phần người khác; không cần học thuộc bài nói cuối|

Nếu chỉ còn 60 phút: 14(5 phút)→10(15)→03(10)→04/06(15)→08(5)→09(5)→12 Qnguyhiểm(5). Không cố học thuộc toàn bộ 75 trang nguồn; học để giải thích và biết mở evidence.

## Mười lỗi phát biểu phải tránh

1. “Android đã nghiệm thu”khi #50 cònmở.
2. “30 test pass nên mọi FR pass”.
3. “Spec 30 FR chính là 6 FR Charter”.
4. “21/23 là% code hoàn thành”.
5. “Converge sửa app và chứng nhận xong”.
6. “PM ký là giảng viên đã nghiệm thu”.
7. “0 đồng là tổng chi phí dự án”.
8. “PR closed là merged”.
9. “Confidence chính là accuracy”.
10. “Ngọc làm training ONNX/CI/admin mới của Thuận”.

## Drill mở repo trước giảng viên

- `constitution.md`: chỉ nguyên tắcI/II/IX/XI, giải thích vì sao test-first/privacy không chỉ lời hứa.
- `feature.json`: chỉ đang trỏ 002; giải thích không phụ thuộc tên branch và #72 đề nghị 003 khi bàn giao nhóm.
- `spec001/spec.md`: chỉFR-005/006/014/019 vàQ 1–Q3; phân biệt cam kết bản nộp.
- `tasks001/tasks.md`: chỉ dependency T013–015 vàT 036–039; không tự tick.
- `checklists/requirements.md`: đếm 21/23 và đọc hai ô còn mở.
- `LandmarkCatalog.java`: chỉ SAME_PROVINCE và null nếu ambiguous;`booking-history.ts`: whitelistthayJSONraw.
- Khi được hỏi test: chỉ test file+command/result+môi trường; không chạy lệnh production hay gửi dữ liệu riêng để lấy evidence gấp.

## Cần xác nhận cùng nhóm, không tự ghi đè hồ sơ

Bản build/revision đem trình bày 23/11; điều kiện pass miễn 30/11; WBS/scope baseline được giảng viên dùng; approval mapping 30 FRvà 003; ai được phép đóng acceptance/QA; currentAndroid/E2Eevidence; giới hạn chỉ demo Web; chữ ký nghiệm thu; thời lượng Q&A và quyền từ chối demo điều ngoài phạm vi.
