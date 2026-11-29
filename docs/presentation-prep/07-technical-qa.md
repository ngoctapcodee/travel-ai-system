# TravelAI — 42 câu hỏi phản biện có đáp án

Ngày audit: 22/11/2026, Asia/Ho_Chi_Minh. Chuẩn bị theo yêu cầu cho 23/11/2026.

42 câu hỏi theo code và evidence đọc được; không là lời thoại thuyết trình cuối cùng. Các path rút gọn theo namespace ở 00/03. Với test backend/AI: trả lời “có test, chưa chạy lại trong audit này”, không tự nói PASS.

## 01. [Cơ bản] TravelAI giải quyết vấn đề gì?

Nối ảnh địa danh với thông tin, danh mục dịch vụ, booking mô phỏng và cộng đồng. Không phải chỉ classifier, cũng không phải nền tảng giao dịch thật.

Nguồn: PDF p2–4; Study common-pitch.

## 02. [Cơ bản] Bản đang nộp dùng Vite hay Expo?

Main nhóm v2 dùng Expo Router/React Native Web. Vite/client/services là v1 lịch sử; L UI mới còn khác main.

Nguồn: T:docs/architecture/system_architecture.md; GitHub PR #57; 00.

## 03. [Cơ bản] Ngọc làm những phần nào?

Tám WBS baseline frontend/QA; v2 rewrite được study/CR ghi nhận; catalog tỉnh và ONNX loader phối hợp. Không nhận training Đức/hardening Thuận.

Nguồn: 02; Study ngoc-contribution; issues #58/#59/#72.

## 04. [Cơ bản] Có thể chứng minh đóng góp bằng số commit?

Commit/PR/WBS là bằng chứng truy vết, không là công thức khối lượng. Snapshot import gom rất nhiều code vào ít commit; phải đối chiếu sản phẩm và CR.

Nguồn: f6071c7/20f94229fb; Study ngoc-contribution.

## 05. [Cơ bản] Vì sao dùng một codebase web/native?

Chia sẻ route, component, API và business presentation giảm lệch hành vi; vẫn cần adapter storage/file/WebGL và test từng platform.

Nguồn: L:apps/mobile/package.json:4; L:src/context/auth.tsx:19; 03.

## 06. [Cơ bản] Route [id] hoạt động thế nào?

Expo Router ánh xạ file sang route, useLocalSearchParams lấy id, hook gọi API record tương ứng; server vẫn xác thực quyền riêng của resource.

Nguồn: L:apps/mobile/src/app/destination/[id].tsx:16; 03.

## 07. [Cơ bản] Hook useResource giữ state gì?

Data/error/loading, request theo path và focus; reload ổn định, pending/refreshRequested gom request, cleanup abort/clearInterval.

Nguồn: L:apps/mobile/src/hooks/use-resource.ts:5.

## 08. [Cơ bản] API gọi chung ở đâu?

api.ts ghép URL/Bearer/JSON/idempotency header, transport.ts lo timeout/abort/error/401. UI thể hiện error/retry.

Nguồn: L:apps/mobile/src/services/api.ts:27; transport.ts:9.

## 09. [Cơ bản] Bearer có phải JWT?

Không. V2 token ngẫu nhiên 32 byte và server tra tokenDigest AuthSession. JWT thuộc v1.

Nguồn: L:backend/src/main/java/com/travelai/backend/security/SessionService.java:48.

## 10. [Cơ bản] Token lưu ở đâu?

Web localStorage, native SecureStore; token runtime dùng api module. Web JS đọc được localStorage nên phải quản trị XSS, không gọi đây là HTTP-only cookie.

Nguồn: L:apps/mobile/src/context/auth.tsx:19.

## 11. [Cơ bản] Ẩn nút admin đủ an toàn chưa?

Chưa. Client guard hỗ trợ UX; interceptor và Actor.requireAdmin/requireOwner kiểm server trước mutation.

Nguồn: L:backend/src/main/java/com/travelai/backend/security/ApiSecurity.java:27; SessionService.java:17.

## 12. [Cơ bản] Thanh toán thật chưa?

Chỉ SIMULATED VND, thẻ/tài khoản/số dư synthetic trong DB, không VNPay/Mastercard/bank settlement.

Nguồn: L:BookingService reviewView/bookingView; PDF p12; FR-020/021.

## 13. [Cơ bản] Confidence khác accuracy thế nào?

Confidence là score cho một input, accuracy cần tập độc lập có ground truth. Không nói 0.42 tức accuracy hệ thống 42%.

Nguồn: L:ai-service/ai/landmark_model.py:23; PDF p29.

## 14. [Cơ bản] Vì sao gọi cùng tỉnh, không gần nhất?

Lọc province/aliases trong catalog không tính distance, routing hay ranking phù hợp. Không có tỉnh chắc chắn thì trả rỗng.

Nguồn: L:backend/src/main/java/com/travelai/backend/catalog/LandmarkCatalog.java:80.

## 15. [Trung bình] Tại sao multipart không set Content-Type?

fetch cần tự tạo boundary. T đọc URI thành Blob thật; L native descriptor cũ cần kiểm lại theo D7, cast TypeScript không chuyển runtime object thành Blob.

Nguồn: T:apps/mobile/src/services/recognitionForm.ts:6; L recognition.ts:49; integration report D7.

## 16. [Trung bình] Consent được kiểm ở đâu?

UI consent chặn thao tác; FastAPI detect kiểm form consent trước provider. Hợp lệ về kỹ thuật không tự chứng minh ảnh không chứa thông tin cá nhân hay retention đã đạt.

Nguồn: L:apps/mobile/src/screens/recognition.tsx:93; ai-service/ai/main.py:922; FR-014.

## 17. [Trung bình] Ảnh không nhận ra khác lỗi provider ra sao?

Unknown là input hợp lệ nhưng chưa xác định; unavailable là lỗi hạ tầng/provider cần retry/giải thích, không dùng lỗi để kết luận ảnh không có địa danh.

Nguồn: L:ai-service/tests/test_detection_api.py:50,69,73.

## 18. [Trung bình] Tại sao 17 lớp chỉ cho 14?

Mapping model có 17, catalog disable các lớp chưa đủ tin cậy; softmax vẫn trên mọi logits để tránh phồng điểm; gate confidence/margin + corroboration.

Nguồn: L:ai-service/ai/landmark_model.py:23; shared/landmarks.json; issue #58.

## 19. [Trung bình] Model và Google bất đồng thì sao?

Không nâng local thành xác nhận chắc chắn; cloud conflict veto hoặc giữ predicted theo evidence, không gắn dịch vụ khi chưa identified.

Nguồn: L:ai-service/ai/main.py:985; test_ocr_and_model_with_conflicting_cloud_stays_prediction.

## 20. [Trung bình] Hydration là gì, vì sao width gây lỗi?

Server/client có thể chọn markup khác nhau theo viewport/font state. useHydrated snapshot false ở server và true ở client trì hoãn nhánh responsive; giữ kích thước icon placeholder.

Nguồn: L:hooks/use-hydrated.ts:1; hooks/use-compact-navigation.ts:4; hydration-safe-icon.web.tsx:7.

## 21. [Trung bình] Chuyển A→B khi request A chưa xong xử lý ra sao?

Cleanup abort A; khi promise trả kiểm signal trước setState, path B tạo effect mới. retainOnFocus không giữ resource khi path khác.

Nguồn: L:apps/mobile/src/hooks/use-resource.ts:14.

## 22. [Trung bình] Polling có thừa khi dùng WebSocket?

Không. Socket báo thay đổi, có thể mất lúc offline/reconnect; REST reload/polling lấy state chuẩn. Có tradeoff request traffic.

Nguồn: L:hooks/use-realtime.ts:7; app/messages.tsx:42; notifications.tsx:22.

## 23. [Trung bình] Thông báo phát trước DB commit có vấn đề gì?

Client có thể reload mà chưa thấy dữ liệu hoặc thấy event cho transaction rollback; publisher đăng ký afterCommit. Không có outbox nên vẫn có thể mất event nếu publish lỗi.

Nguồn: L:backend/src/main/java/com/travelai/backend/service/NotificationPublisher.java:afterCommit.

## 24. [Trung bình] Server ngăn user đọc chat của người khác thế nào?

REST requireParticipant(user1) trùng actor; SocketSecurity authenticate CONNECT và kiểm subscribe destination theo actor/role. userId client không tự là quyền.

Nguồn: L:ChatController.java:31; security/SocketSecurity.java.

## 25. [Trung bình] Chat có E2EE không?

Không có cơ sở. Server mã hóa khi lưu và giải mã để trả view; key phía server. E2EE đòi khóa ở endpoints và server không có khả năng giải mã.

Nguồn: L:service/ChatDeliveryService.java; security/MessageCryptography.java; PDF p48.

## 26. [Trung bình] Bài đăng lên feed ngay chưa?

Create/edit đặt PENDING; feed lọc APPROVED; admin duyệt. Bài own có thể nhìn riêng. Không gọi guest feed hoạt động nếu auth gate vẫn yêu cầu session.

Nguồn: L:controller/PostController.java:51,76,116; ApiSecurity.java:31.

## 27. [Trung bình] Làm sao ngăn double-click thanh toán?

Client useAction hỗ trợ UX, operationAttempt giữ key khi kết quả chưa biết; server once+digest+transaction/barrier chống replay. Không chỉ disable nút.

Nguồn: L:services/attempt.ts:7; BookingService.java:556; BookingTransactionsTest repeatedPaymentChargesOnce.

## 28. [Trung bình] Có giữ chỗ trước khi thanh toán không?

Có HOLD với expiresAt khi tạo review. Chỉ chuyển reservation/allocation chính thức và trừ tiền khi pay thành công. Slide p12 đang nói quá giản lược.

Nguồn: L:BookingService.java:184,198,203,293; PDF p12.

## 29. [Trung bình] Timeout pay rồi bấm lại có trừ hai lần?

Timeout không xác định server đã commit hay chưa. Cùng operation key/payload cho retry để server trả kết quả đã lưu. Đổi payload cần key mới; full guarantee cần test DB concurrency.

Nguồn: L:services/attempt.ts:7; transport.ts:42; BookingService.java:556; portable attempt PASS.

## 30. [Trung bình] Đổi lịch thất bại thì booking cũ ra sao?

Review mới mang booking id/revision, giữ nguyên phân bổ cũ đến khi pay/replace thành công; failure rollback/decline không phá booking cũ.

Nguồn: L:BookingService.java:184,293; BookingTransactionsTest failedChangePreservesOriginal….

## 31. [Trung bình] Dashboard tháng này tính từ đâu?

Không nói quá: getStats L hiện counts repositories + canonical reservation count; chưa thấy monthly revenue/timezone aggregation. Chart v1/fallback không chứng minh v2.

Nguồn: L:controller/AdminController.java:47; V1:client/src/services/adminService.js:3; PDF p31.

## 32. [Trung bình] 14/14 với 30/30 có mâu thuẫn?

Khác revision/ngày/suite. 14 app tại 15/11 theo hồ sơ; 30 portable local chạy audit 22/11. Không cộng vào cùng KPI hay gọi full E2E.

Nguồn: PDF p17; 00 kết quả node tests.

## 33. [Khó] Hai người đặt chỗ cuối cùng xử lý thế nào?

Service lock row booking_barrier FOR UPDATE, expire/check availability rồi tạo HOLD trong transaction. Test concurrentLastSeat tồn tại, audit chưa chạy DB mới. Global lock giới hạn throughput.

Nguồn: L:BookingService.java:41; BookingTransactionsTest.java:429.

## 34. [Khó] Idempotency key bị dùng với payload khác?

once lưu request digest dưới identity actor/action/key; payload không trùng cần conflict. Đây không là chứng minh message broker exactly-once.

Nguồn: L:BookingService.java:556–564; services/attempt.ts:7.

## 35. [Khó] Tại sao phải kiểm quote lần nữa lúc pay?

Review có thể cũ do giá/lịch lễ/trạng thái/tồn chỗ đổi. Server so digest confirmation, quote live, booking revision và deadline trước debit; thay đổi cần review lại.

Nguồn: L:BookingService.java:293–310; FR-026/028/029.

## 36. [Khó] Giới hạn 10MB có chặn decompression bomb?

Không tự đủ. Byte upload khác decoded pixels. L pixel guard trong model predict sau model loaded; khi model absent không chứng minh mọi Google branch đã decode-limit tương đương.

Nguồn: L:ai-service/ai/main.py:922; landmark_model.py:78; PDF p20.

## 37. [Khó] 3D ở đâu, do AI sinh hay quét địa danh?

L route /destination/14 mở Web Three.js POC dựng hình học thủ công, nhãn minh họa. Không có inference/DB pipeline tạo mesh; main chưa có, Native3D không được chứng minh.

Nguồn: L:components/landmark-poc.web.tsx:21; runtime.ts:4; issue #72.

## 38. [Khó] Làm sao tránh GPU leak khi đóng 3D?

Cleanup cancel RAF, disconnect observers/listeners, dispose controls/geometry/material/renderer và context. Draw theo visibility/demand; vẫn cần đo device/context loss/reopen.

Nguồn: L:apps/mobile/src/components/landmark-poc/runtime.ts:21.

## 39. [Khó] Spec Kit có chứng minh phần mềm xong không?

Không. Spec/plan/tasks/checklist mô tả quyết định và quy trình, phải map code + executable test + run evidence. Checklist 21/23 và delivery gate còn mở nên NOT CONVERGED.

Nguồn: L:specs/001-travelai-cross-platform/checklists/requirements.md; constitution I/IX.

## 40. [Khó] ONNX 17 địa danh có đáp ứng FR-006 văn hóa?

Không. FR-006 yêu cầu 5 lớp văn hóa, vị trí đối tượng, metrics/FPS/latency trên thiết bị. Classifier landmark và object detector là hai nhiệm vụ khác nhau.

Nguồn: L:specs/001-travelai-cross-platform/spec.md:462; landmark_model.py.

## 41. [Khó] CI xanh có nghĩa đã chạy đúng production?

CI gắn commit/test config; smoke kiểm phạm vi riêng, deploy agent và production có thể khác config/state. Cần SHA release, log test và environment, không chỉ screenshot xanh.

Nguồn: T:.github/workflows/ci.yml; docs/deploy/RUNBOOK.md:15.

## 42. [Khó] Lịch bảo vệ cuối cùng và phần Ngọc nói?

User yêu cầu 23/11; study bản 20/11 ghi 23/11 video, 30/11 bảo vệ. Chưa tự quyết; phần Ngọc xác nhận G3/G4/N1/N2/N3 ở PDF p3,4,15,16,17 khoảng 2:40.

Nguồn: Study common-schedule-1130/ngoc-slide-script; PDF p3,4,15–17.
