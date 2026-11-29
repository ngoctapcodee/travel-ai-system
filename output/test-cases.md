# Test cases — bộ khởi đầu

Cập nhật: 2026-11-21. Chủ trì: QC; Dev liên kết với test tự động.

Nguồn: [requirements](requirements.md), [spec chuẩn](../specs/001-travelai-cross-platform/spec.md),
[quickstart](../specs/001-travelai-cross-platform/quickstart.md).

Có 60 ca khởi đầu cho 30 FR; đây là thiết kế test, **chưa phải bộ acceptance đầy đủ**.
Tất cả ca dưới đây là **NOT RUN** trong lần tạo tài liệu này. Không dùng kết quả test lịch sử
hoặc việc API từng trả 200 để đánh dấu các ca này PASS.

## Điều kiện chung

- Chỉ dùng dữ liệu tổng hợp, database test cô lập và clock kiểm soát khi liên quan thời gian.
- Chuẩn bị hai active USER A/B, ADMIN và tài khoản blocked khi ca cần; không dùng dữ liệu thật.
- Dịch vụ ngoài dùng mock mặc định; chạy provider thật cần đúng phạm vi cho phép.
- Theo matrix FR-017 cho các nền tảng được gán; ghi riêng kết quả mỗi nền tảng.
- Case AI cần dataset/license/model/device version; ca load dùng điều kiện FR-019.
- Đối chiếu acceptance đầy đủ trong spec trước khi thực thi, bổ sung dữ liệu/bước chi tiết theo fixture thực tế.

## TC-001 — Vòng đời tài khoản và phiên: Luồng chính

- Requirement: **FR-001**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-001; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Đăng nhập bằng USER tổng hợp đang hoạt động; gọi API được bảo vệ; đăng xuất rồi gọi lại.
- Kết quả mong đợi: Đúng vai trò; sau đăng xuất phiên bị từ chối, không có mật khẩu trong phản hồi/log.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-002 — Vòng đời tài khoản và phiên: Lỗi / biên

- Requirement: **FR-001**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-001; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Dùng clock kiểm soát, gọi trước/đúng/sau hạn 7 ngày và 24 giờ không hoạt động.
- Kết quả mong đợi: Chỉ còn hiệu lực trước cả hai hạn; tại/sau một hạn bị từ chối, không có ghi trái phép.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-003 — Hồ sơ và đổi mật khẩu: Luồng chính

- Requirement: **FR-002**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-002; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: USER A cập nhật trường hồ sơ được phép; tải lại trên client khác.
- Kết quả mong đợi: Thay đổi được lưu và chỉ thuộc A.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-004 — Hồ sơ và đổi mật khẩu: Lỗi / biên

- Requirement: **FR-002**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-002; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: A gửi ID của B hoặc trường role; đổi mật khẩu với mật khẩu hiện tại sai.
- Kết quả mong đợi: Không sửa B, không nâng quyền, mật khẩu không thay đổi.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-005 — Khám phá địa điểm: Luồng chính

- Requirement: **FR-003**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-003; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Tìm địa điểm từ catalog tổng hợp; mở chi tiết kết quả.
- Kết quả mong đợi: Kết quả và chi tiết đúng bản ghi trong fixture theo bộ lọc của spec.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-006 — Khám phá địa điểm: Lỗi / biên

- Requirement: **FR-003**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-003; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Tìm từ khóa không có kết quả; mở bản ghi không khả dụng.
- Kết quả mong đợi: Có trạng thái rỗng/lỗi rõ ràng, không hiển thị chi tiết của bản ghi khác.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-007 — Khám phá tour và khách sạn: Luồng chính

- Requirement: **FR-004**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-004; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Lọc dịch vụ active theo địa điểm; mở chi tiết; xóa bộ lọc.
- Kết quả mong đợi: Đúng tập dữ liệu, địa điểm/giá; xóa lọc khôi phục tập active.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-008 — Khám phá tour và khách sạn: Lỗi / biên

- Requirement: **FR-004**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-004; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Mở dịch vụ inactive/deleted rồi thử đặt.
- Kết quả mong đợi: Không đặt được dịch vụ không còn khả dụng.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-009 — Nhận diện địa danh: Luồng chính

- Requirement: **FR-005**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-005; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Đánh giá bộ độc lập ít nhất 200 ảnh địa danh đã biết có quyền dùng, với mock/provider theo scope cho phép.
- Kết quả mong đợi: Top-1 ≥0.90; p95 ≤5 giây trong điều kiện FR-019; có manifest và ground truth.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-010 — Nhận diện địa danh: Lỗi / biên

- Requirement: **FR-005**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-005; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Đánh giá ít nhất 200 ảnh unknown/negative; thêm provider lỗi và ảnh sai định dạng.
- Kết quả mong đợi: False-known ≤0.05; unknown/lỗi rõ ràng, không bịa địa danh hoặc confidence.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-011 — Nhận diện trực tiếp vật thể văn hóa: Luồng chính

- Requirement: **FR-006**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-006; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Đánh giá 5 lớp đã chấp nhận với ít nhất 200 ảnh độc lập mỗi lớp trên hai thiết bị tham chiếu.
- Kết quả mong đợi: mAP@0.5 ≥0.75; precision mỗi lớp ≥0.85, recall ≥0.80; ≥10 FPS và p95 ≤300 ms.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-012 — Nhận diện trực tiếp vật thể văn hóa: Lỗi / biên

- Requirement: **FR-006**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-006; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Thêm ít nhất 200 unknown/negative; từ chối camera và gửi frame lỗi.
- Kết quả mong đợi: Unknown không bị trình bày là nhận diện chắc chắn; xử lý quyền/lỗi rõ ràng, có metric thất bại.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-013 — Nguồn gốc và điều kiện phát hành model: Luồng chính

- Requirement: **FR-007**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-007; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Review manifest có lớp, license, split độc lập, phiên bản artifact, provenance và rollback; chạy gate đánh giá.
- Kết quả mong đợi: Chỉ model đạt đủ ngưỡng FR-005/006 và đủ bằng chứng mới đủ điều kiện promotion.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-014 — Nguồn gốc và điều kiện phát hành model: Lỗi / biên

- Requirement: **FR-007**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-007; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Bỏ một lớp/license hoặc cho một ngưỡng không đạt rồi chạy gate.
- Kết quả mong đợi: Gate từ chối promotion, nêu chính xác bằng chứng/điều kiện thiếu.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-015 — Đặt tour/phòng bền vững: Luồng chính

- Requirement: **FR-008**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-008; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Tạo review hợp lệ, xác nhận thanh toán mô phỏng; tải lại lịch sử.
- Kết quả mong đợi: Một booking bền vững, tổng đúng giá server và CONFIRMED chỉ sau thanh toán nguyên tử.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-016 — Đặt tour/phòng bền vững: Lỗi / biên

- Requirement: **FR-008**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-008; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Gửi giá client thấp hơn hoặc retry một yêu cầu đã commit.
- Kết quả mong đợi: Không giảm giá server, không tạo trùng booking hoặc charge.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-017 — Trạng thái thanh toán trung thực: Luồng chính

- Requirement: **FR-009**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-009; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Thanh toán thành công theo phản hồi server, tải lại màn hình kết quả.
- Kết quả mong đợi: UI khớp trạng thái lưu trên server và ghi SIMULATED VND.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-018 — Trạng thái thanh toán trung thực: Lỗi / biên

- Requirement: **FR-009**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-009; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Gây timeout trước khi client nhận kết quả; sau đó retry cùng key.
- Kết quả mong đợi: Không dùng timer báo thành công; đọc lại kết quả chính thức, không trừ tiền lặp.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-019 — Bảng tin có kiểm duyệt: Luồng chính

- Requirement: **FR-010**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-010; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Tạo bài; ADMIN duyệt; active USER đọc; tác giả sửa bài.
- Kết quả mong đợi: Bài chỉ hiển thị đúng audience khi approved; sau sửa quay lại pending.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-020 — Bảng tin có kiểm duyệt: Lỗi / biên

- Requirement: **FR-010**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-010; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: B đọc/sửa bài của A trái phép; lặp like/follow.
- Kết quả mong đợi: Từ chối sửa trái phép; pending/rejected không lộ; tối đa một quan hệ và counter nhất quán.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-021 — Tin nhắn riêng tư thời gian thực: Luồng chính

- Requirement: **FR-011**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-011; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Hai active USER gửi tin; disconnect/reconnect và đọc lịch sử.
- Kết quả mong đợi: Tin có ID bền vững, đúng thứ tự, không hiển thị lặp; p95 online ≤2 giây theo FR-019.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-022 — Tin nhắn riêng tư thời gian thực: Lỗi / biên

- Requirement: **FR-011**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-011; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: USER ngoài cuộc đọc lịch sử/subscribe hoặc giả sender.
- Kết quả mong đợi: Bị từ chối; không nhận payload riêng tư hoặc ghi dưới danh tính giả.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-023 — Thông báo trong ứng dụng theo quyền: Luồng chính

- Requirement: **FR-012**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-012; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Tạo sự kiện booking; đánh dấu đọc; kiểm tra reminder ở mốc 24h/1h bằng clock.
- Kết quả mong đợi: Đúng người nhận, unread count bền vững; mỗi trigger phát tối đa một lần.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-024 — Thông báo trong ứng dụng theo quyền: Lỗi / biên

- Requirement: **FR-012**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-012; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Đổi lịch rồi chạy trigger cũ; B đọc/xóa thông báo của A; dispatch lặp.
- Kết quả mong đợi: Không phát reminder lịch cũ; từ chối B; không tạo thông báo lặp.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-025 — Phân quyền và bảo vệ thông tin nhạy cảm: Luồng chính

- Requirement: **FR-013**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-013; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Gọi thao tác được bảo vệ bằng owner/ADMIN đúng quyền; kiểm tra fixture mật khẩu hash.
- Kết quả mong đợi: Thao tác đúng quyền thành công; secret tổng hợp không lộ qua response/log/client.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-026 — Phân quyền và bảo vệ thông tin nhạy cảm: Lỗi / biên

- Requirement: **FR-013**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-013; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Gọi HTTP/WebSocket không phiên, role giả hoặc ID của người khác.
- Kết quả mong đợi: Cả hai kênh từ chối, không đọc/ghi trái phép.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-027 — Đồng ý truyền dữ liệu, retention và xóa: Luồng chính

- Requirement: **FR-014**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-014; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Dùng clock/fixture tổng hợp kiểm tra xóa/ẩn danh và restore theo từng thời hạn FR-014.
- Kết quả mong đợi: Đúng thời hạn trong spec cho active data, dữ liệu dẫn xuất và backup; có bằng chứng restore.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-028 — Đồng ý truyền dữ liệu, retention và xóa: Lỗi / biên

- Requirement: **FR-014**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-014; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Từ chối consent rồi gọi chức năng chuyển ảnh/dữ liệu cho provider.
- Kết quả mong đợi: Không có request truyền ngoài scope; không suy consent từ quyền truy cập công cụ.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-029 — Quản trị CMS có phân quyền: Luồng chính

- Requirement: **FR-015**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-015; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: ADMIN cấu hình đủ 4 policy, lịch lễ approved và giờ check-in/out rồi mở bán.
- Kết quả mong đợi: Đủ điều kiện mới mở bán; itinerary lưu đúng giờ/policy đã review.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-030 — Quản trị CMS có phân quyền: Lỗi / biên

- Requirement: **FR-015**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-015; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Thiếu/sai từng policy, lịch draft hoặc traveler gọi thao tác ADMIN.
- Kết quả mong đợi: Từ chối và nêu cấu hình thiếu; không charge hoặc cấp inventory mới.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-031 — Audit và phê duyệt thao tác phá hủy: Luồng chính

- Requirement: **FR-016**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-016; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Thực hiện mutation nhạy cảm được phép trên fixture, kiểm tra audit.
- Kết quả mong đợi: Có actor/action/target/time/outcome; không có secret.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-032 — Audit và phê duyệt thao tác phá hủy: Lỗi / biên

- Requirement: **FR-016**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-016; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Yêu cầu thao tác phá hủy chưa được duyệt hoặc dùng phê duyệt cho target khác.
- Kết quả mong đợi: Không thay đổi bản ghi ngoài phạm vi được duyệt.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-033 — Đa nền tảng và khả năng tiếp cận: Luồng chính

- Requirement: **FR-017**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-017; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Chạy cùng journey fixture trên Web/Android/iOS và CMS được gán; dùng keyboard/screen reader.
- Kết quả mong đợi: Outcome đồng nhất; control có accessible name; ghi OS/browser/device/app version.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-034 — Đa nền tảng và khả năng tiếp cận: Lỗi / biên

- Requirement: **FR-017**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-017; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Từ chối quyền, offline hoặc token hết hạn khi đổi nền tảng.
- Kết quả mong đợi: Trạng thái rõ và không vượt quyền; không dùng source reuse thay bằng chứng thiết bị.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-035 — Giữ hành vi cũ và migration có bằng chứng: Luồng chính

- Requirement: **FR-018**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-018; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Chạy baseline route/consumer và migration additive/restore trên DB tổng hợp.
- Kết quả mong đợi: Dữ liệu cũ đọc được, regression pass và rollback tương thích.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-036 — Giữ hành vi cũ và migration có bằng chứng: Lỗi / biên

- Requirement: **FR-018**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-018; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Gây migration lỗi; kiểm tra diff/local work ngoài scope.
- Kết quả mong đợi: Không ghi đè local work; phục hồi theo kế hoạch, không reset dữ liệu để test pass.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-037 — Test-first và báo cáo hoàn thành có bằng chứng: Luồng chính

- Requirement: **FR-019**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-019; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Đối chiếu FR → task → test → source/model version; chạy load 50 user/10 phút theo spec.
- Kết quả mong đợi: Gate chỉ đạt khi đủ test bắt buộc và ngưỡng p95/invariant; có điều kiện môi trường.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-038 — Test-first và báo cáo hoàn thành có bằng chứng: Lỗi / biên

- Requirement: **FR-019**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-019; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Cố đánh dấu task xong khi test fail/skip hoặc evidence cũ.
- Kết quả mong đợi: Giữ task chưa hoàn thành; báo NOT CONVERGED và blocker.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-039 — Dữ liệu ngân hàng tổng hợp: Luồng chính

- Requirement: **FR-020**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-020; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Tạo account/card SIMULATED VND; kiểm tra fee 20% cho 101/102/103 VND và refund 65% của 110 VND.
- Kết quả mong đợi: Fee lần lượt 20/20/21; refund 72, giữ 38; số tiền/ledger đối soát chính xác.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-040 — Dữ liệu ngân hàng tổng hợp: Lỗi / biên

- Requirement: **FR-020**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-020; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Dùng account của B, tiền tệ không phải VND hoặc thẻ không đăng ký.
- Kết quả mong đợi: Từ chối trước hiệu ứng; không lưu/echo dữ liệu thẻ thật, không gọi mạng thẻ thật.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-041 — Kiểm tra thẻ và công bố mô phỏng: Luồng chính

- Requirement: **FR-021**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-021; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Dùng thẻ tổng hợp ACTIVE, đúng CVV, còn hạn và đủ số dư.
- Kết quả mong đợi: Được phép đi tiếp; nhập thẻ/kết quả/receipt/history đều ghi SIMULATED.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-042 — Kiểm tra thẻ và công bố mô phỏng: Lỗi / biên

- Requirement: **FR-021**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-021; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Lần lượt sai CVV, hết hạn, locked/suspended/closed, thiếu status hoặc thiếu tiền.
- Kết quả mong đợi: Không debit/confirm; không kéo dài hold; đổi lịch thất bại giữ inventory cũ.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-043 — Trừ tiền nguyên tử và chống lặp: Luồng chính

- Requirement: **FR-022**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-022; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Gửi đồng thời retry cùng key/payload thanh toán.
- Kết quả mong đợi: Một charge/ledger/booking effect; mọi retry nhận kết quả đã commit.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-044 — Trừ tiền nguyên tử và chống lặp: Lỗi / biên

- Requirement: **FR-022**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-022; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Giữ key nhưng đổi payload hoặc gây lỗi giữa debit và ghi booking.
- Kết quả mong đợi: Từ chối conflict hoặc rollback toàn bộ, không âm tiền/charge một phần.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-045 — Tồn chỗ giới hạn và giữ chỗ: Luồng chính

- Requirement: **FR-023**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-023; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Tạo review cho phòng/ghế còn trống, kiểm tra hold trong kỳ hiệu lực.
- Kết quả mong đợi: Hold gắn đúng tài nguyên/kỳ ngày; held + confirmed không vượt capacity.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-046 — Tồn chỗ giới hạn và giữ chỗ: Lỗi / biên

- Requirement: **FR-023**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-023; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Hai người tranh chỗ cuối hoặc đặt khách vượt sức chứa phòng.
- Kết quả mong đợi: Tối đa một hold hợp lệ cho chỗ cuối; request bị từ chối không debit.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-047 — Hết hạn và giải phóng lượt giữ chỗ: Luồng chính

- Requirement: **FR-024**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-024; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Clock đi qua expiry đã cấp; chạy xử lý release nhiều lần.
- Kết quả mong đợi: Hold hết hạn được giải phóng đúng một lần.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-048 — Hết hạn và giải phóng lượt giữ chỗ: Lỗi / biên

- Requirement: **FR-024**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-024; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Thanh toán tại/sau expiry hoặc thất bại rồi retry để kéo dài hạn.
- Kết quả mong đợi: Không charge/confirm khi hết hạn; lỗi thanh toán không kéo dài expiry ban đầu.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-049 — Xác nhận sau thanh toán và vòng đời booking: Luồng chính

- Requirement: **FR-025**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-025; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Pay review còn hiệu lực và kiểm tra booking/inventory/ledger trong cùng commit.
- Kết quả mong đợi: CONFIRMED sau debit và allocation thành công; không cần approve ADMIN thêm.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-050 — Xác nhận sau thanh toán và vòng đời booking: Lỗi / biên

- Requirement: **FR-025**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-025; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Gọi legacy approve khi chưa trả tiền hoặc no-show trước grace.
- Kết quả mong đợi: Không vượt payment gate hoặc mốc grace; không có hiệu ứng tài chính trái phép.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-051 — Xem lại và đồng ý rõ trước thanh toán: Luồng chính

- Requirement: **FR-026**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-026; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Xem quote gồm lịch/khách/ghế/phòng/fee/policy/expiry rồi xác nhận digest đúng.
- Kết quả mong đợi: Lưu chính xác nội dung đã xác nhận, đúng tài khoản nguồn và tổng tiền.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-052 — Xem lại và đồng ý rõ trước thanh toán: Lỗi / biên

- Requirement: **FR-026**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-026; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Đổi dữ liệu giá/lịch hoặc dùng digest cũ khi pay.
- Kết quả mong đợi: Từ chối hoặc yêu cầu review mới; không tự chấp nhận thay đổi thay người dùng.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-053 — Hủy, hoàn tiền và nhả tồn chỗ nguyên tử: Luồng chính

- Requirement: **FR-027**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-027; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Hủy hợp lệ bởi owner (65%) hoặc ADMIN vì dịch vụ không khả dụng (100%).
- Kết quả mong đợi: Hoàn về một tài khoản nguồn; aggregate rounding đúng; ledger/history/inventory cùng transaction.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-054 — Hủy, hoàn tiền và nhả tồn chỗ nguyên tử: Lỗi / biên

- Requirement: **FR-027**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-027; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Hủy quá hạn, khác owner hoặc hai request cancel đồng thời.
- Kết quả mong đợi: Từ chối trường hợp không hợp lệ; tối đa một refund, không tăng tồn chỗ lặp.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-055 — Review đổi lịch và phí 20%: Luồng chính

- Requirement: **FR-028**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-028; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Đổi lịch CONFIRMED trong cả hai cutoff; xem phí từ giá gốc và phần ngày lễ.
- Kết quả mong đợi: Phí 20% giá gốc theo whole-VND half-up; giữ người đi/tổng khách; review rõ lịch mới.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-056 — Review đổi lịch và phí 20%: Lỗi / biên

- Requirement: **FR-028**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-028; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Qua một cutoff hoặc thiếu lịch lễ approved cho năm mới.
- Kết quả mong đợi: Không thực hiện đổi lịch; nêu thiếu điều kiện, giữ booking/inventory/số dư cũ.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-057 — Thanh toán đổi lịch và thay tồn chỗ nguyên tử: Luồng chính

- Requirement: **FR-029**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-029; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Pay review đổi lịch bằng thẻ khác còn hợp lệ thuộc cùng tài khoản nguồn.
- Kết quả mong đợi: Một debit bổ sung và một lần thay allocation; nhả allocation cũ chỉ khi commit.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-058 — Thanh toán đổi lịch và thay tồn chỗ nguyên tử: Lỗi / biên

- Requirement: **FR-029**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-029; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Thẻ khác account, chỗ mới bị chiếm hoặc lỗi payment/giữa transaction.
- Kết quả mong đợi: Không hoàn tất đổi lịch; toàn bộ lịch/capacity/số dư cũ được bảo toàn theo transaction.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-059 — Lịch sử đổi lịch đầy đủ và truy vết: Luồng chính

- Requirement: **FR-030**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-030; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Đổi lịch thành công nhiều lần; đọc history bằng owner/ADMIN được phép.
- Kết quả mong đợi: Có actor, thời gian, before/after, policy/calendar version, fee/amount và operation liên kết.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## TC-060 — Lịch sử đổi lịch đầy đủ và truy vết: Lỗi / biên

- Requirement: **FR-030**; phạm vi nền tảng theo requirements/spec.
- Tiền điều kiện: điều kiện chung và fixture phù hợp FR-030; thiết lập clock/trạng thái nêu trong bước thử.
- Bước thử: Gửi đổi lịch lỗi hoặc B đọc history A; kiểm tra request sentinel CVV trong audit.
- Kết quả mong đợi: Lịch sử kết quả đúng và bất biến theo retention; B bị từ chối; không có CVV/secret thô.
- Trạng thái: **NOT RUN**.
- Kết quả thực tế / bằng chứng / bug: chưa có.

## Ghi nhận khi thực thi

Mỗi lần chạy ghi: Run ID, TC ID, thời gian, người chạy, commit + mô tả diff local/source snapshot,
fixture/schema, platform/OS/browser/device/model, lệnh hoặc bước thực tế, expected/actual,
PASS/FAIL/BLOCKED/NOT RUN và link bằng chứng đã loại thông tin nhạy cảm. FAIL có bug thì liên kết
`bugs/BUG-NNN.md`; BLOCKED phải ghi điều kiện thiếu. Không ghi đè kết quả lần chạy cũ.

## Kiểm thử bổ sung đăng nhập — 2026-11-21

Run ID: LOGIN-20261121; HEAD f6071c7 + local diff; Expo Web tại localhost:8084,
backend localhost:8080, dữ liệu tổng hợp sau sync. Chạy thủ công trong in-app browser.
Chỉ các ca bổ sung dưới đây có kết quả; 60 ca khởi đầu chưa được chạy đầy đủ trong lượt này.

| TC ID | FR | Bước thử | Mong đợi / thực tế | Kết quả | Bug |
| --- | --- | --- | --- | --- | --- |
| TC-061 | FR-001 | Nhập email demo và mật khẩu sai, bấm Đăng nhập | Bị từ chối, ở /login và hiện lỗi tiếng Việt; thực tế khớp | PASS | BUG-001 |
| TC-062 | FR-001 | Nhập đúng thông tin USER demo, bấm Đăng nhập | Đến /profile, có hồ sơ và booking từ backend; thực tế khớp | PASS | BUG-001 |

Regression: lint/typecheck exit 0, 11/11 test hiện có pass. Bằng chứng thành công:
`/tmp/travelai-login-fixed.png`. Chưa kiểm tra lại toàn bộ auth trên native hoặc acceptance FR-001.

## Kiểm thử kết nối LAN và timeout login ngày 2026-11-21

Source: local diff hiện tại, Expo SDK 58, backend PostgreSQL demo. Đây là self-review.

| TC ID | FR | Ca kiểm tra | Kết quả và giới hạn |
| --- | --- | --- | --- |
| TC-063 | FR-017 | Dùng API cấu hình rõ khi qua tunnel; suy IP LAN đúng; không suy backend từ host public | PASS bằng 6 unit test backend-url; chưa chạy trên thiết bị |
| TC-064 | FR-001 | Mock timeout login | PASS: có thông báo login, không có hướng dẫn thanh toán; regression retry khác vẫn PASS |
| TC-065 | FR-001, FR-017 | Đăng nhập qua IP Wi-Fi, tải Web LAN | PASS trên máy chủ qua IP LAN: API login 200, Web 200; bước xác nhận iPhone còn NOT RUN |

Tổng test client lần này: 18/18 PASS; lint/typecheck PASS. BUG-002 còn chờ retest iPhone.

TC-065 tái kiểm tra ngày 2026-11-21 sau khi IP DHCP đổi: phát hiện backend đang tắt và
.env.local trỏ IP cũ; chạy lệnh demo chung mới, USER login 200/0.911s, ADMIN 200/0.735s
qua IP 172.27.2.3. Đã logout phiên test; retest iPhone vẫn NOT RUN.

## Review bổ sung sau workshop

Xem [bảng phản hồi và kết quả](reviews/workshop-improvements.md). Nguồn yêu cầu refinement
và T040–T045 đã bổ sung trong spec/tasks. Camera/native/visual review chưa đạt; migration
ngân hàng hiện có chưa được phép áp dụng. Kết quả 22 client và 62 backend test trên QA không
thay thế các ca NOT RUN trước đây hoặc toàn bộ acceptance.

## Kiểm chứng migration ngân hàng sau phê duyệt ngày 2026-11-21

5 identifier round-trip, invariants tài chính trước COMMIT, restore backup mã hóa, 4 owner
bank API và ADMIN/booking reads đều PASS. 62 backend tests, thêm 31 test hồi quy tập con
với CHECK legacy đều PASS. Không coi đây là hoàn tất các ca camera/UI còn NOT RUN.
Xem [biên bản rollout](reviews/bank-rollout-20261121.md).

### Bổ sung FR-017 — ocean depth (2026-11-21)
- TC-MOTION-01: kéo ngang >48px đổi slide, kéo dọc hoặc chạm nhẹ không đổi — unit PASS, Web drag PASS.
- TC-MOTION-02: nút trước/sau và Enter đổi slide, vòng đầu/cuối — unit + Web PASS.
- TC-MOTION-03: desktop1440/mobile390 không chồng caption; mobile scrollWidth390 — Web PASS.
- TC-MOTION-04: destination giữ link chi tiết/bản đồ, không có viewer/iframe360 — Web PASS.
- TC-MOTION-05: reduced-motion tắt transform/entry, vẫn có navigation — source review; native/device NOT RUN.
- TC-MOTION-06: hover tilt và scroll parallax — Web visual/source review; FPS/native NOT RUN.

### FR-017 Morphicons / viewport follow-up
- TC-MOTION-07: Morphicons6 cặp path, 5 mốc nội suy đều SVG hữu hạn — automated PASS.
- TC-MOTION-08: scroll impulse/progress chặn góc/tốc độ/đầu vào0 — automated PASS.
- TC-MOTION-09: support mở/đóng làm path d thay đổi rồi trở lại — Web PASS.
- TC-MOTION-10: scroll camera rotateX khác0, sau dừng rotateX/Y0 scale1 — Web PASS.
- TC-MOTION-11: tìm tour Sa Pa vẫn nhập/lọc, route hoạt động — Web PASS.
- TC-MOTION-12: chiều rộng390/1440 không tràn — Web PASS; touch/reduced-motion/FPS
  trên iPhone/Android thật NOT RUN. Export bundle không thay kết quả thiết bị.


2026-11-22: FR-010/017 heart reaction refinement — T052 code/28 tests PASS; T053 runtime visual/native/reduced-motion NOT RUN. [Evidence](reviews/heart-reaction.md).
