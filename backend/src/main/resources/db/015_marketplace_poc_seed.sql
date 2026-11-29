-- TravelAI Marketplace PoC Seed Data (WBS 9.7)
-- Safe to run repeatedly with ON CONFLICT DO NOTHING.

INSERT INTO subscription_plans (code, name, billing_cycle, duration_days, price, description, active)
VALUES
  ('PREMIUM_MONTHLY', 'TravelAI Premium Tháng', 'MONTHLY', 30, 79000.00, 'Ẩn toàn bộ quảng cáo, ưu tiên hỗ trợ đặt tour và cập nhật lịch trình.', TRUE),
  ('PREMIUM_YEARLY', 'TravelAI Premium Năm', 'YEARLY', 365, 790000.00, 'Tiết kiệm 2 tháng, ẩn toàn bộ quảng cáo suốt năm.', TRUE)
ON CONFLICT (code) DO NOTHING;

INSERT INTO ad_campaigns (id, advertiser, name, start_at, end_at, status)
VALUES
  (1001, 'VietTravel Partner', 'Khuyến mãi hè miền Trung 2026', NOW() - INTERVAL '1 day', NOW() + INTERVAL '180 days', 'ACTIVE'),
  (1002, 'Heritage Stay Partner', 'Ưu đãi nghỉ dưỡng Hội An & Đà Nẵng', NOW() - INTERVAL '1 day', NOW() + INTERVAL '180 days', 'ACTIVE')
ON CONFLICT (id) DO NOTHING;

INSERT INTO ad_banners (id, campaign_id, title, subtitle, image_url, target_url, placement, label, status)
VALUES
  (2001, 1001, 'Bay thẳng Đà Nẵng — Ưu đãi đối tác hè 2026', 'Đặt tour miền Trung cùng đối tác lữ hành được tài trợ', 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1200&q=80', '/booking/tours', 'HOME_TOP', 'Quảng cáo', 'ACTIVE'),
  (2002, 1002, 'Combo Phố Cổ Hội An 3N2Đ — Được tài trợ', 'Khám phá di sản với lịch trình trọn gói', 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80', '/booking/tours', 'TOUR_LIST', 'Được tài trợ', 'ACTIVE')
ON CONFLICT (id) DO NOTHING;
