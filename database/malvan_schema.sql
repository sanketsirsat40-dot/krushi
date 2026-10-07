-- =====================================================================
-- KRUSHI BAJAR SAMITI (APMC) MALVAN - DATABASE SCHEMA
-- कृषी उत्पन्न बाजार समिती मालवण, जि. सिंधुदुर्ग
-- Database: MySQL 8.0+ / MariaDB 10.5+
-- =====================================================================

CREATE DATABASE IF NOT EXISTS krushi_bajar_samiti_malvan
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE krushi_bajar_samiti_malvan;

-- 1. ROLES TABLE
CREATE TABLE IF NOT EXISTS roles (
  role_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  description VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. USERS TABLE
CREATE TABLE IF NOT EXISTS users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(60) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  registration_number VARCHAR(60) UNIQUE,
  mobile_number VARCHAR(15) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  full_name_mr VARCHAR(150),
  role_id INT NOT NULL,
  village VARCHAR(100),
  taluka VARCHAR(100) DEFAULT 'Malvan',
  district VARCHAR(100) DEFAULT 'Sindhudurg',
  preferred_language VARCHAR(5) DEFAULT 'mr',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_users_role FOREIGN KEY (role_id) REFERENCES roles (role_id)
) ENGINE=InnoDB;

-- 3. MARKETS / APMC YARDS TABLE
CREATE TABLE IF NOT EXISTS markets (
  market_id INT AUTO_INCREMENT PRIMARY KEY,
  market_code VARCHAR(30) NOT NULL UNIQUE,
  market_name VARCHAR(120) NOT NULL,
  market_name_mr VARCHAR(150) NOT NULL,
  district VARCHAR(80) NOT NULL,
  taluka VARCHAR(80) NOT NULL,
  location_address VARCHAR(255) NOT NULL,
  contact_phone VARCHAR(20) NOT NULL,
  working_hours VARCHAR(60) NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 4. GRAIN & COMMODITY MASTER TABLE (Cashew, Alphonso Mango, Coconut, Kokum, Paddy, Betel Nut)
CREATE TABLE IF NOT EXISTS grain_types (
  grain_id INT AUTO_INCREMENT PRIMARY KEY,
  grain_code VARCHAR(30) NOT NULL UNIQUE,
  grain_name VARCHAR(100) NOT NULL,
  grain_name_mr VARCHAR(120) NOT NULL,
  category VARCHAR(50) NOT NULL,
  standard_unit VARCHAR(20) DEFAULT 'QUINTAL',
  faq_moisture_limit_pct DECIMAL(5,2) NOT NULL,
  faq_damaged_limit_pct DECIMAL(5,2) NOT NULL,
  faq_foreign_matter_limit_pct DECIMAL(5,2) NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 5. DAILY MARKET PRICES
CREATE TABLE IF NOT EXISTS market_prices (
  price_id INT AUTO_INCREMENT PRIMARY KEY,
  market_id INT NOT NULL,
  grain_id INT NOT NULL,
  min_price DECIMAL(10,2) NOT NULL,
  modal_price DECIMAL(10,2) NOT NULL,
  max_price DECIMAL(10,2) NOT NULL,
  effective_date DATE NOT NULL,
  trend ENUM('up', 'down', 'stable') DEFAULT 'stable',
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_prices_market FOREIGN KEY (market_id) REFERENCES markets (market_id),
  CONSTRAINT fk_prices_grain FOREIGN KEY (grain_id) REFERENCES grain_types (grain_id),
  UNIQUE KEY uk_market_grain_date (market_id, grain_id, effective_date)
) ENGINE=InnoDB;

-- 6. FARMER SALE REQUESTS
CREATE TABLE IF NOT EXISTS sale_requests (
  request_id INT AUTO_INCREMENT PRIMARY KEY,
  request_code VARCHAR(40) NOT NULL UNIQUE,
  farmer_id INT NOT NULL,
  farmer_name VARCHAR(120) NOT NULL,
  farmer_mobile VARCHAR(15) NOT NULL,
  market_id INT NOT NULL,
  grain_id INT NOT NULL,
  grain_name VARCHAR(100) NOT NULL,
  grain_name_mr VARCHAR(120) NOT NULL,
  approx_quantity DECIMAL(10,2) NOT NULL,
  unit VARCHAR(20) DEFAULT 'QUINTAL',
  expected_price_per_unit DECIMAL(10,2),
  crop_year VARCHAR(30),
  expected_selling_date DATE,
  village_location VARCHAR(100),
  remarks TEXT,
  status ENUM('PENDING', 'SCHEDULED', 'APPROVED', 'REJECTED', 'COMPLETED') DEFAULT 'PENDING',
  scheduled_date DATE,
  time_slot VARCHAR(50),
  collection_gate VARCHAR(80),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_requests_user FOREIGN KEY (farmer_id) REFERENCES users (user_id),
  CONSTRAINT fk_requests_market FOREIGN KEY (market_id) REFERENCES markets (market_id),
  CONSTRAINT fk_requests_grain FOREIGN KEY (grain_id) REFERENCES grain_types (grain_id)
) ENGINE=InnoDB;

-- 7. GATE QUEUE TOKENS
CREATE TABLE IF NOT EXISTS queue_tokens (
  token_id INT AUTO_INCREMENT PRIMARY KEY,
  token_number VARCHAR(30) NOT NULL UNIQUE,
  request_id INT NOT NULL,
  farmer_name VARCHAR(120) NOT NULL,
  vehicle_number VARCHAR(30) NOT NULL,
  arrival_gate VARCHAR(60) NOT NULL,
  status ENUM('WAITING', 'CALLED', 'WEIGHING', 'COMPLETED') DEFAULT 'WAITING',
  arrival_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_tokens_request FOREIGN KEY (request_id) REFERENCES sale_requests (request_id)
) ENGINE=InnoDB;

-- 8. CENTRAL LOTS
CREATE TABLE IF NOT EXISTS lots (
  lot_id INT AUTO_INCREMENT PRIMARY KEY,
  lot_number VARCHAR(40) NOT NULL UNIQUE,
  request_id INT NOT NULL,
  token_id INT NOT NULL,
  token_number VARCHAR(30) NOT NULL,
  farmer_id INT NOT NULL,
  farmer_name VARCHAR(120) NOT NULL,
  farmer_mobile VARCHAR(15) NOT NULL,
  village VARCHAR(100),
  grain_id INT NOT NULL,
  grain_name VARCHAR(100) NOT NULL,
  grain_name_mr VARCHAR(120) NOT NULL,
  vehicle_number VARCHAR(30) NOT NULL,
  qr_code VARCHAR(100) NOT NULL,
  status ENUM('CREATED', 'WEIGHED', 'INSPECTED', 'OFFER_MADE', 'PURCHASED', 'DISPUTED') DEFAULT 'CREATED',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_lots_request FOREIGN KEY (request_id) REFERENCES sale_requests (request_id),
  CONSTRAINT fk_lots_token FOREIGN KEY (token_id) REFERENCES queue_tokens (token_id)
) ENGINE=InnoDB;

-- 9. DUAL-SCALE WEIGHMENTS
CREATE TABLE IF NOT EXISTS weighments (
  weighment_id INT AUTO_INCREMENT PRIMARY KEY,
  lot_id INT NOT NULL UNIQUE,
  declared_quantity DECIMAL(10,2) NOT NULL,
  gross_weight DECIMAL(10,2) NOT NULL,
  tare_weight DECIMAL(10,2) NOT NULL,
  net_actual_weight DECIMAL(10,2) NOT NULL,
  scale_identifier VARCHAR(80) NOT NULL,
  weighed_by_clerk VARCHAR(100) NOT NULL,
  weighed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_locked BOOLEAN DEFAULT TRUE,
  correction_pending BOOLEAN DEFAULT FALSE,
  proposed_correction_weight DECIMAL(10,2),
  correction_reason TEXT,
  CONSTRAINT fk_weighments_lot FOREIGN KEY (lot_id) REFERENCES lots (lot_id)
) ENGINE=InnoDB;

-- 10. QUALITY INSPECTION
CREATE TABLE IF NOT EXISTS quality_checks (
  check_id INT AUTO_INCREMENT PRIMARY KEY,
  lot_id INT NOT NULL UNIQUE,
  moisture_percentage DECIMAL(5,2) NOT NULL,
  damaged_percentage DECIMAL(5,2) NOT NULL,
  foreign_material_percentage DECIMAL(5,2) NOT NULL,
  visual_assessment VARCHAR(255) NOT NULL,
  assigned_grade ENUM('GRADE_A', 'GRADE_B', 'GRADE_C', 'REJECTED') NOT NULL,
  inspection_result ENUM('ACCEPTED', 'DOWNGRADED', 'REJECTED') NOT NULL,
  inspector_name VARCHAR(100) NOT NULL,
  inspector_remarks TEXT,
  inspected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_quality_lot FOREIGN KEY (lot_id) REFERENCES lots (lot_id)
) ENGINE=InnoDB;

-- 11. PURCHASE OFFERS
CREATE TABLE IF NOT EXISTS purchase_offers (
  offer_id INT AUTO_INCREMENT PRIMARY KEY,
  offer_code VARCHAR(40) NOT NULL UNIQUE,
  lot_id INT NOT NULL UNIQUE,
  offered_rate_per_unit DECIMAL(10,2) NOT NULL,
  total_offer_amount DECIMAL(12,2) NOT NULL,
  offer_type VARCHAR(50) DEFAULT 'FIXED_COMMITTEE_PRICE',
  status ENUM('PENDING_FARMER_ACCEPTANCE', 'ACCEPTED_BY_FARMER', 'REJECTED_BY_FARMER') DEFAULT 'PENDING_FARMER_ACCEPTANCE',
  created_by_supervisor VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  responded_at TIMESTAMP NULL,
  CONSTRAINT fk_offers_lot FOREIGN KEY (lot_id) REFERENCES lots (lot_id)
) ENGINE=InnoDB;

-- 12. PROCUREMENT PURCHASES (FORM-J)
CREATE TABLE IF NOT EXISTS purchases (
  purchase_id INT AUTO_INCREMENT PRIMARY KEY,
  purchase_code VARCHAR(40) NOT NULL UNIQUE,
  lot_id INT NOT NULL UNIQUE,
  farmer_id INT NOT NULL,
  farmer_name VARCHAR(120) NOT NULL,
  grain_name VARCHAR(100) NOT NULL,
  grain_name_mr VARCHAR(120) NOT NULL,
  verified_quantity DECIMAL(10,2) NOT NULL,
  applicable_rate DECIMAL(10,2) NOT NULL,
  gross_amount DECIMAL(12,2) NOT NULL,
  deductions_mandi_cess DECIMAL(10,2) NOT NULL,
  deductions_handling_unloading DECIMAL(10,2) NOT NULL,
  net_payable_amount DECIMAL(12,2) NOT NULL,
  purchase_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status ENUM('CONFIRMED', 'CANCELLED') DEFAULT 'CONFIRMED',
  CONSTRAINT fk_purchases_lot FOREIGN KEY (lot_id) REFERENCES lots (lot_id)
) ENGINE=InnoDB;

-- 13. APMC CASH COUNTER PAYMENTS
CREATE TABLE IF NOT EXISTS payments (
  payment_id INT AUTO_INCREMENT PRIMARY KEY,
  payment_reference VARCHAR(40) NOT NULL UNIQUE,
  purchase_id INT NOT NULL UNIQUE,
  purchase_code VARCHAR(40) NOT NULL,
  farmer_id INT NOT NULL,
  farmer_name VARCHAR(120) NOT NULL,
  gross_amount DECIMAL(12,2) NOT NULL,
  total_deductions DECIMAL(10,2) NOT NULL,
  net_amount DECIMAL(12,2) NOT NULL,
  payment_mode VARCHAR(60) DEFAULT 'Mandi Cash Counter (रोख काऊंटर)',
  payment_status ENUM('PENDING', 'PROCESSING', 'PAID', 'FAILED') DEFAULT 'PENDING',
  payment_date TIMESTAMP NULL,
  disbursement_reference VARCHAR(60),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_payments_purchase FOREIGN KEY (purchase_id) REFERENCES purchases (purchase_id)
) ENGINE=InnoDB;

-- 14. GRIEVANCES & COMPLAINTS
CREATE TABLE IF NOT EXISTS complaints (
  complaint_id INT AUTO_INCREMENT PRIMARY KEY,
  complaint_code VARCHAR(40) NOT NULL UNIQUE,
  farmer_id INT NOT NULL,
  farmer_name VARCHAR(120) NOT NULL,
  lot_id INT,
  category VARCHAR(50) NOT NULL,
  subject VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  status ENUM('OPEN', 'UNDER_REVIEW', 'RESOLVED', 'REJECTED') DEFAULT 'OPEN',
  official_response TEXT,
  resolved_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 15. IMMUTABLE AUDIT TRAIL
CREATE TABLE IF NOT EXISTS audit_logs (
  audit_id INT AUTO_INCREMENT PRIMARY KEY,
  action_type VARCHAR(60) NOT NULL,
  module_name VARCHAR(60) NOT NULL,
  record_id VARCHAR(60) NOT NULL,
  user_name VARCHAR(100) NOT NULL,
  user_role VARCHAR(50) NOT NULL,
  reason TEXT,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
