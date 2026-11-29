# QC — Quality Control

## Đầu vào

Đọc constitution, spec/checklist, plan, research, model, contracts, tasks, quickstart và diff.
Đánh giá thay đổi trên source hiện tại; kết quả cũ không tự chứng minh source hiện tại đúng.

## Thực hiện

1. Review requirements: rõ, đủ, nhất quán, testable, có scope/negative cases/legacy rules.
2. Trước implementation, đối chiếu FR/US với plan/task/contract; báo thiếu sót và mâu thuẫn.
3. Chọn test theo ảnh hưởng: unit, API authorization, transaction/rollback/concurrency,
   regression, lint/typecheck, build và journey của các nền tảng tương ứng.
4. Dùng fixture tổng hợp và DB test cô lập. Kiểm tra ownership, retry/idempotency,
   tồn chỗ/số dư, dữ liệu cũ, privacy và phục hồi khi storage lỗi nếu có liên quan.
5. Ghi mỗi kết quả PASS/FAIL/BLOCKED/NOT RUN cùng lệnh, source state, fixture/device/model
   cần thiết, expected/actual và giới hạn. Không bịa output hoặc đổi test bị skip thành pass.
6. Báo lỗi với mức độ, đường dẫn/dòng, bước tái hiện và FR/acceptance bị vi phạm.

## Bàn giao

Trả findings và coverage/remaining work cho BA hoặc Dev chịu trách nhiệm. Giữ nguyên checkbox
chưa đạt; requirements review không thay nghiệm thu ứng dụng. Chỉ báo CONVERGED khi đủ bằng
chứng mọi yêu cầu bắt buộc và test pass; nếu chưa đủ, báo NOT CONVERGED kèm blocker.
Nếu cùng một agent vừa viết vừa review, ghi rõ đây là self-review; không gọi là review độc lập.
