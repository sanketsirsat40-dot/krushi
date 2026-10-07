-- =====================================================================
-- KRUSHI BAJAR SAMITI (APMC) DIGITAL MANAGEMENT SYSTEM
-- COMPLETE DATABASE SCHEMA (MySQL 8.0+)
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
) ENGINE=InnoDB;

-- 2. USERS TABLE
CREATE TABLE users (
    user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    mobile_number VARCHAR(15) NOT NULL UNIQUE,
    email VARCHAR(120) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role_id INT NOT NULL,
    preferred_language VARCHAR(10) DEFAULT 'mr', -- 'mr' (Marathi) or 'en' (English)
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(role_id) ON DELETE RESTRICT,
    INDEX idx_user_mobile (mobile_number),
    INDEX idx_user_username (username)
) ENGINE=InnoDB;

-- 3. MARKETS / SAMITI CENTERS TABLE
CREATE TABLE markets (
    market_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    market_code VARCHAR(30) NOT NULL UNIQUE,
    market_name VARCHAR(150) NOT NULL,
    market_name_mr VARCHAR(150) NOT NULL,
    state VARCHAR(100) DEFAULT 'Maharashtra',
    district VARCHAR(100) NOT NULL,
    taluka VARCHAR(100) NOT NULL,
    location_address TEXT NOT NULL,
    contact_phone VARCHAR(20),
    working_hours VARCHAR(100) DEFAULT '08:00 AM - 06:00 PM',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 4. GRAIN MASTER DATA
CREATE TABLE grain_types (
    grain_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    grain_code VARCHAR(30) NOT NULL UNIQUE,
    grain_name VARCHAR(100) NOT NULL,
    grain_name_mr VARCHAR(100) NOT NULL,
    category VARCHAR(50) DEFAULT 'Cereal', -- Cereal, Pulse, Oilseed, etc.
    standard_unit VARCHAR(20) DEFAULT 'QUINTAL', -- QUINTAL / KG
    faq_moisture_limit_pct DECIMAL(5,2) DEFAULT 12.00,
    faq_damaged_limit_pct DECIMAL(5,2) DEFAULT 4.00,
    faq_foreign_matter_limit_pct DECIMAL(5,2) DEFAULT 2.00,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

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
) ENGINE=InnoDB;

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
    INDEX idx_farmer_district_taluka (district, taluka)
) ENGINE=InnoDB;

-- 7. STAFF PROFILES TABLE
CREATE TABLE staff (
    staff_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    market_id BIGINT NOT NULL,
    employee_code VARCHAR(50) NOT NULL UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    designation VARCHAR(100) NOT NULL, -- 'Weighment Clerk', 'Quality Inspector', 'Gate Operator'
    assigned_counter VARCHAR(50),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (market_id) REFERENCES markets(market_id)
) ENGINE=InnoDB;

-- 8. SALE REQUESTS
CREATE TABLE sale_requests (
    request_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    request_code VARCHAR(50) NOT NULL UNIQUE, -- e.g. REQ-2026-0001
    farmer_id BIGINT NOT NULL,
    market_id BIGINT NOT NULL,
    grain_id BIGINT NOT NULL,
    approx_quantity DECIMAL(10,2) NOT NULL,
    unit VARCHAR(20) DEFAULT 'QUINTAL',
    expected_selling_date DATE NOT NULL,
    expected_price_per_unit DECIMAL(10,2),
    crop_year VARCHAR(20) NOT NULL,
    village_location VARCHAR(150) NOT NULL,
    remarks TEXT,
    status ENUM('PENDING', 'APPROVED', 'REJECTED', 'SCHEDULED', 'ARRIVED', 'COMPLETED', 'CANCELLED') DEFAULT 'PENDING',
    rejection_reason TEXT,
    reviewed_by BIGINT,
    reviewed_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (farmer_id) REFERENCES farmers(farmer_id),
    FOREIGN KEY (market_id) REFERENCES markets(market_id),
    FOREIGN KEY (grain_id) REFERENCES grain_types(grain_id),
    FOREIGN KEY (reviewed_by) REFERENCES users(user_id),
    INDEX idx_req_status (status),
    INDEX idx_req_farmer (farmer_id)
) ENGINE=InnoDB;

-- 9. ARRIVAL SLOTS / SCHEDULE
CREATE TABLE arrival_slots (
    slot_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    request_id BIGINT NOT NULL UNIQUE,
    scheduled_date DATE NOT NULL,
    scheduled_time_slot VARCHAR(50) NOT NULL, -- e.g. '09:00 AM - 11:00 AM'
    collection_gate VARCHAR(50) DEFAULT 'Gate No. 1',
    status ENUM('SCHEDULED', 'CHECKED_IN', 'EXPIRED', 'RESCHEDULED') DEFAULT 'SCHEDULED',
    scheduled_by BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (request_id) REFERENCES sale_requests(request_id),
    FOREIGN KEY (scheduled_by) REFERENCES users(user_id)
) ENGINE=InnoDB;

-- 10. TOKENS & QUEUE
CREATE TABLE tokens (
    token_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    token_number VARCHAR(30) NOT NULL UNIQUE, -- e.g. KBS-1025
    request_id BIGINT NOT NULL,
    farmer_id BIGINT NOT NULL,
    queue_position INT NOT NULL,
    vehicle_number VARCHAR(30),
    arrival_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('WAITING', 'WEIGHING', 'QUALITY_CHECK', 'AUCTION_READY', 'COMPLETED', 'CANCELLED') DEFAULT 'WAITING',
    created_by BIGINT NOT NULL,
    FOREIGN KEY (request_id) REFERENCES sale_requests(request_id),
    FOREIGN KEY (farmer_id) REFERENCES farmers(farmer_id),
    FOREIGN KEY (created_by) REFERENCES users(user_id),
    INDEX idx_token_status (status)
) ENGINE=InnoDB;

-- 11. CENTRAL LOTS TABLE (CORE TRACEABILITY ANCHOR)
CREATE TABLE lots (
    lot_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    lot_number VARCHAR(50) NOT NULL UNIQUE, -- e.g. LOT-2026-00001
    request_id BIGINT NOT NULL,
    farmer_id BIGINT NOT NULL,
    market_id BIGINT NOT NULL,
    grain_id BIGINT NOT NULL,
    token_id BIGINT NOT NULL,
    qr_code_hash VARCHAR(100) NOT NULL UNIQUE,
    status ENUM('CREATED', 'WEIGHED', 'INSPECTED', 'OFFER_MADE', 'PURCHASED', 'PAYMENT_PENDING', 'PAID', 'DISPUTED') DEFAULT 'CREATED',
    created_by BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (request_id) REFERENCES sale_requests(request_id),
    FOREIGN KEY (farmer_id) REFERENCES farmers(farmer_id),
    FOREIGN KEY (market_id) REFERENCES markets(market_id),
    FOREIGN KEY (grain_id) REFERENCES grain_types(grain_id),
    FOREIGN KEY (token_id) REFERENCES tokens(token_id),
    FOREIGN KEY (created_by) REFERENCES users(user_id),
    INDEX idx_lot_number (lot_number),
    INDEX idx_lot_status (status)
) ENGINE=InnoDB;

-- 12. MANUAL WEIGHMENTS
CREATE TABLE weighments (
    weighment_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    lot_id BIGINT NOT NULL UNIQUE,
    declared_weight DECIMAL(10,2) NOT NULL,
    gross_weight DECIMAL(10,2) NOT NULL,
    tare_weight DECIMAL(10,2) DEFAULT 0.00,
    net_actual_weight DECIMAL(10,2) NOT NULL,
    unit VARCHAR(20) DEFAULT 'QUINTAL',
    weighment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    operator_staff_id BIGINT NOT NULL,
    scale_identifier VARCHAR(50) DEFAULT 'Platform Scale #03',
    is_locked BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (lot_id) REFERENCES lots(lot_id),
    FOREIGN KEY (operator_staff_id) REFERENCES staff(staff_id)
) ENGINE=InnoDB;

-- 13. WEIGHMENT CORRECTION REQUESTS (AUDITED SUPERVISOR WORKFLOW)
CREATE TABLE weighment_corrections (
    correction_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    weighment_id BIGINT NOT NULL,
    lot_id BIGINT NOT NULL,
    original_net_weight DECIMAL(10,2) NOT NULL,
    proposed_net_weight DECIMAL(10,2) NOT NULL,
    reason TEXT NOT NULL,
    requested_by BIGINT NOT NULL,
    reviewed_by BIGINT,
    status ENUM('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'PENDING',
    supervisor_remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewed_at TIMESTAMP NULL,
    FOREIGN KEY (weighment_id) REFERENCES weighments(weighment_id),
    FOREIGN KEY (lot_id) REFERENCES lots(lot_id),
    FOREIGN KEY (requested_by) REFERENCES users(user_id),
    FOREIGN KEY (reviewed_by) REFERENCES users(user_id)
) ENGINE=InnoDB;

-- 14. GRAIN PHOTOGRAPHS (EVIDENCE RECORD - NO AI AUTOMATION)
CREATE TABLE grain_photos (
    photo_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    lot_id BIGINT NOT NULL,
    filename VARCHAR(255) NOT NULL,
    storage_path VARCHAR(500) NOT NULL,
    file_size_bytes BIGINT NOT NULL,
    mime_type VARCHAR(50) DEFAULT 'image/jpeg',
    captured_via ENUM('DEVICE_CAMERA', 'FILE_UPLOAD') DEFAULT 'DEVICE_CAMERA',
    uploaded_by BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (lot_id) REFERENCES lots(lot_id),
    FOREIGN KEY (uploaded_by) REFERENCES users(user_id)
) ENGINE=InnoDB;

-- 15. MANUAL QUALITY INSPECTIONS (HUMAN INSPECTOR STAMP)
CREATE TABLE quality_checks (
    quality_check_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    lot_id BIGINT NOT NULL UNIQUE,
    moisture_percentage DECIMAL(5,2) NOT NULL,
    damaged_percentage DECIMAL(5,2) NOT NULL,
    foreign_material_percentage DECIMAL(5,2) NOT NULL,
    visual_assessment VARCHAR(100) NOT NULL, -- Clean, Luster Good, Slightly Discolored, etc.
    assigned_grade ENUM('GRADE_A', 'GRADE_B', 'GRADE_C', 'FAQ', 'BELOW_STANDARD') NOT NULL,
    inspection_result ENUM('ACCEPTED', 'CONDITIONAL_ACCEPT', 'REJECTED') NOT NULL,
    inspector_remarks TEXT,
    inspector_staff_id BIGINT NOT NULL,
    inspection_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (lot_id) REFERENCES lots(lot_id),
    FOREIGN KEY (inspector_staff_id) REFERENCES staff(staff_id)
) ENGINE=InnoDB;

-- 16. PURCHASE OFFERS & AUCTIONS
CREATE TABLE purchase_offers (
    offer_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    offer_code VARCHAR(50) NOT NULL UNIQUE,
    lot_id BIGINT NOT NULL,
    offer_type ENUM('FIXED_COMMITTEE_PRICE', 'AUCTION_BID', 'MSP_SCHEME') DEFAULT 'FIXED_COMMITTEE_PRICE',
    offered_rate_per_unit DECIMAL(10,2) NOT NULL,
    total_offer_amount DECIMAL(12,2) NOT NULL,
    status ENUM('PENDING_FARMER_ACCEPTANCE', 'ACCEPTED_BY_FARMER', 'REJECTED_BY_FARMER', 'SUPERVISOR_APPROVED', 'CANCELLED') DEFAULT 'PENDING_FARMER_ACCEPTANCE',
    supervisor_approver_id BIGINT,
    offer_expiry_time TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (lot_id) REFERENCES lots(lot_id),
    FOREIGN KEY (supervisor_approver_id) REFERENCES users(user_id)
) ENGINE=InnoDB;

-- 17. PURCHASES (COMMITTED PROCUREMENT TRANSACTION)
CREATE TABLE purchases (
    purchase_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    purchase_code VARCHAR(50) NOT NULL UNIQUE, -- e.g. PUR-2026-0001
    lot_id BIGINT NOT NULL UNIQUE,
    farmer_id BIGINT NOT NULL,
    offer_id BIGINT NOT NULL,
    verified_quantity DECIMAL(10,2) NOT NULL,
    applicable_rate DECIMAL(10,2) NOT NULL,
    gross_amount DECIMAL(12,2) NOT NULL,
    deductions_mandi_cess DECIMAL(10,2) DEFAULT 0.00,
    deductions_handling_unloading DECIMAL(10,2) DEFAULT 0.00,
    net_payable_amount DECIMAL(12,2) NOT NULL,
    purchase_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('CONFIRMED', 'CANCELLED') DEFAULT 'CONFIRMED',
    created_by BIGINT NOT NULL,
    FOREIGN KEY (lot_id) REFERENCES lots(lot_id),
    FOREIGN KEY (farmer_id) REFERENCES farmers(farmer_id),
    FOREIGN KEY (offer_id) REFERENCES purchase_offers(offer_id),
    FOREIGN KEY (created_by) REFERENCES users(user_id)
) ENGINE=InnoDB;

-- 18. PAYMENTS (DISBURSEMENT SIMULATION)
CREATE TABLE payments (
    payment_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    payment_reference VARCHAR(100) NOT NULL UNIQUE, -- e.g. APMC-PAY-2026-98741
    purchase_id BIGINT NOT NULL UNIQUE,
    farmer_id BIGINT NOT NULL,
    gross_amount DECIMAL(12,2) NOT NULL,
    total_deductions DECIMAL(10,2) NOT NULL,
    net_amount DECIMAL(12,2) NOT NULL,
    payment_mode ENUM('DBT_AASHA', 'NEFT_RTGS', 'PFMS', 'SIMULATED_TEST_GATEWAY') DEFAULT 'SIMULATED_TEST_GATEWAY',
    payment_status ENUM('PENDING', 'PROCESSING', 'PAID', 'FAILED') DEFAULT 'PENDING',
    payment_date TIMESTAMP NULL,
    disbursement_bank_reference VARCHAR(100),
    is_simulation_mode BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (purchase_id) REFERENCES purchases(purchase_id),
    FOREIGN KEY (farmer_id) REFERENCES farmers(farmer_id)
) ENGINE=InnoDB;

-- 19. NOTIFICATIONS TABLE
CREATE TABLE notifications (
    notification_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    title VARCHAR(150) NOT NULL,
    title_mr VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    message_mr TEXT NOT NULL,
    category VARCHAR(50) DEFAULT 'GENERAL', -- SALE_REQUEST, LOT, QUALITY, OFFER, PAYMENT
    reference_id VARCHAR(50),
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_user_read (user_id, is_read)
) ENGINE=InnoDB;

-- 20. COMPLAINTS & GRIEVANCES TABLE
CREATE TABLE complaints (
    complaint_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    complaint_code VARCHAR(50) NOT NULL UNIQUE, -- e.g. CMP-2026-0042
    farmer_id BIGINT NOT NULL,
    lot_id BIGINT,
    category ENUM('WRONG_WEIGHMENT', 'QUALITY_ISSUE', 'PRICE_ISSUE', 'PAYMENT_DELAY', 'AUCTION_BID_ISSUE', 'OTHER') NOT NULL,
    subject VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    status ENUM('OPEN', 'UNDER_REVIEW', 'RESOLVED', 'REJECTED') DEFAULT 'OPEN',
    official_response TEXT,
    resolved_by BIGINT,
    resolved_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (farmer_id) REFERENCES farmers(farmer_id),
    FOREIGN KEY (lot_id) REFERENCES lots(lot_id),
    FOREIGN KEY (resolved_by) REFERENCES users(user_id)
) ENGINE=InnoDB;

-- 21. AUDIT LOGS (STRICT TAMPER-RESISTANT LOGGING)
CREATE TABLE audit_logs (
    audit_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    user_role VARCHAR(50),
    action_type VARCHAR(100) NOT NULL, -- 'USER_CREATED', 'REQUEST_APPROVED', 'WEIGHMENT_CORRECTED', etc.
    module_name VARCHAR(100) NOT NULL, -- 'AUTH', 'SALE_REQUEST', 'WEIGHMENT', 'PAYMENT', etc.
    record_id VARCHAR(100) NOT NULL,
    old_value JSON,
    new_value JSON,
    reason TEXT,
    ip_address VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL,
    INDEX idx_audit_module_record (module_name, record_id),
    INDEX idx_audit_time (created_at)
) ENGINE=InnoDB;
