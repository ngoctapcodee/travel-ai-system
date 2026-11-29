# Hợp Đồng Lưu Trữ & Bảo Toàn Dịch Vụ — UX 3D (Storage Preservation Contract)

**Mã phạm vi**: UX-FR010 | **Trạng thái**: Bảo toàn toàn bộ kiến trúc lưu trữ hiện có

---

## 1. Nguyên Tắc Bảo Toàn

Tuyệt đối không thay đổi bất kỳ entity JPA nào, không chạy migration SQL mới, không thay đổi logic nghiệp vụ backend, không sửa đổi endpoint hoặc payload API, và không can thiệp vào cơ chế mã hóa ngân hàng/tin nhắn hoặc định dạng bản ghi cũ. Toàn bộ các quy tắc về quyền sở hữu, vai trò, phiên đăng nhập, tồn kho, giữ chỗ tạm thời, hạn chót, báo giá, idempotency và hoàn tiền tiếp tục do máy chủ làm chủ theo quy định tại `specs/001-travelai-cross-platform/contracts/{booking-api,storage}.md`.

---

## 2. Bảo Mật Dữ Liệu Phía Client

1. Trạng thái UI trong `data-model.md` mang tính tạm thời (transient), không phải mô hình lưu trữ bền vững mới.
2. Tuyệt đối không chuyển bí mật phiên, đầu vào thẻ, khóa thao tác (operation keys) hoặc payload riêng tư vào định nghĩa tab, trạng thái dropdown hoặc nhật ký đo đạc hiệu năng.
3. Tái sử dụng các adapter vận chuyển/phiên/thử lại và sự đồng ý nhận diện AI hiện có. Lỗi mạng tuyệt đối không được biến thành trạng thái thanh toán hoặc lượt like thành công.
4. Việc lưu giữ tab trên ứng dụng native tuyệt đối không được tự ý tái tạo hoặc submit lại một thao tác khi focus trở lại màn hình. Việc đăng xuất hoặc hết hạn phiên tiếp tục do tầng xác thực hiện tại quản trị, không phụ thuộc vào trạng thái tab đang chọn cục bộ.

---

## 3. Quy Chuẩn Kiểm Thử

Kiểm thử sử dụng các fixture tổng hợp và PostgreSQL dùng một lần thông qua `scripts/test-backend.sh`; không tải lên database hoặc cấu hình riêng tư hiện có. Không cần endpoint mới; không cần migration hoặc rollback cơ sở dữ liệu. Rollback UI sử dụng các commit có phạm vi rõ ràng bảo tồn route và công việc cục bộ, tuyệt đối không dùng reset phá hủy. Các script Web/LAN/tunnel/dev và môi trường preview giữ nguyên không đổi.
