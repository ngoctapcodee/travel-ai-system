# TravelAI — phân tích luồng kỹ thuật và quyết định thiết kế

Ngày audit: 22/11/2026, Asia/Ho_Chi_Minh. Chuẩn bị theo yêu cầu cho 23/11/2026.

## Cách đọc bằng chứng

- `L:` = working tree `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c78759701675f23e8f7b512ef56a07c0dc7` **cộng thay đổi chưa commit** ngày audit. Dòng code là dòng working tree, không tự gắn cho HEAD hay production.
- `T:` = snapshot main nhóm tải chỉ đọc, commit `1810727e2a31370655c138ddfdaea14c010ab6f2`. Link GitHub được pin commit. Bản cùng HEAD còn có tại `/home/ngoc49/WorkSpace/travelai-final-handoff` nhưng có thay đổi staged Spec Kit.
- `V1:` = `/home/ngoc49/WorkSpace/travelai-team-work`, branch `codex/wbs-171-review`, HEAD `a43436d`; chỉ dùng làm lịch sử v1.
- Study pin v2 `87bcc2e`, v1 `ff905c6`; các excerpt hồ sơ `submission-2026-11-15` là trích dẫn nhúng trong study, **không phải tag Git đã xác minh**.
- VERIFIED = bằng chứng xác nhận đúng phạm vi được nêu, không mặc định toàn bộ DoD. PARTIAL = có code nhưng thiếu phạm vi/nghiệm thu. NOT IMPLEMENTED = chưa tìm thấy triển khai yêu cầu cụ thể trong snapshot đã xét. UNKNOWN = thiếu bằng chứng; không đồng nghĩa lỗi.
- IMPLEMENTED/TESTED/DEPLOYED là ba trục khác nhau. Test cũ, checkbox hoặc issue closed không tự chứng minh source hiện tại chạy đúng. Audit này là review một người, không phải review độc lập hay pentest.

## 1. Web v1 và v2: ranh giới cần thuộc

V1 dùng React/Vite/react-router/axios trong `V1:client`; admin là route của client. Bản legacy repo `travel-ai-system` còn frontend/admin riêng và nhiều thay đổi/xóa; không chọn nó làm source chuẩn. V2 dùng `apps/mobile`, admin trong app, backend Spring Boot/JPA và AI Python. Bản L ghi Java 25, React 19.3, Expo 58; không áp template “Java17/React18/JWT” lên source v2. `L:backend/pom.xml:30`; `L:apps/mobile/package.json:9`.

Ví dụ v1 admin: `V1:client/src/pages/AdminDashboardPage.jsx:39` chạy Promise.all qua `adminService`, set stats/chart/destinations/activity; `V1:client/src/services/adminService.js:84` cho phép demo fallback theo mode và điều kiện dev/mạng. Các DEFAULT_STATS **là mock**, không dùng làm số liệu vận hành. Commit `a43436d` sửa aggregation/KPI/guard, diff 4 file. PR #52 closed nhưng không merged. Chức năng tương đương v2 không chứng minh commit này đã vào main.

## 2. Navigation, responsive, hydration và motion (L)

- Root `_layout.tsx` bọc AuthProvider/Stack, nhóm `(tabs)` chia 5 tuyến qua metadata tập trung. `L:apps/mobile/src/navigation/tabs.ts:1`; `L:apps/mobile/src/app/(tabs)/_layout.tsx:1`. UI state cục bộ ở component; server state qua useResource. Deep link/secondary stack tách tab để payment không bị coi là tab chính.
- `L:apps/mobile/src/hooks/use-compact-navigation.ts:7` chọn compact khi native, chưa hydrated hoặc width<900. `L:apps/mobile/src/hooks/use-hydrated.ts:1` dùng snapshot server=false/client=true để HTML đầu thống nhất; responsive branch chỉ đổi sau hydrate. Đánh đổi là layout có thể chuyển sau mount, cần đo CLS/focus, không coi hết mọi hydration bug chỉ nhờ hook.
- `L:apps/mobile/src/components/hydration-safe-icon.web.tsx:4` trì hoãn icon font và giữ box; tránh font async gây khác markup. Bản `.web`/native adapter cho phép chia sẻ API mà vẫn tôn trọng platform.
- `L:apps/mobile/src/components/motion-entry.web.tsx:8` reveal theo visibility; reduced-motion và cleanup hạn chế animation ngoài viewport. `L:apps/mobile/src/components/destination-deck.tsx:10` chặn gesture ngang giành scroll dọc; pure helpers ở `services/depth-motion.ts`, portable tests đã PASS.
- Ưu: tái sử dụng, tránh animation toàn trang; nhược: thêm lifecycle/observer/focus edge cases, cần đo thiết bị. Native chưa được audit runtime. Ownership UI mới có issue #72, nhưng commit local chưa hoàn tất; không nói đã deploy.

Câu hỏi: vì sao `window.width` không đọc trực tiếp để đổi SSR markup? Vì server/client có thể quyết định hai cây khác nhau. Vì sao reduced-motion cần ở cả WebGL lẫn CSS/Reanimated? Vì có nhiều runtime animation riêng, một flag ở root không tự tắt hết.

## 3. State/hook → transport → API

`L:apps/mobile/src/hooks/use-resource.ts:5` quản lý data/error/loading, path và focus. pending ngăn request song song, refreshRequested gom nhu cầu reload; AbortSignal được kiểm trước setState và cleanup abort/clearInterval. `retainOnFocus` chỉ giữ data khi path không đổi (L khác study snapshot). Ưu: tránh flash và stale write; nhược: polling có tải mạng, chưa là shared cache/query invalidation toàn app.

`L:apps/mobile/src/services/api.ts:27` ghép base URL, Bearer, JSON và Idempotency-Key; `L:apps/mobile/src/services/transport.ts:9` tập trung timeout 30s, abort, đọc lỗi JSON, gọi expired trên 401. Mạng lỗi/status 0 không thành booking thành công. Timeout payment là **kết quả chưa biết**, retry cùng key để tra kết quả; không tự tạo giao dịch mới.

## 4. Authentication và profile: luồng hai chiều

Login UI → `AuthProvider.signIn` → POST `/auth/login` → `AuthController` → `SessionService.login` → `UserRepository` + `AuthSession` qua EntityManager → trả safe user/token → persistToken → setUser → root/UI cập nhật.

`L:apps/mobile/src/context/auth.tsx:78`; `L:backend/src/main/java/com/travelai/backend/controller/AuthController.java:1`; `L:backend/src/main/java/com/travelai/backend/security/SessionService.java:39`.

Token web localStorage, native SecureStore; restore GET `/auth/me`; logout gọi server và clear local trong finally. Rủi ro web storage bị JS/XSS truy cập; không mô tả SecureStore cũng dùng trên web. Server phát 32 byte SecureRandom, lưu digest, kiểm blocked/expiry, role từ DB; profile/password theo actor, đổi mật khẩu revoke sessions. `L:backend/src/main/java/com/travelai/backend/security/ApiSecurity.java:29`. Client guard là UX, API interceptor mới thực thi quyền. Login có legacy plaintext upgrade branch; không suy ra mọi record cũ đã migrate. `L:backend/src/main/java/com/travelai/backend/security/SessionService.java:42`.

## 5. Destination và search

Explore query state → `searchPlaces` lọc tên/tỉnh bỏ dấu (đ→d, NFD), tối thiểu 2 ký tự, giới hạn 20 → route `/destination/[id]` → useResource `/places/{id}` và `/places/{id}/services` → PlaceController → LandmarkCatalog/PlaceRepository/TourRepository/HotelRepository → entities PostgreSQL → JSON → ảnh/thông tin/dịch vụ và Nav UI.

`L:apps/mobile/src/app/(tabs)/explore.tsx:6`; `L:apps/mobile/src/services/place-search.ts:7`; `L:apps/mobile/src/app/destination/[id].tsx:18`; `L:backend/src/main/java/com/travelai/backend/controller/PlaceController.java:33`; `L:backend/src/main/java/com/travelai/backend/catalog/LandmarkCatalog.java:80`.

Catalog chuẩn hóa alias tỉnh tường minh; nếu không có đúng một tỉnh thì trả null/danh sách rỗng, không đoán. Chỉ service active; đây là SAME_PROVINCE, không khoảng cách, dù catalog có tọa độ. Hiện đọc findAll rồi lọc, đơn giản cho seed nhỏ nhưng tốn bộ nhớ/không phân trang server. Summary Wikipedia là request AI endpoint riêng; failure bị bỏ qua có chủ đích như enrichment tùy chọn, core place vẫn hiển thị; không nói mọi lỗi đều có banner.

## 6. Nhận diện ảnh

Recognition screen picker/camera + consent state → prepareImage → recognizeImage(FormData) → FastAPI POST `/detect` trực tiếp → consent + byte/signature gate → optional local model → Google Vision → fallback analysis/Wikipedia → status identified/predicted/unknown + provenance/confidence + landmarkCode khi đủ điều kiện → UI mở catalog resolve/services bằng backend. Không có repository bắt buộc trong FastAPI inference path, không vẽ thêm DB layer không tồn tại.

`L:apps/mobile/src/screens/recognition.tsx:93`; `L:apps/mobile/src/services/recognition.ts:40`; `L:ai-service/ai/main.py:922`.

**Khác biệt quan trọng:** L `recognition.ts:49` còn RN `{uri,name,type}` cast Blob. T dùng `recognitionForm.ts:6` đọc URI thành Blob thật, test report 08/11 đã ghi D7 native upload fail. Không nói L đã có fix chỉ vì study mô tả fix tại `87bcc2e`. [`T:apps/mobile/src/services/recognitionForm.ts:6`](https://github.com/AtelierMizumi/TravelAI/blob/1810727e2a31370655c138ddfdaea14c010ab6f2/apps/mobile/src/services/recognitionForm.ts#L6). Không đặt multipart Content-Type thủ công để fetch thêm boundary.

Server đọc tối đa 10MB+1, sniff JPEG/PNG/WEBP. Pixel limit 25MP chỉ trong local model predict **sau khi load được model**, không bảo đảm mọi nhánh Google có cùng decode gate. `L:ai-service/ai/main.py:926`; `L:ai-service/ai/landmark_model.py:80`.

Model checksum, mapping, softmax trên đủ 17 logits; accepted khi enabled && score≥0.70 && margin≥0.15. Không lọc logits rồi normalize vì làm phồng confidence. Google mâu thuẫn có thể phủ quyết local; model-only không cấp landmarkCode dịch vụ. Main có Gemini assistant riêng, còn detect có nhánh `analysis=None` (Gemini disabled); không nói mọi ảnh đang qua Gemini. `L:ai-service/ai/main.py:964`.

## 7. Booking, review, payment, reschedule/cancel

CatalogDetail/BookingForm selection state → POST `/booking/reviews` + key → BookingController → BookingService.review → barrier lock, policies/cutoff, current revision, availability → BookingReview(quote+digest+expiresAt) + InventoryAllocation(HOLD) PostgreSQL → UI review/confirm.

Payment screen → POST `/booking/reviews/{id}/pay` cùng key/digest/confirmation/thẻ synthetic → service.pay → kiểm owner/HOLD deadline/quote live/availability/thẻ/số dư → debit + reservation CONFIRMED + allocation CONFIRMED + ledger/history + review PAID trong transaction → response SIMULATED/VND → UI chỉ xác nhận theo kết quả server.

`L:apps/mobile/src/components/booking-form.tsx:1`; `L:apps/mobile/src/app/booking/payment.tsx:1`; `L:backend/src/main/java/com/travelai/backend/booking/BookingController.java:79`; `L:backend/src/main/java/com/travelai/backend/booking/BookingService.java:184`; `L:backend/src/main/java/com/travelai/backend/booking/BookingService.java:293`.

Các entity dùng EntityManager trực tiếp, không có `BookingRepository` bắt buộc. `once` lưu operation actor/action/key và payload digest, đổi payload cùng key bị conflict. Global `booking_barrier FOR UPDATE` tuần tự hóa transaction: dễ hiểu/chống tranh chấp trong DB chung, nhưng bottleneck; muốn scale cần chứng minh finer lock/constraints mới, không hứa hiệu năng vô hạn.

My bookings/profile → GET `/booking/bookings` → service lọc owner → detail/history → UI fields đọc được; L `services/booking-history.ts` whitelist nhãn thay stringify JSON. Hủy POST có reason/key → ledger validation/refund/inventory release/history; đổi lịch tạo review dựa bookingId/revision, chỉ thay phân bổ khi payment thành công, thất bại giữ booking cũ.

`L:backend/src/main/java/com/travelai/backend/booking/BookingService.java:351`; `L:backend/src/main/java/com/travelai/backend/booking/BookingService.java:454`; `L:apps/mobile/src/services/booking-history.ts:1`. Test đọc được: repeatedPaymentChargesOnce, concurrentDuplicatePaymentProducesOneCharge, concurrentLastSeatAllowsOnlyOneHold, unpaidHoldExpiresAtExactBoundary, failedChangePreservesOriginal… trong BookingTransactionsTest. Chưa chạy backend mới trong audit, vì cần PostgreSQL test cô lập; sự tồn tại test không tự là PASS hiện tại.

## 8. Feed/moderation

Feed local form/like state → useResource `/posts`/own + api mutations → PostController → actor từ ApiSecurity, PostRepository/PostLikeRepository/FollowRepository → posts PENDING/APPROVED + likes DB → JSON/counts → reload/polling/WebSocket signal → UI. Tạo/sửa bài đặt PENDING; public list chỉ APPROVED; userId client bị thay bằng actor. `L:apps/mobile/src/app/(tabs)/feed.tsx:306`; `L:backend/src/main/java/com/travelai/backend/controller/PostController.java:52`; `L:backend/src/main/java/com/travelai/backend/controller/PostController.java:77`. Không dùng khóa nút client làm chứng minh chống like trùng đồng thời; cần constraint/transaction và test riêng. Guest feed bị bảo vệ bởi ApiSecurity ở L; không gọi feed khách công khai chỉ vì business text dùng chữ “công khai”.

## 9. Chat và notifications

Messages → search peer/inbox/conversation useResource, gửi REST `/chat/send` + clientMessageId → ChatController → ChatDeliveryService → validate actor/receiver/idempotency, encrypt → ChatMessageRepository DB → response view giải mã → UI bubble; STOMP báo reload. `L:apps/mobile/src/app/messages.tsx:23`; `L:backend/src/main/java/com/travelai/backend/controller/ChatController.java:28`; `L:backend/src/main/java/com/travelai/backend/service/ChatDeliveryService.java:1`. Conversation user1 phải chính actor, không có quyền đọc tùy ý vì biết URL.

WebSocket CONNECT gửi Bearer; SocketSecurity xác thực và giới hạn subscribe personal/admin/shared destination. `L:backend/src/main/java/com/travelai/backend/security/SocketSecurity.java:20`. Reconnect 3000ms, useRealtime refresh on connect, polling 10s chat/5s notifications khôi phục missed state; không có exactly-once delivery cho event. Server giữ khả năng giải mã tin: at-rest, không E2EE. Test mật mã kiểm tamper/participants nhưng không chứng minh mọi log/backup không chứa plaintext.

Notifications screen → useResource user + admin channel → GET/read/delete → NotificationController.requireOwner → NotificationRepository → JSON → refresh UI. `NotificationPublisher` phát sau commit, tránh UI thấy event trước DB commit; đây không phải durable transactional outbox, broker failure vẫn có thể mất signal. `L:backend/src/main/java/com/travelai/backend/service/NotificationPublisher.java:59`; `L:apps/mobile/src/app/notifications.tsx:19`. Collapse panel chỉ là presentation, không tự mark read/delete; mutations ở screen.

## 10. Admin, DB, deploy

Admin screen guard → useResource `/admin/stats` → ApiSecurity requireAdmin → AdminController → JPA repositories + native count reservations → JSON counts → cards. L không có revenue/month/timezone aggregation trong getStats; p31/study là chủ đề phải hiểu/acceptance, chưa phải code đã chứng minh. `L:backend/src/main/java/com/travelai/backend/controller/AdminController.java:48`. Settings editor → `/system-settings` → role guard → repository save → UI reload; cần test maintenance booking-block nhưng login-allowed, không suy từ switch UI.

DB có nhóm User/AuthSession, Place/Tour/Hotel, Reservation/Review/Inventory/Operation/Ledger, community/chat/notification/settings. L có cảnh ImmersiveScene và SceneValidation; không thấy bằng chứng runtime viewer chung sử dụng các scene đó. Hibernate update không thay migration có version/rollback. T runbook nói rõ `ddl-auto=update` còn hạn chế. [`T:docs/deploy/RUNBOOK.md:72`](https://github.com/AtelierMizumi/TravelAI/blob/1810727e2a31370655c138ddfdaea14c010ab6f2/docs/deploy/RUNBOOK.md#L72).

CI gồm governance, secret-scan, backend, mobile, ai, scripts, compose-smoke, publish. Caddy cùng origin proxy; AI không bắt buộc backend auth trong đường detect; public detect và thiếu hard quota là giới hạn runbook. CD pull-based tag SHA, backup, smoke, rollback là code/runbook, chưa được audit runtime trực tiếp. Không chạy deploy/seed/smoke mutate production trong audit này.

## 11. Viewer 3D L: POC có thật, giới hạn rõ

Destination id `14` → LandmarkPoc (Web adapter) → user mở → dynamic import runtime → Three Scene/PerspectiveCamera/OrbitControls + geometry thủ công → WebGL DOM → ready/error state, nút rotate/zoom/reset → UI. Không có API/controller/DB trong runtime này; dữ liệu 3D không được sinh từ AI. Native adapter không là Native3D đã ship.

`L:apps/mobile/src/app/destination/[id].tsx:61`; `L:apps/mobile/src/components/landmark-poc.web.tsx:5`; `L:apps/mobile/src/components/landmark-poc/runtime.ts:4`.

Chỉ vẽ khi visible/document active và theo demand; cleanup cancel RAF, disconnect observers, dispose controls/geometry/material/renderer/context. Ưu: giảm GPU và bundle đầu nhờ lazy import; nhược: WebGL/device/context-loss, kiểm focus/reopen/scroll vẫn cần runtime. Poster fallback khi lỗi; nhãn rõ “mô hình minh họa tự tạo, không phải bản quét hay phục dựng”. Attribution issue #72 có, main T chưa thấy file này; không đưa vào demo main mà chưa kiểm link.

## Phát hiện review cần nhớ

1. L native multipart lùi so với T; kiểm đúng build trước demo. Không sửa trong audit.
2. p12 HOLD diễn giải sai nếu coi chỉ có sau pay.
3. KPI/monthly revenue v2 thiếu bằng chứng, v1 mock không bù được.
4. Task checkbox chưa đồng bộ hành vi code; không gọi xong chỉ vì đã implement một phần.
5. FR-006 văn hóa YOLO/10FPS khác landmark classifier ONNX; không tráo hai tính năng.
6. Ranh giới public AI, CORS wildcard ở một số controller L và quota/retention cần audit runtime riêng; static chưa đủ kết luận exploit hoặc compliance.

## Bổ sung đối chiếu v1 bằng source

- `V1:services/core/src/main/java/com/travelai/core/service/impl/BookingServiceImpl.java:64` tạo booking, dòng 140/167 dùng PENDING; `cancelBooking:228`, `processPayment:254` là các entrypoint riêng, pay dòng 290 đặt PAID. Không mang state v1 áp lên v2 Reservation CONFIRMED.
- `V1:services/ai/app/services/preprocessor.py:28` sniff magic bytes, `read_and_validate_upload:68` đọc chunk 64KB, `process:106` giải mã/tiền xử lý. Đây là pipeline v1, pixel/resize gate v2 phải kiểm độc lập.
- L backend parent Spring Boot **3.5.14** tại `backend/pom.xml:8`, Java **25** tại properties; mô tả công nghệ theo source, không theo kiến trúc template v1.
- Spec FR-014:616 yêu cầu các destination enrichment/remote-media có consent được duyệt riêng; destination L có summary fetch tự động theo name. Cần xác minh approval governing scope ngoài code; chỉ có boolean consent upload không chứng minh toàn bộ transfer policy. Không kết luận user đã/chưa đồng ý từ việc code gọi API.
