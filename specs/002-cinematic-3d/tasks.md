# Danh Sách Nhiệm Vụ: Cải Tiến UX & Trải Nghiệm 3D — TravelAI 2.0 (Tasks)

**Đầu vào**: `spec.md`, `plan.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`.  
**Trạng thái**: Bản sửa đổi M2 cho Web / các phụ thuộc trực tiếp đã được PHÊ DUYỆT ngày 22/11/2026. Phân nhóm User Story: `[US1]` (Cuộn trang ổn định & dễ đọc; Phase A/E), `[US2]` (Điều hướng; Phase B), `[US3]` (Phản hồi & Menu dropdown; Phase C/D). Quy tắc: Kiểm thử luôn đi trước hành vi (Test-First).

---

## Giai Đoạn 1 — Thiết Lập & Ủy Quyền (Phase 1 — Setup)

- [x] **T001**: Ghi nhận kế hoạch/checklist được chấp thuận và sự ủy quyền triển khai rõ ràng trước bất kỳ công việc mã nguồn nào trong `output/cinematic-3d/ux-validation.md`; lưu vết hash trạng thái dirty và danh mục route hiện tại. Ánh xạ: UX-FR-010.
- [x] **T002**: Giải quyết và cấu hình các thư viện phục vụ kiểm thử trong `apps/mobile/package.json`, `jest.config.cjs`, `playwright.config.ts`: `jest-expo` tương thích SDK 58, `Jest 30`, `RNTL 14`, `test-renderer` và `Playwright`. Ánh xạ: UX-FR-009/010.
- [x] **T003**: Bảo tồn các artifact build phát hành / patch mã nguồn trước khi sửa đổi, sau đó đo đạc các bản trace trên Web/iOS/Android và metadata thiết bị trong `output/cinematic-3d/ux-baseline.md`. Ánh xạ: UX-FR-009.

---

## Giai Đoạn 2 — Nền Tảng Dữ Liệu Kiểm Thử (Phase 2 — Foundation)

- [x] **T004**: Tạo các fixture API và điều hướng tổng hợp trong `apps/mobile/tests/fixtures/ux.ts` và `e2e/fixtures/ux.ts`; liệt kê toàn bộ các route công khai từ `contracts/navigation.md`. Ánh xạ: UX-FR-003/010.

---

## Giai Đoạn 3 — US1 / Phase A: Cuộn Trang Ổn Định (Stable Scrolling)

- [x] **T005 [US1]**: Viết các bài test đỏ về cuộn trang ổn định / deck / icon trong `apps/mobile/tests/components/stable-scroll.test.tsx` và `e2e/scroll.spec.ts`. Ánh xạ: UX-FR-001; UX-TC01/02.
- [x] **T006 [US1]**: Gỡ bỏ các hiệu ứng nghiêng màn hình / thị sai trang trí toàn cục tại `depth-stage.tsx`, `depth-surface.tsx`, `ui.tsx`, `index.tsx` và `recognition.tsx`. Ánh xạ: UX-FR-001.
- [x] **T007 [US1]**: Gỡ bỏ trạng thái Morphicon và hiệu ứng nảy lò xo bám theo cuộn trang trong `motion-icon.tsx` và `destination-deck.tsx`. Ánh xạ: UX-FR-001/007.
- [ ] **T008 [US1]**: Xác thực thành phần Web / E2E và cuộn trang native của Phase A trong `ux-validation.md`. Ánh xạ: UX-FR-001/009/010. Hoàn thành khi có bằng chứng thực tế trên thiết bị vật lý; hiện trạng: Web PASS, thiết bị native chưa đo đạc.

---

## Giai Đoạn 4 — US2 / Phase B: Điều Hướng Hợp Nhất (Unified Navigation)

- [x] **T009 [US2]**: Viết các bài test tích hợp điều hướng thực tế với `await renderRouter` trong `apps/mobile/tests/navigation/tabs.test.tsx` và `e2e/navigation.spec.ts`. Ánh xạ: UX-FR-002/003.
- [x] **T010 [US2]**: Định nghĩa duy nhất 1 nguồn metadata tab trong `apps/mobile/src/navigation/tabs.ts` gồm 5 tab (`home`, `explore`, `detection`, `community`, `account`) ánh xạ tương ứng 1:1 tới các route. Ánh xạ: UX-FR-002.
- [x] **T011 [US2]**: Di chuyển các tệp route chính vào `apps/mobile/src/app/(tabs)/{index,detection,feed,profile}.tsx` và thêm `(tabs)/{_layout,explore}.tsx`; cập nhật root `src/app/_layout.tsx`. Ánh xạ: UX-FR-002/003.
- [x] **T012 [US2]**: Bảo tồn các route thứ cấp / deep-link và các điểm vào trợ năng tại `ai-detection.tsx`, `support.tsx`, bảo vệ thanh toán nằm ngoài thanh tab. Ánh xạ: UX-FR-002/003/010.
- [ ] **T013 [US2]**: Chạy kiểm thử lịch sử Web và kiểm tra cử chỉ vuốt / bàn phím / phiên hết hạn trên iOS/Android thực tế. Ánh xạ: UX-FR-002/003/009/010.

---

## Giai Đoạn 5 — US3 / Phase C: Phản Hồi Trạng Thái Nút Bấm (Button Feedback)

- [ ] **T014 [US3]**: Viết các bài test đỏ về phản hồi nút bấm trong `button-feedback.test.tsx` và `e2e/feedback.spec.ts`. Ánh xạ: UX-FR-004.
- [ ] **T015 [US3]**: Thêm `services/motion-tokens.ts` và `components/button-feedback.tsx`; bảo toàn các thuộc tính công khai của `Action` trong `ui.tsx`. Chuyển đổi màu sắc trong 150ms chuẩn. Ánh xạ: UX-FR-004.
- [ ] **T016 [US3]**: Chuyển đổi các bên sử dụng nút bấm trong `feed.tsx`, `_layout.tsx`, `pin-ui`. Loại bỏ nảy lò xo và xoay chuông quá mức. Ánh xạ: UX-FR-004/010.
- [ ] **T017 [US3]**: Xác thực các trạng thái phản hồi và cơ chế thử lại khi mất mạng trên Web/iOS/Android. Ánh xạ: UX-FR-004/010.

---

## Giai Đoạn 6 — US3 / Phase D: Menu Thả Xuống Trợ Năng (Accessible Dropdown)

- [ ] **T018 [US3]**: Viết các bài test đỏ về trạng thái menu, phím bấm và focus trong `dropdown.test.tsx` và `e2e/dropdown.spec.ts`. Ánh xạ: UX-FR-005/006.
- [ ] **T019 [US3]**: Triển khai API/trạng thái portable và adapter native trong `components/dropdown.tsx`, `dropdown.native.tsx`. Ánh xạ: UX-FR-005/006.
- [ ] **T020 [US3]**: Triển khai adapter Web `dropdown.web.tsx` với DOM portal, ngữ nghĩa button/menu chuẩn WAI-ARIA, phím mũi tên và Escape. Ánh xạ: UX-FR-005/006.
- [ ] **T021 [US3]**: Tích hợp menu dropdown vào component `support.tsx` và tinh chỉnh vị trí vỏ layout `_layout.tsx`. Ánh xạ: UX-FR-005/006/010.
- [ ] **T022 [US3]**: Chạy kiểm tra focus/bàn phím trên Web và phím Back / VoiceOver / TalkBack trên native. Ánh xạ: UX-FR-005/006/010.

---

## Giai Đoạn 7 — US1 / Phase E: Bề Mặt Tĩnh Xanh Đại Dương & Ranh Giới 3D

- [ ] **T023 [US1]**: Viết các ca kiểm thử độ tương phản bề mặt và hợp đồng danh mục viewer trong `surfaces.spec.ts`. Ánh xạ: UX-FR-007/008.
- [ ] **T024 [US1]**: Tối ưu hóa các bề mặt tĩnh xanh đại dương, đường viền, độ mờ và bóng đổ trong `ui.tsx` và `index.tsx`; duy trì ranh giới vòng đời 3D rõ ràng. Ánh xạ: UX-FR-007/008.
- [ ] **T025 [US1]**: Xác thực độ tương phản chuẩn 4.5:1 (văn bản thường) và 3:1 (văn bản lớn), tỷ lệ phóng to chữ và hành vi layer. Ánh xạ: UX-FR-007/008/009.

---

## Giai Đoạn 8 — Phase F: Xác Minh Đa Nền Tảng Toàn Diện

- [ ] **T026**: Chạy toàn bộ các bộ test portable / component / router / Web E2E và xuất bundle trên 3 nền tảng. Ánh xạ: UX-FR-001–010.
- [ ] **T027**: Hoàn thành 13 ca kiểm thử trên thiết bị thực tế iOS/Android và trình duyệt Web, lưu ảnh chụp màn hình/demo. Ánh xạ: UX-FR-001–010.
- [ ] **T028**: Chạy kiểm thử hồi quy bảo toàn domain với `scripts/test-backend.sh` và `test_detection_api.py`. Ánh xạ: UX-FR-010.
- [ ] **T029**: So sánh các bản profile thực tế trước/sau với `ux-baseline.md` và ghi nhận `EvidenceRecord` vào `ux-performance.md`. Ánh xạ: UX-FR-009.
- [ ] **T030**: Đối chiếu chéo toàn bộ bằng chứng UX-FR-001–010 và các ca kiểm thử UX-TC01–13. Ánh xạ: UX-FR-001–010.

---

## Các Nhiệm Vụ Bổ Sung Đã Hoàn Thành (M2 & Web 3D POC)

* **T031–T036 (Hiệu chỉnh chuyển động M2)**: Khôi phục hiệu ứng xuất hiện Web (reveal) một lần duy nhất với `IntersectionObserver` (`<= 12px`), chuyển cảnh hero/page cinematic, và tắt chuyển động khi bật `reduced-motion`.
* **T037–T042 (Gap Fix G1)**: Bổ sung bao bọc section có giới hạn trên 6 màn hình Web, tích hợp phản hồi hover CSS chuẩn không làm giật bố cục.
* **T043–T045 (Web 3D POC)**: Cài đặt Three.js 0.187.0 (MIT), dựng mô hình đình truyền thống Việt Nam bằng hình học thủ công tại `/destination/14`, chỉ render theo nhu cầu và dọn dẹp WebGL context triệt để khi unmount.
* **T046–T048 (Khắc phục lỗi React Hydration #418)**: Xác định 2 nguyên nhân gốc (nhánh Responsive Header và font Ionicons tải bất đồng bộ), giải quyết triệt để bằng `HydrationSafeIonicon` và hook `useHydrated()`, giúp 25/25 bài test trình duyệt đạt kết quả tuyệt đối không còn lỗi console/SSR.
* **UI-P1 đến UI-P5 (Hoàn thiện giao diện UI)**: Tinh chỉnh thẩm mỹ thẻ điểm đến nổi bật, thanh tìm kiếm focus rõ nét, danh sách thông báo và bong bóng chat đối xứng, ánh sáng mô hình 3D dịu mắt.
