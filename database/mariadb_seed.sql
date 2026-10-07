-- =====================================================================
-- KRUSHI BAJAR SAMITI (APMC) DIGITAL MANAGEMENT SYSTEM
-- MASTER CONFIGURATION SEED DATA (ROLES, MARKETS, COMMODITIES & RATES)
-- =====================================================================

USE krushi_bajar_samiti;

-- 1. INSERT ROLES
INSERT INTO roles (role_id, name, description) VALUES
(1, 'ROLE_FARMER', 'Registered Agricultural Producer / Farmer'),
(2, 'ROLE_STAFF', 'APMC Mandi Clerk / Weighment & Quality Operator'),
(3, 'ROLE_SUPERVISOR', 'APMC Operational Review & Approval Officer'),
(4, 'ROLE_ADMIN', 'APMC System & Master Data Administrator')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 2. INSERT MARKETS / SAMITI CENTERS
INSERT INTO markets (market_id, market_code, market_name, market_name_mr, district, taluka, location_address, contact_phone, working_hours) VALUES
(1, 'APMC-PUN-01', 'Pune Main Yard (Gultekdi)', 'पुणे मुख्य यार्ड (गुलटेकडी)', 'Pune', 'Haveli', 'Marketyard, Gultekdi, Pune, Maharashtra 411037', '020-24268000', '07:30 AM - 06:30 PM'),
(2, 'APMC-BAR-02', 'Baramati Sub-Market Yard', 'बारामती उप-बाजार यार्ड', 'Pune', 'Baramati', 'MIDC Area, Near Railway Station, Baramati 413102', '02112-243200', '08:00 AM - 06:00 PM'),
(3, 'APMC-NSK-03', 'Nashik Agricultural Produce Yard', 'नाशिक कृषी उत्पन्न बाजार समिती', 'Nashik', 'Nashik', 'Dindori Road, Panchavati, Nashik 422003', '0253-2512100', '08:00 AM - 07:00 PM'),
(4, 'APMC-NAG-04', 'Nagpur Kalamna Market Yard', 'नागपूर कळमना बाजार यार्ड', 'Nagpur', 'Nagpur Rural', 'Kalamna Market, Kamptee Road, Nagpur 440026', '0712-2681500', '08:00 AM - 06:00 PM')
ON DUPLICATE KEY UPDATE market_name=VALUES(market_name);

-- 3. INSERT GRAIN MASTER TYPES
INSERT INTO grain_types (grain_id, grain_code, grain_name, grain_name_mr, category, standard_unit, faq_moisture_limit_pct, faq_damaged_limit_pct, faq_foreign_matter_limit_pct) VALUES
(1, 'GRN-SOY', 'Soybean (Yellow)', 'सोयाबीन (पिवळी)', 'Oilseed', 'QUINTAL', 12.00, 3.00, 2.00),
(2, 'GRN-WHT', 'Wheat (Sharbati/Lokwan)', 'गहू (लोकवान/शरबती)', 'Cereal', 'QUINTAL', 12.00, 2.50, 1.50),
(3, 'GRN-CHN', 'Gram / Chickpea (Chana)', 'हरभरा (चना)', 'Pulse', 'QUINTAL', 10.00, 3.00, 2.00),
(4, 'GRN-TUR', 'Pigeon Pea (Tur/Arhar)', 'तूर (अरहर लाल/पांढरी)', 'Pulse', 'QUINTAL', 11.00, 3.00, 1.50),
(5, 'GRN-COT', 'Cotton (Medium/Long Staple)', 'कापूस (मध्यम/लांब धागा)', 'Cash Crop', 'QUINTAL', 8.50, 4.00, 2.50),
(6, 'GRN-JOW', 'Sorghum (Jowar/Maldandi)', 'ज्वारी (मालदांडी)', 'Cereal', 'QUINTAL', 12.00, 3.00, 2.00),
(7, 'GRN-BAJ', 'Pearl Millet (Bajra)', 'बाजरी', 'Cereal', 'QUINTAL', 13.00, 3.50, 2.00),
(8, 'GRN-MAZ', 'Yellow Maize', 'पिवळा मका', 'Cereal', 'QUINTAL', 14.00, 4.00, 2.00)
ON DUPLICATE KEY UPDATE grain_name=VALUES(grain_name);

-- 4. INSERT DAILY BENCHMARK MARKET PRICES
INSERT INTO market_prices (market_id, grain_id, min_price, modal_price, max_price, effective_date, is_published, created_by) VALUES
(1, 1, 4650.00, 4850.00, 5120.00, CURDATE(), TRUE, NULL),
(1, 2, 2600.00, 2820.00, 3100.00, CURDATE(), TRUE, NULL),
(1, 3, 5600.00, 5850.00, 6150.00, CURDATE(), TRUE, NULL),
(1, 4, 7200.00, 7550.00, 8100.00, CURDATE(), TRUE, NULL),
(1, 5, 6800.00, 7150.00, 7450.00, CURDATE(), TRUE, NULL),
(1, 6, 2900.00, 3150.00, 3400.00, CURDATE(), TRUE, NULL),
(2, 1, 4620.00, 4820.00, 5080.00, CURDATE(), TRUE, NULL),
(2, 2, 2580.00, 2800.00, 3050.00, CURDATE(), TRUE, NULL),
(3, 1, 4700.00, 4890.00, 5150.00, CURDATE(), TRUE, NULL),
(3, 4, 7250.00, 7600.00, 8200.00, CURDATE(), TRUE, NULL)
ON DUPLICATE KEY UPDATE modal_price=VALUES(modal_price);
