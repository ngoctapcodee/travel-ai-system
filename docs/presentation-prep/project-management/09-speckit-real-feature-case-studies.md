# Hai chuỗi requirement → phân công → code → test → Git của Ngọc

Ngày đối chiếu: 22/11/2026 (Asia/Ho_Chi_Minh). Theo xác nhận cuối của Ngọc trong chat: **23/11 lên trình bày trước; nếu pass thì không cần dự buổi chính thức 30/11**. Đây là thông tin người dùng xác nhận, chưa có thông báo giảng viên đính kèm. Không dùng lịch cũ 16/11 trong hồ sơ 15/11 làm lịch hiện hành.

Quy ước nguồn: `L:` là working tree `/home/ngoc49/WorkSpace/travel-ai-system-public`, branch `feature/travelai-v2`, HEAD `f6071c78759701675f23e8f7b512ef56a07c0dc7` **cộng sửa đổi chưa commit**. `T:` là bản main nhóm đã lưu ở `/tmp/travelai-audit/team-current`, revision `1810727e2a31370655c138ddfdaea14c010ab6f2`. `V1:` là `/home/ngoc49/WorkSpace/travelai-team-work`, HEAD `a43436d`. `GV:` là tài liệu gốc trong `/home/ngoc49/Downloads`; số p là **trang vật lý PDF**, không phải số in ở footer. `HS:` là hồ sơ TravelAI trong Downloads, cũng dùng trang vật lý. Mọi file: dòng `L:` phải mở trên working tree này; không gắn dòng local cho production.

VERIFIED = xác nhận trong phạm vi nêu rõ; PARTIAL = có một phần bằng chứng; NOT FOUND = chưa tìm được trong nguồn đã khảo sát; UNKNOWN = chưa xác định được. “Có source”, “test PASS”, “đã merge”, “đã deploy”, “được stakeholder nghiệm thu” là các kết luận riêng. Kiến thức diễn giải bổ sung và prompt tái dựng luôn được ghi nhãn, không phải lời giảng hay lịch sử đã phục hồi.

## Case 1 — Danh mục tỉnh và dịch vụ liên quan: WBS 1.4.4

**Yêu cầu và giá trị: ** người dùng biết địa danh rồi xem tour/khách sạn đúng tỉnh; không đoán dịch vụ khi tỉnh không rõ. Nguồn baseline rõ nhất là [issue59](https://github.com/AtelierMizumi/TravelAI/issues/59), thêm 15/11 theoCR-03. Ngọc phụ trách catalog, Thuận seed/đóng gói. HS WBS p6 và Report p9–10, p18 ghi đóng góp. Đây không phải “near by” theo khoảng cách địa lý.

**Phân công / ước lượng: ** dictionary ghi 1 tuần S5 cho gói chung; không có actual time sheet. FR-003/004 vàT 011/012 của spec 001 bao phủ khám phá/catalog chung, không có task đặc thù tên 1.4.4. Mapping đặc thùFR→WBS→T được audit đề xuất, chưa được baseline phê duyệt.

**File ý định: ** spec 001 FR-003/004; plan review boundary; research giữ PostgreSQL/source; contracts/storage.md định catalog ownership. Input là landmarkCode, address/province và offering status; output là place/province/tours/hotels/matchType.

**Code thực: **

- `L:backend/src/main/java/com/travelai/backend/controller/PlaceController.java:33`: resolve và services route.
- `L:backend/src/main/java/com/travelai/backend/catalog/LandmarkCatalog.java:34`: normalize alias, tìm đúng một tỉnh; không có hoặc nhiều tỉnh→null.
- `LandmarkCatalog.java:80`: lọc tour/hotel active và cùng province; trả`SAME_PROVINCE`. Chức không tính distance, rank gần nhất hoặc sử dụng GPS user.
- `L:apps/mobile/src/app/destination/[id].tsx:18`: useResourceplace/services;`services/provinces.ts`làm tiện ích đối chiếu địa chỉ ở client.

**Ví dụ test thật đã đọc: ** `L:backend/src/test/java/com/travelai/backend/catalog/LandmarkCatalogTest.java:19` tạo fixtureSyntheticSame/Other/In active, kiểm Quảng Nam→Đà Nẵng, Thừa Thiên Huế→Huế, địa chỉ hai tỉnh→null và không trả inactive. Test backend này chưa chạy lại trong audit. `L:apps/mobile/tests/provinces.test.mjs:5`kiểm explicit address parts, chuỗi tên khách sạn không đủ để đoán tỉnh; test này đã PASS trong 30 test portable.

**Git / tích hợp: ** commit cá nhân[f6071c7](https://github.com/ngoctapcodee/travel-ai-system/commit/f6071c78759701675f23e8f7b512ef56a07c0dc7) ghiintegratelandmark/discovery; repo nhóm port 20f94229fb theo audit cũ, PR57 merged 15/11. Issue 59 nêu LandmarkCatalogTest, CatalogProvinceTest, smoke công khai và diễn tập nâng cấp. HS Report p 15–16 ghi catalog 0→2 tour/smoke 15/15 ở snapshot 15/11; không là runtime vừa chạy.

**Quản trị: ** CR-03 ghi nhận việc ngoài RACI; thêm gói/owner/WBS và test case, giảm R15 trùng tích hợp. R16 cho thấy seed thiếu tỉnh chỉ lộ trên DB cũ/image. Chất lượng gồm negative case và source migration, không chỉ UI có danh sách.

**Kết luận: ** VERIFIED đóng góp catalog theo issue/commit; PARTIAL full current acceptance. Thiếu raw prompt, task đặc thù có approval, full journey trên native/current DB. Không nhận seed/CI của Thuận, không gọi accuracy của AI được kiểm ở case catalog.

## Case 2 — Chuyến đi của tôi, hủy và hiển thị lịch sử: WBS 1.5.2

**Yêu cầu và giá trị: ** [issue13](https://github.com/AtelierMizumi/TravelAI/issues/13) giao Ngọc 1 tuần S5, phụ thuộc 1.5.1; người dùng chỉ thấy/hủy đơn của mình. Gói UI phụ thuộc backend đặt chỗ; không nhận toàn bộ booking v 1 của Đức. Spec 001 FR-008/027/030 thêm nghĩa vụ refund/audit/retention; T021/022 client journey, T016–018 lifecycle backend, T036 retention.

**Phân công/track: ** PR43 merged 09/11 là bằng chứng gói v 1; CR-01/03 ghi Ngọc viết v 2, Thuận hardening/integration. Report p 14–16 có bộ backend 15/11; full public E2Eởissue 49 vẫn OPEN. Refinement mới cho history không JSON nằm trong issue 72 OPEN, nên không tuyên bố main production đã có bản sửa.

**Chuỗi ý định→code: **

1. `spec001/spec.md:502`durable booking/ownership;`:1006`cancellation;`:1230`history. `plan.md`chọn transaction/Clock, VND, barrier, idempotency. `contracts/booking-api.md`quy định GET bookings/history và POST cancel.
2. `L:apps/mobile/src/app/(tabs)/profile.tsx`đọc danh sách đơn; route`bookings/[id]/index.tsx`hiển thị chi tiết/history và hủy qua API.
3. `L:backend/src/main/java/com/travelai/backend/booking/BookingService.java:351`cancel;`:454`history;`:540`owned→actor.requireOwner;`:553`lưu ReservationHistory;`:556`once bảo vệ retry theo operation ID/digest. Phải xem toàn transaction và DB test mới kết luận atomicity.
4. `L:apps/mobile/src/services/booking-history.ts:1`whitelist status/refund/fee; không stringify toàn payload. `sourceAccountId`hoặc obj reviewed không tự được in ra UI.

**Test thật đã đọc: ** `L:apps/mobile/tests/booking-history.test.mjs:4`kiểm refund 2730000/fee 1470000 hiển thị format Việt, không lộ private/source accountId/reviewed/{. Ca tiếp theo kiểm null/legacy raw payload không crash. Hai test case PASS trong lần audit 30 portable. Chúng chỉ chứng minh formatter, không chứng minh HTTP authorization của history, refund transaction hoặc click flow trên thiết bị.

`BookingCancellationAuditTest`và`BookingTransactionsTest`được RTM cũ liên kết cancellation/retry/ownership; NOT RUN mới. History retention/immutability đủ FR-030 và trình duyệt công khai còn thiếu.

**Review / nghiệm thu: ** source có owner guard khác với chỉ ẩn nút hủy. Reviewer cần thử caller B đọc/hủy booking A, same key retry, ledger/refund, history trước sau, lỗi từng bước và không mất booking cũ. Expected theo AC, tách test cần chạy với test đã chạy. Con người kiểm tiếng Việt, không nhận formatter test là full acceptance.

**Quản trị: ** lỗi JSON là defect trong deliverable đã cam kết; animationmớilà refinementcầnscopecontrol, không thêm chức năng bằng cách sửa lịch sửAC. #72 yêu cầu migration chỉ DB local và không merge trước demo 23/11. Chuỗi thiếu là commit/PR merge/deploy của local formatter; ghi UNKNOWN cho đích production.

## So sánh hai chuỗi bằng chứng

| Mắt xích | Catalog tỉnh | My Bookings/history |
|---|---|---|
|Requirement/WBS|#59/1.4.4 rõ|#13/1.5.2 rõ|
|Assignment|Ngọc catalog, Thuận seed|Ngọc UI; backend v1 Đức, v2 Ngọc+hardening nhóm|
|Estimate|1 tuần S5 theo dictionary|1 tuần S5 issue 13|
|Prompt gốc|Không khôi phục|Không khôi phục|
|Spec/task|FR-003/004, T011/012 chung; mapping audit|FR-008/027/030, T016–022, T036 chung|
|Implementation|Catalog resolve/services/alias|Backend owned/cancel/history, UI formatter|
|Test mới audit|province portable PASS; backend NOT RUN|formatter PASS; DB/UI journey NOT RUN|
|Git|f6071c7, PR57 merged|PR43 v1 merged; history local mới #72 OPEN|
|Acceptance|Hồ sơ 15/11 có snapshot; current native unknown|PublicE2E/APK open, stakeholder sign off trống|
