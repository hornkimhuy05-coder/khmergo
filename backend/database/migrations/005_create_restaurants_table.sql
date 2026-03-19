-- Migration 005: Create restaurants table
CREATE TABLE IF NOT EXISTS restaurants (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  description TEXT,
  province VARCHAR(100) NOT NULL,
  address VARCHAR(255),
  cuisine_type ENUM('khmer', 'chinese', 'western', 'thai', 'japanese') NOT NULL,
  price_range TINYINT UNSIGNED NOT NULL CHECK (price_range BETWEEN 1 AND 4),
  image_url VARCHAR(500),
  latitude DECIMAL(10, 7),
  longitude DECIMAL(10, 7),
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
