-- Cho phép lưu ảnh địa điểm dạng data URL; sao lưu và kiểm thử trước khi áp dụng.
ALTER TABLE places ALTER COLUMN image_url TYPE text;
