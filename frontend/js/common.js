/**
 * =====================================================================
 * ALL INDIA KRUSHI BAJAR SAMITI (APMC) - COMMON UTILITIES & DATA
 * =====================================================================
 */

(function (window) {
  'use strict';

  // --- ALL INDIA APMC / KRUSHI BAJAR SAMITI DIRECTORY ---
  var ALL_INDIA_MARKETS = [
    {
      marketId: 1,
      marketCode: "APMC-PUN-01",
      marketName: "Pune APMC Main Yard (Gultekdi)",
      marketNameMr: "कृषी उत्पन्न बाजार समिती पुणे (गुलटेकडी मुख्य यार्ड)",
      state: "Maharashtra",
      district: "Pune",
      taluka: "Haveli",
      locationAddress: "Marketyard, Gultekdi, Pune, Maharashtra 411037",
      contactPhone: "020-24268000",
      workingHours: "07:30 AM - 06:30 PM",
      primaryCrops: "कांदा, बटाटा, गहू, ज्वारी, भाजीपाला, फळे"
    },
    {
      marketId: 2,
      marketCode: "APMC-LAS-02",
      marketName: "Lasalgaon APMC (Asia's Largest Onion Market)",
      marketNameMr: "कृषी उत्पन्न बाजार समिती लासलगाव (कांदा व धान्य महा-मंडी)",
      state: "Maharashtra",
      district: "Nashik",
      taluka: "Niphad",
      locationAddress: "Station Road, Lasalgaon, Nashik, Maharashtra 422306",
      contactPhone: "02550-266021",
      workingHours: "08:00 AM - 07:00 PM",
      primaryCrops: "कांदा (Onion), सोयाबीन, मका, गहू"
    },
    {
      marketId: 3,
      marketCode: "APMC-VSH-03",
      marketName: "Navi Mumbai APMC Terminal Market (Vashi)",
      marketNameMr: "कृषी उत्पन्न बाजार समिती वाशी (नवी मुंबई आंतरराष्ट्रीय यार्ड)",
      state: "Maharashtra",
      district: "Thane / Navi Mumbai",
      taluka: "Vashi",
      locationAddress: "Sector 19, APMC Complex, Vashi, Navi Mumbai 400703",
      contactPhone: "022-27888000",
      workingHours: "06:00 AM - 08:00 PM",
      primaryCrops: "धान्य, मसाला, कांदा-बटाटा, फळबाजार"
    },
    {
      marketId: 4,
      marketCode: "APMC-NGP-04",
      marketName: "Nagpur APMC (Kalmana Central Yard)",
      marketNameMr: "कृषी उत्पन्न बाजार समिती नागपूर (कळमणा मुख्य यार्ड)",
      state: "Maharashtra",
      district: "Nagpur",
      taluka: "Nagpur Urban",
      locationAddress: "Kalmana Market Complex, Kamptee Road, Nagpur 440026",
      contactPhone: "0712-2681420",
      workingHours: "07:00 AM - 06:00 PM",
      primaryCrops: "संत्री (Nagpur Oranges), सोयाबीन, कापूस, मिरची"
    },
    {
      marketId: 5,
      marketCode: "APMC-MLV-05",
      marketName: "Malvan APMC Yard (Sindhudurg, Konkan)",
      marketNameMr: "कृषी उत्पन्न बाजार समिती मालवण (धुरीवाडा/कुंभारमाठ यार्ड)",
      state: "Maharashtra",
      district: "Sindhudurg",
      taluka: "Malvan",
      locationAddress: "Dhuriwada-Kumbharmath Road, Malvan, Sindhudurg 416606",
      contactPhone: "02365-252040",
      workingHours: "07:30 AM - 06:30 PM",
      primaryCrops: "काजू (Cashew), हापूस आंबा (Alphonso), नारळ, भात, कोकम"
    },
    {
      marketId: 6,
      marketCode: "APMC-KHP-06",
      marketName: "Kolhapur APMC (Shahu Market Yard)",
      marketNameMr: "कृषी उत्पन्न बाजार समिती कोल्हापूर (शाहू छत्रपती यार्ड)",
      state: "Maharashtra",
      district: "Kolhapur",
      taluka: "Karveer",
      locationAddress: "Shahupuri, Market Yard, Kolhapur 416001",
      contactPhone: "0231-2651400",
      workingHours: "08:00 AM - 06:30 PM",
      primaryCrops: "गूळ (Kolhapur Jaggery), सोयाबीन, भुईमूग, ऊस"
    },
    {
      marketId: 7,
      marketCode: "APMC-DEL-07",
      marketName: "Azadpur APMC (Delhi National Market)",
      marketNameMr: "आझादपूर कृषी उत्पन्न बाजार समिती (नवी दिल्ली राष्ट्रीय मंडी)",
      state: "Delhi",
      district: "North Delhi",
      taluka: "Azadpur",
      locationAddress: "Azadpur Mandi Complex, GT Karnal Road, Delhi 110033",
      contactPhone: "011-27691234",
      workingHours: "05:00 AM - 08:00 PM",
      primaryCrops: "सफरचंद, आंबा, टोमॅटो, भाजीपाला, धान्य"
    },
    {
      marketId: 8,
      marketCode: "APMC-UNJ-08",
      marketName: "Unjha APMC (Asia's Cumin & Spices Capital)",
      marketNameMr: "उंझा कृषी उत्पन्न बाजार समिती (गुजरात - जिरे व बडीशेप मंडी)",
      state: "Gujarat",
      district: "Mehsana",
      taluka: "Unjha",
      locationAddress: "Station Road, APMC Market Yard, Unjha, Gujarat 384170",
      contactPhone: "02767-252100",
      workingHours: "08:00 AM - 06:00 PM",
      primaryCrops: "जिरे (Jeera), इसबगोल, बडीशेप (Saunf), मोहरी"
    },
    {
      marketId: 9,
      marketCode: "APMC-KHN-09",
      marketName: "Khanna APMC (Asia's Largest Grain Market)",
      marketNameMr: "खन्ना कृषी उत्पन्न बाजार समिती (पंजाब - आशियातील सर्वात मोठी धान्य मंडी)",
      state: "Punjab",
      district: "Ludhiana",
      taluka: "Khanna",
      locationAddress: "GT Road, New Grain Market, Khanna, Punjab 141401",
      contactPhone: "01628-220140",
      workingHours: "07:00 AM - 07:00 PM",
      primaryCrops: "गहू (Wheat), बासमती भात (Paddy), मका"
    },
    {
      marketId: 10,
      marketCode: "APMC-IND-10",
      marketName: "Indore APMC (Devi Ahilyabai Mandi)",
      marketNameMr: "इंदूर कृषी उत्पन्न बाजार समिती (देवी अहिल्याबाई होळकर मंडी)",
      state: "Madhya Pradesh",
      district: "Indore",
      taluka: "Indore",
      locationAddress: "Chhawani & Laxmibai Nagar Mandi, Indore, MP 452001",
      contactPhone: "0731-2521100",
      workingHours: "08:00 AM - 06:00 PM",
      primaryCrops: "सोयाबीन, गहू (Sharbati Wheat), हरभरा, लसूण"
    },
    {
      marketId: 11,
      marketCode: "APMC-KOT-11",
      marketName: "Kota APMC (Bhamashah Krishi Upaj Mandi)",
      marketNameMr: "कोटा कृषी उत्पन्न बाजार समिती (भामाशाह कृषी उपज मंडी)",
      state: "Rajasthan",
      district: "Kota",
      taluka: "Kota",
      locationAddress: "Anantpura, Jhalawar Road, Kota, Rajasthan 324005",
      contactPhone: "0744-2490120",
      workingHours: "08:00 AM - 06:00 PM",
      primaryCrops: "सोयाबीन, मोहरी (Mustard), धने (Coriander), लसूण"
    },
    {
      marketId: 12,
      marketCode: "APMC-GNT-12",
      marketName: "Guntur APMC (Asia's Largest Chilli Yard)",
      marketNameMr: "गुंटूर कृषी उत्पन्न बाजार समिती (आंध्र प्रदेश - आशियातील सर्वात मोठा मिरची बाजार)",
      state: "Andhra Pradesh",
      district: "Guntur",
      taluka: "Guntur",
      locationAddress: "Chilli Yard, Nallapadu Road, Guntur, AP 522004",
      contactPhone: "0863-2234050",
      workingHours: "07:30 AM - 06:00 PM",
      primaryCrops: "लाल मिरची (Red Chilli), कापूस, हळद, तंबाखू"
    }
  ];

  // --- MASTER CROPS / COMMODITIES ---
  var MASTER_GRAINS = [
    { grainId: 1, grainCode: "GRN-SOY", grainName: "Soybean (Yellow)", grainNameMr: "सोयाबीन (पिवळी)", category: "Oilseed", standardUnit: "QUINTAL" },
    { grainId: 2, grainCode: "GRN-WHT", grainName: "Sharbati Wheat (Lokwan)", grainNameMr: "गहू (लोकवन/शरबती)", category: "Cereal", standardUnit: "QUINTAL" },
    { grainId: 3, grainCode: "GRN-ONN", grainName: "Red Onion (Nashik/Lasalgaon)", grainNameMr: "कांदा (लाल कांदा)", category: "Vegetable", standardUnit: "QUINTAL" },
    { grainId: 4, grainCode: "GRN-CSH", grainName: "Raw Cashew Nuts (Vengurla-4/7)", grainNameMr: "काजू बिया (सुके/ओले काजू)", category: "Cash Crop", standardUnit: "QUINTAL" },
    { grainId: 5, grainCode: "GRN-MNG", grainName: "Alphonso Mango (Devgad/Konkan)", grainNameMr: "हापूस आंबा (अस्सल हापूस)", category: "Fruit", standardUnit: "CRATE" },
    { grainId: 6, grainCode: "GRN-COC", grainName: "Mature Coconut (Copra/Wet)", grainNameMr: "नारळ (सुके खोबरे / ओला)", category: "Plantation", standardUnit: "THOUSAND_PCS" },
    { grainId: 7, grainCode: "GRN-RCE", grainName: "Basmati / Kolam Paddy", grainNameMr: "भात / तांदूळ (बासमती/कोलम)", category: "Cereal", standardUnit: "QUINTAL" },
    { grainId: 8, grainCode: "GRN-CHL", grainName: "Guntur Red Chilli (Teja/Byadgi)", grainNameMr: "लाल मिरची (गुंटूर/ब्याडगी)", category: "Spice", standardUnit: "QUINTAL" },
    { grainId: 9, grainCode: "GRN-CTN", grainName: "Medium Staple Cotton (Kapas)", grainNameMr: "कापूस (शुभ्र पांढरे सोने)", category: "Fibre", standardUnit: "QUINTAL" },
    { grainId: 10, grainCode: "GRN-KKM", grainName: "Dry Kokum / Aamsul", grainNameMr: "कोकम / आमसूल", category: "Spice", standardUnit: "QUINTAL" }
  ];

  // --- DEFAULT MASTER PRICES ---
  var MASTER_PRICES = [
    { priceId: 1, grainId: 1, minPrice: 4400, modalPrice: 4850, maxPrice: 5200, trend: "up", arrival: "240 क्विंटल" },
    { priceId: 2, grainId: 2, minPrice: 2600, modalPrice: 2850, maxPrice: 3100, trend: "stable", arrival: "520 क्विंटल" },
    { priceId: 3, grainId: 3, minPrice: 1800, modalPrice: 2250, maxPrice: 2700, trend: "up", arrival: "1,200 क्विंटल" },
    { priceId: 4, grainId: 4, minPrice: 11800, modalPrice: 12600, maxPrice: 13400, trend: "up", arrival: "140 क्विंटल" },
    { priceId: 5, grainId: 5, minPrice: 4200, modalPrice: 4800, maxPrice: 5600, trend: "up", arrival: "310 क्रेट्स" },
    { priceId: 6, grainId: 6, minPrice: 2100, modalPrice: 2350, maxPrice: 2600, trend: "stable", arrival: "8,500 नग" },
    { priceId: 7, grainId: 7, minPrice: 2800, modalPrice: 3200, maxPrice: 3600, trend: "stable", arrival: "350 क्विंटल" },
    { priceId: 8, grainId: 8, minPrice: 18500, modalPrice: 20500, maxPrice: 22800, trend: "up", arrival: "180 क्विंटल" },
    { priceId: 9, grainId: 9, minPrice: 6800, modalPrice: 7250, maxPrice: 7700, trend: "stable", arrival: "420 क्विंटल" },
    { priceId: 10, grainId: 10, minPrice: 8400, modalPrice: 8900, maxPrice: 9500, trend: "up", arrival: "28 क्विंटल" }
  ];

  // --- SEED USERS ---
  var MASTER_USERS = [
    {
      userId: 1,
      username: "farmer_kbs",
      password: "farmer123",
      fullName: "बाबाजी सिताराम केरकर",
      fullNameMr: "बाबाजी सिताराम केरकर",
      role: "ROLE_FARMER",
      mobileNumber: "9822101010",
      registrationNumber: "IN-APMC-FRM-2026-0041",
      village: "कुंभारमाठ",
      taluka: "हवेली / मालवण",
      district: "पुणे / सिंधुदुर्ग",
      preferredLanguage: "mr"
    },
    {
      userId: 2,
      username: "clerk_kbs",
      password: "clerk123",
      fullName: "सुरेश वसंत सामंत",
      fullNameMr: "सुरेश वसंत सामंत",
      role: "ROLE_STAFF",
      mobileNumber: "9822202020",
      registrationNumber: "IN-APMC-STF-0102",
      village: "मुख्य यार्ड",
      designation: "गेट व इलेक्ट्रॉनिक वजनकाटा लिपिक",
      preferredLanguage: "mr"
    },
    {
      userId: 3,
      username: "supervisor_kbs",
      password: "super123",
      fullName: "दिनेश फ्रान्सिस फर्नांडिस",
      fullNameMr: "दिनेश फ्रान्सिस फर्नांडिस",
      role: "ROLE_SUPERVISOR",
      mobileNumber: "9822303030",
      registrationNumber: "IN-APMC-SUP-0024",
      village: "समिती मुख्यालय",
      designation: "मंडी पर्यवेक्षक व गुणवत्ता नियंत्रक",
      preferredLanguage: "mr"
    },
    {
      userId: 4,
      username: "admin_kbs",
      password: "admin123",
      fullName: "संजय गजानन देसाई",
      fullNameMr: "संजय गजानन देसाई",
      role: "ROLE_ADMIN",
      mobileNumber: "9822404040",
      registrationNumber: "IN-APMC-ADM-0001",
      village: "संचालनालय",
      designation: "सचिव व मुख्य बाजार नियंत्रक",
      preferredLanguage: "mr"
    }
  ];

  // --- SEED LOTS & TRANSACTIONS ---
  var MASTER_LOTS = [
    {
      lotId: 101,
      lotNumber: "LOT-2026-APMC-089",
      requestId: 1,
      tokenId: 1,
      tokenNumber: "TK-2026-042",
      farmerId: 1,
      farmerName: "बाबाजी सिताराम केरकर",
      farmerMobile: "9822101010",
      village: "कुंभारमाठ",
      grainId: 4,
      grainName: "Raw Cashew Nuts",
      grainNameMr: "काजू बिया (सुके/ओले)",
      approxQuantity: 32.5,
      unit: "QUINTAL",
      vehicleNumber: "MH-12-AG-4412",
      qrCode: "QR-APMC-LOT-101",
      status: "OFFER_MADE",
      offeredRate: 12650,
      netWeightQuintal: 32.5,
      grossWeightKg: 4850,
      tareWeightKg: 1600,
      netWeightKg: 3250,
      totalAmount: 411125,
      moisturePercent: 8.4,
      faqStatus: "PASSED (उत्कृष्ट प्रतवारी)",
      date: "२०२६-०३-१५",
      paymentStatus: "PENDING"
    },
    {
      lotId: 102,
      lotNumber: "LOT-2026-APMC-082",
      requestId: 2,
      tokenId: 2,
      tokenNumber: "TK-2026-035",
      farmerId: 1,
      farmerName: "बाबाजी सिताराम केरकर",
      farmerMobile: "9822101010",
      village: "कुंभारमाठ",
      grainId: 5,
      grainName: "Alphonso Mango",
      grainNameMr: "हापूस आंबा (अस्सल हापूस)",
      approxQuantity: 45,
      unit: "CRATE",
      vehicleNumber: "MH-14-Q-8821",
      qrCode: "QR-APMC-LOT-102",
      status: "PURCHASED",
      offeredRate: 4900,
      netWeightQuintal: 9.0,
      grossWeightKg: 1450,
      tareWeightKg: 550,
      netWeightKg: 900,
      totalAmount: 220500,
      moisturePercent: 11.2,
      faqStatus: "PASSED (A-Grade)",
      date: "२०२६-०३-१२",
      paymentStatus: "PAID",
      voucherNumber: "FORM-J-APMC-2026-1184",
      disbursementDate: "१२ मार्च २०२६, दुपारी ३:३०",
      disbursementCounter: "समिती मुख्य कॅश काऊंटर नं. १"
    }
  ];

  // Helper local storage wrappers
  function getStorage(key, defaultVal) {
    try {
      var s = localStorage.getItem(key);
      if (s) return JSON.parse(s);
    } catch (e) {
      console.warn("Storage error for " + key, e);
    }
    return defaultVal;
  }

  function setStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      console.warn("Storage save error for " + key, e);
    }
  }

  // Init storage pools if empty
  if (!localStorage.getItem('kbs_markets')) setStorage('kbs_markets', ALL_INDIA_MARKETS);
  if (!localStorage.getItem('kbs_grains')) setStorage('kbs_grains', MASTER_GRAINS);
  if (!localStorage.getItem('kbs_prices')) setStorage('kbs_prices', MASTER_PRICES);
  if (!localStorage.getItem('kbs_users')) setStorage('kbs_users', MASTER_USERS);
  if (!localStorage.getItem('kbs_lots')) setStorage('kbs_lots', MASTER_LOTS);
  if (!localStorage.getItem('kbs_requests')) setStorage('kbs_requests', []);
  if (!localStorage.getItem('kbs_offers')) setStorage('kbs_offers', []);
  if (!localStorage.getItem('kbs_payments')) setStorage('kbs_payments', []);
  if (!localStorage.getItem('kbs_complaints')) setStorage('kbs_complaints', []);
  if (!localStorage.getItem('kbs_audit_logs')) setStorage('kbs_audit_logs', []);
  if (!localStorage.getItem('kbs_kisan_alerts')) setStorage('kbs_kisan_alerts', []);

  // --- MARKET / SAMITI SELECTION LOGIC ---
  function getSelectedMarket() {
    var saved = getStorage('kbs_selected_market', null);
    if (saved) return saved;
    // Default to Pune or first All-India market
    return ALL_INDIA_MARKETS[0];
  }

  function setSelectedMarket(market) {
    setStorage('kbs_selected_market', market);
    // Dispatch custom event so all open views can react without full reload
    window.dispatchEvent(new CustomEvent('apmc-market-changed', { detail: market }));
  }

  // --- LANGUAGE / TRANSLATION LOGIC ---
  function getCurrentLang() {
    return localStorage.getItem('kbs_lang') || 'mr';
  }

  function setCurrentLang(lang) {
    localStorage.setItem('kbs_lang', lang);
    window.location.reload();
  }

  var I18N = {
    mr: {
      appName: "अखिल भारतीय कृषी उत्पन्न बाजार समिती महा-पोर्टल",
      appSubName: "All India APMC Digital Procurement Network",
      tagline: "पारदर्शक डिजिटल बाजार समिती, इलेक्ट्रॉनिक वजनकाटा व थेट कॅश काऊंटर हिशोब",
      btnSelectMandi: "बाजार समिती निवडा / बदला",
      navHome: "मुख्य पृष्ठ",
      navPrices: "दैनिक बाजार भाव",
      navWorkflow: "कार्यप्रणाली",
      navLogin: "लॉगिन / नोंदणी",
      navDashboard: "डॅशबोर्ड",
      logout: "बाहेर पडा",
      farmerPortal: "शेतकरी सेवा कक्ष",
      staffPortal: "लिपिक व वजनकाटा कक्ष",
      supervisorPortal: "समिती पर्यवेक्षक कक्ष",
      adminPortal: "मुख्य प्रशासक कक्ष"
    },
    en: {
      appName: "All India Krushi Bajar Samiti (APMC) Platform",
      appSubName: "National APMC Digital Procurement Gateway",
      tagline: "Transparent Mandi Operations, Certified Electronic Weighbridges & Cash Settlement",
      btnSelectMandi: "Choose / Switch APMC",
      navHome: "Home",
      navPrices: "Daily Market Rates",
      navWorkflow: "Workflow",
      navLogin: "Login / Register",
      navDashboard: "Dashboard",
      logout: "Sign Out",
      farmerPortal: "Farmer Portal",
      staffPortal: "Clerk & Weighbridge Portal",
      supervisorPortal: "Supervisor Portal",
      adminPortal: "Administrator Portal"
    }
  };

  function t(key) {
    var lang = getCurrentLang();
    var dict = I18N[lang] || I18N.mr;
    return dict[key] || key;
  }

  // --- FORMATTING HELPERS ---
  function formatCurrency(amount) {
    return '₹' + Number(amount || 0).toLocaleString('en-IN');
  }

  function formatDate(d) {
    if (!d) return '-';
    var dt = new Date(d);
    return isNaN(dt.getTime()) ? d : dt.toLocaleDateString('mr-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  // --- LOCAL FALLBACK FOR API IF SPRING BOOT IS OFFLINE ---
  var localFallback = {
    login: function (identifier, password) {
      var users = getStorage('kbs_users', MASTER_USERS);
      var idClean = (identifier || '').trim().toLowerCase();
      var match = users.find(function (u) {
        return (u.username || '').toLowerCase() === idClean ||
               (u.mobileNumber || '').replace(/\s+/g, '') === idClean ||
               (u.registrationNumber || '').toLowerCase() === idClean;
      });
      if (!match) throw { error: "नोंदणी आढळली नाही. कृपया Username किंवा मोबाईल तपासा." };
      if (match.password && match.password !== password) throw { error: "पासवर्ड चुकीचा आहे." };
      return match;
    },

    registerFarmer: function (farmerData) {
      var users = getStorage('kbs_users', MASTER_USERS);
      var nextId = users.length + 1;
      var newF = Object.assign({
        userId: nextId,
        role: "ROLE_FARMER",
        registrationNumber: "IN-APMC-FRM-2026-" + String(100 + nextId)
      }, farmerData);
      users.push(newF);
      setStorage('kbs_users', users);
      return newF;
    },

    registerAdmin: function (adminData) {
      var users = getStorage('kbs_users', MASTER_USERS);
      var nextId = users.length + 1;
      var newA = Object.assign({
        userId: nextId,
        role: "ROLE_ADMIN",
        registrationNumber: "IN-APMC-ADM-" + String(100 + nextId)
      }, adminData);
      users.push(newA);
      setStorage('kbs_users', users);
      return newA;
    },

    getMarkets: function () { return getStorage('kbs_markets', ALL_INDIA_MARKETS); },
    getGrains: function () { return getStorage('kbs_grains', MASTER_GRAINS); },
    getPrices: function () { return getStorage('kbs_prices', MASTER_PRICES); },
    getLots: function () { return getStorage('kbs_lots', MASTER_LOTS); },
    getRequests: function () { return getStorage('kbs_requests', []); },
    getPayments: function () { return getStorage('kbs_payments', []); },
    getAuditLogs: function () { return getStorage('kbs_audit_logs', []); },

    updatePrice: function (id, data) {
      var prices = getStorage('kbs_prices', MASTER_PRICES);
      var match = prices.find(function(p) { return p.priceId === id; });
      if (match) Object.assign(match, data);
      setStorage('kbs_prices', prices);
      return match;
    },

    createRequest: function (req) {
      var reqs = getStorage('kbs_requests', []);
      req.requestId = reqs.length + 1;
      req.requestCode = "REQ-APMC-" + String(1000 + req.requestId);
      req.status = "PENDING";
      reqs.unshift(req);
      setStorage('kbs_requests', reqs);
      return req;
    },

    approveRequest: function (id, sched) {
      var reqs = getStorage('kbs_requests', []);
      var match = reqs.find(function(r) { return r.requestId === id; });
      if (match) {
        match.status = "SCHEDULED";
        Object.assign(match, sched);
      }
      setStorage('kbs_requests', reqs);
      return match;
    },

    createToken: function (data) {
      var lots = getStorage('kbs_lots', MASTER_LOTS);
      var nextId = lots.length + 1;
      var newLot = {
        lotId: nextId,
        lotNumber: "LOT-2026-APMC-" + String(100 + nextId),
        tokenNumber: "TK-2026-" + String(50 + nextId),
        farmerName: data.farmerName,
        farmerMobile: data.farmerMobile,
        village: data.village || "स्थानिक",
        grainName: data.grainName,
        grainNameMr: data.grainNameMr || data.grainName,
        approxQuantity: data.approxQuantity || 20,
        unit: "QUINTAL",
        vehicleNumber: data.vehicleNumber,
        status: "CREATED",
        paymentStatus: "UNPAID",
        date: new Date().toISOString().split('T')[0]
      };
      lots.unshift(newLot);
      setStorage('kbs_lots', lots);
      return newLot;
    },

    recordWeighment: function (data) {
      var lots = getStorage('kbs_lots', MASTER_LOTS);
      var lot = lots.find(function(l) { return l.lotId === data.lotId; });
      if (lot) {
        lot.grossWeightKg = data.gross;
        lot.tareWeightKg = data.tare;
        lot.netWeightKg = data.gross - data.tare;
        lot.netWeightQuintal = parseFloat((lot.netWeightKg / 100).toFixed(2));
        lot.status = "WEIGHED";
      }
      setStorage('kbs_lots', lots);
      return lot;
    },

    recordQuality: function (data) {
      var lots = getStorage('kbs_lots', MASTER_LOTS);
      var lot = lots.find(function(l) { return l.lotId === data.lotId; });
      if (lot) {
        lot.moisturePercent = data.moisture;
        lot.faqStatus = data.grade;
        lot.status = "INSPECTED";
      }
      setStorage('kbs_lots', lots);
      return lot;
    },

    createOffer: function (data) {
      var lots = getStorage('kbs_lots', MASTER_LOTS);
      var lot = lots.find(function(l) { return l.lotId === data.lotId; });
      if (lot) {
        lot.offeredRate = data.rate;
        var q = lot.netWeightQuintal || lot.approxQuantity || 1;
        lot.totalAmount = Math.round(q * data.rate);
        lot.status = "OFFER_MADE";
      }
      setStorage('kbs_lots', lots);
      return lot;
    },

    respondOffer: function (lotId, accept) {
      var lots = getStorage('kbs_lots', MASTER_LOTS);
      var lot = lots.find(function(l) { return l.lotId === lotId; });
      if (lot) {
        lot.status = accept ? "PURCHASED" : "REJECTED";
        if (accept) {
          lot.paymentStatus = "PENDING";
          lot.voucherNumber = "FORM-J-APMC-2026-" + (1000 + lotId);
        }
      }
      setStorage('kbs_lots', lots);
      return lot;
    },

    disburseCash: function (lotId) {
      var lots = getStorage('kbs_lots', MASTER_LOTS);
      var lot = lots.find(function(l) { return l.lotId === lotId; });
      if (lot) {
        lot.paymentStatus = "PAID";
        lot.disbursementDate = new Date().toLocaleDateString('mr-IN') + ', ' + new Date().toLocaleTimeString('mr-IN');
        lot.disbursementCounter = "समिती मुख्य कॅश काऊंटर नं. १";
      }
      setStorage('kbs_lots', lots);
      return lot;
    }
  };

  // Wire fallback to Api object and global window
  window.KBS_FALLBACK = localFallback;
  if (window.Api) {
    window.Api.localFallback = localFallback;
  }

  // Export to window
  window.KBS = {
    ALL_INDIA_MARKETS: ALL_INDIA_MARKETS,
    MASTER_GRAINS: MASTER_GRAINS,
    MASTER_PRICES: MASTER_PRICES,
    getSelectedMarket: getSelectedMarket,
    setSelectedMarket: setSelectedMarket,
    getCurrentLang: getCurrentLang,
    setCurrentLang: setCurrentLang,
    t: t,
    formatCurrency: formatCurrency,
    formatDate: formatDate,
    getStorage: getStorage,
    setStorage: setStorage,
    localFallback: localFallback
  };

})(window);
