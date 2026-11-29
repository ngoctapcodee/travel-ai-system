# TravelAI — bàn giao cho ChatGPT

Ngày audit: 22/11/2026, Asia/Ho_Chi_Minh. Chuẩn bị theo yêu cầu cho 23/11/2026.

Đây là dữ liệu bàn giao cho ChatGPT để **sau đó** soạn bài; bản audit này chưa viết lời thoại cuối cùng.

## Mục tiêu và lịch cần xác nhận

Chuẩn bị TravelAI theo yêu cầu ngày 23/11/2026. Tuy nhiên study cập nhật 20/11 ghi **23/11 xem video giới thiệu; 30/11 bảo vệ chính thức ~10 phút + hỏi đáp**. Hỏi Ngọc xác nhận lịch và định dạng trước khi viết. Không tự đổi deadline của người dùng. [Study: bài “Lịch cuối”, Charter v1.3 trích sẵn; 06.]

## Nguồn và phiên bản phải giữ riêng

- PDF: https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf — 48 trang: 18 chính, 14 phụ lục, 16 hỏi đáp. Đã tải, trích text từng trang và xem render toàn bộ; 05 có transcript/claim audit.
- Study: https://travelai-study.thuanc177.workers.dev/?person=ngoc — đọc JS render, 14 bài chung + 17 riêng Ngọc; code pin v2 `87bcc2e`, v1 `ff905c6`, metrics snapshot 15/11. 06 giữ nguyên nội dung và excerpt.
- Main nhóm AtelierMizumi/TravelAI: `1810727e2a31370655c138ddfdaea14c010ab6f2`, source tải chỉ đọc; đã hợp nhất v2, PR #57 merge commit `39b00a3b4cd5`. Tag thực đọc được: v2.0-submission, v1-vite-core-final, pre-final-merge. “submission-2026-11-15” là nhãn excerpt, chưa xác minh tag Git.
- Repo cá nhân ngoctapcodee/travel-ai-system main `f6071c78759701675f23e8f7b512ef56a07c0dc7`. Local `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch feature/travelai-v2, có thay đổi chưa commit. UI mới ở local/issue #72 OPEN; **không mô tả toàn bộ local là main hoặc production**.
- WBS/Charter/CR gốc đầy đủ chưa tìm được trong main archive; attribution dựa issue đọc trực tiếp + excerpt study có path:line. Không bịa deadline/approval. 00/02 giải thích đầy đủ.

## Phần Ngọc trình bày được phân công

PDF **p3 G3** “Xong đồ án, cả nhóm rủ nhau đi chơi” (35s), **p4 G4** “Bốn bước từ tấm ảnh đến chuyến đi” (35s), **p15 N1** “Một ứng dụng chạy trên cả web và Android” (35s), **p16 N2** “Chuyến đi của tôi, bảng tin và tin nhắn” (30s), **p17 N3** “Kiểm thử giao diện và những việc còn mở” (25s). Tổng **2:40**. Phụ lục Ngọc p30–32, hỏi đáp p46–48 chỉ mở khi cần. Nguồn study ngoc-slide-script và nhãn PDF, không tự gán p11 admin mới cho Ngọc.

## Đóng góp có bằng chứng

Tám gói baseline: **1.2.2 hồ sơ (#5), 1.3.3 kết quả AI (#8), 1.4.1 khám phá (#9), 1.5.2 My Bookings (#13), 1.6.2 feed (#15), 1.7.1 dashboard (#17), 1.7.6 moderation/settings (#22), 1.8.1 QA/E2E (#23)**. PR #31/#33/#34/#43 merged; #45/#52/#53 closed **không merged**. Code tương đương/hardening v2 đi qua #55/#57, không nói PR cũ đã merge.

Study/biên bản excerpt ghi Ngọc viết lại stack v2, được CR-01/CR-03 ghi nhận; repo import làm commit count không phản ánh công sức. Catalog tỉnh `f6071c7` được port thành `20f94229fb` trong main nhóm; WBS 1.4.4 issue #59 ghi Ngọc catalog, Thuận seed/đóng gói. WBS 1.3.4 issue #58 ghi **Đức train/export model; Ngọc loader/fusion; Thuận image/CI/test**. Không nhận training/hardening người khác. Tỷ lệ 33% là thỏa thuận theo WBS, không tự tính từ Git. Admin mới p11 do Thuận, PR #67–71 merged. Issue #72 ghi nguồn UI mới Ngọc và yêu cầu chưa merge main trước demo 23/11. [02; GitHub issues #58/#59/#72; Study ngoc-contribution.]

## Kiến trúc và luồng nên giải thích

Bản v2: Expo Router/React Native Web → Caddy/Cloudflare Tunnel → Spring Boot/JPA → PostgreSQL; AI `/ai` đi FastAPI riêng → Google Vision/Wikipedia, ONNX tùy chọn. Không nói mọi request AI qua backend, mọi module là microservice, hay PC nhóm là hạ tầng HA. V1 Vite/JWT là lịch sử. [T:deploy/Caddyfile; T:docs/architecture/system_architecture.md.]

Auth: `apps/mobile/src/context/auth.tsx:19` lưu token web localStorage/native SecureStore; `services/api.ts:27` + `transport.ts:9` gửi Bearer, timeout/abort/401. Backend `security/SessionService.java:48` phát token ngẫu nhiên, lưu digest, `authenticate:57` kiểm absolute 7 ngày/idle 24h, blocked/role từ DB; **opaque session, không JWT**. Guard client không thay authorization server.

Resource/navigation: `hooks/use-resource.ts:5` kiểm abort trước setState, gom reload, cleanup interval; local giữ data cùng path qua focus. `hooks/use-hydrated.ts:1` + `use-compact-navigation.ts:4` giữ markup đầu phù hợp server/client. UI 5 tab và icon hydration-safe là local issue #72, chưa khẳng định production.

Destination/search: `services/place-search.ts:12` lọc tên/tỉnh bỏ dấu; `app/destination/[id].tsx:16` → `/places/{id}` và `/services`; backend `catalog/LandmarkCatalog.java:80` lọc active cùng tỉnh, unknown tỉnh thì rỗng. **Không nearest-neighbor**.

Booking: `booking/BookingService.java:184` tạo review/digest và **HOLD trước pay**; `pay:293` kiểm lại quote/availability/owner/confirmation, debit SIMULATED + CONFIRMED + allocation/ledger/history trong transaction. Barrier `FOR UPDATE:41` đơn giản nhưng bottleneck. `once:556` chống retry trùng theo actor/action/key/digest; timeout giữ key, không tự tạo giao dịch mới. Hủy/đổi lịch có ledger/policy/history, thất bại giữ đơn cũ. Các path backend trên nằm trong `backend/src/main/java/com/travelai/backend/`.

Feed PENDING→APPROVED, actor server và repository lưu DB; chat REST persisted + STOMP signal + polling phục hồi. `controller/ChatController.java:31` kiểm participant; `service/NotificationPublisher.java` phát afterCommit. Chat mã hóa **khi lưu**, server giải mã, **không E2EE**. Admin getStats local chỉ counts, không chứng minh monthly revenue/timezone aggregation. [03.]

AI: 10MB upload/signature; ONNX 17 logits/14 enable, confidence≥.70 và margin≥.15, checksum, cloud corroboration/conflict. Confidence không accuracy; chưa có evaluation độc lập đạt FR-005. Pixel 25MP gate chỉ trong local model đã load, không khẳng định mọi branch đều decode-limit như nhau. L native multipart còn `{uri,name,type}`; main có Blob helper fix D7, phải chọn đúng build. [L ai-service/ai/landmark_model.py:23,78; L services/recognition.ts:49; T services/recognitionForm.ts:6.]

3D nếu được hỏi: local `/destination/14`, `components/landmark-poc.web.tsx:5` → lazy Three.js runtime:4, mô hình đình thủ công minh họa, rotate/zoom/reset, draw theo demand/visibility và dispose context khi unmount. **POC Web, không bản scan địa danh, không Native3D, chưa main**. Attribution issue #72, không suy từ tên file.

## Trạng thái và claim cần giữ chính xác

- Slide/study 15/11: backend 88, app 14, AI 18, seed 19; smoke 15/15; 29/32 ~91% gói. Đây không phải độ chính xác AI, coverage hoặc trạng thái mới đo.
- Audit 22/11 chỉ chạy portable app local: **30/30 PASS**, Node v26.12.1. Backend/AI/component/browser E2E/native/production **không chạy mới**. Không cộng các số khác suite/revision.
- PDF p5 “Web và Android chạy thật” quá rộng so với p17 APK thiết bị còn mở. Web/Expo Go/Waydroid không thay signed APK nghiệm thu thiết bị thật.
- PDF p12 “chỉ giữ chỗ khi thanh toán thành công” phải giải thích HOLD trước pay, CONFIRMED sau pay. P13 là sơ đồ giản lược hai state machines.
- PDF p7 “vài giây” chưa có p95 benchmark độc lập; p8 metrics là snapshot 20/11; p9 0 đồng là chi phí cloud trực tiếp theo hồ sơ, không tổng chi phí kinh tế.
- Spec Kit 001 có FR-001…030 rộng hơn baseline bản nộp, yêu cầu iOS/5 lớp văn hóa/metrics/retention chưa đủ evidence. ONNX địa danh không thay YOLO văn hóa. Checklist 21/23, **NOT CONVERGED**. Không gọi docs hay checkbox là implementation/test-first đã chứng minh.

## Những điểm nên nhấn mạnh

Ngọc hiểu đường đi từ UI→hook/state→API→server→DB→UI; ưu tiên dữ liệu server có thẩm quyền, privacy/ownership, UI phản ánh uncertainty/failure, retry không làm giao dịch trùng, chia sẻ code nhưng kiểm từng platform. Trình bày contribution có WBS/PR/CR, nhận rõ phần nhóm và hạn chế. Dùng 07 để tập trả lời 42 câu theo độ khó; 08 để chuẩn bị demo và fallback, không chạy production mutation trong audit.

## Cần hỏi trước khi viết bài

1. Lịch/định dạng 23/11 và 30/11 cuối cùng?
2. SHA/build/URL demo, có dùng UI local/3D trong video không?
3. Có APK thiết bị/public E2E evidence mới hơn 15/11 không?
4. WBS/Charter/CR gốc hiện hành và trách nhiệm issue #23 đã đổi từ Ngọc sang Thuận chưa?
5. Phần backend v2/cross-scope cụ thể Ngọc muốn trình bày và evidence xác nhận?
6. Governing scope là bản nộp hay Spec Kit W/A/I+cultural detection? Ai duyệt mapping?

Không bịa phản hồi cho các câu hỏi này. Khi chưa có xác nhận, viết rõ phạm vi theo source/ngày và giữ UNKNOWN. Không đưa credential/token/dữ liệu cá nhân vào bài.
