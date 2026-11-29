# Hồ sơ đề xuất để duyệt — Cinematic 3D

Ngày 2026-11-21. Repo travel-ai-system-public, branch feature/travelai-v2.
**Chưa phải plan/tasks được chấp nhận; không dùng bảng dưới làm lệnh triển khai.**

## Trình tự và gate

1. Constitution: đã đọc, giữ nguyên2.0.0. Audit/specify: đã tạo tài liệu mới, không ghi đè001.
2. Review-spec: CHỜ DUYỆT. Làm rõ asset/compatibility/device/budgets trong phạm vi liên quan.
3. Sau spec review: chạy speckit-plan theo skill cài trong repo, tạo plan/research/model/contracts/quickstart đầy đủ; không coi đề xuất này thay thế plan.
4. Review-plan: CHỜ DUYỆT trước speckit-tasks. Sau đó checklist chất lượng, task traceability, speckit-analyze chỉ đọc; khắc phục finding quan trọng trước implement.
5. Implement đúng task được duyệt và test-first, một vertical slice; STOP review lần hai trước Destination Detail và AI expansion.
6. Converge chỉ chạy sau implement theo skill. Hiện NOT CONVERGED; chưa có renderer, asset được duyệt hoặc bằng chứng runtime.

Workflow hiện có ghi rõ `Review the generated spec before planning.` và `Review the plan before generating tasks.` Vì yêu cầu cũng cấm bỏ gate, hồ sơ này đưa kiến trúc/breakdown sơ bộ để reviewer xem trước, không báo đã hoàn tất các bước bị gate. Không sử dụng approval cũ của001 như approval cho002.

## Cinematic UX và token đề xuất

Hero Web: navigation/search là UI thông thường tải độc lập; copy và nút tour/AI giữ hành vi hiện có. Vùng scene đặt cạnh/đằng sau copy nhưng không làm giảm độ đọc. Static image có credit xuất hiện trước, scene lazy-load sau. Một intro camera tối đa900ms, dừng ngay khi người dùng thao tác; reduced-motion bỏ intro. Không auto-rotate. Hotspot mở thông tin có nguồn, CTA đi destination qua actual place ID. Pending/error hiển thị trạng thái bằng chữ, không spinner vô hạn; sau15s chuyển fallback có Retry và vẫn cho điều hướng. Tải lại không tạo mutation nghiệp vụ.

Native: vùng viewer giới hạn riêng, một ngón orbit trong vùng, hai ngón pinch; ngoài vùng scroll bình thường. Có nút thu phóng/reset và danh sách hotspot tương đương để accessibility. Một canvas active; khi mở camera/ẩn app/chuyển route thì pause. Sau context loss thử phục hồi có giới hạn, nếu lỗi thì static fallback. Không hiển thị model khi chưa xác minh landmarkCode.

| Token đề xuất | Giá trị / mục đích |
| --- | --- |
| ocean.background | #061524 — nền navy của vùng cinematic |
| ocean.surface | #102A3B — nền đặc dự phòng cho panel |
| ocean.glass | rgba(16,42,59,0.90) — chỉ dùng sau kiểm tra contrast |
| ocean.accent / secondary | #52DFF2 / #38D4BE |
| ocean.text / muted | #F1FAFF / #B8CEDB |
| ocean.border | rgba(141,209,228,0.25) |
| radius / spacing | 16,24,32 / 4,8,12,16,24,32 |
| motion | 180ms feedback, 350ms panel, tối đa900ms intro; 0ms khi reduced-motion |

Chưa triển khai token. Dùng StyleSheet/framework hiện có; không thêm Tailwind vì tài liệu lịch sử nhắc Tailwind. Chữ phải đạt contrast4.5:1 cho chữ thường,3:1 cho chữ lớn và ranh giới control liên quan; focus thấy rõ, target tối thiểu44 logical pixels. Kiểm tra trên nền ảnh thực và text scaling. Giới hạn bloom/shadow theo tier; không blur toàn màn hình.

## Kiến trúc sơ bộ

Giữ apps/mobile universal React client. Tạo thư mục đề xuất `apps/mobile/src/features/cinematic/` ngoài src/app. Shared portable data: metadata/schema, quality policy, hotspot definitions, camera pose và semantic actions; platform-specific UI/render adapters dùng `.web.tsx`/`.native.tsx`. Không nhập DOM/Three-Web controls vào native bundle.

| Module yêu cầu | Trách nhiệm / kiểm chứng |
| --- | --- |
| CinematicCanvas | Context boundary, lazy platform renderer, context-loss lifecycle. |
| SceneManager | Một scene active, state idle/loading/ready/error/fallback, hủy stale loads. |
| CameraRig | Pose bounds, intro interrupt/reset/hotspot transition; một writer camera. |
| LandmarkModel | Load licensed model, scale/origin/LOD, ownership-aware disposal. |
| LandmarkViewer | Accessible controls, pointer/touch adapters, static fallback. |
| LandmarkHotspot | Model-space target + accessible list, chỉ có thông tin nguồn đã duyệt. |
| LightingPreset | Ocean key/fill, shadow/bloom theo tier; không sửa texture làm sai landmark. |
| SceneTransition | Bounded intro/selection transition, reduced-motion và cancel. |
| AssetLoader | Manifest validation, progress/error/retry, decode/load cancellation và cache ownership. |
| PerformanceController | DPR/tier cap, sustained slow-frame downgrade, offscreen/background pause. |
| FallbackRenderer | Credited image + text + navigation, không phụ thuộc renderer tải thành công. |

Web candidate: Three + Fiber9-compatible exact peers, selective Drei controls/loaders, Motion chỉ DOM nếu cần. Không dùng deprecated framer-motion-3d React18. Scene camera nội suy bằng renderer và invalidate trong animation. Không dựng app Web thứ hai.

Native PoC A: Fiber/native + Expo GL/asset dependencies tương thích SDK58; gesture-handler/Reanimated trao đổi camera pose, không set React state mỗi frame. Test loader/decoder thực trên iOS và Android.

Native PoC B: controlled bundled/local Three viewer trong WebView; không iframe Sketchfab hay remote arbitrary HTML. Bridge schema allowlist chỉ gồm initAsset/orbit/zoom/reset/selectHotspot/ready/error; giới hạn payload, origin/navigation, version/nonce và xác thực message. Không token, cookie, user ID, ảnh camera, booking/bank payload vào WebView. Tắt navigation không cần, chặn URL ngoài origin được duyệt; không eval input hoặc nạp remote JS chưa kiểm soát.

So sánh A/B cùng asset/hash, camera sequence, device, build và network. Ma trận SDK/iOS/Android/latency/FPS/memory/battery/load đều NOT MEASURED. Về maintenance, A có rủi ro native GL/decoder; B có thêm bridge/WebView lifecycle và accessibility; đây là dự đoán, không phải kết quả. Chọn theo correctness/stability/accessibility/privacy trước rồi performance. Nếu chỉ một approach khả thi, ghi bằng chứng approach bị loại; nếu không approach nào qua gate, giữ2D và xin quyết định, không gọi native slice complete.

## Reuse API, storage và rollback

Giữ `/api/places`, `/api/places/resolve?landmarkCode=...`, `/api/places/{id}/services`, booking/auth/social endpoints và FastAPI workflow. Metadata mô hình trong manifest portable được version-control; binary trên asset origin đã duyệt. `Place.scenes.panoramaUrl` tiếp tục đúng nghĩa panorama. Không migration, không thêm blob DB, không thay quan hệ hay tạo landmark mới bằng tên suy đoán. Candidate lang_tu_duc có trong catalog, chưa phải mapping đã duyệt.

Chọn asset origin/hosting trong plan review trước download/runtime remote fetch. Không gửi dữ liệu riêng tư hoặc dùng session credential khi tải public asset. Existing transport/base URL và demo/LAN/tunnel scripts giữ nguyên. Rollback bằng feature flag quay về Home2D và unmount renderer; flag không thay đổi session/payment/camera. Giữ asset version cũ cho cache rollback và không xóa dữ liệu.

## Performance budget đề xuất — CHƯA NGHIỆM THU

| Hạng mục | Ngân sách đề xuất | Cách đo |
| --- | --- | --- |
| Frame interaction | 60FPS tier cao / >=30FPS tier thấp theo yêu cầu; p95 frame <=20ms / <=33.3ms đề xuất | Profile release build trong sequence120s,5 lần; ghi median/p95, dropped frames, thermal. |
| DPR | <=1.5 Web/capable; <=1 low tier | Report actual render target và dimensions. |
| Model transfer | <=5MiB/mobile LOD; <=10MiB/Web | Byte size và network encoded transfer; không đoán từ polygons. |
| Visible complexity | <=100k triangles low; <=250k high; <=80 draw calls | Renderer stats sau load và khi tương tác. |
| Textures | <=2048px high, <=1024px low; <=64MiB estimated decoded textures | Kiểm tra file + runtime counters/memory tooling; native/WebView decoder support phải chứng minh. |
| Loading | navigation usable ngay; p95 scene interactive<=5s ở20Mbps/80ms RTT cold cache; fallback sau15s |5 cold +5 warm loads mỗi config; record cache/network/decoder. |
| Gesture latency | p95<=100ms input-to-visible | Device instrumentation/video frame correlation. |
| Memory | Incremental peak<=150MiB; sau10 enter/exit không tăng retained memory>10% so với post-first-cycle | Process/WebView + renderer counters; GC không ổn định thì báo giới hạn. |
| Idle/background | Không render frame khi stable/offscreen/background, trừ explicit interaction; không GPU scene khi camera active | Frame counters/profiler, lifecycle smoke. |
| Battery | So sánh20phút2D/A/B,3 lần, cùng độ sáng/network/nhiệt; tăng<=5 điểm phần trăm so với2D là ngưỡng đề xuất | Ghi battery delta, thermal và device tooling; giới hạn độ phân giải phép đo. |

Reference devices kế thừa: iPhone12 và Android Snapdragon778G/6GB; cần xác định model/OS cụ thể và thêm một thiết bị tier thấp được reviewer chọn. Web: browser matrix hiện tại và major trước của Chrome/Edge/Firefox/Safari theo001, ghi hardware/OS/GPU. Không có thiết bị kết nối được xác nhận ở môi trường này. Android10/iOS16 policy cũ phải đối chiếu SDK58/RN0.88 trước chốt; không âm thầm nâng minOS hay hạ yêu cầu. Nếu không có native runtime evidence, không đủ điều kiện duyệt slice.

## Breakdown sơ bộ và truy vết

Tất cả P-task dưới là ĐỀ XUẤT, NOT STARTED, chưa thay tasks.md chính thức. Mỗi task triển khai viết test thất bại trước behavior và chạy checks sau task. Dependency gate là điều kiện bắt buộc.

| ID | Phạm vi / FR | Dependency | Điều kiện xong và bằng chứng |
| --- | --- | --- | --- |
| P01 | Chốt spec, budgets, OS/device matrix; FR002/008/013 | Human review-spec | Quyết định ghi rõ; formal plan được tạo đúng skill. |
| P02 | Peer compatibility và threat/data-flow review; FR001/008 | P01 | Exact peer/SDK matrix, Expo doctor/check, bundles và plan review trước tasks. |
| P03 | Verify exact asset + license + hosting + mapping; FR004/005 | P01 | Source/license/hash/format/bytes/textures xác minh; thiếu thì block download/publication. |
| P04 | Optimize licensed asset và LOD/thumbnail; FR005/009 | P02/P03 | glTF validation, visual comparison, byte/texture/triangle budget; lưu provenance và modification notice. |
| P05 | Test metadata/state/quality/token contracts; FR004–007/009/010 | P02/P03 + approved plan/tasks/analyze | Test malformed/missing/corrupt metadata và source mismatch thất bại trước code; rồi pass. |
| P06 | PoC native GL và controlled WebView; FR008/010/013 | P04/P05 | Cả2 approach khả thi chạy trên2OS, cùng scenarios; record metrics/errors/maintenance, bằng chứng nếu infeasible. |
| P07 | Chọn renderer bằng evidence; FR008/009/013 | P06 | ADR có raw measurements, SDK/OS support, stability, FPS/latency/memory/battery/load và rollback. |
| P08 | Web modules + Home; FR002/003/006/007/009/010 | P04/P05 | Component+Web E2E orbit/zoom/reset/hotspot/nav/offline/context-loss/reduced-motion pass; screenshot desktop/mobile viewport. |
| P09 | Native interactive viewer; FR002/003/006/009/010 | P07 | iOS/Android touch/pinch/reset/hotspot/error/background/camera exclusion và screen-reader smoke pass. |
| P10 | Lifecycle/network/security regression; FR001/006/009/010/013 | P08/P09 | Asset abort/disposal/cache ownership, zero private bridge payload, auth/session/LAN/tunnel and booking/banking outcomes pass. |
| P11 | Tạo reusable skill +8 nhóm references; FR014 | P07 | Đọc skill-creator và validate skill; thử một change scenario, không ghi đè Spec Kit. |
| P12 | Final slice evidence/review; FR001–010/013/014 | P10/P11 | Lint/typecheck/tests/Web E2E/native smoke/backend regression, measurements/screenshots/demo và known gaps; STOP human review. |
| P13 | Destination Detail expansion; FR004/011 | P12 + explicit slice approval | Viewer/related services thực; empty/error/auth/nav regressions pass. |
| P14 | AI cinematic expansion; FR012 | P12 + explicit slice approval | Synthetic success/unknown/actual confidence/provider error/permission/stop tests; no GPU/inference interference. |
| P15 | Full-scope verification/converge; FR001–014 | P13/P14 | Formal requirement-to-evidence review; converge chỉ sau implement; không claim complete nếu thiếu runtime. |

Coverage:14/14 FR có proposed work. Đây chỉ là traceability sơ bộ, không phải kết quả speckit-analyze hay acceptance coverage đầy đủ. Formal tasks phải khai báo file/test cụ thể và execution evidence theo plan được chấp nhận.

## Bộ test dự kiến

Unit: manifest identity/license/source, finite camera bounds, quality tier, reduced-motion state, timeout/cancel/retry, message schema. Component: loading/error/reset/hotspot list, focus, confidence absent/actual. Interaction/navigation: Web pointer/keyboard và native pinch/orbit/page scroll. Web E2E: lazy success/slow/404/offline/corrupt/context-loss, destination route, keyboard, reduced motion và static fallback không WebGL. Native smoke: permission denial, orientation/background/resume, low memory, context recreation, camera exclusion và safe WebView bridge nếu chọn B.

Regression bắt buộc: existing client26 tests, booking/banking policy +transaction/concurrency/idempotency/refund/cutoff, bank/message crypto+legacy, password/session/auth/ownership/socket/notification, catalog/scene contract, AI provider/consent synthetic tests. Dùng script isolated PostgreSQL hiện có và mocked providers; không DB riêng tư hoặc paid request. Các journey payment/login/navigation trên cả3platform phải có evidence, không chỉ service test. CI gap cần task trong formal plan; không tự gọi test count là E2E coverage.

## Rủi ro và cách xử lý

| Mức | Rủi ro | Hành động / gate |
| --- | --- | --- |
| Cao | Exact Sketchfab identity/license/download chưa xác minh | Quarantine manifest; không ship hoặc đoán quyền/bytes; verify trước P03 xong. |
| Cao | SDK58/RN0.88 + new rendering stack/old OS floor chưa chứng minh | Exact peer/OS audit và two-OS PoC; không forced install hoặc tự nâng OS. |
| Cao | Không thiết bị thật/toolchain để xác nhận | Device gate chặn renderer selection/release; báo NOT RUN, cần bố trí thiết bị trước acceptance. |
| Cao | Existing working tree nhiều thay đổi, screenshot/test cũ có thể stale | Hash preservation check; không overwrite/reset; baseline check lại đúng repo. |
| Cao | Nguy cơ regress booking/encryption/AI consent | Không đổi service/data/schema; controlled tests và native/web journeys trước review. |
| Trung bình | Existing global perspective cạnh tranh viewer gesture/camera | Scope neutralization vào cinematic route sau review, preserve ngoài scope và regression. |
| Trung bình | Asset lớn, texture/decoder không native-compatible | LOD/compression có feature detection;2D fallback nếu budget fail. |
| Trung bình | WebView bridge/navigation có thể lộ dữ liệu | Controlled content/schema/origin, không credential/personal payload; security tests. |
| Trung bình | Third-party hosting/CORS/offline/retention | Approve asset origin, immutable hashes, explicit cache limits; no runtime scraping. |
| Trung bình | Mục tiêu60/30FPS và battery khó xác nhận | Protocol release build/device/network/thermal/repeated trials; không dùng bundle làm bằng chứng. |
| Thấp | Awwwards timeout và Codrops homepage403 | Không claim studied; dùng sources truy cập được, creative review sau. |

## Kết quả stage và phần bàn giao

Thay đổi: branch mới; feature pointer `.specify/feature.json` (Spec Kit generated); spec/checklist/audit/research/review-package/draft manifest; output summary cho002. Dependency added:0. App features implemented:0. Constitution/schema/backend/client source/lockfiles giữ nguyên.

Đã chạy `npm run check` đúng repo: lint PASS, typecheck PASS,26 tests PASS,0 fail/skip. Backend/AI suites, new renderer tests, E2E, native smoke, model optimization và performance: NOT RUN. Không có screenshot/demo3D vì chưa triển khai. Demo hiện có vẫn dùng script hiện có nhưng chưa được chạy lại trong stage này.

Xem checklist cho gate còn mở. Yêu cầu duyệt tiếp theo là specification và các đề xuất; approval đó không tự bỏ review-plan hay unresolved license/device gates. Sau duyệt spec, formal plan mới được tạo. Skill travelai-3d-ui nằm trong P11, chưa tạo trước implementation authorization.
