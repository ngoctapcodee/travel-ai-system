# Bảng Kiểm Tra Chất Lượng Đặc Tả: Cinematic 3D (Specification Quality Checklist)

* **Ngày tạo**: 2026-11-21 (Cập nhật M2: 2026-11-22)
* **Tính năng**: [spec.md](../spec.md)
* **Quyền đánh giá**: Tự đánh giá quy trình Specify; dấu tick thể hiện chất lượng tài liệu được chấp thuận, không phải nghiệm thu mã nguồn lúc runtime.

---

## 1. Chất Lượng Nội Dung (Content Quality)

- [x] Giá trị người dùng, các tác nhân và thứ tự ưu tiên của User Stories được định nghĩa rõ ràng.
- [x] Hoàn thành toàn bộ các phần mẫu bắt buộc; các nền tảng bắt buộc và ràng buộc bảo toàn mã nguồn được tách biệt với đề xuất thiết kế.
- [x] Các yêu cầu có mã định danh ổn định (C3D-FR-xxx / UX-FR-xxx) và kịch bản thành công/thất bại quan sát được.
- [x] Phạm vi phân định rành mạch giữa lát cắt dọc đầu tiên (first slice) với các tính năng điểm đến/AI mở rộng sau này.

---

## 2. Tính Đầy Đủ Của Yêu Cầu (Requirement Completeness)

- [x] Các trường hợp tải chậm, thất bại, quyền riêng tư, bản quyền mô hình, khả năng tiếp cận (trợ năng) và vòng đời được nhận diện đầy đủ.
- [x] Toàn bộ API, dữ liệu, công việc cục bộ và lịch sử chuyển động trước đó được bảo toàn nguyên vẹn.
- [x] Mọi yêu cầu chức năng (FR) đều xác định phương pháp xác minh kiểm thử.
- [ ] Định danh mô hình 3D liên kết chính xác, phiên bản giấy phép bản quyền, định dạng/dung lượng/kết cấu có thể tải về được xác minh.
- [ ] Tính tương thích SDK/HĐH và giao thức đo đạc hiệu năng trên thiết bị được hỗ trợ được chấp thuận.
- [ ] Các đề xuất ngân sách chỉ số số học bổ sung được chấp thuận hoặc điều chỉnh.

---

## 3. Mức Độ Sẵn Sàng Của Tính Năng (Feature Readiness)

- [x] Đặc tả yêu cầu sửa đổi UX được phê duyệt chính thức — Thông điệp APPROVED ngày 22/11/2026 cho 10 yêu cầu / 13 ca kiểm thử.
- [ ] Kế hoạch chính thức, bộ test harness thực thi được và giao thức đo đạc thiết bị thực tế hoàn tất.

---

## 4. Rà Soát Sửa Đổi M2 (M2 Specification Amendment)

- [x] Ma trận Giữ lại / Tối ưu / Loại bỏ (Keep/Optimize/Remove) cho chuyển động giao diện được chấp thuận.
- [x] Ranh giới hiệu ứng xuất hiện (reveal), hero, chuyển trang, ánh sáng môi trường, chế độ giảm chuyển động, SSR và vòng đời được rà soát.
- [x] Cập nhật kế hoạch, danh sách nhiệm vụ, hợp đồng và checklist trước khi ủy quyền triển khai mới.
