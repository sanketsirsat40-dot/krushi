-- =====================================================================
-- ALL INDIA KRUSHI BAJAR SAMITI (APMC) - MASTER SEED DATA
-- अखिल भारतीय कृषी उत्पन्न बाजार समिती (APMC) महा-पोर्टल
-- Supports choosing any Krushi Bajar Samiti across Maharashtra & India
-- =====================================================================

USE krushi_bajar_samiti;

-- 1. ROLES
INSERT INTO roles (role_id, name, description) VALUES
(1, 'ROLE_FARMER', 'शेतकरी / बागायतदार (Agricultural Producer / Orchardist)'),
(2, 'ROLE_STAFF', 'समिती लिपिक व काटा ऑपरेटर (Mandi Clerk & Weighbridge Operator)'),
(3, 'ROLE_SUPERVISOR', 'समिती पर्यवेक्षक (APMC Supervisor & Sanctioning Officer)'),
(4, 'ROLE_ADMIN', 'मुख्य प्रशासक (APMC Directorate Administrator)')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 2. ALL INDIA KRUSHI BAJAR SAMITI DIRECTORY (Choose any Samiti)
INSERT INTO markets (market_id, market_code, market_name, market_name_mr, state, district, taluka, location_address, contact_phone, working_hours) VALUES
(1, 'APMC-MLV-01', 'Krushi Bajar Samiti Malvan', 'कृषी उत्पन्न बाजार समिती मालवण', 'Maharashtra', 'Sindhudurg', 'Malvan', 'Near ST Stand, Dhuriwada-Kumbharmath Road, Malvan, Sindhudurg 416606', '02365-252040', '07:30 AM - 06:30 PM'),
(2, 'APMC-PUN-01', 'Krushi Bajar Samiti Pune', 'कृषी उत्पन्न बाजार समिती पुणे (गुलटेकडी)', 'Maharashtra', 'Pune', 'Haveli', 'Shree Chhatrapati Shivaji Market Yard, Gultekdi, Pune 411037', '020-24263000', '06:00 AM - 07:00 PM'),
(3, 'APMC-LSG-01', 'Krushi Bajar Samiti Lasalgaon', 'कृषी उत्पन्न बाजार समिती लासलगाव', 'Maharashtra', 'Nashik', 'Niphad', 'Main Onion Market Yard, Station Road, Lasalgaon, Nashik 422306', '02550-266023', '07:00 AM - 06:00 PM'),
(4, 'APMC-VSH-01', 'Krushi Bajar Samiti Vashi (Mumbai)', 'कृषी उत्पन्न बाजार समिती वाशी (नवी मुंबई)', 'Maharashtra', 'Thane / Navi Mumbai', 'Thane', 'Sector 19, APMC Wholesale Market Complex, Vashi, Navi Mumbai 400703', '022-27888000', '05:00 AM - 08:00 PM'),
(5, 'APMC-NGP-01', 'Krushi Bajar Samiti Nagpur', 'कृषी उत्पन्न बाजार समिती नागपूर (कळमणा)', 'Maharashtra', 'Nagpur', 'Nagpur Urban', 'Kalmana Market Yard, Kamptee Road, Nagpur 440026', '0712-2680410', '06:30 AM - 07:00 PM'),
(6, 'APMC-KOP-01', 'Krushi Bajar Samiti Kolhapur', 'कृषी उत्पन्न बाजार समिती कोल्हापूर (शाहू मार्केट)', 'Maharashtra', 'Kolhapur', 'Karveer', 'Rajarshi Chhatrapati Shahu Market Yard, Kolhapur 416005', '0231-2651234', '07:00 AM - 06:30 PM'),
(7, 'APMC-AZD-01', 'Krushi Bajar Samiti Azadpur', 'कृषी उत्पन्न बाजार समिती आझादपूर (नवी दिल्ली)', 'Delhi', 'North Delhi', 'Model Town', 'Azadpur Fruit & Vegetable Terminal Market, New Delhi 110033', '011-27671234', '04:00 AM - 08:00 PM'),
(8, 'APMC-UNJ-01', 'Krushi Bajar Samiti Unjha', 'कृषी उत्पन्न बाजार समिती उंझा (गुजरात)', 'Gujarat', 'Mehsana', 'Unjha', 'Asia Largest Cumin & Spice Market Yard, Unjha, Mehsana 384170', '02767-252200', '08:00 AM - 06:00 PM'),
(9, 'APMC-IND-01', 'Krushi Bajar Samiti Indore', 'कृषी उपज मंडी समिती इंदूर (देवी अहिल्याबाई)', 'Madhya Pradesh', 'Indore', 'Indore', 'Devi Ahilyabai Holkar Mandi, Nemawar Road, Indore 452001', '0731-2401020', '06:00 AM - 07:00 PM'),
(10, 'APMC-KTA-01', 'Krushi Bajar Samiti Kota', 'कृषी उपज मंडी समिती कोटा (भामाशाह)', 'Rajasthan', 'Kota', 'Ladpura', 'Bhamashah Krishi Upaj Mandi Yard, Anantpura, Kota 324005', '0744-2490111', '07:00 AM - 06:00 PM')
ON DUPLICATE KEY UPDATE market_name=VALUES(market_name);

-- 3. ALL INDIA & REGIONAL COMMODITY MASTER
INSERT INTO grain_types (grain_id, grain_code, grain_name, grain_name_mr, category, standard_unit, faq_moisture_limit_pct, faq_damaged_limit_pct, faq_foreign_matter_limit_pct) VALUES
(1, 'GRN-CSH', 'Raw Cashew Nuts (Dry/Wet)', 'काजू बिया (सुके/ओले काजू - मालवण/वेंगुर्ला)', 'Horticulture / Cash Crop', 'QUINTAL', 9.00, 2.50, 1.50),
(2, 'GRN-MNG', 'Alphonso Mango (Devgad/Malvan Hapus)', 'हापूस आंबा (देवगड/मालवण अस्सल)', 'Horticulture Fruit', 'CRATE', 12.00, 3.00, 1.00),
(3, 'GRN-COC', 'Mature Coconut (Dry Copra/Wet)', 'नारळ (सुके खोबरे / ओला नारळ)', 'Plantation', 'THOUSAND_PCS', 10.00, 3.00, 1.50),
(4, 'GRN-ONN', 'Nashik Red Onion (Lasalgaon/Pune)', 'कांदा (लाल/उन्हाळ कांदा - लासलगाव)', 'Vegetable / Cash Crop', 'QUINTAL', 10.00, 3.00, 2.00),
(5, 'GRN-SYB', 'Yellow Soybean (Indore/Nagpur/Latur)', 'सोयाबीन (पिवळा सोयाबीन)', 'Oilseed', 'QUINTAL', 10.00, 2.00, 2.00),
(6, 'GRN-WHT', 'Sharbati Wheat (Punjab/MP/Maharashtra)', 'गहू (शरबती / लोकवान गहू)', 'Cereal', 'QUINTAL', 12.00, 2.00, 1.50),
(7, 'GRN-RCE', 'Konkan Paddy / Rice (Kolam/Basmati)', 'भात / तांदूळ (कोलम / बासमती)', 'Cereal', 'QUINTAL', 12.00, 2.50, 1.50),
(8, 'GRN-KKM', 'Dry Kokum / Aamsul', 'कोकम (सुकवलेले आमसूल)', 'Horticulture Spice', 'QUINTAL', 14.00, 3.00, 2.00),
(9, 'GRN-CUM', 'Cumin Seeds / Jeera (Unjha Spec.)', 'जिरे (उंझा स्पेशल जिरे)', 'Spice', 'QUINTAL', 8.00, 1.50, 1.00),
(10, 'GRN-JGR', 'Kolhapur Organic Jaggery (Gur)', 'कोल्हापूर गूळ (शुद्ध सेंद्रिय गूळ)', 'Processed Agro', 'QUINTAL', 8.00, 1.00, 0.50)
ON DUPLICATE KEY UPDATE grain_name=VALUES(grain_name);

-- 4. TODAY'S BENCHMARK RATES
INSERT INTO market_prices (market_id, grain_id, min_price, modal_price, max_price, effective_date, trend, is_published) VALUES
(1, 1, 11800.00, 12600.00, 13400.00, CURDATE(), 'up', TRUE),
(1, 2, 4200.00, 4800.00, 5600.00, CURDATE(), 'up', TRUE),
(1, 3, 2100.00, 2350.00, 2600.00, CURDATE(), 'stable', TRUE),
(2, 4, 1850.00, 2250.00, 2650.00, CURDATE(), 'up', TRUE),
(3, 4, 1900.00, 2300.00, 2750.00, CURDATE(), 'up', TRUE),
(5, 5, 4600.00, 4850.00, 5100.00, CURDATE(), 'stable', TRUE),
(6, 10, 4100.00, 4400.00, 4750.00, CURDATE(), 'up', TRUE),
(8, 9, 24000.00, 26500.00, 28500.00, CURDATE(), 'up', TRUE)
ON DUPLICATE KEY UPDATE modal_price=VALUES(modal_price);
