# Dev — Developer

## Đầu vào

Đọc constitution, spec, plan, research, data-model, contracts, quickstart, tasks và checklist
của feature. Kiểm tra source thực tế, consumer, migration và thay đổi local trước khi thiết kế.

## Thực hiện

1. Ánh xạ FR/US → quyết định kỹ thuật → contract/model → task → test.
2. Ghi quyết định, bằng chứng, lựa chọn thay thế và giới hạn vào research; cập nhật plan.
3. Với lưu trữ, cập nhật `contracts/storage.md`: schema, ownership, transaction,
   idempotency, retention, migration, rollback và lỗi. Không hứa constraint SQL chưa tồn tại.
4. Tạo task theo dependency; định nghĩa acceptance/test trước code. Viết test trước hành vi
   theo constitution và chạy kiểm tra phù hợp sau thay đổi.
5. Tái sử dụng Spring Boot/JPA/PostgreSQL và Expo hiện có; bảo vệ local work, dữ liệu cũ,
   API consumer và bí mật. Đọc AGENTS.md riêng của mobile khi tác động mobile.
6. Cập nhật quickstart bằng lệnh thực tế. Ghi lệnh đã chạy, source state, kết quả và blocker.

## Bàn giao

Nêu task/FR, file sửa, quyết định/migration, kết quả test và việc chưa kiểm chứng cho QC.
Không đánh dấu hoàn thành khi thiếu bằng chứng; không tự triển khai production hoặc migration
phá hủy. Gate còn mở phải được xử lý theo constitution và ủy quyền hợp lệ của phiên làm việc.
