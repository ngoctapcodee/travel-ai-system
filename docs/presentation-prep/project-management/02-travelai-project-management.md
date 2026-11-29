# TravelAI qua các hoạt động Quản trị dự án

Ngày đối chiếu: 22/11/2026 (Asia/Ho_Chi_Minh). Theo xác nhận cuối của Ngọc trong chat: **23/11 lên trình bày trước; nếu pass thì không cần dự buổi chính thức 30/11**. Đây là thông tin người dùng xác nhận, chưa có thông báo giảng viên đính kèm. Không dùng lịch cũ 16/11 trong hồ sơ 15/11 làm lịch hiện hành.

Quy ước nguồn: `L:` là working tree `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c78759701675f23e8f7b512ef56a07c0dc7` **cộng sửa đổi chưa commit**. `T:` là bản main nhóm đã lưu ở `/tmp/travelai-audit/team-current`, revision `1810727e2a31370655c138ddfdaea14c010ab6f2`. `V1:` là `/home/ngoc49/WorkSpace/travelai-team-work`, HEAD `a43436d`. `GV:` là tài liệu gốc trong `/home/ngoc49/Downloads`; số p là **trang vật lý PDF**, không phải số in ở footer. `HS:` là hồ sơ TravelAI trong Downloads, cũng dùng trang vật lý. Mọi file: dòng `L:` phải mở trên working tree này; không gắn dòng local cho production.

VERIFIED = xác nhận trong phạm vi nêu rõ; PARTIAL = có một phần bằng chứng; NOT FOUND = chưa tìm được trong nguồn đã khảo sát; UNKNOWN = chưa xác định được. “Có source”, “test PASS”, “đã merge”, “đã deploy”, “được stakeholder nghiệm thu” là các kết luận riêng. Kiến thức diễn giải bổ sung và prompt tái dựng luôn được ghi nhãn, không phải lời giảng hay lịch sử đã phục hồi.

## Đối chiếu quản trị, không chỉ mô tả code

## 1. Khởi tạo / Charter

1. **Định nghĩa theo slide: ** GV Week02 p4–5: trao quyền và thống nhất vì sao/cái gì/cho ai/bao giờ.
2. **Mục đích/vai trò: ** biến quyết định và tiến độ của chủ đề này thành cam kết có thể kiểm tra; không thay bằng cảm nhận demo.
3. **TravelAI áp dụng: ** Business case ảnh→chuyến đi, Pathway 1; Charter 1.0→1.1→1.2.
4. **Trách nhiệm: ** PM Thuận chủ trì; giảng viên là stakeholder phê duyệt; nhóm xác nhận vai trò.
5. **Tài liệu/công cụ: ** HS Charter p3–9; Report p7–10.
6. **Đầu vào → đầu ra: ** Ý tưởng + constraint học kỳ/nhóm 3 người → mục tiêu O1–O5, FR-01–06, success criteria.
7. **Bằng chứng: ** HS Charter p3–9; Report p7–10.. Các nguồn HS là lời ghi trong báo cáo, kết luận hiện tại vẫn cần đối chiếu source/runtime.
8. **Vấn đề và xử lý: ** Scope v2 được làm ngoài RACI rồi CR-01/03; lịch cũ cần cập nhật.
9. **Chưa làm / thiếu bằng chứng: ** Chưa thấy chữ ký/date của giảng viên; Charter 1.3 đầy đủ chưa có.
10. **Trả lời khi bị hỏi: ** Em có điều lệ ghi phạm vi và tiêu chí; hồ sơ hiện có phần stakeholder còn chờ ký nên em không gọi đã được nghiệm thu chính thức.

## 2. Scope / WBS / baseline

1. **Định nghĩa theo slide: ** GV Week03 p4–5 và Week11 p4: phân rã đủ phạm vi, mọi thay đổi phải cập nhật baseline.
2. **Mục đích/vai trò: ** biến quyết định và tiến độ của chủ đề này thành cam kết có thể kiểm tra; không thay bằng cảm nhận demo.
3. **TravelAI áp dụng: ** 8 nhánh 32 gói; FR nhóm khác FR-001–030; CR-03 thêm 1.3.4/1.4.4/1.8.7.
4. **Trách nhiệm: ** PM quản trị baseline; từng owner chịu gói; stakeholder chấp nhận phạm vi.
5. **Tài liệu/công cụ: ** HS WBS p3–4, p11–12; issues #58/#59; L specs 001/spec.md: 354.
6. **Đầu vào → đầu ra: ** Charter+SRS → cây WBS/dictionary/Issue; change → baseline mới kèm lý do.
7. **Bằng chứng: ** HS WBS p3–4, p11–12; issues #58/#59; L specs 001/spec.md: 354.. Các nguồn HS là lời ghi trong báo cáo, kết luận hiện tại vẫn cần đối chiếu source/runtime.
8. **Vấn đề và xử lý: ** iOS/YOLO có trong spec cá nhân nhưng ngoài/không thuộc phạm vi nộp; đề xuất MP không tự là gói được duyệt.
9. **Chưa làm / thiếu bằng chứng: ** Mapping FR nhóm↔30 FR chưa có approval; mã 002/003 trong #72 khác local 001.
10. **Trả lời khi bị hỏi: ** Em tách baseline nộp FR-01–06 và spec phát triển 30 FR; không dùng kết quả một bộ để chứng nhận bộ kia.

## 3. Schedule / estimation / critical path

1. **Định nghĩa theo slide: ** GV Ôn p21–28 và Week12 p4: estimate phụ thuộc uncertainty, CPM dựa network; theo dõi actual so baseline.
2. **Mục đích/vai trò: ** biến quyết định và tiến độ của chủ đề này thành cam kết có thể kiểm tra; không thay bằng cảm nhận demo.
3. **TravelAI áp dụng: ** S1–S5 hai tuần; CPM hồ sơ 10 tuần; S4 review nghẽn, S5 merge dồn; S6 dùng chuẩn bị bảo vệ.
4. **Trách nhiệm: ** PM lập lịch; owner estimate/gỡ blocker theo dependency.
5. **Tài liệu/công cụ: ** HS WBS p10–11; Report p12–13; study common-schedule-1130; user sửa lịch 23/11 pass/30/11 formal.
6. **Đầu vào → đầu ra: ** WBS+effort+dependency+calendar → kế hoạch sprint/CPM; timestamp actual → variance/forecast.
7. **Bằng chứng: ** HS WBS p10–11; Report p12–13; study common-schedule-1130; user sửa lịch 23/11 pass/30/11 formal.. Các nguồn HS là lời ghi trong báo cáo, kết luận hiện tại vẫn cần đối chiếu source/runtime.
8. **Vấn đề và xử lý: ** Issue cũ sprint khác dictionary; claim hoàn thành sớm trong PDF không phản ánh lịch mới.
9. **Chưa làm / thiếu bằng chứng: ** Không có actual giờ công/time-phased baseline/daily board events; PERT thực tế UNKNOWN.
10. **Trả lời khi bị hỏi: ** CPM trong báo cáo là mô hình 10 tuần. Em có thể tính lại nhưng không biến mô hình thành bằng chứng tiến độ thực tế.

## 4. Cost / budget / reserve

1. **Định nghĩa theo slide: ** GV Week01 p8; Week 06 p14–15, 26; Week12 p6: phân biệt tiền/effort và reserve.
2. **Mục đích/vai trò: ** biến quyết định và tiến độ của chủ đề này thành cam kết có thể kiểm tra; không thay bằng cảm nhận demo.
3. **TravelAI áp dụng: ** CR-02 chọn PC nhóm+Tunnel; báo cáo 0 đồng chi hạ tầng trong hạn mức thử nghiệm.
4. **Trách nhiệm: ** PM theo dõi; người quản lý server/API theo quota; stakeholder chấp nhận trade-off.
5. **Tài liệu/công cụ: ** HS Charter p7; Report p18–19; Risk R12/R13.
6. **Đầu vào → đầu ra: ** Constraint/free tier/effort assumptions → phương án hạ tầng; usage/bill/time records → actual.
7. **Bằng chứng: ** HS Charter p7; Report p18–19; Risk R12/R13.. Các nguồn HS là lời ghi trong báo cáo, kết luận hiện tại vẫn cần đối chiếu source/runtime.
8. **Vấn đề và xử lý: ** Không chi cloud có rủi ro điện/mạng và vượt quota; review/rework vẫn tốn effort.
9. **Chưa làm / thiếu bằng chứng: ** Không có bill/ledger time sheet/unit rate; total cost, reserve, EMV tiền và EVM UNKNOWN.
10. **Trả lời khi bị hỏi: ** 0 đồng là chi hạ tầng được báo cáo ở quy mô thử; tổng chi phí gồm effort và tài nguyên nên em chưa có số để khẳng định bằng 0.

## 5. Resource / RACI / contribution

1. **Định nghĩa theo slide: ** GV Week07 p4, 6–7: phân công theo thế mạnh, visibility và hỗ trợ sớm.
2. **Mục đích/vai trò: ** biến quyết định và tiến độ của chủ đề này thành cam kết có thể kiểm tra; không thay bằng cảm nhận demo.
3. **TravelAI áp dụng: ** 8 gói Ngọc baseline, bổ sung catalog/loader; attribution nhập snapshot không đếm commit.
4. **Trách nhiệm: ** Thuận PM/TechLead; Đức backend v1/model; Ngọc frontend/v2; QA chia sẻ.
5. **Tài liệu/công cụ: ** HS Charter p7; Report p9–10; WBS p10; issues #58/#59.
6. **Đầu vào → đầu ra: ** WBS+skill/capacity→owner/dependency; contribution→deliverable được nhóm thỏa thuận.
7. **Bằng chứng: ** HS Charter p7; Report p9–10; WBS p10; issues #58/#59.. Các nguồn HS là lời ghi trong báo cáo, kết luận hiện tại vẫn cần đối chiếu source/runtime.
8. **Vấn đề và xử lý: ** Hai stack và 3 tích hợp phát hiện muộn; PM cũng cross-scope ở hardening.
9. **Chưa làm / thiếu bằng chứng: ** RACI từng dòng cập nhật đầy đủ chưa có; actual capacity theo tuần UNKNOWN; issue #23 assignee và body khác.
10. **Trả lời khi bị hỏi: ** Em nhận phần giao diện/v2/catalog/loader có bằng chứng, tách hardening Thuận và training Đức.33% là tỷ lệ nhóm thống nhất, không là số commit.

## 6. Risk management

1. **Định nghĩa theo slide: ** GV Week 06 p4–20: uncertain event, trigger, P×I, response, owner, cập nhật.
2. **Mục đích/vai trò: ** biến quyết định và tiến độ của chủ đề này thành cam kết có thể kiểm tra; không thay bằng cảm nhận demo.
3. **TravelAI áp dụng: ** Workbook 6 sheet và 3 đợt; R2 xảy ra nhưng Accept; R15/16 xử lý CR-03/diễn tập.
4. **Trách nhiệm: ** Thuận quản lý register; R14 Ngọc; các risk có owner cụ thể.
5. **Tài liệu/công cụ: ** HS 03_Dynamic_Risk_Register.xlsx, Cập nhật 2 A6: K 21; Report p17–19.
6. **Đầu vào → đầu ra: ** Assumption/sự kiện sprint→risk log; trigger→issue/contingency; review→status/residual.
7. **Bằng chứng: ** HS 03_Dynamic_Risk_Register.xlsx, Cập nhật 2 A6: K 21; Report p17–19.. Các nguồn HS là lời ghi trong báo cáo, kết luận hiện tại vẫn cần đối chiếu source/runtime.
8. **Vấn đề và xử lý: ** Thiếu trigger/contingency riêng; cách chấm mức khác slide; Accept không là an toàn.
9. **Chưa làm / thiếu bằng chứng: ** Không kiểm current key rotation/provider console hoặc residual probability; không lấy secret làm evidence.
10. **Trả lời khi bị hỏi: ** R7 là bottleneck đã xảy ra. Biện pháp là PR nhỏ/review 48 h; muốn chứng minh bền vững cần history review sau thay đổi.

## 7. Quality / tests / acceptance

1. **Định nghĩa theo slide: ** GV Week 06 p24–25, 33–36: QA/QC, verification/validation, pyramid và DoD.
2. **Mục đích/vai trò: ** biến quyết định và tiến độ của chủ đề này thành cam kết có thể kiểm tra; không thay bằng cảm nhận demo.
3. **TravelAI áp dụng: ** Constitution test-first; report 15/11: 88 backend/14 app/18 AI/15 smoke; lần audit 30 portablePASS.
4. **Trách nhiệm: ** Mỗi dev test phần mình; TechLead giữ CI; peer review; stakeholder nghiệm thu.
5. **Tài liệu/công cụ: ** HS Report p14–16, p20, p24–25; L .specify/memory/constitution.md: 5; tests/*.test.mjs.
6. **Đầu vào → đầu ra: ** FR+AC+fixture→test plan/test case; source state+command→result; sign-off→accepted increment.
7. **Bằng chứng: ** HS Report p14–16, p20, p24–25; L .specify/memory/constitution.md: 5; tests/*.test.mjs.. Các nguồn HS là lời ghi trong báo cáo, kết luận hiện tại vẫn cần đối chiếu source/runtime.
8. **Vấn đề và xử lý: ** 21/23 requirements checklist chưa đóng; code/test exist không là PASS; backend/native chưa chạy mới.
9. **Chưa làm / thiếu bằng chứng: ** Full acceptance 30 FR, device metrics, privacy retention và public E2E thiếu; branch protection chưa đọc.
10. **Trả lời khi bị hỏi: ** 30 testportablePASS là bằng chứng logic local cụ thể. Em vẫn giữ #49/#50 mở vì không thay thế journey công khai/thiết bị.

## 8. Communication / stakeholder management

1. **Định nghĩa theo slide: ** GV Week02 p7–8; Week07 p9; Week10 p9: đúng người/đúng mức, quyết định ghi nơi tìm được.
2. **Mục đích/vai trò: ** biến quyết định và tiến độ của chủ đề này thành cam kết có thể kiểm tra; không thay bằng cảm nhận demo.
3. **TravelAI áp dụng: ** Issue/PR/chat, biên bản chốt cross-scope; study như sổ tay nhưng là snapshot.
4. **Trách nhiệm: ** PM điều phối; owner báo blocker; peer/giảng viên phản hồi.
5. **Tài liệu/công cụ: ** HS Charter p5–6; Report p21, p24–25; study common-changes; issue #72.
6. **Đầu vào → đầu ra: ** Blocker/change/feedback→Issue+decision+owner+next action; review→accept/rework.
7. **Bằng chứng: ** HS Charter p5–6; Report p21, p24–25; study common-changes; issue #72.. Các nguồn HS là lời ghi trong báo cáo, kết luận hiện tại vẫn cần đối chiếu source/runtime.
8. **Vấn đề và xử lý: ** Chat quyết định mà không đưa vào issue dẫn lệch scope; retro là tổng hợp chứ không họp ký.
9. **Chưa làm / thiếu bằng chứng: ** Không truy cập/đưa chat riêng vào audit; không có log đầy đủ daily và thông báo giảng viên.
10. **Trả lời khi bị hỏi: ** Nếu thành viên chậm, em xác định dependency/blocker sớm, hỗ trợ hoặc điều chỉnh kế hoạch có owner; thay scope thì qua CR.

## 9. Change / configuration / integration

1. **Định nghĩa theo slide: ** GV Week11 p4, 7, 9: log→impact→decision→update; version/changelog.
2. **Mục đích/vai trò: ** biến quyết định và tiến độ của chủ đề này thành cam kết có thể kiểm tra; không thay bằng cảm nhận demo.
3. **TravelAI áp dụng: ** CR-01 v2/CR-02 hạ tầng/CR-03 một main; #72 UI mới chờ tích hợp và cấm merge trước demo.
4. **Trách nhiệm: ** PM+người đề xuất là CCB nội bộ trong report; stakeholder approval là tầng riêng.
5. **Tài liệu/công cụ: ** HS WBS p11; Report p18–19; GitHub #72; PR #55/#57.
6. **Đầu vào → đầu ra: ** Request+baseline→impact/risk/approval→updatedWBS/schedule/spec→PR/test/release.
7. **Bằng chứng: ** HS WBS p11; Report p18–19; GitHub #72; PR #55/#57.. Các nguồn HS là lời ghi trong báo cáo, kết luận hiện tại vẫn cần đối chiếu source/runtime.
8. **Vấn đề và xử lý: ** Chấp thuận sau khi làm không chứng minh prior approval; CLOSED PR #45/#52/#53 không merged.
9. **Chưa làm / thiếu bằng chứng: ** Không có signed stakeholder acceptance cho từng CR; local origin cá nhân không là main nhóm.
10. **Trả lời khi bị hỏi: ** Em phân biệt đổi yêu cầu, sửa code và phát hành. Merge không tự thay approval nghiệp vụ, test hoặc deploy.

## 10. Monitoring / closing / handover

1. **Định nghĩa theo slide: ** GV Week12 p4, 6, 8, 10; Week13 p4, 6, 9; Week14 p3–5.
2. **Mục đích/vai trò: ** biến quyết định và tiến độ của chủ đề này thành cam kết có thể kiểm tra; không thay bằng cảm nhận demo.
3. **TravelAI áp dụng: ** 29/32 snapshot 15/11; UAT 09 partial; hạng mục 1.1.4/1.8.1/1.8.6 còn mở; runbook và lessons.
4. **Trách nhiệm: ** PM tổng hợp; owner xác minh deliverable; stakeholder sign-off; hosting owner bàn giao.
5. **Tài liệu/công cụ: ** HS WBS p11–12; Report p20–25; .github/workflows source tại T.
6. **Đầu vào → đầu ra: ** Board history+baseline+results→status/variance; accepted criteria+known issues→sign off/handover.
7. **Bằng chứng: ** HS WBS p11–12; Report p20–25; .github/workflows source tại T.. Các nguồn HS là lời ghi trong báo cáo, kết luận hiện tại vẫn cần đối chiếu source/runtime.
8. **Vấn đề và xử lý: ** Báo cáo nói đóng nhưng phụ lục chờ ký; threshold 85% khác success 100%; board snapshot không history.
9. **Chưa làm / thiếu bằng chứng: ** Chưa có signed acceptance, raw burndown/PV/EV/AC hoặc full transfer/test device record.
10. **Trả lời khi bị hỏi: ** Nhóm có sản phẩm và hồ sơ tự đánh giá, nhưng em nêu rõ ngoại lệ còn mở và chỉ gọi nghiệm thu chính thức khi có xác nhận stakeholder.

## Lỗi diễn giải số liệu cần tránh

- 29/32 = 90.625%, làm tròn 91%: đếm gói tại 15/11; không weighting effort và không bao hàm acceptance tất cả FR.
- Bảng tổng kết p13 ghi S5 hoàn thành 12 gói trong bảng sprint, trong khi danh sách gói WBS ở p10 PDF WBS liệt kê nhiều hơn; cần thống nhất đơn vị thẻ/gói và thời điểm. Không tự sửa số liệu cho đẹp.
- Bảng Projects cuối report p24 có 36 thẻ và snapshot cuối; không có dữ liệu từng ngày nên không tự dựng burndown lịch sử.
- CPM báo cáo 10 tuần với critical path A–B–C–D–F–H–K là **đã có mô hình**, sửa nhận định audit cũ rằng chưa tìm thấy hồ sơ gốc. ES/EF/LS/LF kiểm được, nhưng không có evidence thời điểm baseline này được phê duyệt hay resource leveling.
- “Mọi thay đổi qua PR/review” mâu thuẫn số 13/19 PR có review người trong Report p8 và import snapshot; cần gọi là quy tắc/độ bao phủ cần kiểm, không là 100% thực thi đã chứng minh.
- Workbook ô Tổng quan!B 7 dùng low 1–6/medium 8–12/high 15–25; slide Week 06 p13 dùng bốn mức. Giải thích là scale dự án được đơn giản hóa, **chưa thấy rationale phê duyệt cách đổi scale**.

## Toàn bộ risk register: giá trị và công thức đã đọc

Các range dưới đây từ file gốc, không có credential. Điểm calculated bằng D×E khi cache rỗng; không gọi đây là recalculationExcel.

### Sheet `Tổng quan`

| Ô | Giá trị nguồn | Công thức nếu có |
|---|---|---|
| A1 | BẢNG THEO DÕI RỦI RO DỰ ÁN (DYNAMIC RISK REGISTER) |  |
| A2 | Dự án TravelAI — Nền tảng du lịch nhận diện địa danh bằng AI · Mã dự án VKU-SPM-TRAVELAI |  |
| A4 | Học phần |  |
| B 4 | Quản trị dự án phần mềm — Khoa Khoa học Máy tính, VKU |  |
| A5 | Giảng viên |  |
| B 5 | TS. Nguyễn Thanh Tuấn |  |
| A6 | Người quản lý rủi ro |  |
| B 6 | Trần Minh Thuận (Project Lead) |  |
| A7 | Thang đánh giá |  |
| B 7 | Xác suất (P) và Tác động (I) chấm 1–5; Điểm = P × I. Mức: 1–6 Thấp, 8–12 Trung bình, 15–25 Cao. |  |
| A8 | Kho mã nguồn |  |
| B 8 | https: //github.com/AtelierMizumi/TravelAI |  |
| A9 | Bản chạy thực tế |  |
| B 9 | https: //travelai.minhthuan.dev |  |
| A11 | Chiến lược ứng phó |  |
| A12 | Chiến lược |  |
| B 12 | Ý nghĩa |  |
| A13 | Avoid (Né tránh) |  |
| B 13 | Thay đổi kế hoạch để loại bỏ rủi ro |  |
| A14 | Mitigate (Giảm thiểu) |  |
| B 14 | Giảm xác suất hoặc tác động |  |
| A15 | Transfer (Chuyển giao) |  |
| B 15 | Chuyển rủi ro sang bên khác / dịch vụ quản lý |  |
| A16 | Accept (Chấp nhận) |  |
| B 16 | Ghi nhận, theo dõi, không hành động chủ động |  |
| A18 | Các đợt cập nhật |  |
| A19 | Đợt |  |
| B 19 | Nội dung |  |
| A20 | Đợt 0 |  |
| B 20 | Đợt 0 — Rủi ro ban đầu (Charter, 07/09/2026) — 5 rủi ro |  |
| A21 | Cập nhật #1 |  |
| B 21 | Cập nhật #1 — sau Sprint 1–2 (12/10/2026) — 6 rủi ro, 1 rủi ro mới |  |
| A22 | Cập nhật #2 |  |
| B 22 | Cập nhật #2 — sau Sprint 3–5 (10/11/2026) và bổ sung R15, R16 ngày 15/11/2026 — 16 rủi ro, 8 rủi ro mới |  |

### Sheet `Đợt 0 - Ban đầu`

| Ô | Giá trị nguồn | Công thức nếu có |
|---|---|---|
| A1 | TravelAI (VKU-SPM-TRAVELAI) — Dynamic Risk Register |  |
| A2 | Đợt 0 — Rủi ro ban đầu (Charter, 07/09/2026) |  |
| A3 | Xác suất (P) và Tác động (I) chấm 1–5; Điểm = P × I. Mức: 1–6 Thấp, 8–12 Trung bình, 15–25 Cao. |  |
| A5 | ID |  |
| B 5 | Nhóm |  |
| C 5 | Mô tả rủi ro |  |
| D5 | P |  |
| E 5 | I |  |
| F 5 | Điểm<br>P×I |  |
| G5 | Mức |  |
| H 5 | Chiến lược |  |
| I 5 | Ứng phó / Diễn biến thực tế |  |
| J 5 | Chủ sở hữu |  |
| K 5 | Trạng thái |  |
| A6 | R1 |  |
| B 6 | Kỹ thuật |  |
| C 6 | Google Cloud Vision API chưa bật hoặc hết hạn mức trên project GCP |  |
| D6 | 3 |  |
| E 6 | 4 |  |
| F 6 |  | =D6*E 6 |
| G6 |  | =IF(F 6>=15, "Cao", IF(F 6>=8, "Trung bình", "Thấp")) |
| H 6 | Mitigate |  |
| I 6 | Bật API sớm ở Sprint 2, có chế độ mock để phát triển và chạy CI khi chưa có khóa |  |
| J 6 | Thuận |  |
| K 6 | Mở |  |
| A7 | R2 |  |
| B 7 | Bảo mật |  |
| C 7 | Khóa service account của Vision API bị lộ (git, chat) |  |
| D7 | 3 |  |
| E 7 | 5 |  |
| F 7 |  | =D7*E 7 |
| G7 |  | =IF(F 7>=15, "Cao", IF(F 7>=8, "Trung bình", "Thấp")) |
| H 7 | Avoid |  |
| I 7 | Không commit khóa; khóa chỉ nằm ngoài repo, gắn vào container dạng read-only |  |
| J 7 | Thuận |  |
| K 7 | Mở |  |
| A8 | R3 |  |
| B 8 | Nguồn lực |  |
| C 8 | Một người gánh cả AI và DevOps gây nghẽn tiến độ |  |
| D8 | 4 |  |
| E 8 | 3 |  |
| F 8 |  | =D8*E 8 |
| G8 |  | =IF(F 8>=15, "Cao", IF(F 8>=8, "Trung bình", "Thấp")) |
| H 8 | Mitigate |  |
| I 8 | Chia gói ≤ 2 tuần; AI chạy song song ngoài đường găng; tự động hóa bằng CI |  |
| J 8 | Thuận |  |
| K 8 | Mở |  |
| A9 | R4 |  |
| B 9 | Phạm vi |  |
| C 9 | Phạm vi phình ra: thêm app mobile, nhận diện món ăn |  |
| D9 | 4 |  |
| E 9 | 3 |  |
| F 9 |  | =D9*E 9 |
| G9 |  | =IF(F 9>=15, "Cao", IF(F 9>=8, "Trung bình", "Thấp")) |
| H 9 | Avoid |  |
| I 9 | Ghi rõ ngoài phạm vi trong Charter; mọi thay đổi phải qua Change Request |  |
| J 9 | Thuận |  |
| K 9 | Mở |  |
| A10 | R5 |  |
| B 10 | Chất lượng |  |
| C 10 | Độ tin cậy nhận diện thấp trên ảnh thực tế |  |
| D10 | 3 |  |
| E 10 | 3 |  |
| F 10 |  | =D10*E 10 |
| G10 |  | =IF(F 10>=15, "Cao", IF(F 10>=8, "Trung bình", "Thấp")) |
| H 10 | Mitigate |  |
| I 10 | Hiển thị rõ độ tin cậy; gợi ý chụp lại; bổ sung tín hiệu phụ |  |
| J 10 | Thuận |  |
| K 10 | Mở |  |

### Sheet `Cập nhật 1 - Sprint 1-2`

| Ô | Giá trị nguồn | Công thức nếu có |
|---|---|---|
| A1 | TravelAI (VKU-SPM-TRAVELAI) — Dynamic Risk Register |  |
| A2 | Cập nhật #1 — sau Sprint 1–2 (12/10/2026) |  |
| A3 | Xác suất (P) và Tác động (I) chấm 1–5; Điểm = P × I. Mức: 1–6 Thấp, 8–12 Trung bình, 15–25 Cao. |  |
| A5 | ID |  |
| B 5 | Nhóm |  |
| C 5 | Mô tả rủi ro |  |
| D5 | P |  |
| E 5 | I |  |
| F 5 | Điểm<br>P×I |  |
| G5 | Mức |  |
| H 5 | Chiến lược |  |
| I 5 | Ứng phó / Diễn biến thực tế |  |
| J 5 | Chủ sở hữu |  |
| K 5 | Trạng thái |  |
| A6 | R1 |  |
| B 6 | Kỹ thuật |  |
| C 6 | Vision API chưa bật / hết hạn mức |  |
| D6 | 1 |  |
| E 6 | 4 |  |
| F 6 |  | =D6*E 6 |
| G6 |  | =IF(F 6>=15, "Cao", IF(F 6>=8, "Trung bình", "Thấp")) |
| H 6 | Mitigate |  |
| I 6 | Đã bật API; ảnh Tháp Rùa thật nhận diện thành công (PR #27, 04/10) |  |
| J 6 | Thuận |  |
| K 6 | Đóng |  |
| A7 | R2 |  |
| B 7 | Bảo mật |  |
| C 7 | Khóa service account bị lộ |  |
| D7 | 3 |  |
| E 7 | 5 |  |
| F 7 |  | =D7*E 7 |
| G7 |  | =IF(F 7>=15, "Cao", IF(F 7>=8, "Trung bình", "Thấp")) |
| H 7 | Avoid |  |
| I 7 | Khóa nằm ngoài repo, chỉ gắn vào container khi chạy thật; CI dùng chế độ mock nên không cần khóa |  |
| J 7 | Thuận |  |
| K 7 | Đang theo dõi |  |
| A8 | R3 |  |
| B 8 | Nguồn lực |  |
| C 8 | Một người gánh AI + DevOps |  |
| D8 | 4 |  |
| E 8 | 3 |  |
| F 8 |  | =D8*E 8 |
| G8 |  | =IF(F 8>=15, "Cao", IF(F 8>=8, "Trung bình", "Thấp")) |
| H 8 | Mitigate |  |
| I 8 | Sprint 2 Thuận có 18/24 commit; tách Docker/CI sang Sprint sau, giữ AI ngoài đường găng |  |
| J 8 | Thuận |  |
| K 8 | Đang theo dõi |  |
| A9 | R4 |  |
| B 9 | Phạm vi |  |
| C 9 | Phạm vi phình ra (mobile, AI món ăn) |  |
| D9 | 4 |  |
| E 9 | 3 |  |
| F 9 |  | =D9*E 9 |
| G9 |  | =IF(F 9>=15, "Cao", IF(F 9>=8, "Trung bình", "Thấp")) |
| H 9 | Avoid |  |
| I 9 | Đã có yêu cầu thêm app mobile; ghi vào backlog Non-MVP, chưa nhận vào Sprint |  |
| J 9 | Thuận |  |
| K 9 | Đang theo dõi |  |
| A10 | R5 |  |
| B 10 | Chất lượng |  |
| C 10 | Độ tin cậy nhận diện thấp |  |
| D10 | 4 |  |
| E 10 | 3 |  |
| F 10 |  | =D10*E 10 |
| G10 |  | =IF(F 10>=15, "Cao", IF(F 10>=8, "Trung bình", "Thấp")) |
| H 10 | Mitigate |  |
| I 10 | Đo thực tế: Tháp Rùa chỉ đạt 0.42 — rủi ro đã xảy ra; giao diện hiển thị trạng thái 'không chắc chắn' (PR #34) |  |
| J 10 | Thuận, Ngọc |  |
| K 10 | Đang xử lý |  |
| A11 | R6 |  |
| B 11 | Tiến độ |  |
| C 11 | Hạ tầng triển khai công khai (HTTPS) chưa có lối đi rõ ràng — nguy cơ trượt Authenticity Gate |  |
| D11 | 3 |  |
| E 11 | 5 |  |
| F 11 |  | =D11*E 11 |
| G11 |  | =IF(F 11>=15, "Cao", IF(F 11>=8, "Trung bình", "Thấp")) |
| H 11 | Mitigate |  |
| I 11 | Mới: ưu tiên Docker Compose + CI trong Sprint 4–5 |  |
| J 11 | Thuận |  |
| K 11 | Mở |  |

### Sheet `Cập nhật 2 - Sprint 3-5`

| Ô | Giá trị nguồn | Công thức nếu có |
|---|---|---|
| A1 | TravelAI (VKU-SPM-TRAVELAI) — Dynamic Risk Register |  |
| A2 | Cập nhật #2 — sau Sprint 3–5 (10/11/2026) và bổ sung R15, R16 ngày 15/11/2026 |  |
| A3 | Xác suất (P) và Tác động (I) chấm 1–5; Điểm = P × I. Mức: 1–6 Thấp, 8–12 Trung bình, 15–25 Cao. |  |
| A5 | ID |  |
| B 5 | Nhóm |  |
| C 5 | Mô tả rủi ro |  |
| D5 | P |  |
| E 5 | I |  |
| F 5 | Điểm<br>P×I |  |
| G5 | Mức |  |
| H 5 | Chiến lược |  |
| I 5 | Ứng phó / Diễn biến thực tế |  |
| J 5 | Chủ sở hữu |  |
| K 5 | Trạng thái |  |
| A6 | R1 |  |
| B 6 | Kỹ thuật |  |
| C 6 | Vision API chưa bật / hết hạn mức |  |
| D6 | 1 |  |
| E 6 | 4 |  |
| F 6 |  | =D6*E 6 |
| G6 |  | =IF(F 6>=15, "Cao", IF(F 6>=8, "Trung bình", "Thấp")) |
| H 6 | Mitigate |  |
| I 6 | Giữ đóng; CI chạy chế độ mock nên không phụ thuộc khóa |  |
| J 6 | Thuận |  |
| K 6 | Đóng |  |
| A7 | R2 |  |
| B 7 | Bảo mật |  |
| C 7 | Khóa service account bị lộ |  |
| D7 | 4 |  |
| E 7 | 5 |  |
| F 7 |  | =D7*E 7 |
| G7 |  | =IF(F 7>=15, "Cao", IF(F 7>=8, "Trung bình", "Thấp")) |
| H 7 | Accept |  |
| I 7 | Đã xảy ra 03/11: khóa từng được chia sẻ qua chat nhóm. Khóa không vào git (gitignore 6dd9858, quét secret trong CI); Project Lead quyết định chưa xoay khóa — chấp nhận và ghi nhận rủi ro |  |
| J 7 | Thuận |  |
| K 7 | Chấp nhận |  |
| A8 | R3 |  |
| B 8 | Nguồn lực |  |
| C 8 | Một người gánh AI + DevOps |  |
| D8 | 2 |  |
| E 8 | 3 |  |
| F 8 |  | =D8*E 8 |
| G8 |  | =IF(F 8>=15, "Cao", IF(F 8>=8, "Trung bình", "Thấp")) |
| H 8 | Mitigate |  |
| I 8 | CI 7 job + CD tự động (8ba197c, 0248639) giảm việc thủ công |  |
| J 8 | Thuận |  |
| K 8 | Đóng |  |
| A9 | R4 |  |
| B 9 | Phạm vi |  |
| C 9 | Phạm vi phình ra |  |
| D9 | 5 |  |
| E 9 | 3 |  |
| F 9 |  | =D9*E 9 |
| G9 |  | =IF(F 9>=15, "Cao", IF(F 9>=8, "Trung bình", "Thấp")) |
| H 9 | Mitigate |  |
| I 9 | Đã xảy ra: stack v2 viết lại — xử lý qua CR-01; app Android trở thành tùy chọn |  |
| J 9 | Thuận |  |
| K 9 | Đóng (CR-01) |  |
| A10 | R5 |  |
| B 10 | Chất lượng |  |
| C 10 | Độ tin cậy nhận diện thấp |  |
| D10 | 3 |  |
| E 10 | 3 |  |
| F 10 |  | =D10*E 10 |
| G10 |  | =IF(F 10>=15, "Cao", IF(F 10>=8, "Trung bình", "Thấp")) |
| H 10 | Mitigate |  |
| I 10 | Bổ sung tín hiệu nhãn/đối tượng/OCR và mô tả Wikipedia (722f21c, 5d31d5e) |  |
| J 10 | Thuận |  |
| K 10 | Đang theo dõi |  |
| A11 | R6 |  |
| B 11 | Tiến độ |  |
| C 11 | Chưa có bản chạy công khai HTTPS |  |
| D11 | 1 |  |
| E 11 | 5 |  |
| F 11 |  | =D11*E 11 |
| G11 |  | =IF(F 11>=15, "Cao", IF(F 11>=8, "Trung bình", "Thấp")) |
| H 11 | Mitigate |  |
| I 11 | Caddy + Cloudflare Tunnel (3b6aff5); smoke công khai 13/13 PASS |  |
| J 11 | Thuận |  |
| K 11 | Đóng |  |
| A12 | R7 |  |
| B 12 | Tiến độ |  |
| C 12 | Nghẽn review: nhiều PR lớn chờ duyệt cùng lúc |  |
| D12 | 4 |  |
| E 12 | 3 |  |
| F 12 |  | =D12*E 12 |
| G12 |  | =IF(F 12>=15, "Cao", IF(F 12>=8, "Trung bình", "Thấp")) |
| H 12 | Mitigate |  |
| I 12 | Đã xảy ra: 6 PR backend #36–#41 cùng merge 04/11; từ Sprint 5 giới hạn PR nhỏ, review trong 48 giờ |  |
| J 12 | Thuận |  |
| K 12 | Đóng |  |
| A13 | R8 |  |
| B 13 | Kỹ thuật |  |
| C 13 | Hai stack song song (v1/v2) xung đột cổng, dịch vụ AI, tài liệu |  |
| D13 | 4 |  |
| E 13 | 3 |  |
| F 13 |  | =D13*E 13 |
| G13 |  | =IF(F 13>=15, "Cao", IF(F 13>=8, "Trung bình", "Thấp")) |
| H 13 | Avoid |  |
| I 13 | Đóng băng v1 bằng tag v1-vite-core-final; chỉ ship v2 |  |
| J 13 | Thuận |  |
| K 13 | Đóng |  |
| A14 | R9 |  |
| B 14 | Bảo mật |  |
| C 14 | Khóa ký JWT mặc định công khai trong cấu hình v1 |  |
| D14 | 3 |  |
| E 14 | 5 |  |
| F 14 |  | =D14*E 14 |
| G14 |  | =IF(F 14>=15, "Cao", IF(F 14>=8, "Trung bình", "Thấp")) |
| H 14 | Avoid |  |
| I 14 | Phát hiện khi tự kiểm toán; bỏ giá trị mặc định, chặn khóa yếu/khóa cũ (5c83465, ff905c6) |  |
| J 14 | Thuận |  |
| K 14 | Đóng |  |
| A15 | R10 |  |
| B 15 | Bảo mật |  |
| C 15 | Vượt kiểm tra quyền quản trị bằng đường dẫn biến thể (`;x=1`, `//`, `..`) |  |
| D15 | 3 |  |
| E 15 | 5 |  |
| F 15 |  | =D15*E 15 |
| G15 |  | =IF(F 15>=15, "Cao", IF(F 15>=8, "Trung bình", "Thấp")) |
| H 15 | Mitigate |  |
| I 15 | Chuẩn hóa đường dẫn trước khi kiểm tra quyền (cbfd622), đã deploy |  |
| J 15 | Thuận |  |
| K 15 | Đóng |  |
| A16 | R11 |  |
| B 16 | Chất lượng |  |
| C 16 | Bài viết chưa duyệt bị lộ; đếm lượt thích trùng khi bấm đồng thời |  |
| D16 | 3 |  |
| E 16 | 4 |  |
| F 16 |  | =D16*E 16 |
| G16 |  | =IF(F 16>=15, "Cao", IF(F 16>=8, "Trung bình", "Thấp")) |
| H 16 | Mitigate |  |
| I 16 | PostAccessPolicy + ràng buộc unique + test đồng thời (PR #55) |  |
| J 16 | Thuận |  |
| K 16 | Đóng |  |
| A17 | R12 |  |
| B 17 | Vận hành |  |
| C 17 | Máy của nhóm làm server: mất điện / mạng làm sập bản công khai |  |
| D17 | 2 |  |
| E 17 | 4 |  |
| F 17 |  | =D17*E 17 |
| G17 |  | =IF(F 17>=15, "Cao", IF(F 17>=8, "Trung bình", "Thấp")) |
| H 17 | Accept |  |
| I 17 | Tự khởi động lại, sao lưu DB trước mỗi lần deploy, rollback tự động; chấp nhận rủi ro vì chi phí 0 đồng |  |
| J 17 | Thuận |  |
| K 17 | Đang theo dõi |  |
| A18 | R13 |  |
| B 18 | Chi phí |  |
| C 18 | End point AI công khai bị gọi quá nhiều, tốn hạn mức Vision |  |
| D18 | 2 |  |
| E 18 | 3 |  |
| F 18 |  | =D18*E 18 |
| G18 |  | =IF(F 18>=15, "Cao", IF(F 18>=8, "Trung bình", "Thấp")) |
| H 18 | Accept |  |
| I 18 | Giới hạn ảnh 10 MB ở Caddy; Project Lead quyết định không đặt quota cứng — theo dõi thủ công |  |
| J 18 | Thuận |  |
| K 18 | Chấp nhận |  |
| A19 | R14 |  |
| B 19 | Demo |  |
| C 19 | Bảng tin cộng đồng yêu cầu đăng nhập (khách nhận 401) — lệch spec v2 |  |
| D19 | 3 |  |
| E 19 | 2 |  |
| F 19 |  | =D19*E 19 |
| G19 |  | =IF(F 19>=15, "Cao", IF(F 19>=8, "Trung bình", "Thấp")) |
| H 19 | Mitigate |  |
| I 19 | Phát hiện 10/11; khi demo đăng nhập trước; sửa sau buổi bảo vệ |  |
| J 19 | Ngọc |  |
| K 19 | Mở |  |
| A20 | R15 |  |
| B 20 | Quy trình |  |
| C 20 | Tích hợp AI và backend trùng lặp, ngoài RACI, không có issue/WBS: ba đường tích hợp trên hai ngăn xếp |  |
| D20 | 4 |  |
| E 20 | 4 |  |
| F 20 |  | =D20*E 20 |
| G20 |  | =IF(F 20>=15, "Cao", IF(F 20>=8, "Trung bình", "Thấp")) |
| H 20 | Mitigate |  |
| I 20 | CR-03: một main từ v2, cherry-pick giữ tác giả, ba gói WBS mới (1.3.4, 1.4.4, 1.8.7), cổng WBS lúc bắt đầu việc (biên bản 06) |  |
| J 20 | Thuận |  |
| K 20 | Đóng sau CR-03 (15/11) |  |
| A21 | R16 |  |
| B 21 | Kỹ thuật |  |
| C 21 | Nâng cấp lên bản hợp nhất hỏng khi triển khai: danh mục ngoài build context, khóa giả lọt vào image, tour không có tỉnh |  |
| D21 | 3 |  |
| E 21 | 5 |  |
| F 21 |  | =D21*E 21 |
| G21 |  | =IF(F 21>=15, "Cao", IF(F 21>=8, "Trung bình", "Thấp")) |
| H 21 | Mitigate |  |
| I 21 | Diễn tập nâng cấp trên stack cô lập với image đang chạy và dữ liệu seed; smoke test kiểm tra danh mục theo tỉnh; .dockerignore đệ quy; seed bù tỉnh cho dữ liệu cũ |  |
| J 21 | Thuận |  |
| K 21 | Đóng (phát hiện và sửa trong PR #57) |  |

### Sheet `Ma trận 5x5`

| Ô | Giá trị nguồn | Công thức nếu có |
|---|---|---|
| A1 | Ma trận Xác suất × Tác động — Cập nhật #2 |  |
| A2 | Ô chứa mã các rủi ro còn mở / đang theo dõi / chấp nhận (không tính rủi ro đã đóng) |  |
| A4 | Xác suất ↓ / Tác động → |  |
| B 4 | 1 |  |
| C 4 | 2 |  |
| D4 | 3 |  |
| E 4 | 4 |  |
| F 4 | 5 |  |
| A5 | 5 |  |
| A6 | 4 |  |
| F 6 | R2 |  |
| A7 | 3 |  |
| C 7 | R14 |  |
| D7 | R5 |  |
| A8 | 2 |  |
| D8 | R13 |  |
| E 8 | R12 |  |
| A9 | 1 |  |

### Sheet `Tiến hóa rủi ro`

| Ô | Giá trị nguồn | Công thức nếu có |
|---|---|---|
| A1 | Tiến hóa điểm rủi ro qua các đợt |  |
| A2 | Điểm P×I; ô trống = rủi ro chưa được nhận diện ở đợt đó |  |
| A4 | ID |  |
| B 4 | Rủi ro |  |
| C 4 | Đợt 0<br>(07/09) |  |
| D4 | Cập nhật #1<br>(12/10) |  |
| E 4 | Cập nhật #2<br>(10/11) |  |
| F 4 | Trạng thái cuối |  |
| A5 | R1 |  |
| B 5 | Vision API chưa bật / hết hạn mức |  |
| C 5 | 12 |  |
| D5 | 4 |  |
| E 5 | 4 |  |
| F 5 | Đóng |  |
| A6 | R2 |  |
| B 6 | Khóa service account bị lộ |  |
| C 6 | 15 |  |
| D6 | 15 |  |
| E 6 | 20 |  |
| F 6 | Chấp nhận |  |
| A7 | R3 |  |
| B 7 | Một người gánh AI + DevOps |  |
| C 7 | 12 |  |
| D7 | 12 |  |
| E 7 | 6 |  |
| F 7 | Đóng |  |
| A8 | R4 |  |
| B 8 | Phạm vi phình ra |  |
| C 8 | 12 |  |
| D8 | 12 |  |
| E 8 | 15 |  |
| F 8 | Đóng (CR-01) |  |
| A9 | R5 |  |
| B 9 | Độ tin cậy nhận diện thấp |  |
| C 9 | 9 |  |
| D9 | 12 |  |
| E 9 | 9 |  |
| F 9 | Đang theo dõi |  |
| A10 | R6 |  |
| B 10 | Chưa có bản chạy công khai HTTPS |  |
| D10 | 15 |  |
| E 10 | 5 |  |
| F 10 | Đóng |  |
| A11 | R7 |  |
| B 11 | Nghẽn review: nhiều PR lớn chờ duyệt cùng lúc |  |
| E 11 | 12 |  |
| F 11 | Đóng |  |
| A12 | R8 |  |
| B 12 | Hai stack song song (v1/v2) xung đột cổng, dịch vụ AI, tài liệu |  |
| E 12 | 12 |  |
| F 12 | Đóng |  |
| A13 | R9 |  |
| B 13 | Khóa ký JWT mặc định công khai trong cấu hình v1 |  |
| E 13 | 15 |  |
| F 13 | Đóng |  |
| A14 | R10 |  |
| B 14 | Vượt kiểm tra quyền quản trị bằng đường dẫn biến thể (`;x=1`, `//`, `..`) |  |
| E 14 | 15 |  |
| F 14 | Đóng |  |
| A15 | R11 |  |
| B 15 | Bài viết chưa duyệt bị lộ; đếm lượt thích trùng khi bấm đồng thời |  |
| E 15 | 12 |  |
| F 15 | Đóng |  |
| A16 | R12 |  |
| B 16 | Máy của nhóm làm server: mất điện / mạng làm sập bản công khai |  |
| E 16 | 8 |  |
| F 16 | Đang theo dõi |  |
| A17 | R13 |  |
| B 17 | End point AI công khai bị gọi quá nhiều, tốn hạn mức Vision |  |
| E 17 | 6 |  |
| F 17 | Chấp nhận |  |
| A18 | R14 |  |
| B 18 | Bảng tin cộng đồng yêu cầu đăng nhập (khách nhận 401) — lệch spec v2 |  |
| E 18 | 6 |  |
| F 18 | Mở |  |
| A19 | R15 |  |
| B 19 | Tích hợp AI và backend trùng lặp, ngoài RACI, không có issue/WBS: ba đường tích hợp trên hai ngăn xếp |  |
| E 19 | 16 |  |
| F 19 | Đóng sau CR-03 (15/11) |  |
| A20 | R16 |  |
| B 20 | Nâng cấp lên bản hợp nhất hỏng khi triển khai: danh mục ngoài build context, khóa giả lọt vào image, tour không có tỉnh |  |
| E 20 | 15 |  |
| F 20 | Đóng (phát hiện và sửa trong PR #57) |  |


## Rubric và ranh giới tự đánh giá

HS `05_Defense_Slides_and_Rubric.pdf` p11 tự chấm Planning30%=8.5, Methodology20%=7.5, Execution30%=8.5, Presentation20%=8.0; tổng8.2/10 đúng số học. Đây là **tự đánh giá của nhóm**, không phải giảng viên cho điểm. Đề xuất “phân bố commit đều hơn” không nên biến thành mục tiêu tạo commit hình thức; ưu tiên WIP/review, deliverable và evidence đúng thời điểm. Trang8 cũng ghi UAT09 đạt một phần và acceptance chờ chữ ký.

## Bằng chứng test mới của lần audit này

CWD `apps/mobile`; lệnh `node --experimental-strip-types --test --experimental-test-isolation=none tests/*.test.mjs`; exit0, tests30/pass30/fail0/skipped0. Có cảnh báo MODULE_TYPELESS_PACKAGE_JSON, không sửa package để dập cảnh báo trong nhiệm vụ tài liệu. Bộ test dùng mock/synthetic; không xác minh native UI, authorization HTTP thực, database transactions, provider accuracy hoặc deployment.
