# ADR-001: QR Thanh Toán Riêng Cho Từng Shop & Split Settlement (WBS 4.7)

- **Trạng thái:** Proposed / Research Only (Không triển khai tự động trong phạm vi PoC)
- **Ngày:** 2026-11-27
- **Liên quan:** WBS 4.4 (Shop revenue ledger), WBS 4.6 (Payout request PoC), WBS 4.7 (QR riêng cho shop)

## Bối cảnh

Trong mô hình TravelAI Marketplace, mỗi shop (đơn vị lữ hành) đăng bán tour và có nhu cầu nhận tiền từ booking của khách hàng. Một đề xuất thường gặp là tạo mã QR riêng cho từng shop khi thanh toán qua VNPay hoặc MoMo.

## Quyết định

Trong phạm vi PoC, **KHÔNG triển khai QR riêng cho từng shop và KHÔNG tự động chia tiền (split settlement)** trên cùng một Merchant ID dùng chung. Thay vào đó:

1. Toàn bộ thanh toán booking đi qua Merchant ID của nền tảng (VNPay/MoMo sandbox).
2. Khi IPN hợp lệ từ phía server xác nhận giao dịch `SUCCEEDED`, nền tảng ghi nhận bút toán doanh thu nội bộ vào `shop_ledger_entries` ở trạng thái `AVAILABLE` (hoặc `PENDING` theo chính sách giữ tiền).
3. Shop tạo yêu cầu rút tiền (`shop_payout_requests`) ở trạng thái `PENDING_REVIEW` để quản trị viên đối soát và xử lý thủ công ngoài hệ thống.

## Yêu cầu bắt buộc trước khi triển khai Sub-Merchant / Split Settlement (Production)

Để cấp QR riêng hoặc chia tiền tự động cho từng shop một cách hợp pháp và an toàn, cần đáp ứng đầy đủ các điều kiện sau:

1. **Hợp đồng & Sản phẩm từ Cổng Thanh Toán:**
   - Ký hợp đồng mô hình **Marketplace / Aggregator / Sub-merchant** với VNPay hoặc MoMo (hoặc ngân hàng thu hộ hỗ trợ tài khoản định danh/virtual account theo đối tác).
   - Không tự suy diễn rằng một Merchant ID thông thường có thể tạo QR mang tài khoản thụ hưởng của bên thứ ba.
2. **KYC / KYB cho từng Shop:**
   - Thu thập giấy phép kinh doanh, mã số thuế, thông tin đại diện pháp luật và tài khoản ngân hàng doanh nghiệp của shop theo quy định của cổng thanh toán và Ngân hàng Nhà nước.
3. **Cơ chế đối soát, hoàn tiền & phí (Reconciliation & Disputes):**
   - Xử lý rõ trách nhiệm khi khách hủy tour, chargeback, phí cổng thanh toán, hoa hồng nền tảng và thuế khấu trừ tại nguồn.
4. **Bảo mật & Tuân thủ:**
   - Không lưu trữ thông tin thẻ ngân hàng; cô lập webhook secret và chữ ký theo từng sub-merchant nếu nhà cung cấp cấp credential riêng.

## Hệ quả

- **Tích cực:** Giảm thiểu rủi ro pháp lý và kỹ thuật trong giai đoạn PoC; luồng demo end-to-end hoạt động nhất quán với ledger nội bộ và đối soát admin.
- **Hạn chế:** Chưa tự động chuyển tiền về tài khoản shop; việc giải ngân trong PoC chỉ dừng ở mức trạng thái `PENDING_REVIEW` / `APPROVED_MANUAL`.
