# Đề xuất Giai đoạn2–3 — CHƯA TRIỂN KHAI

Chỉ là proposal sau Giai đoạn1. Không sửa UI/move/merge/delete trong lượt này. Khuyến nghị xử lý riêng BUS01/BUS02 trước polish và không trộn financial fix với refactor.

## Giai đoạn2 — chia increment để duyệt

| Increment | Phạm vi đề xuất | Điều kiện/acceptance trước triển khai |
| --- | --- | --- |
| UX1 Search + featured destinations | Focus/clear/loading/empty dựa trên trạng thái request thật; ánh sáng, viền, overlay/shadow nhẹ cho featured cards. | Không layout shift, không hover lift/scale/tilt/bounce; touch không stuck hover; keyboard labels/reduced-motion; API/search không đổi. |
| UX2 Notifications + messages | Notification compact/nhóm theo ngày hoặc event, read/unread rõ. Chat bubble trái/phải theo senderId, avatar/timestamp từ dữ liệu thật. | Giữ ownership/auth/API/backlinks; read persistDB + refetch/realtime/reconnect; không gắn delivered/read receipts nếu backend chưa hỗ trợ. Kiểm tra field/status hiện có trước duyệt chi tiết. |
| UX3 Web POC3D | Chỉviewer hiện tại14; làm mượt tương tác rõ ràng, capped transient frames, dừng khi hidden/offscreen, reduced-motion immediate. | Không auto camera/scroll parallax/idle loop; wheel/vertical touch còn cuộn trang; GPU resources về baseline sauclose/navigation; không cài renderer mới hoặc Native3D. |
| UX4 Icons/native feedback | Micro-interactions ngắn color/opacity/indicator; adapter phù hợp React Native. | Không CSShover trên native; screen reader/focus/keyboard và reduced-motion; kiểm thiết bị thật trước native acceptance. |
| UX5 Location filters — DATA GATE | Đối chiếu backend data/endpoint tỉnh, quận/huyện, xã/phường trước khi thiết kế bộ lọc. | Nguồn hiện có: province/location text trong catalog, frontend provinces.ts ánh xạ tỉnh/alias, Catalog suy ra quận/huyện bằng regex trong location. Không thấy controller administrative hierarchy/ward endpoint trong scope đọc. Không có bằng chứng reference dataset xã/phường đầy đủ. Không tự tạo dữ liệu hoặc suy diễn text là administrativeID. Endpoint/dataset mới cần phê duyệt contract riêng. |

Mỗi increment có test-first checklist riêng và review sau khi xong. Đề xuất token/duration/shadow cụ thể sẽ nằm trong plan được duyệt; không tự thay M2. Không triển khai cả bảng một lượt.

## Giai đoạn3 — safe refactor, cần duyệt RIÊNG

Đã tạo [sample dependency graph](dependency-sample.json) từ static imports của10module liên quan trong91file TS/TSX mobile. Đây không phải full graph: chưa resolve tất cả platform adapters, dynamic imports, Router auto-discovery và external consumers. Nó không chứng minh file unused. Current checkout có apps/mobile (Web+iOS/Android), backend và ai-service; không thấy frontend/src/admin/src ở cây hiện tại, nên không dựng/move lại folder theo tài liệu lịch sử.

Candidates cần chứng minh tương đương: màu/style lặp giữa UI dùng chung, Pin UI/admin/POC; phần trình bày receipt/history; các đoạn xử lý request trong từng screen. **Chưa có component/hook được chứng minh có thể gộp an toàn.** useResource và useRealtime khác trách nhiệm; operationAttempt/useAction có invariant retry/privacy riêng; Web DOM viewer controls và RNAction khác platform semantics. Không gộp chỉ vì nhìn tương tự.

| Old path (apps/mobile/) | New path đề xuất, nếu duyệt | Imports cần sửa/giữ | Rủi ro |
| --- | --- | --- | --- |
| src/components/booking-form.tsx | src/features/booking/components/booking-form.tsx | catalog-detail.tsx; app/bookings/[id]/reschedule.tsx; giữ api/attempt/calendar contracts | Trung bình: hold/review/idempotency/cutoff/state. Chỉ relocation sau full financial regression xanh. |
| src/components/bank-panel.tsx | src/features/banking/components/bank-panel.tsx | app/(tabs)/profile.tsx; giữsharedtypes/api | Trung bình: synthetic credentials/source account/error recovery. Không gộp ví với payment. |
| src/app/notifications.tsx | Route **giữ nguyên**, delegate src/features/notifications/screens/notifications-screen.tsx | Thêm import từ route wrapper; không đổihref/deeplink/rootprovider | Trung bình: resource focus/read persist/backlink/roles. |
| src/app/messages.tsx | Route **giữ nguyên**, delegate src/features/messaging/screens/messages-screen.tsx | Route wrapper; voice/realtime/auth/attempt giữ ranh giới | Trung bình-cao: socket cleanup, pending sends, draft, thread params. |
| src/components/landmark-poc{.web.tsx,.tsx,/runtime.ts} | Có thể gom dưới features/destinations/viewer, **khuyến nghị giữ hiện tại trước bảo vệ** | destination/[id].tsx + relative lazy import, retain native null adapter | Cao hơn lợi ích hiện tại: platform resolution/lazy chunks/cleanup. Không làm cùng UX3. |

Backend booking service/Policies/contracts, AI inference, database migrations/assets/config giữ nguyên trong proposal đầu. Không tách transaction/idempotency boundary khi suite còn2FAIL. Không đụng docs/migrations/assets/config chỉ từ kết quả tìm import0.

Sau khi duyệt Giai đoạn3: full import/platform/deeplink graph → chọn một relocation nhỏ → mapping tất cả consumers → baseline/replay tests → move từng file bằng diff nhỏ → kiểm imports/bundles/runtime → review. Merge chỉ sau chứng minh hành vi tương đương và tests bảo vệ. Không mass rename, formatter toàn repo, không xóa hoặc tích hợp raea.
