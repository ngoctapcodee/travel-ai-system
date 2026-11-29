# TravelAI — nguồn, repo và phạm vi xác minh

Ngày audit: 22/11/2026, Asia/Ho_Chi_Minh. Chuẩn bị theo yêu cầu cho 23/11/2026.

## Cách đọc bằng chứng

- `L:` = working tree `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c78759701675f23e8f7b512ef56a07c0dc7` **cộng thay đổi chưa commit** ngày audit. Dòng code là dòng working tree, không tự gắn cho HEAD hay production.
- `T:` = snapshot main nhóm tải chỉ đọc, commit `1810727e2a31370655c138ddfdaea14c010ab6f2`. Link GitHub được pin commit. Bản cùng HEAD còn có tại `/home/ngoc49/WorkSpace/travelai-final-handoff` nhưng có thay đổi staged Spec Kit.
- `V1:` = `/home/ngoc49/WorkSpace/travelai-team-work`, branch `codex/wbs-171-review`, HEAD `a43436d`; chỉ dùng làm lịch sử v1.
- Study pin v2 `87bcc2e`, v1 `ff905c6`; các excerpt hồ sơ `submission-2026-11-15` là trích dẫn nhúng trong study, **không phải tag Git đã xác minh**.
- VERIFIED = bằng chứng xác nhận đúng phạm vi được nêu, không mặc định toàn bộ DoD. PARTIAL = có code nhưng thiếu phạm vi/nghiệm thu. NOT IMPLEMENTED = chưa tìm thấy triển khai yêu cầu cụ thể trong snapshot đã xét. UNKNOWN = thiếu bằng chứng; không đồng nghĩa lỗi.
- IMPLEMENTED/TESTED/DEPLOYED là ba trục khác nhau. Test cũ, checkbox hoặc issue closed không tự chứng minh source hiện tại chạy đúng. Audit này là review một người, không phải review độc lập hay pentest.

## Repo & Git đã kiểm tra

Workspace `/home/ngoc49/WorkSpace` thuộc repo `Thaozvy/45NguyenLeThaoVy.hit`, branch `feature/add-student`, có nhiều sửa/xóa/untracked không thuộc TravelAI. Không dùng repo này để suy luận nhánh TravelAI.

| Thư mục | Branch | HEAD | Trạng thái trước khi tạo báo cáo |
|---|---|---|---|
| `travel-ai-system` | `feature/travelai-v2` | `c2ee6fa3949a7c76462073862bb82c71b69392f1` | 18162 mục porcelain |
| `travel-ai-system-public` | `feature/travelai-v2` | `f6071c78759701675f23e8f7b512ef56a07c0dc7` | 151 mục porcelain |
| `travelai-team-work` | `codex/wbs-171-review` | `a43436d5bad28ab4f9f6aa3284cd0665d6294fb8` | 0 mục porcelain |
| `travelai-final-handoff` | `codex/speckit-claude-handoff` | `1810727e2a31370655c138ddfdaea14c010ab6f2` | 72 mục porcelain |

### Remote

- `travel-ai-system`: origin git@github.com:ngoctapcodee/ai.git
- `travel-ai-system-public`: origin https://github.com/ngoctapcodee/travel-ai-system.git; team-upstream https://github.com/AtelierMizumi/TravelAI.git
- `travelai-team-work`: origin https://github.com/AtelierMizumi/TravelAI.git
- `travelai-final-handoff`: origin https://github.com/AtelierMizumi/TravelAI.git

Không checkout, fetch vào repo, reset, stash, commit/push/merge. Remote main được đọc qua GitHub REST và archive `/tmp`; nhánh local không bị đổi. Local tracking refs có thể cũ. Chọn L vì chứa UI mới cần học, chọn T để kiểm lời nói về bản hợp nhất; không tự tuyên bố L là repo nộp chính thức.

## Nguồn đã đọc và giới hạn

| Nguồn | Kết quả | Phạm vi |
|---|---|---|
| [PDF](https://travelai-review.thuanc177.workers.dev/TravelAI_Pitch.pdf) | Đọc được, 48 trang, 14.514.256 byte | pdftotext từng trang + render tất cả trang, xem 4 contact sheet; p1–18 chính, p19–32 phụ lục, p33–48 hỏi đáp. Nội dung theo trang ở 05. |
| [Study Ngọc](https://travelai-study.thuanc177.workers.dev/?person=ngoc) | Đọc được bằng trình duyệt có JavaScript | Person Ngọc được chọn, mở WBS + 31 bài (14 chung, 17 riêng); HTML nhúng `window.STUDY_DATA`, không có script src/link tài nguyên ngoài trong DOM đã kiểm. 06 giữ nguyên nội dung. |
| GitHub AtelierMizumi/TravelAI | Đọc repo metadata, 18 branch, 35 PR, 72 mục issues gồm PR, 100 commit gần nhất, tags và archive main | REST không có thông tin GitHub Project riêng, review timeline/CI run trực tiếp chưa đọc; không suy ra toàn bộ review từ merged_at. |
| GitHub ngoctapcodee/travel-ai-system | main `f6071c7`, 1 branch, 0 PR, 0 issue tại lúc đọc | So sánh với local L và commit được port `20f94229fb` ở repo nhóm. |
| L README, HUONG_DAN_CHAY, docs WBS/đề xuất, database, AI/camera | Đọc nội dung liên quan | Các đề xuất MP chưa phải phân công được duyệt. |
| L Spec Kit | Constitution, roles QC, spec/plan/research/model/tasks/checklists/contracts/quickstart, 002 UX và metadata skill | Phân tích chỉ đọc; không chạy implement/converge, không tick checklist. |
| T architecture/API/deploy/design/integration report | Đọc | Có CI/CD source/runbook; không trực tiếp kiểm máy production hay chạy smoke có mutation. |
| V1 lịch sử, diff admin, cây source | Đọc | Giữ phân biệt JWT, Vite, client/services cũ với v2. |
| Hồ sơ submission/Charter/WBS đầy đủ | KHÔNG tìm thấy file gốc trong main archive hoặc các đường dẫn WBS local đã tìm | Đọc được excerpt có path:line trong study; cần bản gốc để xác minh toàn bộ deadline/chữ ký/CR. |
| GitHub Project #2 | Chưa truy cập/export | Không tự tuyên bố trạng thái board; dùng issue API. |
| Production runtime, APK thiết bị, AI accuracy dataset | NOT RUN / UNKNOWN | Không có kiểm chứng runtime mới trong audit; không gửi ảnh hay dữ liệu người dùng ra ngoài. |

## Lỗi truy cập ban đầu và cách xử lý

Web tool báo Internal Error cho cả hai URL; curl sandbox ban đầu exit 6 (Could not resolve host). Trình duyệt IAB đọc được study. Curl ngoài sandbox được duyệt tải hai URL thành công. GitHub REST/archive ngoài sandbox được duyệt. Không có nguồn bắt buộc nào bị bịa nội dung khi chưa tải được. Không bypass auth/access control.

Network study: DOM render đúng 31 bài và console không có warn/error ở lần đọc. HTML nhúng dữ liệu và ứng dụng inline, không có `fetch(` trong phần runtime nếu kiểm tra xác nhận ở phụ lục 06; không tuyên bố đã có HAR đầy đủ hoặc quan sát mọi request mạng. PDF browser AX trống; đọc bằng file tải và Poppler thay thế.

## PR: đã merge khác với closed

| PR | Trạng thái | merged_at UTC | Ý nghĩa |
|---|---|---|---|
| [#31](https://github.com/AtelierMizumi/TravelAI/pull/31) | closed | 2026-10-02T19:39:25Z | feat(profile): implement user profile view, security settings and client architecture (#5) |
| [#33](https://github.com/AtelierMizumi/TravelAI/pull/33) | closed | 2026-10-13T14:31:18Z | feat(places): implement location discovery catalog, filters and detail view (#9) |
| [#34](https://github.com/AtelierMizumi/TravelAI/pull/34) | closed | 2026-10-16T22:27:53Z | feat(ai): implement landmark recognition results view and smart recommendations (#8) |
| [#43](https://github.com/AtelierMizumi/TravelAI/pull/43) | closed | 2026-11-09T14:10:41Z | feat(client): implement my bookings portal and cancel flow (#13) |
| [#45](https://github.com/AtelierMizumi/TravelAI/pull/45) | closed | KHÔNG MERGE | feat(client): implement social travel feed with like and comment (#15) |
| [#52](https://github.com/AtelierMizumi/TravelAI/pull/52) | closed | KHÔNG MERGE | feat(admin): implement admin analytics dashboard and metrics (#17) |
| [#53](https://github.com/AtelierMizumi/TravelAI/pull/53) | closed | KHÔNG MERGE | feat(admin): implement content moderation and system configuration (#22) |
| [#54](https://github.com/AtelierMizumi/TravelAI/pull/54) | closed | 2026-11-09T14:11:35Z | feat(admin): implement partner services management for tours and hotels (#19) |
| [#55](https://github.com/AtelierMizumi/TravelAI/pull/55) | closed | 2026-11-09T17:44:45Z | feat(v2): harden community, admin analytics and system settings (#48) |
| [#56](https://github.com/AtelierMizumi/TravelAI/pull/56) | closed | KHÔNG MERGE | fix(security): require JWT_SECRET and drop public default key (#24) |
| [#57](https://github.com/AtelierMizumi/TravelAI/pull/57) | closed | 2026-11-15T11:34:13Z | feat(v2): unified main, one product with the best of all three engineers (#48) |
| [#62](https://github.com/AtelierMizumi/TravelAI/pull/62) | closed | 2026-11-15T16:11:54Z | fix(app): shrink large photos on web without canvas pixel read-back (#8) |
| [#63](https://github.com/AtelierMizumi/TravelAI/pull/63) | closed | 2026-11-15T17:21:35Z | fix(ai): resolve Google web candidates against the landmark catalog (#8) |
| [#64](https://github.com/AtelierMizumi/TravelAI/pull/64) | closed | 2026-11-15T17:32:58Z | feat(auth): send password-reset mail through Resend SMTP (#8) |
| [#65](https://github.com/AtelierMizumi/TravelAI/pull/65) | closed | 2026-11-15T18:03:55Z | fix(devops): safe way to apply .env changes in production (#8) |
| [#66](https://github.com/AtelierMizumi/TravelAI/pull/66) | closed | 2026-11-15T18:28:57Z | feat(ai): configurable Gemini model and documented key for the assistant (#8) |
| [#67](https://github.com/AtelierMizumi/TravelAI/pull/67) | closed | 2026-11-15T19:04:59Z | feat(admin): sync active/inactive services between admin and user (1/3) (#8) |
| [#68](https://github.com/AtelierMizumi/TravelAI/pull/68) | closed | 2026-11-15T19:09:13Z | feat(admin): dashboard and responsive layout (2a/3, stacked on #67) (#8) |
| [#69](https://github.com/AtelierMizumi/TravelAI/pull/69) | closed | 2026-11-15T19:13:49Z | feat(admin): catalog list, filters, photos, toggle (2b/3, stacked on #68) (#8) |
| [#70](https://github.com/AtelierMizumi/TravelAI/pull/70) | closed | 2026-11-15T19:17:38Z | feat(admin): bookings by service with filters (2c/3, stacked on #69) (#8) |
| [#71](https://github.com/AtelierMizumi/TravelAI/pull/71) | closed | 2026-11-15T19:21:24Z | feat(admin): settings and browser check (2d/3, stacked on #70) (#8) |

PR #45/#52/#53 closed nhưng `merged_at=null`: không được gọi đã merge. Một phần v2 được thay thế/hardening qua #55/#57; không suy ra commit cũ đã merge chỉ vì có chức năng tương tự. Issue #72 vẫn open, quy định không merge main trước demo 23/11.

## Kiểm thử mới trong audit

`node --experimental-strip-types --test --experimental-test-isolation=none tests/*.test.mjs` tại `L/apps/mobile`: **30 tests PASS, 0 fail, 0 skipped**, Node v26.12.1. Các test dùng mock/synthetic; không chứng minh UI/native/backend/production. Có cảnh báo MODULE_TYPELESS_PACKAGE_JSON. Không chạy lint/build để tránh cache/artifact trong repo chỉ đọc; không chạy backend/AI/E2E hoặc deploy. Không thay đổi source.

## Inventory file an toàn

Chỉ liệt kê code/spec/docs/config triển khai không chứa secret. Không mở `.env`, service-account JSON, credential store hoặc DB production.

### L

- `L:apps/mobile/src/app/(tabs)/_layout.tsx`
- `L:apps/mobile/src/app/(tabs)/detection.tsx`
- `L:apps/mobile/src/app/(tabs)/explore.tsx`
- `L:apps/mobile/src/app/(tabs)/feed.tsx`
- `L:apps/mobile/src/app/(tabs)/index.tsx`
- `L:apps/mobile/src/app/(tabs)/profile.tsx`
- `L:apps/mobile/src/app/_layout.tsx`
- `L:apps/mobile/src/app/admin.tsx`
- `L:apps/mobile/src/app/ai-chat.tsx`
- `L:apps/mobile/src/app/ai-detection.tsx`
- `L:apps/mobile/src/app/booking/hotels/[id].tsx`
- `L:apps/mobile/src/app/booking/hotels/index.tsx`
- `L:apps/mobile/src/app/booking/payment.tsx`
- `L:apps/mobile/src/app/booking/tours/[id].tsx`
- `L:apps/mobile/src/app/booking/tours/index.tsx`
- `L:apps/mobile/src/app/bookings/[id]/index.tsx`
- `L:apps/mobile/src/app/bookings/[id]/reschedule.tsx`
- `L:apps/mobile/src/app/destination/[id].tsx`
- `L:apps/mobile/src/app/login.tsx`
- `L:apps/mobile/src/app/messages.tsx`
- `L:apps/mobile/src/app/notifications.tsx`
- `L:apps/mobile/src/app/people/[id].tsx`
- `L:apps/mobile/src/app/policy.tsx`
- `L:apps/mobile/src/app/settings.tsx`
- `L:apps/mobile/src/components/admin/bank.tsx`
- `L:apps/mobile/src/components/admin/bookings.tsx`
- `L:apps/mobile/src/components/admin/catalog.tsx`
- `L:apps/mobile/src/components/admin/list-ui.tsx`
- `L:apps/mobile/src/components/admin/moderation.tsx`
- `L:apps/mobile/src/components/admin/policies.tsx`
- `L:apps/mobile/src/components/admin/settings.tsx`
- `L:apps/mobile/src/components/admin/users.tsx`
- `L:apps/mobile/src/components/bank-panel.tsx`
- `L:apps/mobile/src/components/booking-form.tsx`
- `L:apps/mobile/src/components/capture-photo.tsx`
- `L:apps/mobile/src/components/catalog-detail.tsx`
- `L:apps/mobile/src/components/catalog-photo.tsx`
- `L:apps/mobile/src/components/catalog.tsx`
- `L:apps/mobile/src/components/date-field.tsx`
- `L:apps/mobile/src/components/depth-stage.tsx`
- `L:apps/mobile/src/components/depth-surface.tsx`
- `L:apps/mobile/src/components/destination-deck.tsx`
- `L:apps/mobile/src/components/footer.tsx`
- `L:apps/mobile/src/components/hover-feedback.tsx`
- `L:apps/mobile/src/components/hover-feedback.web.tsx`
- `L:apps/mobile/src/components/hydration-safe-icon.tsx`
- `L:apps/mobile/src/components/hydration-safe-icon.web.tsx`
- `L:apps/mobile/src/components/image-credit.tsx`
- `L:apps/mobile/src/components/landmark-poc/runtime.ts`
- `L:apps/mobile/src/components/landmark-poc.tsx`
- `L:apps/mobile/src/components/landmark-poc.web.tsx`
- `L:apps/mobile/src/components/live-scan.tsx`
- `L:apps/mobile/src/components/maps-link.tsx`
- `L:apps/mobile/src/components/morph-renderer.tsx`
- `L:apps/mobile/src/components/morph-renderer.web.tsx`
- `L:apps/mobile/src/components/motion-entry.tsx`
- `L:apps/mobile/src/components/motion-entry.types.ts`
- `L:apps/mobile/src/components/motion-entry.web.tsx`
- `L:apps/mobile/src/components/motion-icon.tsx`
- `L:apps/mobile/src/components/motion-scroll.tsx`
- `L:apps/mobile/src/components/motion-scroll.web.tsx`
- `L:apps/mobile/src/components/payment-result.tsx`
- `L:apps/mobile/src/components/pin-ui/index.tsx`
- `L:apps/mobile/src/components/ratings.tsx`
- `L:apps/mobile/src/components/support.tsx`
- `L:apps/mobile/src/components/tab-icon.tsx`
- `L:apps/mobile/src/components/ui.tsx`
- `L:apps/mobile/src/components/voice.tsx`
- `L:apps/mobile/src/context/auth.tsx`
- `L:apps/mobile/src/hooks/use-compact-navigation.ts`
- `L:apps/mobile/src/hooks/use-hydrated.ts`
- `L:apps/mobile/src/hooks/use-motion-visibility.web.ts`
- `L:apps/mobile/src/hooks/use-realtime.ts`
- `L:apps/mobile/src/hooks/use-resource.ts`
- `L:apps/mobile/src/navigation/tabs.ts`
- `L:apps/mobile/src/screens/recognition.tsx`
- `L:apps/mobile/src/services/api.ts`
- `L:apps/mobile/src/services/attempt.ts`
- `L:apps/mobile/src/services/backend-url.ts`
- `L:apps/mobile/src/services/booking-history.ts`
- `L:apps/mobile/src/services/calendar.ts`
- `L:apps/mobile/src/services/catalog-media.ts`
- `L:apps/mobile/src/services/depth-motion.ts`
- `L:apps/mobile/src/services/heart-reaction.ts`
- `L:apps/mobile/src/services/landmark-media.ts`
- `L:apps/mobile/src/services/motion-icons.ts`
- `L:apps/mobile/src/services/place-search.ts`
- `L:apps/mobile/src/services/provinces.ts`
- `L:apps/mobile/src/services/recognition.ts`
- `L:apps/mobile/src/services/section-motion.ts`
- `L:apps/mobile/src/services/transport.ts`
- `L:apps/mobile/src/services/types.ts`
- `L:backend/src/main/java/TestController.java`
- `L:backend/src/main/java/com/travelai/backend/BackendApplication.java`
- `L:backend/src/main/java/com/travelai/backend/booking/BankAccount.java`
- `L:backend/src/main/java/com/travelai/backend/booking/BankCard.java`
- `L:backend/src/main/java/com/travelai/backend/booking/BankDataCipher.java`
- `L:backend/src/main/java/com/travelai/backend/booking/BankTransaction.java`
- `L:backend/src/main/java/com/travelai/backend/booking/BookingContracts.java`
- `L:backend/src/main/java/com/travelai/backend/booking/BookingController.java`
- `L:backend/src/main/java/com/travelai/backend/booking/BookingOffering.java`
- `L:backend/src/main/java/com/travelai/backend/booking/BookingOperation.java`
- `L:backend/src/main/java/com/travelai/backend/booking/BookingPolicies.java`
- `L:backend/src/main/java/com/travelai/backend/booking/BookingReview.java`
- `L:backend/src/main/java/com/travelai/backend/booking/BookingService.java`
- `L:backend/src/main/java/com/travelai/backend/booking/HolidayCalendar.java`
- `L:backend/src/main/java/com/travelai/backend/booking/InventoryAllocation.java`
- `L:backend/src/main/java/com/travelai/backend/booking/PaymentAttempt.java`
- `L:backend/src/main/java/com/travelai/backend/booking/RatingController.java`
- `L:backend/src/main/java/com/travelai/backend/booking/Reservation.java`
- `L:backend/src/main/java/com/travelai/backend/booking/ReservationHistory.java`
- `L:backend/src/main/java/com/travelai/backend/booking/ServiceRating.java`
- `L:backend/src/main/java/com/travelai/backend/booking/TransactionBarrier.java`
- `L:backend/src/main/java/com/travelai/backend/catalog/LandmarkCatalog.java`
- `L:backend/src/main/java/com/travelai/backend/catalog/SceneValidation.java`
- `L:backend/src/main/java/com/travelai/backend/config/CorsConfig.java`
- `L:backend/src/main/java/com/travelai/backend/config/FeedEventsConfig.java`
- `L:backend/src/main/java/com/travelai/backend/config/WebSocketConfig.java`
- `L:backend/src/main/java/com/travelai/backend/controller/AdminController.java`
- `L:backend/src/main/java/com/travelai/backend/controller/AiController.java`
- `L:backend/src/main/java/com/travelai/backend/controller/AuthController.java`
- `L:backend/src/main/java/com/travelai/backend/controller/ChatController.java`
- `L:backend/src/main/java/com/travelai/backend/controller/ChatWebSocketController.java`
- `L:backend/src/main/java/com/travelai/backend/controller/FollowController.java`
- `L:backend/src/main/java/com/travelai/backend/controller/HotelBookingController.java`
- `L:backend/src/main/java/com/travelai/backend/controller/HotelController.java`
- `L:backend/src/main/java/com/travelai/backend/controller/NotificationController.java`
- `L:backend/src/main/java/com/travelai/backend/controller/PeopleController.java`
- `L:backend/src/main/java/com/travelai/backend/controller/PlaceController.java`
- `L:backend/src/main/java/com/travelai/backend/controller/PostController.java`
- `L:backend/src/main/java/com/travelai/backend/controller/SystemSettingsController.java`
- `L:backend/src/main/java/com/travelai/backend/controller/TourBookingController.java`
- `L:backend/src/main/java/com/travelai/backend/controller/TourController.java`
- `L:backend/src/main/java/com/travelai/backend/controller/UserController.java`
- `L:backend/src/main/java/com/travelai/backend/dto/ChatMessageRequest.java`
- `L:backend/src/main/java/com/travelai/backend/entity/ChatMessage.java`
- `L:backend/src/main/java/com/travelai/backend/entity/Comment.java`
- `L:backend/src/main/java/com/travelai/backend/entity/Follow.java`
- `L:backend/src/main/java/com/travelai/backend/entity/Hotel.java`
- `L:backend/src/main/java/com/travelai/backend/entity/HotelBooking.java`
- `L:backend/src/main/java/com/travelai/backend/entity/ImmersiveScene.java`
- `L:backend/src/main/java/com/travelai/backend/entity/Notification.java`
- `L:backend/src/main/java/com/travelai/backend/entity/Place.java`
- `L:backend/src/main/java/com/travelai/backend/entity/Post.java`
- `L:backend/src/main/java/com/travelai/backend/entity/PostLike.java`
- `L:backend/src/main/java/com/travelai/backend/entity/Share.java`
- `L:backend/src/main/java/com/travelai/backend/entity/SystemSettings.java`
- `L:backend/src/main/java/com/travelai/backend/entity/Tour.java`
- `L:backend/src/main/java/com/travelai/backend/entity/TourBooking.java`
- `L:backend/src/main/java/com/travelai/backend/entity/User.java`
- `L:backend/src/main/java/com/travelai/backend/repository/ChatMessageRepository.java`
- `L:backend/src/main/java/com/travelai/backend/repository/CommentRepository.java`
- `L:backend/src/main/java/com/travelai/backend/repository/FollowRepository.java`
- `L:backend/src/main/java/com/travelai/backend/repository/HotelBookingRepository.java`
- `L:backend/src/main/java/com/travelai/backend/repository/HotelRepository.java`
- `L:backend/src/main/java/com/travelai/backend/repository/NotificationRepository.java`
- `L:backend/src/main/java/com/travelai/backend/repository/PlaceRepository.java`
- `L:backend/src/main/java/com/travelai/backend/repository/PostLikeRepository.java`
- `L:backend/src/main/java/com/travelai/backend/repository/PostRepository.java`
- `L:backend/src/main/java/com/travelai/backend/repository/ShareRepository.java`
- `L:backend/src/main/java/com/travelai/backend/repository/SystemSettingsRepository.java`
- `L:backend/src/main/java/com/travelai/backend/repository/TourBookingRepository.java`
- `L:backend/src/main/java/com/travelai/backend/repository/TourRepository.java`
- `L:backend/src/main/java/com/travelai/backend/repository/UserRepository.java`
- `L:backend/src/main/java/com/travelai/backend/security/ApiErrors.java`
- `L:backend/src/main/java/com/travelai/backend/security/ApiSecurity.java`
- `L:backend/src/main/java/com/travelai/backend/security/AuthSession.java`
- `L:backend/src/main/java/com/travelai/backend/security/MessageCryptography.java`
- `L:backend/src/main/java/com/travelai/backend/security/MessageEncryption.java`
- `L:backend/src/main/java/com/travelai/backend/security/PasswordHashes.java`
- `L:backend/src/main/java/com/travelai/backend/security/PasswordResetRequest.java`
- `L:backend/src/main/java/com/travelai/backend/security/PasswordResetService.java`
- `L:backend/src/main/java/com/travelai/backend/security/ResetEmail.java`
- `L:backend/src/main/java/com/travelai/backend/security/SessionService.java`
- `L:backend/src/main/java/com/travelai/backend/security/SmtpResetEmail.java`
- `L:backend/src/main/java/com/travelai/backend/security/SocketSecurity.java`
- `L:backend/src/main/java/com/travelai/backend/security/VoiceFormat.java`
- `L:backend/src/main/java/com/travelai/backend/service/ChatDeliveryService.java`
- `L:backend/src/main/java/com/travelai/backend/service/NotificationPublisher.java`
- `L:backend/src/main/java/com/travelai/backend/service/ReminderService.java`
- `L:backend/src/test/java/com/travelai/backend/BackendApplicationTests.java`
- `L:backend/src/test/java/com/travelai/backend/booking/BankDataCipherTest.java`
- `L:backend/src/test/java/com/travelai/backend/booking/BookingCancellationAuditTest.java`
- `L:backend/src/test/java/com/travelai/backend/booking/BookingPoliciesTest.java`
- `L:backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java`
- `L:backend/src/test/java/com/travelai/backend/catalog/ImmersiveScenesTest.java`
- `L:backend/src/test/java/com/travelai/backend/catalog/LandmarkCatalogTest.java`
- `L:backend/src/test/java/com/travelai/backend/catalog/SceneValidationTest.java`
- `L:backend/src/test/java/com/travelai/backend/security/AiControllerTest.java`
- `L:backend/src/test/java/com/travelai/backend/security/MessageCryptographyTest.java`
- `L:backend/src/test/java/com/travelai/backend/security/NotificationPublisherTest.java`
- `L:backend/src/test/java/com/travelai/backend/security/PasswordHashesTest.java`
- `L:backend/src/test/java/com/travelai/backend/security/PasswordResetIntegrationTest.java`
- `L:backend/src/test/java/com/travelai/backend/security/SocketSecurityTest.java`
- `L:ai-service/ai/landmark_model.py`
- `L:ai-service/ai/main.py`
- `L:ai-service/tests/test_detection_api.py`
- `L:specs/001-travelai-cross-platform/README.md`
- `L:specs/001-travelai-cross-platform/checklists/requirements.md`
- `L:specs/001-travelai-cross-platform/contracts/booking-api.md`
- `L:specs/001-travelai-cross-platform/contracts/storage.md`
- `L:specs/001-travelai-cross-platform/data-model.md`
- `L:specs/001-travelai-cross-platform/plan.md`
- `L:specs/001-travelai-cross-platform/quickstart.md`
- `L:specs/001-travelai-cross-platform/research.md`
- `L:specs/001-travelai-cross-platform/spec.md`
- `L:specs/001-travelai-cross-platform/tasks.md`
- `L:specs/002-cinematic-3d/README.md`
- `L:specs/002-cinematic-3d/audit.md`
- `L:specs/002-cinematic-3d/checklists/requirements.md`
- `L:specs/002-cinematic-3d/checklists/ux-quality.md`
- `L:specs/002-cinematic-3d/contracts/navigation.md`
- `L:specs/002-cinematic-3d/contracts/storage.md`
- `L:specs/002-cinematic-3d/contracts/ui-interactions.md`
- `L:specs/002-cinematic-3d/data-model.md`
- `L:specs/002-cinematic-3d/plan.md`
- `L:specs/002-cinematic-3d/quickstart.md`
- `L:specs/002-cinematic-3d/research.md`
- `L:specs/002-cinematic-3d/review-package.md`
- `L:specs/002-cinematic-3d/spec.md`
- `L:specs/002-cinematic-3d/tasks.md`
- `L:specs/002-cinematic-3d/ux-review.md`
- `L:specs/README.md`
- `L:.specify/memory/constitution.md`
- `L:.specify/scripts/bash/check-prerequisites.sh`
- `L:.specify/scripts/bash/common.sh`
- `L:.specify/scripts/bash/create-new-feature.sh`
- `L:.specify/scripts/bash/resolve-template.sh`
- `L:.specify/scripts/bash/setup-plan.sh`
- `L:.specify/scripts/bash/setup-tasks.sh`
- `L:.specify/templates/checklist-template.md`
- `L:.specify/templates/constitution-template.md`
- `L:.specify/templates/plan-template.md`
- `L:.specify/templates/spec-template.md`
- `L:.specify/templates/tasks-template.md`
- `L:.specify/workflows/speckit/workflow.yml`
- `L:.agents/roles/ba.md`
- `L:.agents/roles/dev.md`
- `L:.agents/roles/qc.md`
- `L:.agents/skills/speckit-analyze/SKILL.md`
- `L:.agents/skills/speckit-analyze/references/workflow.en.md`
- `L:.agents/skills/speckit-checklist/SKILL.md`
- `L:.agents/skills/speckit-checklist/references/workflow.en.md`
- `L:.agents/skills/speckit-clarify/SKILL.md`
- `L:.agents/skills/speckit-clarify/references/workflow.en.md`
- `L:.agents/skills/speckit-constitution/SKILL.md`
- `L:.agents/skills/speckit-constitution/references/workflow.en.md`
- `L:.agents/skills/speckit-converge/SKILL.md`
- `L:.agents/skills/speckit-converge/references/workflow.en.md`
- `L:.agents/skills/speckit-implement/SKILL.md`
- `L:.agents/skills/speckit-implement/references/workflow.en.md`
- `L:.agents/skills/speckit-plan/SKILL.md`
- `L:.agents/skills/speckit-plan/references/workflow.en.md`
- `L:.agents/skills/speckit-specify/SKILL.md`
- `L:.agents/skills/speckit-specify/references/workflow.en.md`
- `L:.agents/skills/speckit-tasks/SKILL.md`
- `L:.agents/skills/speckit-tasks/references/workflow.en.md`
- `L:.agents/skills/speckit-taskstoissues/SKILL.md`
- `L:.agents/skills/speckit-taskstoissues/references/workflow.en.md`
### T

- `T:.github/workflows/ci.yml`
- `T:docs/DE_XUAT_TASK_DA_NEN_TANG_BAO_CAO.md`
- `T:docs/WBS_SO_SANH_VA_DE_XUAT.md`
- `T:docs/architecture/api_contract.md`
- `T:docs/architecture/system_architecture.md`
- `T:docs/deploy/RUNBOOK.md`
- `T:docs/integration/ngoc-2.0-test-report.md`
- `T:docs/ngoc-2.0/HUONG_DAN_CHAY.md`
- `T:docs/ngoc-2.0/README.md`
- `T:docs/ngoc-2.0/database-hien-tai.md`
- `T:docs/ngoc-2.0/kiem-thu-anh-ai-2026-11-08.md`
- `T:docs/ngoc-2.0/local-setup.md`
- `T:docs/specs/requirements_spec.md`
- `T:docs/superpowers/plans/2026-11-09-demo-seed.md`
- `T:docs/superpowers/plans/2026-11-09-public-deploy.md`
- `T:docs/superpowers/plans/2026-11-09-v2-community-admin-settings.md`
- `T:docs/superpowers/plans/2026-11-15-unified-main.md`
- `T:docs/superpowers/specs/2026-11-09-public-deploy-design.md`
- `T:docs/superpowers/specs/2026-11-09-v2-community-admin-settings-design.md`
- `T:docs/superpowers/specs/2026-11-15-unified-main-design.md`
- `T:docs/tich-hop-ai-dia-danh.md`

## Kiểm tra bảo toàn cuối audit

Đối chiếu SHA-256 nội dung toàn bộ file tracked (kể cả marker file đã xóa) và HEAD của cả bốn checkout chính với snapshot trước khi tạo báo cáo: **không đổi**. Các file mới duy nhất trong repo đích do audit tạo là 11 Markdown ở `docs/presentation-prep/`. Đếm xác nhận: 48 mục PDF, 31 bài study, 30 FR rows, 42 câu hỏi. Không sửa index hay thay branch.

API GitHub hiện trả **29 PR merged**, **31 issue non-PR closed**, khớp hai số trên slide p8. Chưa kiểm đủ toàn lịch sử commit để xác nhận con số 134 non-merge, chưa đọc quyền Project board. Trong 35 PR có 6 closed/unmerged; không đánh đồng toàn bộ closed với merged.

Độ sâu audit: đã kiểm các module/luồng được yêu cầu và sample code/test/docs liên quan, inventory đầy đủ file trong các vùng nêu trên; không tuyên bố đã review ngữ nghĩa từng dòng của mọi file hay mọi bản sao bàn giao. Bản duplicate/legacy không được chọn làm source authoritative. Các giới hạn runtime/PR review/full WBS được giữ UNKNOWN; đây không phải chứng nhận nghiệm thu toàn sản phẩm.
