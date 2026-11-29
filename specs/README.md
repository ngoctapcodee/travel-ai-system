# Hệ Thống Đặc Tả Kỹ Thuật Phần Mềm TravelAI (Spec Kit Master Index)

Chào mừng bạn đến với trung tâm tài liệu đặc tả kỹ thuật và kiến trúc hệ thống của dự án **TravelAI 2.0**. Toàn bộ tài liệu được xây dựng theo chuẩn **GitHub Spec Kit** kết hợp với **Hiến chương Quản trị TravelAI 2.0 (TAGF-v2.0)** nhằm đảm bảo tính minh bạch, truy vết yêu cầu (traceability) và quy chuẩn kiểm thử Test-First.

---

## 🏛️ Cấu Trúc Thư Mục Spec Kit

```
specs/
├── README.md                                  # [Tài liệu này] Mục lục & Hướng dẫn tra cứu toàn hệ thống
│
├── 001-travelai-cross-platform/               # [Gói 001] Nền tảng Đa Nền Tảng & Đặt Chỗ
│   ├── README.md                              # Tổng quan gói 001 & Ma trận 30 yêu cầu chức năng (FR)
│   ├── spec.md                                # Đặc tả yêu cầu chi tiết (SRS & Clarifications Q1–Q3)
│   ├── plan.md                                # Kế hoạch triển khai kiến trúc (Architecture & Plan)
│   ├── tasks.md                               # Danh sách 39 nhiệm vụ phân rã & các giai đoạn mở rộng
│   ├── data-model.md                          # Mô hình thực thể & chuyển đổi trạng thái giao dịch
│   ├── research.md                            # Nghiên cứu kỹ thuật & giải pháp kiến trúc cốt lõi
│   ├── quickstart.md                          # Hướng dẫn kiểm thử tự động & nghiệm thu
│   ├── contracts/                             # Hợp đồng giao tiếp hệ thống
│   │   ├── booking-api.md                     # Hợp đồng API Đặt chỗ & Ngân hàng mô phỏng
│   │   └── storage.md                         # Hợp đồng Lưu trữ & Dữ liệu PostgreSQL
│   └── checklists/                            # Bảng kiểm tra chất lượng
│       └── requirements.md                    # Tiêu chí hoàn thành yêu cầu (21/23 đạt)
│
└── 002-cinematic-3d/                          # [Gói 002] Trải nghiệm 3D Cinematic & Tối Ưu UX
    ├── README.md                              # Tổng quan gói 002 & Hướng dẫn tra cứu
    ├── spec.md                                # Đặc tả yêu cầu 3D & Tối ưu hóa chuyển động giao diện
    ├── plan.md                                # Kế hoạch kỹ thuật WebGL, Three.js & Lộ trình A–F
    ├── tasks.md                               # Danh sách nhiệm vụ phân rã & các giai đoạn cải tiến
    ├── data-model.md                          # Mô hình dữ liệu & Metadata trạng thái UX/3D
    ├── research.md                            # Nghiên cứu Three.js 0.187.0, WebGL & Reanimated
    ├── quickstart.md                          # Hướng dẫn kiểm thử UX & 10 ca nghiệm thu
    ├── audit.md                               # Báo cáo kiểm định hiện trạng repository
    ├── review-package.md                      # Hồ sơ đề xuất đánh giá kiến trúc 3D
    ├── ux-review.md                           # Báo cáo đánh giá & tối ưu hóa trải nghiệm người dùng
    ├── contracts/                             # Hợp đồng tương tác & điều hướng
    │   ├── navigation.md                      # Luồng điều hướng 5 tab hợp nhất
    │   ├── storage.md                         # Bảo toàn cơ sở dữ liệu & lưu trữ client
    │   └── ui-interactions.md                 # Tương tác cử chỉ, nút bấm 150ms & dropdown
    └── checklists/                            # Bảng kiểm tra chất lượng
        ├── requirements.md                    # Tiêu chí hoàn thành đặc tả 3D
        └── ux-quality.md                      # 30 tiêu chí chất lượng trải nghiệm UX
```

---

## 📋 Tóm Tắt Hai Gói Tính Năng Trọng Tâm

### 1. Gói 001: Phát Triển Đa Nền Tảng (`001-travelai-cross-platform`)
* **Mục tiêu**: Xây dựng nền tảng cốt lõi của TravelAI hợp nhất trên cả Web, Android và iOS từ một codebase React Native (Expo) duy nhất, kết nối với Spring Boot backend và FastAPI AI service.
* **Các trụ cột chính**:
  1. Bảo mật tài khoản với phiên mờ (opaque sessions) và băm mật khẩu PBKDF2/BCrypt.
  2. Khám phá danh lam thắng cảnh, tour du lịch và phòng khách sạn.
  3. Nhận diện địa danh qua Google Cloud Vision API và phát hiện đối tượng văn hóa thời gian thực bằng YOLO.
  4. Hệ thống đặt chỗ với ngân hàng thẻ mô phỏng (SIMULATED Mastercard), khóa hàng giao dịch nguyên tử (`booking_barrier`), chính sách giữ chỗ tạm thời (`hold timeout`), đổi lịch trình (reschedule) và hủy vé hoàn tiền 65%/100%.
  5. Mạng xã hội du lịch (Travel Feed), chat P2P thời gian thực qua WebSockets (STOMP), thông báo đẩy và nhắc lịch trước 24h/1h.
  6. Dashboard quản trị CMS với biểu đồ SVG phân tích tỷ lệ đặt chỗ.

### 2. Gói 002: Trải Nghiệm 3D Cinematic & Tối Ưu UX (`002-cinematic-3d`)
* **Mục tiêu**: Nâng cấp chất lượng giao diện, trực quan hóa di tích lịch sử bằng công nghệ 3D WebGL và tối ưu hóa hiệu năng chuyển động giao diện.
* **Các trụ cột chính**:
  1. Trình xem 3D di tích truyền thống Việt Nam bằng Three.js thuần (bản quyền MIT), chỉ tải khi người dùng yêu cầu (lazy & demand rendering) và tự động giải phóng bộ nhớ WebGL khi unmount.
  2. Tối ưu hóa chuyển động (M2 Motion): Gỡ bỏ các hiệu ứng nghiêng màn hình (tilt), thị sai xoay toàn cục gây chóng mặt; chỉ giữ lại hiệu ứng xuất hiện (reveal) nhẹ nhàng (`<= 12px`) chạy duy nhất một lần qua `IntersectionObserver`.
  3. Thanh điều hướng 5 tab chuẩn native (`expo-router` Tabs) trên mobile và Header chuẩn mực trên Desktop.
  4. Chuẩn hóa phản hồi nút bấm trong 150ms bằng độ mờ màu sắc; menu thả xuống chuẩn trợ năng WAI-ARIA.
  5. Hỗ trợ toàn diện chế độ giảm chuyển động (`useReducedMotion`).
  6. Xử lý triệt để lỗi React Hydration SSR #418 bằng component `HydrationSafeIonicon`.

---

## 📖 Hướng Dẫn Dành Cho Kỹ Sư & Đánh Giá Viên

1. **Xem tài liệu kiến trúc & nghiệp vụ**: Bắt đầu từ file `README.md` của từng gói, sau đó đọc `spec.md` để nắm rõ các yêu cầu chức năng (FR) và User Stories.
2. **Theo dõi tiến độ & công việc**: Xem file `tasks.md` của từng gói để biết danh sách các nhiệm vụ, phụ thuộc và bằng chứng thực thi.
3. **Chạy kiểm thử & xác minh**: Xem file `quickstart.md` để lấy danh sách các câu lệnh kiểm thử tự động trên máy cục bộ.
