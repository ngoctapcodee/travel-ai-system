# Danh Sách Nhiệm Vụ — TravelAI 2.0 (Tasks)

Ngày cập nhật: 2026-11-22 | Người dùng đã phê duyệt đề xuất triển khai 6 bước cụ thể. Hai mục checklist bàn giao đã biết vẫn mở cho đến khi có bằng chứng thực tế. Mỗi nhiệm vụ đều nêu rõ yêu cầu, các phụ thuộc, file cụ thể và điều kiện hoàn thành (DoD). Quy tắc: Kiểm thử luôn đi trước hành vi (Test-First).

---

## Giai Đoạn 1 — Chuẩn Bị Baseline & Công Cụ (Setup)

- [x] **T001**: Ghi nhận đường cơ sở đã rà soát, sự ủy quyền của người dùng và phân tích tuân thủ hiến chương chéo tài liệu trong `specs/001-travelai-cross-platform/plan.md` và `research.md`. Ánh xạ: FR-018/019. Phụ thuộc: Không. Hoàn thành khi toàn bộ hợp đồng thiết kế sẵn sàng và độ phủ FR ổn định được xác minh.
- [x] **T002**: Tái lập lỗi ref của mobile với `apps/mobile/src/components/app-tabs.web.tsx` và ghi lại bằng chứng typecheck thất bại. Ánh xạ: FR-017/019. Phụ thuộc: T001. Hoàn thành khi câu lệnh lỗi và sự không khớp kiểu chính xác được ghi lại.
- [x] **T003 [US8]**: Sửa lỗi định kiểu ref phần tử native trong `apps/mobile/src/components/app-tabs.web.tsx` và thêm script typecheck vào `apps/mobile/package.json`. Ánh xạ: FR-017. Phụ thuộc: T002. Hoàn thành khi typecheck vượt qua mà không làm mất ref hoặc sử dụng ép kiểu không an toàn.
- [x] **T004 [US8]**: Cài đặt các thư viện lint tương thích với Expo và cấu hình `apps/mobile/eslint.config.js` cùng `package.json`. Ánh xạ: FR-017/019. Phụ thuộc: T003. Hoàn thành khi cả lint và typecheck cục bộ đều PASS.
- [x] **T005**: Tạo cấu hình kiểm thử PostgreSQL cô lập và các bài test domain/API đỏ (red tests) trong `scripts/test-backend.sh` và `backend/src/test/java/com/travelai/backend/booking/`. Ánh xạ: FR-019/020–030. Phụ thuộc: T004. Hoàn thành khi các bài test giả lập xác định chạy trên cấu hình cô lập và thất bại đúng như dự kiến đối với hành vi chưa triển khai.

---

## Giai Đoạn 2 — Nền Tảng Dữ Liệu & Chính Sách (Foundations)

- [ ] **T006**: Bổ sung schema và migration mở rộng cho ngân hàng/đặt chỗ/phiên đăng nhập trong `backend/src/main/java/com/travelai/backend/booking/` và `backend/src/main/resources/db/`. Ánh xạ: FR-018/020/023. Phụ thuộc: T005. Hoàn thành khi lưu trữ cô lập hoạt động và các bản ghi cũ tiếp tục đọc được bình thường.
- [x] **T007**: Triển khai các hàm chính sách thuần túy về `Clock`/VND/hạn chót/ngày lễ trong `backend/src/main/java/com/travelai/backend/booking/BookingPolicies.java`. Ánh xạ: FR-020/021/024–030. Phụ thuộc: T005. Hoàn thành khi các bài test đơn vị về làm tròn, hết hạn và hạn chót kép (dual-cutoff) đều PASS.

---

## Giai Đoạn 3 — US1: Tài Khoản & Thao Tác Được Bảo Vệ (Accounts & Auth)

- [ ] **T008 [US1]**: Viết các bài test đỏ về phiên/mật khẩu/quyền sở hữu trong `backend/src/test/java/com/travelai/backend/security/`. Ánh xạ: FR-001/002/013. Phụ thuộc: T006. Hoàn thành khi các ca kiểm thử về truy cập trái phép, giả mạo vai trò, hết hạn và thu hồi phiên có thể thực thi được.
- [ ] **T009 [US1]**: Triển khai băm mật khẩu, phiên mờ (opaque sessions) và thực thi quyền sở hữu/vai trò trong `backend/src/main/java/com/travelai/backend/security/` và `controller/AuthController.java`. Ánh xạ: FR-001/002/013. Phụ thuộc: T008. Hoàn thành khi các bài test hết hạn 7 ngày / 24 giờ, thu hồi khi logout / đổi mật khẩu / khóa tài khoản và DTO người dùng an toàn đều PASS.
- [ ] **T010 [US1]**: Tích hợp phiên máy chủ vào `apps/mobile/src/context/auth.tsx` và các tầng vận chuyển API. Ánh xạ: FR-001/002/013. Phụ thuộc: T009. Hoàn thành khi client gửi token và từ chối các danh tính cũ trong khi vẫn giữ nguyên các phương thức đã xuất.

---

## Giai Đoạn 4 — US2: Danh Mục & Chính Sách Tồn Chỗ (Catalog & Inventory)

- [ ] **T011 [US2]**: Viết các bài test đỏ về tồn kho dịch vụ/lịch lễ/phòng vật lý trong `backend/src/test/java/com/travelai/backend/booking/OfferingTests.java`. Ánh xạ: FR-003/004/015/023. Phụ thuộc: T006/T007/T009. Hoàn thành khi bao phủ đủ điều kiện mở bán 4 chính sách, sức chứa phòng, khoảng thời gian ngày và fixture năm đã duyệt.
- [ ] **T012 [US2]**: Triển khai cấu hình dịch vụ/lịch lễ được bảo vệ và kiểm tra tình trạng còn chỗ chính xác trong `backend/src/main/java/com/travelai/backend/booking/`. Ánh xạ: FR-003/004/015/023/028. Phụ thuộc: T011. Hoàn thành khi bản nháp/cấu hình không hợp lệ bị từ chối, sức chứa tính theo từng chuyến đi và đêm phòng vật lý không bị bán vượt (oversell).

---

## Giai Đoạn 5 — US4: Đặt Chỗ & Ngân Hàng Mô Phỏng (Booking & Synthetic Bank)

- [ ] **T013 [US4]**: Viết các bài test đỏ về trừ tiền giao dịch/giữ chỗ/thử lại/đồng thời trong `backend/src/test/java/com/travelai/backend/booking/BookingTransactionsTest.java`. Ánh xạ: FR-008/009/020–026. Phụ thuộc: T005/T009/T012. Hoàn thành khi các ca kiểm thử số tiền gốc, thẻ ACTIVE mô phỏng, số dư, đơn vị cuối cùng, hết hạn và rollback đều chạy được.
- [ ] **T014 [US4]**: Triển khai cấp phát tài khoản/thẻ mô phỏng, sổ cái và tính idempotent của thao tác trong `backend/src/main/java/com/travelai/backend/booking/`. Ánh xạ: FR-020/021/022. Phụ thuộc: T013. Hoàn thành khi các bài test về tài khoản nguồn, không thấu chi và không trừ tiền trùng lặp đều PASS.
- [ ] **T015 [US4]**: Triển khai bản chụp review, giữ chỗ có thời hạn và xác nhận nguyên tử trong `backend/src/main/java/com/travelai/backend/booking/`. Ánh xạ: FR-008/009/023–026. Phụ thuộc: T014. Hoàn thành khi việc xác nhận đặt chỗ đòi hỏi xác nhận digest rõ ràng, một lần trừ tiền và phân bổ tồn kho, thanh toán thất bại chỉ giữ lượt giữ chỗ đã cấp ban đầu.
- [ ] **T016 [US4]**: Viết các bài test đỏ về đổi lịch/hủy chỗ/vắng mặt trong `backend/src/test/java/com/travelai/backend/booking/BookingLifecycleTest.java`. Ánh xạ: FR-025/027–030. Phụ thuộc: T015. Hoàn thành khi bao phủ đủ các thành phần ngày lễ, phí trên số tiền gốc, chính sách kép, hoàn tiền gộp và tranh chấp tồn kho khi sửa lỗi.
- [ ] **T017 [US4]**: Triển khai đổi lịch nguyên tử và lịch sử bất biến đầy đủ trong `backend/src/main/java/com/travelai/backend/booking/`. Ánh xạ: FR-028/029/030. Phụ thuộc: T016. Hoàn thành khi toàn bộ bài test về giá/ngày lễ/xác thực lại lịch/lựa chọn/lịch sử đều PASS và đặt chỗ gốc được bảo toàn trước mọi lỗi phát sinh.
- [ ] **T018 [US4]**: Triển khai hoàn tiền 65%/100%, quản trị viên ghi nhận no-show và sửa lỗi có bảo vệ trong `backend/src/main/java/com/travelai/backend/booking/`. Ánh xạ: FR-025/027. Phụ thuộc: T016/T017. Hoàn thành khi các bài test đồng thời về làm tròn/tài khoản nguồn/hoàn tiền/sửa lỗi đều PASS.
- [ ] **T019 [US4]**: Chuyển đổi các mutation đặt chỗ cũ trong `backend/src/main/java/com/travelai/backend/controller/TourBookingController.java` và `HotelBookingController.java`. Ánh xạ: FR-008/009/018. Phụ thuộc: T018. Hoàn thành khi các phê duyệt/cập nhật/xóa cũ không an toàn không thể bỏ qua quy tắc thanh toán và hoàn tiền chuẩn, trong khi các bản ghi/phản hồi đọc hiện có vẫn sử dụng được.
- [ ] **T020 [US4]**: Viết các bài test client có kiểm soát về review/thanh toán/lịch sử trong `apps/mobile/tests/attempt.test.mjs` và `transport.test.mjs`. Ánh xạ: FR-008/009/026–030. Phụ thuộc: T015/T017/T018. Hoàn thành khi bao phủ phản hồi có thẩm quyền, công khai thông tin, thử lại và lỗi.
- [ ] **T021 [US4]**: Thay thế việc thanh lý bằng timer sang giao diện review/thanh toán mô phỏng trong `apps/mobile/src/app/booking/payment.tsx` và các adapter chi tiết/điều hướng. Ánh xạ: FR-008/009/020–026. Phụ thuộc: T019/T020. Hoàn thành khi chỉ thành công có thẩm quyền mới hiển thị `CONFIRMED` và toàn bộ thành phần số tiền/lựa chọn được review rõ ràng.
- [ ] **T022 [US4]**: Tích hợp luồng đổi lịch/hủy/lịch sử vào `apps/mobile/src/app/profile.tsx`, `src/app/bookings/` và các booking adapter dùng chung. Ánh xạ: FR-027–030. Phụ thuộc: T021. Hoàn thành khi tồn kho cũ được bảo vệ, xác thực lại lịch mới nhất yêu cầu xác nhận và hoàn tiền gộp/lịch sử hiển thị SIMULATED VND.

---

## Giai Đoạn 6 — US7: Quản Trị Hệ Thống (Administration)

- [ ] **T023 [US7]**: Viết các bài test hợp đồng phân quyền quản trị và vòng đời trong `backend/src/test/java/com/travelai/backend/booking/AdminBookingTest.java`. Ánh xạ: FR-015/016/025/027. Phụ thuộc: T018. Hoàn thành khi khách/người gọi ẩn danh bị từ chối và bằng chứng tác nhân/lý do được xác nhận.
- [ ] **T024 [US7]**: Tích hợp quản lý chính sách dịch vụ/lịch lễ/ngân hàng và các hành động đặt chỗ/no-show/sửa lỗi vào `apps/mobile/src/components/admin/bookings.tsx` và `src/services/api.ts`. Ánh xạ: FR-015/016/020–030. Phụ thuộc: T023/T019. Hoàn thành khi mọi thao tác thay đổi đều dùng hợp đồng bảo vệ, hiển thị trạng thái mô phỏng và lưu vết kiểm toán/lịch sử.

---

## Giai Đoạn 7 — US8: Tương Đương Chức Năng Mobile (Mobile Parity)

- [ ] **T025 [US8]**: Viết các bài test xác thực API có xác thực và đặt chỗ mobile dùng chung trong `shared/` và `apps/mobile/src/services/`. Ánh xạ: FR-017/018/020–030. Phụ thuộc: T010/T020. Hoàn thành khi các hợp đồng dùng chung và hành vi lỗi/hết hạn chạy độc lập với UI native.
- [ ] **T026 [US8]**: Mở rộng `apps/mobile/src/app/` với các route tài khoản/danh mục/đặt chỗ/review/thanh toán/lịch sử/đổi lịch dựa trên các API dùng chung. Ánh xạ: FR-001–004/008/009/017/020–030. Phụ thuộc: T025/T021/T022. Hoàn thành khi hành trình fixture trên Web/Android/iOS đồng nhất và lint/typecheck đều PASS.

---

## Giai Đoạn 8 — US5: Bảng Tin Kiểm Duyệt (Moderated Feed)

- [ ] **T027 [US5]**: Viết các bài test kiểm duyệt/quyền sở hữu/đối tượng khán giả trong `backend/src/test/java/com/travelai/backend/community/`. Ánh xạ: FR-010/013/014. Phụ thuộc: T009. Hoàn thành khi các bài viết chờ duyệt/đã duyệt/đã sửa/đã xóa và tương tác trùng lặp được bao phủ đầy đủ.
- [ ] **T028 [US5]**: Bảo vệ các controller `Post`/`Follow` hiện có và tích hợp hành vi bảng tin/lưu giữ đã duyệt vào frontend và `apps/mobile/src/app/`. Ánh xạ: FR-010/013/014. Phụ thuộc: T027/T026. Hoàn thành khi các fixture kiểm duyệt và quyền sở hữu đa client đều PASS.

---

## Giai Đoạn 9 — US6: Tin Nhắn & Nhắc Lịch (Messages & Reminders)

- [ ] **T029 [US6]**: Viết các bài test đỏ về WebSocket người tham gia / thông báo / nhắc lịch trong `backend/src/test/java/com/travelai/backend/community/`. Ánh xạ: FR-011/012/013. Phụ thuộc: T009/T018. Hoàn thành khi từ chối người ngoài, kết nối lại, nhắc lịch 24h/1h và thay thế thông báo cũ được bao phủ.
- [ ] **T030 [US6]**: Bảo vệ các controller `Chat`/`WebSocket`/`Notification` và thay thế việc lập lịch nhắc trong `backend/src/main/java/com/travelai/backend/service/ReminderService.java`. Ánh xạ: FR-011/012/013. Phụ thuộc: T029. Hoàn thành khi gửi tin có xác thực, chống trùng lặp khi phát lại và nhắc nhở lịch trình đều PASS.
- [ ] **T031 [US6]**: Tích hợp tin nhắn/thông báo mobile và hết hạn phiên client vào `apps/mobile/src/app/` cùng các adapter frontend hiện có. Ánh xạ: FR-011/012/017. Phụ thuộc: T030/T026. Hoàn thành khi các fixture Web/Android/iOS và bài test quyền riêng tư đồng thuận.

---

## Giai Đoạn 10 — US3: Nhận Diện AI & Quyền Riêng Tư (Recognition & Privacy)

- [ ] **T032 [US3]**: Viết các bài test về sự đồng ý (consent) / đầu vào / không xác định / lỗi nhà cung cấp trong `ai-service/tests/` và các adapter nhận diện client. Ánh xạ: FR-005/006/014. Phụ thuộc: T009. Hoàn thành khi việc từ chối truyền dữ liệu và đầu vào cá nhân bị cấm tạo ra đúng 0 yêu cầu tới nhà cung cấp.
- [ ] **T033 [US3]**: Triển khai sự đồng ý rõ ràng, truy vết nguồn gốc (provenance) và suy luận địa danh có kiểm soát trong `ai-service/ai/main.py` và các route nhận diện web/mobile hiện có. Ánh xạ: FR-005/014. Phụ thuộc: T032. Hoàn thành khi các fixture nhà cung cấp/lỗi/sự đồng ý giả lập đều PASS.
- [ ] **T034 [US3]**: Tạo manifest dataset phi cá nhân có bản quyền, nguồn gốc huấn luyện/đánh giá Kaggle và artifact khôi phục mô hình trong `ai-service/evaluation/`. Ánh xạ: FR-006/007. Phụ thuộc: T032. Hoàn thành khi 5 lớp đối tượng văn hóa được chấp thuận và số lượng mẫu / quyền độc lập hiện diện với phạm vi truyền dữ liệu đã được duyệt.
- [ ] **T035 [US3]**: Tích hợp mô hình YOLO đã được phê duyệt và luồng camera trực tiếp native trong `ai-service/` và `apps/mobile/src/app/`. Ánh xạ: FR-006/007/017. Phụ thuộc: T034/T033/T026. Hoàn thành khi các bài test đánh giá và vòng đời cấp quyền đáp ứng các chỉ số chấp nhận trên cả hai thiết bị tham chiếu.

---

## Giai Đoạn 11 — Bằng Chứng Bàn Giao Toàn Diện (Delivery Evidence)

- [ ] **T036**: Viết các bài test xóa/khôi phục theo danh mục với Clock có kiểm soát và triển khai các job lưu giữ / ẩn danh dữ liệu trong `backend/src/main/java/com/travelai/backend/privacy/`. Ánh xạ: FR-014/016/030. Phụ thuộc: T018/T028/T030/T033. Hoàn thành khi các giới hạn 30/60 ngày và 12 tháng, phát lại khôi phục và xóa dựa trên nguồn đều PASS.
- [ ] **T037**: Chạy toàn bộ các bài test nghiệm thu quickstart, build, lint/typecheck và kiểm tra di chuyển/rollback mở rộng; ghi nhận kết quả trong `specs/001-travelai-cross-platform/quickstart.md`. Ánh xạ: FR-017/018/019. Phụ thuộc: T024/T026/T028/T031/T035/T036. Hoàn thành khi toàn bộ bộ test bắt buộc đều PASS trên mã nguồn đã rà soát.
- [ ] **T038**: Chạy bài test tải 50 người dùng / 10 phút đã chấp thuận và các đánh giá AI / thiết bị tham chiếu độc lập; ghi nhận bằng chứng trong `specs/001-travelai-cross-platform/validation.md`. Ánh xạ: FR-005/006/007/011/017/019. Phụ thuộc: T037. Hoàn thành khi toàn bộ các chỉ số chấp nhận, độ chính xác, FPS/độ trễ và các bất biến tài chính/tồn kho đều PASS.
- [ ] **T039**: Phân tích chéo toàn bộ độ bao phủ từ FR-001 đến FR-030 và các thay đổi cục bộ được giữ lại trong `specs/001-travelai-cross-platform/validation.md`. Ánh xạ: FR-019. Phụ thuộc: T038. Hoàn thành khi mỗi FR bắt buộc đều có bằng chứng đạt hiện tại và mọi khoảng trống còn lại được thể hiện thành các nhiệm vụ trước khi đưa ra bất kỳ tuyên bố hội tụ nào.

---

## Giai Đoạn 12 — UI Workshop & Kiểm Tra Ngân Hàng (2026-11-21)

- [x] **T040**: Thêm lịch (calendar), kiểm tra tính hợp lệ của ngày tháng và ảnh placeholder/matching trong `apps/mobile/src/components/` và `services/`. Bằng chứng: portable tests, lint/typecheck PASS; UI native còn mở tại T043.
- [x] **T041**: Cập nhật avatar header và bố cục bảng tin/tin nhắn/thông báo trong `apps/mobile/src/app/`. Bằng chứng: typecheck/lint; visual review còn mở tại T043.
- [x] **T042**: Triển khai mã 3 chữ số verifier, mã hóa định danh ngân hàng và kiểm tra ngân hàng/chủ sở hữu trong `backend/.../booking/`; kiểm thử trên PostgreSQL tạm. Bằng chứng: 62/62 backend PASS.
- [ ] **T043**: Kiểm thử trực quan Web và camera/văn hóa native theo `docs/kiem-thu-camera-mobile.md`. Phụ thuộc: T040/T041. Xong khi có ảnh/thiết bị/metric đúng phạm vi; không dùng source/API PASS thay cho kết quả UI.
- [x] **T044**: Sao lưu, phê duyệt và áp dụng SQL013 cùng kế hoạch định danh legacy. Phụ thuộc: T042 và phê duyệt cụ thể từ người dùng. Hoàn thành: đã áp dụng trên đúng 5 thẻ hiện có với giao dịch an toàn; 62 backend tests PASS; backup/restore cô lập thành công.
- [ ] **T045**: Đối chiếu lại `output/requirements.md`, `test-cases.md`, bugs và bằng chứng sau rollout/T043. Không công bố CONVERGED khi còn các cổng kiểm soát mở.

---

## Giai Đoạn 13 — Giao Diện Chiều Sâu Đại Dương (Ocean Depth UI - 2026-11-21)

- [x] **T046**: Viết test gesture, triển khai hero kéo ngang, góc nghiêng tilt và hiệu ứng chuyển route có hỗ trợ reduced-motion.
- [x] **T047**: Gỡ bỏ viewer/360 khỏi luồng người dùng, chuyển đổi sang bảng màu xanh nước (ocean-blue); bảo toàn API và schema cũ.
- [x] **T048**: Lint, typecheck, test, Web export và rà soát trực quan Web desktop/mobile; thiết bị native ghi nhận riêng trạng thái NOT RUN.

---

## Giai Đoạn 14 — Chuyển Động Viewport & Morphicons (2026-11-21)

- [x] **T049**: Viết test xung lực/tiến độ cuộn; triển khai `DepthStage` + background đa tầng và cơ chế reset về cân bằng.
- [x] **T050**: Tích hợp thư viện Morphicons, animation trạng thái hover/press có hỗ trợ reduced-motion.
- [x] **T051**: Lint, typecheck, tests, Web export, QA cử chỉ cuộn/chạm/click responsive; thiết bị native ghi nhận riêng.

---

## Giai Đoạn 15 — Hiệu Ứng Thả Tim (Heart Reaction - 2026-11-22)

- [x] **T052**: Viết test trước hành vi chuyển động trong `apps/mobile/tests/heart-reaction.test.mjs`, sau đó triển khai worklet `heartReactionFrame` và tích hợp vào `feed.tsx`. Bằng chứng: red module-not-found trước code; `npm run check` PASS, 28/28 tests sau khi code.
- [ ] **T053**: Kiểm tra trực quan Web/iOS/Android khi Thích/Bỏ thích, lỗi request, touch và reduced-motion. Phụ thuộc: T052. Hoàn thành khi có bằng chứng runtime; hiện tại ghi nhận NOT RUN.
