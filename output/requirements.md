# Danh mục yêu cầu — TravelAI

Cập nhật: 2026-11-21. Chủ trì: BA; review: QC.

Bản tra cứu tiếng Việt từ [spec chuẩn](../specs/001-travelai-cross-platform/spec.md).
Không thay thế acceptance chi tiết, ngưỡng đo hoặc quyết định đã chấp nhận trong spec.
Trạng thái nghiệm thu: **chưa xác nhận trong đợt tạo output này**.

| ID | Yêu cầu | User story | Nền tảng theo spec | Test case ban đầu |
| --- | --- | --- | --- | --- |
| FR-001 | Vòng đời tài khoản và phiên | US-01 | W/A/I; C administrator login. | TC-001, TC-002 |
| FR-002 | Hồ sơ và đổi mật khẩu | US-01 | W/A/I; C only authorized user management. | TC-003, TC-004 |
| FR-003 | Khám phá địa điểm | US-02 | W/A/I; C catalog management. | TC-005, TC-006 |
| FR-004 | Khám phá tour và khách sạn | US-02 | W/A/I; C catalog management. | TC-007, TC-008 |
| FR-005 | Nhận diện địa danh | US-03 | W/A/I; C no inference workflow assumed. | TC-009, TC-010 |
| FR-006 | Nhận diện trực tiếp vật thể văn hóa | US-03 | A/I mandatory; W live detection outside first-release scope; C no live detection workflow. | TC-011, TC-012 |
| FR-007 | Nguồn gốc và điều kiện phát hành model | US-03 | W/A/I recognition outcomes; training governance shared. | TC-013, TC-014 |
| FR-008 | Đặt tour/phòng bền vững | US-04 | W/A/I; C authorized booking decisions. | TC-015, TC-016 |
| FR-009 | Trạng thái thanh toán trung thực | US-04 | W/A/I; C only approved reconciliation visibility. | TC-017, TC-018 |
| FR-010 | Bảng tin có kiểm duyệt | US-05 | W/A/I; C moderation. | TC-019, TC-020 |
| FR-011 | Tin nhắn riêng tư thời gian thực | US-06 | W/A/I; C access to traveler conversations not assumed. | TC-021, TC-022 |
| FR-012 | Thông báo trong ứng dụng theo quyền | US-06 | W/A/I; C authorized administrative notifications. | TC-023, TC-024 |
| FR-013 | Phân quyền và bảo vệ thông tin nhạy cảm | US-01/US-07 | W/A/I/C and shared services. | TC-025, TC-026 |
| FR-014 | Đồng ý truyền dữ liệu, retention và xóa | US-01/US-03/US-05/US-06 | W/A/I/C and all data flows. | TC-027, TC-028 |
| FR-015 | Quản trị CMS có phân quyền | US-07 | C; W/A/I observe resulting authorized state. | TC-029, TC-030 |
| FR-016 | Audit và phê duyệt thao tác phá hủy | US-07 | C and all maintenance workflows. | TC-031, TC-032 |
| FR-017 | Đa nền tảng và khả năng tiếp cận | US-08 | W/A/I; C for administrative journeys. | TC-033, TC-034 |
| FR-018 | Giữ hành vi cũ và migration có bằng chứng | US-08 | W/A/I/C and shared services. | TC-035, TC-036 |
| FR-019 | Test-first và báo cáo hoàn thành có bằng chứng | US-08 | All development stages and W/A/I/C delivery. | TC-037, TC-038 |
| FR-020 | Dữ liệu ngân hàng tổng hợp | US-04 | W/A/I checkout and own history; C authorized management; shared simulated banking data. | TC-039, TC-040 |
| FR-021 | Kiểm tra thẻ và công bố mô phỏng | US-04 | W/A/I; shared simulated banking validation. | TC-041, TC-042 |
| FR-022 | Trừ tiền nguyên tử và chống lặp | US-04 | W/A/I; shared booking/banking services; C authorized transaction view. | TC-043, TC-044 |
| FR-023 | Tồn chỗ giới hạn và giữ chỗ | US-04 | W/A/I; C capacity management; shared inventory. | TC-045, TC-046 |
| FR-024 | Hết hạn và giải phóng lượt giữ chỗ | US-04 | W/A/I checkout/countdown and status; C authorized timeout configuration; shared inventory. | TC-047, TC-048 |
| FR-025 | Xác nhận sau thanh toán và vòng đời booking | US-04 | W/A/I own booking/payment history; C authorized decisions and refund visibility. | TC-049, TC-050 |
| FR-026 | Xem lại và đồng ý rõ trước thanh toán | US-04 | W/A/I; shared checkout enforcement. | TC-051, TC-052 |
| FR-027 | Hủy, hoàn tiền và nhả tồn chỗ nguyên tử | US-04 | W/A/I cancellation and own history; C authorized cancellation/history; shared banking and inventory. | TC-053, TC-054 |
| FR-028 | Review đổi lịch và phí 20% | US-04 | W/A/I; shared booking and simulated banking rules; C authorized visibility. | TC-055, TC-056 |
| FR-029 | Thanh toán đổi lịch và thay tồn chỗ nguyên tử | US-04 | W/A/I; shared booking, inventory and simulated bank; C authorized visibility. | TC-057, TC-058 |
| FR-030 | Lịch sử đổi lịch đầy đủ và truy vết | US-04 | W/A/I own booking/history; C authorized booking/transaction history. | TC-059, TC-060 |

W = Web; A = Android; I = iOS; C = CMS/quản trị. Mô tả phạm vi chi tiết giữ nguyên từ spec để tránh mở rộng quyền.

BA cập nhật spec trước khi đồng bộ bản tra cứu này. QC phải bổ sung đầy đủ ca biên,
quyền, nền tảng và dữ liệu cho từng acceptance; hai test case ban đầu/FR chưa chứng minh coverage đầy đủ.

## Review bổ sung sau workshop

Xem [bảng phản hồi và kết quả](reviews/workshop-improvements.md). Nguồn yêu cầu refinement
và T040–T045 đã bổ sung trong spec/tasks. Camera/native/visual review chưa đạt; migration
ngân hàng hiện có chưa được phép áp dụng. Kết quả 22 client và 62 backend test trên QA không
thay thế các ca NOT RUN trước đây hoặc toàn bộ acceptance.

### FR-017 cập nhật 2026-11-21 — xanh nước, tương tác chiều sâu
Yêu cầu trực tiếp: bỏ viewer 3D/360; thêm drag/scroll/click/route motion và palette xanh nước.
Nguồn: phần amendment cuối spec.md. Không thay đổi storage/API/nghiệp vụ booking.
Có nút thay thế kéo, không chiếm cuộn dọc, tôn trọng reduced-motion và màn hình hẹp.

FR-017 follow-up: Morphicons thực tế (binding riêng Web/native), chiều sâu cả viewport
khi cuộn/vuốt, nền orbit nhiều lớp, tự cân bằng và giữ điều hướng/form. Nguồn: amendment
mobile motion cuối spec.md. Native physical-device vẫn chưa nghiệm thu.


2026-11-22: FR-010/017 heart reaction refinement — T052 code/28 tests PASS; T053 runtime visual/native/reduced-motion NOT RUN. [Evidence](reviews/heart-reaction.md).
