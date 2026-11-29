# Bàn giao cho ChatGPT — TravelAI, Quản trị dự án và Spec Kit

Ngọc chuẩn bị trình bày môn **Quản trị dự án phần mềm**. Theo xác nhận cuối trong chat: **30/11/2026 là lịch chính thức; 23/11 trình bày trước, nếu pass thì không cần dự 30/11**. Ưu tiên sẵn sàng cho 23/11. Chưa viết bài thuyết trình cuối cùng.

## Nguồn đã đối chiếu

- Bộ giảng viên trong `/home/ngoc49/Downloads`: 13 deck tuần 01–03, 05–14 và tài liệu ôn tuần 01–06. Chưa thấy deck tuần 04 riêng; nội dung PERT/CPM/estimation có trong tài liệu ôn p21–28. Danh mục từng trang ở `00-professor-slides-inventory.md`; kiến thức ở `01-course-concepts.md`.
- Hồ sơ nhóm: Charter 9 trang, WBS 12 trang, Final Report 26 trang, Defense/Rubric 12 trang, Risk Register 6 sheet. Charter PDF là bản 1.2; bản 1.3 chỉ có excerpt trong study. Phân tích quản trị ở báo cáo 02–03.
- [Pitch 48 trang](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf) và [study Ngọc](https://travelai-study.thuanc177.workers.dev/?person=ngoc) đã tải và đối chiếu. Phân tích riêng 48 trang ở 11; năm slide của Ngọc ở 10.

## Phiên bản và kết quả kiểm tra

Local cá nhân: `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c7` cộng thay đổi chưa commit. Main nhóm được đối chiếu ở snapshot `1810727e`; study pin v2 `87bcc2e`, v1 `ff905c6`. Không đồng nhất local, bản nộp và production.

GitHub API đã đọc lại 35 PR và 37 issue không phải PR. PR #45/#52/#53 closed nhưng không merged; #55/#57 đã merged. Issues #49/#50/#72 còn mở. Chưa kiểm đầy đủ review timeline, branch protection và lịch sử chuyển trạng thái Projects.

Lần audit chạy lại **30/30 test portable PASS, 0 fail, 0 skipped** trên local. Backend, AI, E2E công khai, native và load test **không chạy mới**. Số 14 app / 88 backend / 18 AI / 15 smoke là kết quả hồ sơ ngày 15/11, không phải toàn bộ test vừa chạy.

## Mười điểm quản trị phải hiểu

1. Charter, WBS, schedule, risk, quality, change và acceptance là trọng tâm môn học; code là bằng chứng thực thi.
2. WBS có 8 nhánh, 32 gói sau CR-03; 29/32 ≈91% là đếm gói tại 15/11, không phải toàn bộ FR đã nghiệm thu.
3. Hồ sơ có CPM 10 tuần, đường găng A–B–C–D–F–H–K; số học khớp mô hình. Chưa có đủ baseline history, resource leveling và actual effort để xác nhận toàn bộ dự án hoàn thành sớm.
4. Charter và Final Report có chữ ký nhóm nhưng ô giảng viên còn trống; phụ lục ghi chờ chữ ký. Chưa chứng minh nghiệm thu chính thức.
5. Risk Register tiến hóa 5→6→16; thang phân mức khác giữa workbook, deck tuần 06 và tài liệu ôn. Phải nêu đúng nguồn.
6. R2 ghi khóa từng chia sẻ qua chat, quyết định Accept/chưa xoay tại mốc hồ sơ. Accept không nghĩa an toàn; không tiết lộ khóa.
7. R7 cho thấy nghẽn review; R14 là guest feed chưa đạt; R15/R16 liên quan cross-scope và nâng cấp.
8. CR-01 chuyển v2; CR-02 chuyển cloud sang máy nhóm/Tunnel; CR-03 hợp nhất một main. Có hồ sơ khắc phục nhưng không chứng minh mọi thay đổi được duyệt trước khi làm.
9. “0 đồng” là chi hạ tầng được báo cáo ở quy mô thử nghiệm. Tổng cost, actual effort, PV/EV/AC/SV/CV và reserve còn UNKNOWN.
10. Spec cá nhân 30 FR khác Charter 6 nhóm FR: iOS/cultural YOLO/retention/load-device không được tự coi đã thuộc và đạt baseline bản nộp.

## Spec Kit: điều cần giải thích

Quy trình học: **prompt/bối cảnh → constitution → specify → clarify → review → plan/research/model/contracts/quickstart → checklist → tasks → analyze → agent implement/test → human review → converge → lặp bổ sung → acceptance**.

Local có CLI **1.0.6**, 10 skill và 72 file trong phạm vi kiểm kê. `converge` có trong [upstream hiện được đối chiếu](https://github.com/github/spec-kit/blob/main/templates/commands/converge.md); hướng dẫn tiếng Việt, BA/Dev/QC và constitution TravelAI là tùy biến. CLI/script chuẩn bị hạ tầng; agent viết nội dung/code; con người chịu trách nhiệm chấp nhận và merge.

Analyze chỉ đọc. Converge chỉ append task thiếu, không sửa ứng dụng. Checklist 001 vẫn **21/23**, hai gate kết quả/hoàn thành còn mở: **NOT CONVERGED**. `feature.json` hiện trỏ 002; issue #72 đề nghị đưa spec Ngọc sang 003 và giữ constitution nhóm.

**Prompt gốc toàn chuỗi không khôi phục được** từ nguồn đã khảo sát. Input/Q&A trong spec là record, không phải raw transcript. Prompt ở 06 được đánh dấu tái dựng; không dùng làm bằng chứng prompt/output thật của tuần 09.

## Đóng góp Ngọc và hai chuỗi minh họa

Ngọc có 8 gói baseline frontend/QA; v2 ngoài RACI được CR-01/03 ghi nhận; catalog 1.4.4 và loader ONNX 1.3.4 có nguồn riêng. Không nhận training của Đức, seed/CI/hardening và admin mới của Thuận. 33% là thỏa thuận theo WBS; import 210 file qua một commit khiến commit count không đo đúng công sức.

- Catalog: issue #59 → WBS 1.4.4 → FR-003/004, T011/012 đối chiếu chung → LandmarkCatalog → test → f6071c7/PR #57. Chỉ lọc **cùng tỉnh**, không phải gần nhất. Mapping task là đề xuất audit, chưa có phê duyệt riêng.
- My Bookings/history: issue #13 → WBS 1.5.2 → FR-008/027/030 → code owner/cancel/history và formatter → test formatter PASS. PR #43 là v1 đã merge; bản formatter local mới nằm trong #72 còn mở, chưa chứng minh đã deploy.

## Phần còn thiếu và cách học tiếp

Cần xác nhận build trình bày 23/11; baseline nghiệm thu; mapping FR/WBS/003; Charter 1.3 đầy đủ; phê duyệt/sign-off; Android/public E2E; board history; prompt/output thật; bằng chứng privacy, AI evaluation và dashboard doanh thu hiện tại.

Dùng **12** để hỏi từng câu trong bộ **74 câu**, **10** để ôn p3 G3, p4 G4, p15 N1, p16 N2, p17 N3; **09** để chỉ source/test/Git. Khi Ngọc nói quá trạng thái, yêu cầu chỉ bằng chứng rồi chỉnh câu trả lời. Giữ nguyên báo cáo cũ, source, Git history và checkbox gốc. Đây là self-review theo nguồn, không phải chứng nhận production hay kiểm toán độc lập.
