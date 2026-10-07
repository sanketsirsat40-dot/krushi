-- =====================================================================
-- KRUSHI BAJAR SAMITI (APMC) DIGITAL MANAGEMENT SYSTEM
-- COMPLETE DATABASE SCHEMA (MariaDB 10.5+ / 11.x)
-- =====================================================================

DROP DATABASE IF EXISTS krushi_bajar_samiti;
CREATE DATABASE krushi_bajar_samiti CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE krushi_bajar_samiti;

-- 1. ROLES TABLE
CREATE TABLE roles (
    role_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. USERS TABLE
CREATE TABLE users (
    user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    mobile_number VARCHAR(15) NOT NULL UNIQUE,
    email VARCHAR(120) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role_id INT NOT NULL,
    preferred_language VARCHAR(10) DEFAULT 'mr',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(role_id) ON DELETE RESTRICT,
    INDEX idx_user_mobile (mobile_number),
    INDEX idx_user_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. MARKETS / SAMITI CENTERS TABLE
CREATE TABLE markets (
    market_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    market_code VARCHAR(30) NOT NULL UNIQUE,
    market_name VARCHAR(150) NOT NULL,
    market_name_mr VARCHAR(150) NOT NULL,
    district VARCHAR(100) NOT NULL,
    taluka VARCHAR(100) NOT NULL,
    location_address TEXT NOT NULL,
    contact_phone VARCHAR(20),
    working_hours VARCHAR(100) DEFAULT '08:00 AM - 06:00 PM',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. GRAIN MASTER DATA
CREATE TABLE grain_types (
    grain_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    grain_code VARCHAR(30) NOT NULL UNIQUE,
    grain_name VARCHAR(100) NOT NULL,
    grain_name_mr VARCHAR(100) NOT NULL,
    category VARCHAR(50) DEFAULT 'Cereal',
    standard_unit VARCHAR(20) DEFAULT 'QUINTAL',
    faq_moisture_limit_pct DECIMAL(5,2) DEFAULT 12.00,
    faq_damaged_limit_pct DECIMAL(5,2) DEFAULT 4.00,
    faq_foreign_matter_limit_pct DECIMAL(5,2) DEFAULT 2.00,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. MARKET DAILY PRICES
CREATE TABLE market_prices (
    price_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    market_id BIGINT NOT NULL,
    grain_id BIGINT NOT NULL,
    min_price DECIMAL(10,2) NOT NULL,
    modal_price DECIMAL(10,2) NOT NULL,
    max_price DECIMAL(10,2) NOT NULL,
    effective_date DATE NOT NULL,
    is_published BOOLEAN DEFAULT TRUE,
    created_by BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (market_id) REFERENCES markets(market_id),
    FOREIGN KEY (grain_id) REFERENCES grain_types(grain_id),
    FOREIGN KEY (created_by) REFERENCES users(user_id),
    UNIQUE KEY uq_market_grain_date (market_id, grain_id, effective_date),
    INDEX idx_prices_effective (effective_date, grain_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. FARMERS PROFILE TABLE
CREATE TABLE farmers (
    farmer_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    full_name_mr VARCHAR(150),
    father_or_husband_name VARCHAR(150),
    village VARCHAR(100) NOT NULL,
    taluka VARCHAR(100) NOT NULL,
    district VARCHAR(100) NOT NULL,
    pincode VARCHAR(10),
    aadhaar_masked VARCHAR(20),
    bank_account_no VARCHAR(40),
    bank_ifsc VARCHAR(20),
    bank_name VARCHAR(100),
    total_land_acres DECIMAL(6,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_farmer_district (district),
    INDEX idx_farmer_village (village)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. STAFF TABLE
CREATE TABLE staff (
    staff_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    market_id BIGINT NOT NULL,
    employee_code VARCHAR(50) NOT NULL UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    designation VARCHAR(100) NOT NULL,
    assigned_counter VARCHAR(50),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (market_id) REFERENCES markets(market_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. SALE REQUESTS
CREATE TABLE sale_requests (
    request_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    request_code VARCHAR(50) NOT NULL UNIQUE,
    farmer_id BIGINT NOT NULL,
    market_id BIGINT NOT NULL,
    grain_id BIGINT NOT NULL,
    estimated_quantity DECIMAL(10,2) NOT NULL,
    unit VARCHAR(20) DEFAULT 'QUINTAL',
    status VARCHAR(30) DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (farmer_id) REFERENCES farmers(farmer_id),
    FOREIGN KEY (market_id) REFERENCES markets(market_id),
    FOREIGN KEY (grain_id) REFERENCES grain_types(grain_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. LOTS TABLE
CREATE TABLE lots (
    lot_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    lot_number VARCHAR(50) NOT NULL UNIQUE,
    request_id BIGINT NOT NULL,
    farmer_id BIGINT NOT NULL,
    market_id BIGINT NOT NULL,
    grain_id BIGINT NOT NULL,
    qr_code_hash VARCHAR(100) NOT NULL UNIQUE,
    status VARCHAR(30) DEFAULT 'CREATED',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (request_id) REFERENCES sale_requests(request_id),
    FOREIGN KEY (farmer_id) REFERENCES farmers(farmer_id),
    FOREIGN KEY (market_id) REFERENCES markets(market_id),
    FOREIGN KEY (grain_id) REFERENCES grain_types(grain_id),
    INDEX idx_lot_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. WEIGHMENTS TABLE
CREATE TABLE weighments (
    weighment_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    lot_id BIGINT NOT NULL UNIQUE,
    declared_weight DECIMAL(10,2) NOT NULL,
    gross_weight DECIMAL(10,2) NOT NULL,
    tare_weight DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    net_actual_weight DECIMAL(10,2) NOT NULL,
    unit VARCHAR(20) DEFAULT 'QUINTAL',
    operator_staff_id BIGINT NOT NULL,
    scale_identifier VARCHAR(50) DEFAULT 'Platform Scale #01',
    is_locked BOOLEAN DEFAULT TRUE,
    weighment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (lot_id) REFERENCES lots(lot_id),
    FOREIGN KEY (operator_staff_id) REFERENCES staff(staff_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. QUALITY CHECKS TABLE
CREATE TABLE quality_checks (
    quality_check_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    lot_id BIGINT NOT NULL UNIQUE,
    moisture_percentage DECIMAL(5,2) NOT NULL,
    damaged_percentage DECIMAL(5,2) NOT NULL,
    foreign_material_percentage DECIMAL(5,2) NOT NULL,
    visual_assessment VARCHAR(100) NOT NULL,
    assigned_grade VARCHAR(30) NOT NULL,
    inspection_result VARCHAR(30) NOT NULL,
    inspector_remarks TEXT,
    inspector_staff_id BIGINT NOT NULL,
    inspection_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (lot_id) REFERENCES lots(lot_id),
    FOREIGN KEY (inspector_staff_id) REFERENCES staff(staff_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. PURCHASES TABLE
CREATE TABLE purchases (
    purchase_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    purchase_code VARCHAR(50) NOT NULL UNIQUE,
    lot_id BIGINT NOT NULL UNIQUE,
    farmer_id BIGINT NOT NULL,
    verified_quantity DECIMAL(10,2) NOT NULL,
    applicable_rate DECIMAL(10,2) NOT NULL,
    gross_amount DECIMAL(12,2) NOT NULL,
    deductions_mandi_cess DECIMAL(10,2) DEFAULT 0.00,
    deductions_handling_unloading DECIMAL(10,2) DEFAULT 0.00,
    net_payable_amount DECIMAL(12,2) NOT NULL,
    status VARCHAR(30) DEFAULT 'CONFIRMED',
    purchase_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (lot_id) REFERENCES lots(lot_id),
    FOREIGN KEY (farmer_id) REFERENCES farmers(farmer_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. PAYMENTS TABLE
CREATE TABLE payments (
    payment_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    payment_reference VARCHAR(100) NOT NULL UNIQUE,
    purchase_id BIGINT NOT NULL UNIQUE,
    farmer_id BIGINT NOT NULL,
    gross_amount DECIMAL(12,2) NOT NULL,
    total_deductions DECIMAL(10,2) NOT NULL,
    net_amount DECIMAL(12,2) NOT NULL,
    payment_mode VARCHAR(50) DEFAULT 'DIRECT_BENEFIT_TRANSFER',
    payment_status VARCHAR(30) DEFAULT 'PENDING',
    payment_date TIMESTAMP NULL,
    disbursement_bank_reference VARCHAR(100),
    is_simulation_mode BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (purchase_id) REFERENCES purchases(purchase_id),
    FOREIGN KEY (farmer_id) REFERENCES farmers(farmer_id),
    INDEX idx_payment_status (payment_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
