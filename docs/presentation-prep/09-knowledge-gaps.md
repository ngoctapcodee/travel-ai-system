# TravelAI — ưu tiên học và câu hỏi còn thiếu

Ngày audit: 22/11/2026, Asia/Ho_Chi_Minh. Chuẩn bị theo yêu cầu cho 23/11/2026.

## Ưu tiên học tối 22/11 (đề xuất, không phải lịch đã diễn ra)

| Thời lượng | Nội dung | Kết quả tự kiểm | Nguồn |
|---|---|---|---|
| 20 phút | Đúng build, scope, ownership và ngày | Nói rõ L/T/study pin khác nhau; biết 5 slide cá nhân và 8 WBS | 00/02/05/06 |
| 35 phút | Expo route, hook/state, API và auth | Vẽ flow login + A→B stale request + 401; giải thích opaque token | 03 mục 2–4; 07 câu 5–11,20–21 |
| 25 phút | AI upload, consent, uncertainty, same province | Phân biệt invalid/unknown/unavailable, Blob/native D7, score/accuracy | 03 mục 5–6; 07 câu 13–19,36 |
| 30 phút | Booking/review/HOLD/idempotency/cancel | Vẽ 2 state machine review/reservation, retry unknown result | 03 mục 7; 07 câu 27–35 |
| 20 phút | Feed/chat/noti/admin | Nói đúng actor/moderation/at-rest/polling, KPI counts giới hạn | 03 mục 8–10 |
| 15 phút | Spec Kit và hạn chế | Giải thích checklist ≠ test, NOT CONVERGED, FR namespace conflict | 04; 07 câu 39–40 |
| 15 phút | Demo chuẩn bị và 3D chỉ khi cần | Đi qua checklist fixture/build + fallback, không hứa route chưa deploy | 08; 03 mục 11 |

Tổng 160 phút, có thể chia nghỉ theo nhu cầu. Ưu tiên hiểu các flow và mở được source/test, không học thuộc 42 đáp án từng chữ. Không viết lời thoại cuối cùng trong bộ này.

## Khoảng trống cần xác minh trước khi soạn lời thoại

| Mức | Khoảng trống | Có gì / thiếu gì | Người phù hợp xác nhận | Ảnh hưởng |
|---|---|---|---|---|
| P0 | Lịch 23/11 vs 30/11 | Prompt nói bảo vệ 23/11, study cập nhật ghi video 23/11, bảo vệ 30/11 | Ngọc/Thuận theo thông báo giảng viên | Loại bài/video, thời lượng |
| P0 | Source/build demo cuối | L nhiều dirty/untracked, T main 1810727, issue #72 open chưa merge | Ngọc/Thuận | Không demo nhầm UI chưa lên main |
| P0 | Native upload L | recognition.ts descriptor cũ, T dùng Blob fix; D7 lịch sử | Ngọc | Android recognition có thể lỗi, chưa reproduce mới |
| P0 | HOLD trong slide p12 | review code tạo HOLD trước pay | Đức/Ngọc/Thuận | Trả lời semantics booking đúng |
| P1 | WBS/Charter/CR bản gốc | Chỉ excerpt study, issue có body; thiếu full deadline/approval | Thuận | Không dựng chữ ký/acceptance |
| P1 | Assignee QA issue #23 | Body ghi Ngọc, API assignee Thuận, state OPEN | Ngọc/Thuận | Không tự kết luận thay đổi ownership |
| P1 | APK và public browser E2E | Snapshot 15/11 còn mở; test local mới không thay | Ngọc | Không nói đã nghiệm thu native |
| P1 | Monthly revenue/timezone | getStats counts, v1 chart/fallback, p31 topic | Ngọc/Thuận | Tránh nói chức năng aggregation chưa chứng minh |
| P1 | FR-006/007/iOS baseline | Spec local rộng hơn bản nộp, task mở; ONNX landmark không là YOLO văn hóa | Nhóm + reviewer requirements | Phạm vi cam kết/convergence |
| P1 | AI accuracy/latency và quyền dữ liệu | Chưa thấy held-out manifest/eval đạt spec | Đức/Thuận/Ngọc theo phần | Không nêu % hay “real-time” chưa đo |
| P1 | Production revision/CI run | Chỉ đọc runbook/source, không đọc agent state máy nhóm | Thuận | DEPLOYED chỉ historical/claimed |
| P2 | CORS/rate limit/privacy retention | Có controller wildcard, runbook public detect/no hard quota, T036 mở | Thuận/backend owner | Không tuyên bố security compliance |
| P2 | 3D POC ownership từng diff | Issue #72 ghi nguồn Ngọc, source L chưa commit mapping đầy đủ | Ngọc | Không coi POC là scan sản phẩm đã triển khai |
| P2 | Review chéo và test-first lịch sử | PR metadata/commit chỉ một phần, chưa đọc mọi review timeline | Nhóm | Không nói mọi PR đạt DoD |

## Các câu hỏi gửi Ngọc khi chốt bài

1. Ngày 23/11 là xem video hay buổi bảo vệ trực tiếp? Thông báo mới nhất có xác nhận 30/11 không?
2. URL/SHA/build nào sẽ dùng? UI refresh issue #72 và 3D có được đưa vào video/local demo không?
3. Có evidence APK trên thiết bị thật và public Playwright mới hơn 15/11 không? Nếu có, suite/device/SHA/ngày là gì?
4. Có thể cung cấp đường dẫn bản WBS/Charter/CR gốc hiện hành và xác nhận thay đổi assignee QA #23 không?
5. Phần backend v2/cross-scope nào Ngọc muốn trình bày như đóng góp cá nhân, và commit/handoff nào xác nhận từng phần?
6. Giữ scope báo cáo bản nộp hay toàn bộ Spec Kit W/A/I + cultural detection? Ai phê duyệt mapping?

## Không xác minh được ≠ không tồn tại

Audit chưa chạy production, không đọc DB/secret, không có toàn bộ board/report gốc và không kiểm mọi PR review/CI run. Những phần này ghi UNKNOWN. Static gap là finding cần kiểm chứng, không tự thành lỗi runtime đã tái hiện. Báo cáo mới không sửa source hay mở rộng scope triển khai.
