/**
 * Krushi Bajar Samiti (APMC) Malvan - Frontend Application Logic
 * कृषी उत्पन्न बाजार समिती मालवण, जि. सिंधुदुर्ग
 * Supports Spring Boot Backend (http://localhost:8080/api) & Local Storage Synchronization
 */

(function () {
  'use strict';

  var API_BASE = 'http://localhost:8080/api';

  // Master Commodities for Malvan APMC (Sindhudurg, Konkan)
  var DEFAULT_CROPS = [
    {
      id: 1,
      code: 'GRN-CSH',
      name: 'काजू बिया (Raw Cashew Nuts - Vengurla)',
      nameEn: 'Raw Cashew Nuts (Vengurla-4/7)',
      category: 'रोख पीक (Cash Crop)',
      unit: 'क्विंटल (Quintal)',
      minPrice: 11800,
      modalPrice: 12600,
      maxPrice: 13400,
      trend: 'up',
      arrivalToday: '142 क्विंटल',
      icon: '🥜'
    },
    {
      id: 2,
      code: 'GRN-MNG',
      name: 'हापूस आंबा (Malvan/Devgad Alphonso Mango)',
      nameEn: 'Devgad Alphonso Mango',
      category: 'फळबागायत (Fruit)',
      unit: 'क्रेट (Crate - 4 to 5 Doz)',
      minPrice: 4200,
      modalPrice: 4800,
      maxPrice: 5600,
      trend: 'up',
      arrivalToday: '320 क्रेट्स',
      icon: '🥭'
    },
    {
      id: 3,
      code: 'GRN-COC',
      name: 'नारळ (Mature Coconut - Konkan Bhatye)',
      nameEn: 'Mature Coconut / Copra',
      category: 'बागायती (Plantation)',
      unit: 'हजार नग (1000 Pcs)',
      minPrice: 2100,
      modalPrice: 2350,
      maxPrice: 2600,
      trend: 'stable',
      arrivalToday: '8,500 नग',
      icon: '🥥'
    },
    {
      id: 4,
      code: 'GRN-RCE',
      name: 'भात / तांदूळ (Karjat/Wada Kolam Paddy)',
      nameEn: 'Konkan Paddy (Kolam)',
      category: 'अन्नधान्य (Cereal)',
      unit: 'क्विंटल (Quintal)',
      minPrice: 2800,
      modalPrice: 3050,
      maxPrice: 3350,
      trend: 'stable',
      arrivalToday: '95 क्विंटल',
      icon: '🌾'
    },
    {
      id: 5,
      code: 'GRN-KKM',
      name: 'कोकम / आमसूल (Malvan Kokum Dry)',
      nameEn: 'Dry Kokum / Aamsul',
      category: 'मसाला व प्रक्रिया (Spices)',
      unit: 'क्विंटल (Quintal)',
      minPrice: 8400,
      modalPrice: 8900,
      maxPrice: 9500,
      trend: 'up',
      arrivalToday: '28 क्विंटल',
      icon: '🌺'
    },
    {
      id: 6,
      code: 'GRN-BTL',
      name: 'सुपारी (Betel Nut / Arecanut - Supari)',
      nameEn: 'Arecanut / Supari',
      category: 'मसाला (Spice)',
      unit: 'क्विंटल (Quintal)',
      minPrice: 36000,
      modalPrice: 38500,
      maxPrice: 41000,
      trend: 'stable',
      arrivalToday: '18 क्विंटल',
      icon: '🌰'
    }
  ];

  // Default initial users
  var DEFAULT_USERS = [
    {
      userId: 1,
      username: 'farmer_malvan',
      fullName: 'बाबाजी सिताराम केरकर',
      role: 'ROLE_FARMER',
      mobile: '9822101010',
      registrationNumber: 'MLV-FRM-2026-0041',
      village: 'कुंभारमाठ (मालवण)',
      pinCode: '416606',
      landAcre: 4.5,
      cropTypes: 'काजू, हापूस आंबा, नारळ'
    },
    {
      userId: 2,
      username: 'clerk_malvan',
      fullName: 'सुरेश वसंत सामंत',
      role: 'ROLE_STAFF',
      mobile: '9822202020',
      registrationNumber: 'MLV-STF-0102',
      village: 'धुरीवाडा (मालवण)',
      designation: 'गेट व वजनकाटा लिपिक (Weighbridge Clerk)'
    },
    {
      userId: 3,
      username: 'supervisor_malvan',
      fullName: 'दिनेश फ्रान्सिस फर्नांडिस',
      role: 'ROLE_SUPERVISOR',
      mobile: '9822303030',
      registrationNumber: 'MLV-SUP-0024',
      village: 'मेढा (मालवण)',
      designation: 'मंडी पर्यवेक्षक व गुणवत्ता तपासणी अधिकारी'
    },
    {
      userId: 4,
      username: 'admin_malvan',
      fullName: 'संजय गजानन देसाई',
      role: 'ROLE_ADMIN',
      mobile: '9822404040',
      registrationNumber: 'MLV-ADM-0001',
      village: 'मालवण शहर',
      designation: 'सचिव व मुख्य बाजार नियंत्रक (APMC Secretary)'
    }
  ];

  // Default active lots & transactions
  var DEFAULT_LOTS = [
    {
      lotId: 101,
      lotNumber: 'LOT-2026-MLV-089',
      tokenNumber: 'TK-MLV-042',
      farmerId: 1,
      farmerName: 'बाबाजी सिताराम केरकर',
      farmerMobile: '9822101010',
      farmerVillage: 'कुंभारमाठ',
      commodityName: 'काजू बिया (Raw Cashew Nuts - Vengurla)',
      variety: 'वेंगुर्ला-४',
      approxQuantity: 32.5,
      unit: 'क्विंटल',
      vehicleNumber: 'MH-07-AG-4412',
      grossWeight: 4850,
      tareWeight: 1600,
      netWeightKg: 3250,
      netWeightQuintal: 32.5,
      moisturePercent: 8.4,
      faqStatus: 'PASSED (उत्कृष्ट प्रतवारी)',
      status: 'OFFER_PENDING_APPROVAL',
      offeredRate: 12650,
      totalAmount: 411125,
      date: '२०२६-०३-१५',
      paymentStatus: 'UNPAID'
    },
    {
      lotId: 102,
      lotNumber: 'LOT-2026-MLV-082',
      tokenNumber: 'TK-MLV-035',
      farmerId: 1,
      farmerName: 'बाबाजी सिताराम केरकर',
      farmerMobile: '9822101010',
      farmerVillage: 'कुंभारमाठ',
      commodityName: 'हापूस आंबा (Malvan/Devgad Alphonso Mango)',
      variety: 'अ अस्सल देवगड/मालवण हापूस',
      approxQuantity: 45,
      unit: 'क्रेट',
      vehicleNumber: 'MH-07-Q-8821',
      grossWeight: 1450,
      tareWeight: 550,
      netWeightKg: 900,
      netWeightQuintal: 9.0,
      moisturePercent: 11.2,
      faqStatus: 'PASSED (A-Grade)',
      status: 'PURCHASED',
      offeredRate: 4900,
      totalAmount: 220500,
      date: '२०२६-०३-१२',
      paymentStatus: 'DISBURSED',
      voucherNumber: 'VCH-MLV-2026-1184',
      disbursementDate: '१२ मार्च २०२६, दुपारी ३:३०',
      disbursementCounter: 'मालवण APMC मुख्य कॅश काऊंटर नं. १'
    }
  ];

  // Helper storage functions
  function getStorage(key, defaultVal) {
    try {
      var s = localStorage.getItem(key);
      if (s) return JSON.parse(s);
    } catch (e) {
      console.error('Storage parse error:', e);
    }
    return defaultVal;
  }

  function setStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      console.error('Storage save error:', e);
    }
  }

  // Initialize storage if empty
  if (!localStorage.getItem('mlv_users')) setStorage('mlv_users', DEFAULT_USERS);
  if (!localStorage.getItem('mlv_crops')) setStorage('mlv_crops', DEFAULT_CROPS);
  if (!localStorage.getItem('mlv_lots')) setStorage('mlv_lots', DEFAULT_LOTS);

  // -------------------------------------------------------------
  // ALL INDIA KRUSHI BAJAR SAMITI (APMC) DIRECTORY & SELECTOR
  // -------------------------------------------------------------
  var ALL_INDIA_MARKETS = [
    {
      marketId: 1,
      marketCode: 'APMC-MLV-01',
      marketName: 'Krushi Bajar Samiti Malvan',
      marketNameMr: 'कृषी उत्पन्न बाजार समिती मालवण',
      state: 'Maharashtra',
      district: 'सिंधुदुर्ग',
      taluka: 'मालवण',
      address: 'धुरीवाडा-कुंभारमाठ रोड, मालवण, जि. सिंधुदुर्ग ४१६६०६',
      phone: '०२३६५-२५२०४०',
      hours: 'सकाळी ७:३० ते संध्या. ६:३०',
      cropsDesc: 'काजू बिया, हापूस आंबा, नारळ, भात, कोकम, सुपारी',
      crops: [
        { id: 1, code: 'GRN-CSH', name: 'काजू बिया (Raw Cashew Nuts - Vengurla)', nameEn: 'Raw Cashew Nuts (Vengurla-4/7)', category: 'रोख पीक (Cash Crop)', unit: 'क्विंटल (Quintal)', minPrice: 11800, modalPrice: 12600, maxPrice: 13400, trend: 'up', arrivalToday: '142 क्विंटल', icon: '🥜' },
        { id: 2, code: 'GRN-MNG', name: 'हापूस आंबा (Malvan/Devgad Alphonso Mango)', nameEn: 'Devgad Alphonso Mango', category: 'फळबागायत (Fruit)', unit: 'क्रेट (Crate - 4 to 5 Doz)', minPrice: 4200, modalPrice: 4800, maxPrice: 5600, trend: 'up', arrivalToday: '320 क्रेट्स', icon: '🥭' },
        { id: 3, code: 'GRN-COC', name: 'नारळ (Mature Coconut - Konkan Bhatye)', nameEn: 'Mature Coconut / Copra', category: 'बागायती (Plantation)', unit: 'हजार नग (1000 Pcs)', minPrice: 2100, modalPrice: 2350, maxPrice: 2600, trend: 'stable', arrivalToday: '8,500 नग', icon: '🥥' },
        { id: 4, code: 'GRN-RCE', name: 'भात / तांदूळ (Karjat/Wada Kolam Paddy)', nameEn: 'Konkan Paddy (Kolam)', category: 'अन्नधान्य (Cereal)', unit: 'क्विंटल (Quintal)', minPrice: 2800, modalPrice: 3050, maxPrice: 3350, trend: 'stable', arrivalToday: '95 क्विंटल', icon: '🌾' },
        { id: 5, code: 'GRN-KKM', name: 'कोकम / आमसूल (Malvan Kokum Dry)', nameEn: 'Dry Kokum / Aamsul', category: 'मसाला व प्रक्रिया (Spices)', unit: 'क्विंटल (Quintal)', minPrice: 8400, modalPrice: 8900, maxPrice: 9500, trend: 'up', arrivalToday: '28 क्विंटल', icon: '🌺' },
        { id: 6, code: 'GRN-BTL', name: 'सुपारी (Betel Nut / Arecanut - Supari)', nameEn: 'Arecanut / Supari', category: 'मसाला (Spice)', unit: 'क्विंटल (Quintal)', minPrice: 36000, modalPrice: 38500, maxPrice: 41000, trend: 'stable', arrivalToday: '18 क्विंटल', icon: '🌰' }
      ]
    },
    {
      marketId: 2,
      marketCode: 'APMC-PUN-01',
      marketName: 'Krushi Bajar Samiti Pune (Gultekdi)',
      marketNameMr: 'कृषी उत्पन्न बाजार समिती पुणे (गुलटेकडी)',
      state: 'Maharashtra',
      district: 'पुणे',
      taluka: 'हवेली',
      address: 'श्री छत्रपती शिवाजी मार्केट यार्ड, गुलटेकडी, पुणे ४११०३७',
      phone: '०२०-२४२६३०००',
      hours: 'सकाळी ६:०० ते संध्या. ७:००',
      cropsDesc: 'कांदा, बटाटा, भाजीपाला, डाळिंब, आंबा, गहू',
      crops: [
        { id: 201, code: 'PUN-ONN', name: 'कांदा (Nashik/Pune Red Onion)', nameEn: 'Red Onion', category: 'भाजीपाला (Vegetable)', unit: 'क्विंटल', minPrice: 1600, modalPrice: 2150, maxPrice: 2500, trend: 'up', arrivalToday: '4,200 क्विंटल', icon: '🧅' },
        { id: 202, code: 'PUN-POT', name: 'बटाटा (Talegaon Fresh Potato)', nameEn: 'Potato', category: 'भाजीपाला', unit: 'क्विंटल', minPrice: 1400, modalPrice: 1750, maxPrice: 2100, trend: 'stable', arrivalToday: '2,800 क्विंटल', icon: '🥔' },
        { id: 203, code: 'PUN-TOM', name: 'टोमॅटो (Narayangaon Tomato)', nameEn: 'Tomato', category: 'भाजीपाला', unit: 'क्रेट (20 kg)', minPrice: 320, modalPrice: 450, maxPrice: 600, trend: 'up', arrivalToday: '5,500 क्रेट', icon: '🍅' },
        { id: 204, code: 'PUN-PMG', name: 'डाळिंब (Bhagwa Pomegranate)', nameEn: 'Bhagwa Pomegranate', category: 'फळबागायत', unit: 'क्विंटल', minPrice: 8500, modalPrice: 11200, maxPrice: 14000, trend: 'up', arrivalToday: '650 क्विंटल', icon: '🍎' },
        { id: 205, code: 'PUN-WHT', name: 'गहू (Lokwan Wheat)', nameEn: 'Lokwan Wheat', category: 'अन्नधान्य', unit: 'क्विंटल', minPrice: 2700, modalPrice: 3100, maxPrice: 3450, trend: 'stable', arrivalToday: '1,200 क्विंटल', icon: '🌾' }
      ]
    },
    {
      marketId: 3,
      marketCode: 'APMC-LSG-01',
      marketName: 'Krushi Bajar Samiti Lasalgaon',
      marketNameMr: 'कृषी उत्पन्न बाजार समिती लासलगाव',
      state: 'Maharashtra',
      district: 'नाशिक',
      taluka: 'निफाड',
      address: 'मुख्य कांदा बाजार यार्ड, स्टेशन रोड, लासलगाव, जि. नाशिक ४२२३०६',
      phone: '०२५५०-२६६०२३',
      hours: 'सकाळी ७:०० ते संध्या. ६:००',
      cropsDesc: 'कांदा (आशियातील सर्वात मोठी कांदा बाजारपेठ), सोयाबीन, मका, द्राक्षे',
      crops: [
        { id: 301, code: 'LSG-ONN-U', name: 'उन्हाळ कांदा (Summer Onion - Export Quality)', nameEn: 'Lasalgaon Summer Onion', category: 'रोख पीक', unit: 'क्विंटल', minPrice: 1850, modalPrice: 2350, maxPrice: 2850, trend: 'up', arrivalToday: '12,500 क्विंटल', icon: '🧅' },
        { id: 302, code: 'LSG-ONN-L', name: 'लाल कांदा (Fresh Red Onion)', nameEn: 'Red Onion', category: 'भाजीपाला', unit: 'क्विंटल', minPrice: 1400, modalPrice: 1850, maxPrice: 2200, trend: 'stable', arrivalToday: '6,400 क्विंटल', icon: '🧅' },
        { id: 303, code: 'LSG-SYB', name: 'सोयाबीन (Yellow Soybean)', nameEn: 'Soybean', category: 'तेलबिया', unit: 'क्विंटल', minPrice: 4400, modalPrice: 4750, maxPrice: 4950, trend: 'stable', arrivalToday: '1,800 क्विंटल', icon: '🌱' },
        { id: 304, code: 'LSG-MAZ', name: 'मका (Yellow Hybrid Maize)', nameEn: 'Maize', category: 'अन्नधान्य', unit: 'क्विंटल', minPrice: 2150, modalPrice: 2320, maxPrice: 2480, trend: 'up', arrivalToday: '3,100 क्विंटल', icon: '🌽' },
        { id: 305, code: 'LSG-GRP', name: 'द्राक्षे (Thompson Seedless Grapes)', nameEn: 'Nashik Grapes', category: 'फळबागायत', unit: 'क्विंटल', minPrice: 5500, modalPrice: 7200, maxPrice: 9500, trend: 'up', arrivalToday: '850 क्विंटल', icon: '🍇' }
      ]
    },
    {
      marketId: 4,
      marketCode: 'APMC-VSH-01',
      marketName: 'Krushi Bajar Samiti Vashi (Navi Mumbai)',
      marketNameMr: 'कृषी उत्पन्न बाजार समिती वाशी (नवी मुंबई)',
      state: 'Maharashtra',
      district: 'ठाणे / नवी मुंबई',
      taluka: 'ठाणे',
      address: 'सेक्टर १९, घाऊक कृषी उत्पन्न बाजार संकुल, वाशी, नवी मुंबई ४००७०३',
      phone: '०२२-२७८८८०००',
      hours: 'सकाळी ५:०० ते रात्री ८:००',
      cropsDesc: 'फळे, भाजीपाला, कांदा-बटाटा, धान्य, डाळी, मसाला',
      crops: [
        { id: 401, code: 'VSH-APL', name: 'सफरचंद (Kashmir Royal Apple)', nameEn: 'Kashmir Apple', category: 'फळबागायत', unit: 'पेटी (Box 10kg)', minPrice: 900, modalPrice: 1250, maxPrice: 1600, trend: 'up', arrivalToday: '4,500 पेट्या', icon: '🍎' },
        { id: 402, code: 'VSH-MNG', name: 'हापूस आंबा (Devgad/Ratnagiri Alphonso)', nameEn: 'Alphonso Mango', category: 'फळबागायत', unit: 'डझन (Doz)', minPrice: 650, modalPrice: 950, maxPrice: 1350, trend: 'up', arrivalToday: '8,200 डझन', icon: '🥭' },
        { id: 403, code: 'VSH-PLS', name: 'तूर डाळ (Latur Grade-1 Tur Dal)', nameEn: 'Tur Dal', category: 'कडधान्य', unit: 'क्विंटल', minPrice: 10500, modalPrice: 11400, maxPrice: 12200, trend: 'stable', arrivalToday: '2,100 क्विंटल', icon: '🥣' },
        { id: 404, code: 'VSH-ONN', name: 'कांदा (Wholesale Graded Onion)', nameEn: 'Wholesale Onion', category: 'भाजीपाला', unit: 'क्विंटल', minPrice: 1800, modalPrice: 2250, maxPrice: 2600, trend: 'stable', arrivalToday: '7,400 क्विंटल', icon: '🧅' }
      ]
    },
    {
      marketId: 5,
      marketCode: 'APMC-NGP-01',
      marketName: 'Krushi Bajar Samiti Nagpur (Kalmana)',
      marketNameMr: 'कृषी उत्पन्न बाजार समिती नागपूर (कळमणा)',
      state: 'Maharashtra',
      district: 'नागपूर',
      taluka: 'नागपूर',
      address: 'कळमणा मुख्य यार्ड, कामठी रोड, नागपूर ४४००२६',
      phone: '०७१२-२६८०४१०',
      hours: 'सकाळी ६:३० ते संध्या. ७:००',
      cropsDesc: 'नागपूर संत्रा, कापूस, सोयाबीन, तूर डाळ, गहू, मिरची',
      crops: [
        { id: 501, code: 'NGP-ORG', name: 'नागपूर संत्री (Famous Nagpur Orange)', nameEn: 'Nagpur Orange', category: 'फळबागायत', unit: 'क्विंटल', minPrice: 3800, modalPrice: 4600, maxPrice: 5500, trend: 'up', arrivalToday: '3,800 क्विंटल', icon: '🍊' },
        { id: 502, code: 'NGP-CTN', name: 'कापूस (Medium-Long Staple Cotton)', nameEn: 'Raw Cotton (Kapas)', category: 'रोख पीक', unit: 'क्विंटल', minPrice: 6900, modalPrice: 7350, maxPrice: 7700, trend: 'stable', arrivalToday: '5,200 क्विंटल', icon: '☁️' },
        { id: 503, code: 'NGP-SYB', name: 'सोयाबीन (Vidarbha Yellow Soybean)', nameEn: 'Soybean', category: 'तेलबिया', unit: 'क्विंटल', minPrice: 4500, modalPrice: 4800, maxPrice: 5050, trend: 'stable', arrivalToday: '2,900 क्विंटल', icon: '🌱' },
        { id: 504, code: 'NGP-TUR', name: 'तूर / अरहर (Red Pigeon Pea)', nameEn: 'Pigeon Pea (Tur)', category: 'कडधान्य', unit: 'क्विंटल', minPrice: 8800, modalPrice: 9400, maxPrice: 9900, trend: 'up', arrivalToday: '1,400 क्विंटल', icon: '🥣' }
      ]
    },
    {
      marketId: 6,
      marketCode: 'APMC-KOP-01',
      marketName: 'Krushi Bajar Samiti Kolhapur (Shahu Market)',
      marketNameMr: 'कृषी उत्पन्न बाजार समिती कोल्हापूर (शाहू मार्केट)',
      state: 'Maharashtra',
      district: 'कोल्हापूर',
      taluka: 'करवीर',
      address: 'राजर्षी छत्रपती शाहू मार्केट यार्ड, कोल्हापूर ४१६००५',
      phone: '०२३१-२६५१२३४',
      hours: 'सकाळी ७:०० ते संध्या. ६:३०',
      cropsDesc: 'कोल्हापूर शुद्ध गूळ (Jaggery), भुईमूग, सोयाबीन, हळद',
      crops: [
        { id: 601, code: 'KOP-JGR', name: 'कोल्हापूर सेंद्रिय गूळ (GI Tagged Jaggery)', nameEn: 'Kolhapur Jaggery', category: 'प्रक्रिया शेतमाल', unit: 'क्विंटल', minPrice: 4100, modalPrice: 4550, maxPrice: 4900, trend: 'up', arrivalToday: '2,600 क्विंटल', icon: '🟤' },
        { id: 602, code: 'KOP-GNT', name: 'भुईमूग शेंगा (Groundnut Pods)', nameEn: 'Groundnut Pods', category: 'तेलबिया', unit: 'क्विंटल', minPrice: 6200, modalPrice: 6850, maxPrice: 7400, trend: 'stable', arrivalToday: '850 क्विंटल', icon: '🥜' },
        { id: 603, code: 'KOP-TRM', name: 'हळद (Rajapore Turmeric Finger)', nameEn: 'Turmeric Finger', category: 'मसाला', unit: 'क्विंटल', minPrice: 12500, modalPrice: 14200, maxPrice: 16000, trend: 'up', arrivalToday: '420 क्विंटल', icon: '🟡' },
        { id: 604, code: 'KOP-SYB', name: 'सोयाबीन (Kolhapur Yellow)', nameEn: 'Soybean', category: 'तेलबिया', unit: 'क्विंटल', minPrice: 4450, modalPrice: 4780, maxPrice: 5020, trend: 'stable', arrivalToday: '1,100 क्विंटल', icon: '🌱' }
      ]
    },
    {
      marketId: 7,
      marketCode: 'APMC-AZD-01',
      marketName: 'Krushi Bajar Samiti Azadpur (New Delhi)',
      marketNameMr: 'कृषी उत्पन्न बाजार समिती आझादपूर (नवी दिल्ली)',
      state: 'Delhi',
      district: 'उत्तर दिल्ली',
      taluka: 'मॉडेल टाऊन',
      address: 'आझादपूर फळे व भाजीपाला राष्ट्रीय टर्मिनल मंडी, नवी दिल्ली ११००३३',
      phone: '०११-२७६७१२३४',
      hours: 'सकाळी ४:०० ते रात्री ८:००',
      cropsDesc: 'राष्ट्रीय फळे व भाजीपाला टर्मिनल (National Fruit & Veg Terminal)',
      crops: [
        { id: 701, code: 'AZD-APL', name: 'सफरचंद (Himachal Kinnaur Apple)', nameEn: 'Kinnaur Apple', category: 'फळे', unit: 'क्विंटल', minPrice: 8500, modalPrice: 11000, maxPrice: 14500, trend: 'up', arrivalToday: '8,400 क्विंटल', icon: '🍎' },
        { id: 702, code: 'AZD-MAN', name: 'आंबा (Langra/Chausa Mango)', nameEn: 'Chausa Mango', category: 'फळे', unit: 'क्विंटल', minPrice: 4500, modalPrice: 6200, maxPrice: 7800, trend: 'up', arrivalToday: '4,100 क्विंटल', icon: '🥭' },
        { id: 703, code: 'AZD-POT', name: 'बटाटा (Agra Cold Store Potato)', nameEn: 'Potato', category: 'भाजीपाला', unit: 'क्विंटल', minPrice: 1350, modalPrice: 1680, maxPrice: 1950, trend: 'stable', arrivalToday: '9,200 क्विंटल', icon: '🥔' },
        { id: 704, code: 'AZD-ONN', name: 'कांदा (Alwar/Nashik Onion)', nameEn: 'Onion', category: 'भाजीपाला', unit: 'क्विंटल', minPrice: 1900, modalPrice: 2350, maxPrice: 2700, trend: 'up', arrivalToday: '7,800 क्विंटल', icon: '🧅' }
      ]
    },
    {
      marketId: 8,
      marketCode: 'APMC-UNJ-01',
      marketName: 'Krushi Bajar Samiti Unjha',
      marketNameMr: 'कृषी उत्पन्न बाजार समिती उंझा (गुजरात)',
      state: 'Gujarat',
      district: 'मेहसाणा',
      taluka: 'उंझा',
      address: 'आशियातील सर्वात मोठी जिरे व मसाला बाजारपेठ, उंझा, मेहसाणा ३८४१७०',
      phone: '०२७६७-२५२२००',
      hours: 'सकाळी ८:०० ते संध्या. ६:००',
      cropsDesc: 'आशियातील सर्वात मोठी जिरे व मसाला मंडी (Asia Largest Spices Mandi)',
      crops: [
        { id: 801, code: 'UNJ-CUM', name: 'जिरे (Unjha Special Bold Cumin/Jeera)', nameEn: 'Cumin Seeds (Jeera)', category: 'मसाला (Spice)', unit: 'क्विंटल', minPrice: 24500, modalPrice: 27200, maxPrice: 29500, trend: 'up', arrivalToday: '3,400 क्विंटल', icon: '🌿' },
        { id: 802, code: 'UNJ-ISB', name: 'इसबगोल (Isabgol / Psyllium Husk)', nameEn: 'Isabgol Seeds', category: 'औषधी शेतमाल', unit: 'क्विंटल', minPrice: 15500, modalPrice: 17200, maxPrice: 19000, trend: 'stable', arrivalToday: '1,200 क्विंटल', icon: '🌾' },
        { id: 803, code: 'UNJ-FEN', name: 'बडीशेप (Fennel Seeds / Saunf)', nameEn: 'Fennel (Saunf)', category: 'मसाला', unit: 'क्विंटल', minPrice: 9500, modalPrice: 11800, maxPrice: 13500, trend: 'up', arrivalToday: '1,800 क्विंटल', icon: '🌱' },
        { id: 804, code: 'UNJ-SES', name: 'पांढरे तीळ (White Sesame Seeds)', nameEn: 'White Sesame', category: 'तेलबिया', unit: 'क्विंटल', minPrice: 13800, modalPrice: 15400, maxPrice: 16900, trend: 'stable', arrivalToday: '800 क्विंटल', icon: '⚪' }
      ]
    },
    {
      marketId: 9,
      marketCode: 'APMC-IND-01',
      marketName: 'Krushi Upaj Mandi Samiti Indore',
      marketNameMr: 'कृषी उपज मंडी समिती इंदूर (देवी अहिल्याबाई)',
      state: 'Madhya Pradesh',
      district: 'इंदूर',
      taluka: 'इंदूर',
      address: 'देवी अहिल्याबाई होळकर मंडी, नेमावर रोड, इंदूर ४५२००१',
      phone: '०७३१-२४०१०२०',
      hours: 'सकाळी ६:०० ते संध्या. ७:००',
      cropsDesc: 'सोयाबीन हब, शरबती गहू, डॉलर चना, लसूण',
      crops: [
        { id: 901, code: 'IND-SYB', name: 'सोयाबीन (Malwa Yellow Soybean)', nameEn: 'Malwa Soybean', category: 'तेलबिया', unit: 'क्विंटल', minPrice: 4550, modalPrice: 4860, maxPrice: 5120, trend: 'up', arrivalToday: '8,200 क्विंटल', icon: '🌱' },
        { id: 902, code: 'IND-WHT', name: 'शरबती गहू (MP Sharbati Premium Wheat)', nameEn: 'MP Sharbati Wheat', category: 'अन्नधान्य', unit: 'क्विंटल', minPrice: 3400, modalPrice: 3950, maxPrice: 4500, trend: 'up', arrivalToday: '5,100 क्विंटल', icon: '🌾' },
        { id: 903, code: 'IND-CHN', name: 'डॉलर चना (Kabuli / Dollar Chickpea)', nameEn: 'Dollar Chana', category: 'कडधान्य', unit: 'क्विंटल', minPrice: 10200, modalPrice: 11800, maxPrice: 13200, trend: 'stable', arrivalToday: '2,400 क्विंटल', icon: '🥣' },
        { id: 904, code: 'IND-GAR', name: 'लसूण (Ooty/Malwa Special Garlic)', nameEn: 'Garlic', category: 'मसाला', unit: 'क्विंटल', minPrice: 9000, modalPrice: 12500, maxPrice: 16000, trend: 'up', arrivalToday: '1,900 क्विंटल', icon: '🧄' }
      ]
    },
    {
      marketId: 10,
      marketCode: 'APMC-KHN-01',
      marketName: 'Krushi Bajar Samiti Khanna',
      marketNameMr: 'कृषी उत्पन्न बाजार समिती खन्ना (पंजाब)',
      state: 'Punjab',
      district: 'लुधियाना',
      taluka: 'खन्ना',
      address: 'आशियातील सर्वात मोठी धान्य बाजारपेठ, जीटी रोड, खन्ना, पंजाब १४१४०१',
      phone: '०१६२८-२२२१५०',
      hours: 'सकाळी ६:०० ते संध्या. ७:००',
      cropsDesc: 'आशियातील सर्वात मोठी धान्य मंडी (Asia Largest Grain Mandi) - गहू व धान',
      crops: [
        { id: 1001, code: 'KHN-WHT', name: 'गहू (Punjab HD-3086 Wheat)', nameEn: 'Punjab Wheat', category: 'अन्नधान्य', unit: 'क्विंटल', minPrice: 2275, modalPrice: 2420, maxPrice: 2550, trend: 'up', arrivalToday: '18,500 क्विंटल', icon: '🌾' },
        { id: 1002, code: 'KHN-PDY', name: 'बासमती धान (Pusa 1121 Basmati Paddy)', nameEn: 'Pusa 1121 Basmati', category: 'अन्नधान्य', unit: 'क्विंटल', minPrice: 4200, modalPrice: 4750, maxPrice: 5200, trend: 'up', arrivalToday: '7,200 क्विंटल', icon: '🌾' },
        { id: 1003, code: 'KHN-MAZ', name: 'मका (Feed Grade Maize)', nameEn: 'Maize', category: 'अन्नधान्य', unit: 'क्विंटल', minPrice: 2050, modalPrice: 2200, maxPrice: 2350, trend: 'stable', arrivalToday: '3,800 क्विंटल', icon: '🌽' }
      ]
    },
    {
      marketId: 11,
      marketCode: 'APMC-KTA-01',
      marketName: 'Krushi Upaj Mandi Samiti Kota',
      marketNameMr: 'कृषी उपज मंडी समिती कोटा (भामाशाह)',
      state: 'Rajasthan',
      district: 'कोटा',
      taluka: 'लाडपुरा',
      address: 'भामाशाह कृषी उपज मंडी यार्ड, अनंतपुरा, कोटा ३२४००५',
      phone: '०७४४-२४९०१११',
      hours: 'सकाळी ७:०० ते संध्या. ६:००',
      cropsDesc: 'सोयाबीन, मोहरी, धने (Coriander), गहू, लसूण',
      crops: [
        { id: 1101, code: 'KTA-COR', name: 'धने (Hadoti Green Coriander Seeds)', nameEn: 'Coriander Seeds (Dhaniya)', category: 'मसाला', unit: 'क्विंटल', minPrice: 6800, modalPrice: 7600, maxPrice: 8400, trend: 'up', arrivalToday: '2,900 क्विंटल', icon: '🌿' },
        { id: 1102, code: 'KTA-MUS', name: 'मोहरी (Black Mustard / Sarson)', nameEn: 'Mustard Seeds', category: 'तेलबिया', unit: 'क्विंटल', minPrice: 5100, modalPrice: 5450, maxPrice: 5750, trend: 'stable', arrivalToday: '4,100 क्विंटल', icon: '🟡' },
        { id: 1103, code: 'KTA-SYB', name: 'सोयाबीन (Kota Yellow Soybean)', nameEn: 'Soybean', category: 'तेलबिया', unit: 'क्विंटल', minPrice: 4400, modalPrice: 4720, maxPrice: 4980, trend: 'stable', arrivalToday: '3,500 क्विंटल', icon: '🌱' }
      ]
    },
    {
      marketId: 12,
      marketCode: 'APMC-GNT-01',
      marketName: 'Krushi Bajar Samiti Guntur',
      marketNameMr: 'कृषी उत्पन्न बाजार समिती गुंटूर (मिरची यार्ड)',
      state: 'Andhra Pradesh',
      district: 'गुंटूर',
      taluka: 'गुंटूर',
      address: 'आशियातील सर्वात मोठी मिरची मंडी, जीटी रोड, गुंटूर ५२२००४',
      phone: '०८६३-२२३४५००',
      hours: 'सकाळी ६:०० ते संध्या. ६:००',
      cropsDesc: 'आशियातील सर्वात मोठी मिरची मंडी (Asia Largest Chilli Yard)',
      crops: [
        { id: 1201, code: 'GNT-CHL-S4', name: 'गुंटूर सन्नाम मिरची (S4 Red Chilli Dry)', nameEn: 'Guntur Sannam Chilli', category: 'मसाला (Spice)', unit: 'क्विंटल', minPrice: 17500, modalPrice: 20200, maxPrice: 22800, trend: 'up', arrivalToday: '6,400 क्विंटल', icon: '🌶️' },
        { id: 1202, code: 'GNT-CHL-TG', name: 'तेजा लाल मिरची (Teja Hot Chilli Dry)', nameEn: 'Teja Hot Red Chilli', category: 'मसाला', unit: 'क्विंटल', minPrice: 19000, modalPrice: 22500, maxPrice: 25000, trend: 'up', arrivalToday: '4,800 क्विंटल', icon: '🌶️' },
        { id: 1203, code: 'GNT-TRM', name: 'हळद (Duggirala Turmeric Finger)', nameEn: 'Turmeric Finger', category: 'मसाला', unit: 'क्विंटल', minPrice: 13000, modalPrice: 14800, maxPrice: 16500, trend: 'stable', arrivalToday: '1,500 क्विंटल', icon: '🟡' }
      ]
    }
  ];

  if (!localStorage.getItem('mlv_markets')) {
    setStorage('mlv_markets', ALL_INDIA_MARKETS);
  }

  // Helper to retrieve active APMC
  window.getActiveMarket = function () {
    var stored = localStorage.getItem('active_apmc');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {}
    }
    var list = getStorage('mlv_markets', ALL_INDIA_MARKETS);
    var def = list[0] || ALL_INDIA_MARKETS[0];
    localStorage.setItem('active_apmc', JSON.stringify(def));
    return def;
  };

  // Helper to set active APMC
  window.setActiveMarket = function (market) {
    if (!market) return;
    localStorage.setItem('active_apmc', JSON.stringify(market));

    // Also update crops if market provides custom crops
    if (market.crops && market.crops.length > 0) {
      setStorage('mlv_crops', market.crops);
    }

    // Refresh UI branding everywhere
    window.updatePageMarketBranding();

    // Re-render price grid if present on page
    if (document.getElementById('ratesGrid') && window.renderMalvanPrices) {
      window.renderMalvanPrices('ratesGrid');
    }

    // Notify user
    window.showToast('निवडलेली बाजार समिती: ' + (market.marketNameMr || market.marketName));
  };

  // Toast notification
  window.showToast = function (msg) {
    var existing = document.getElementById('apmcToast');
    if (existing) existing.remove();

    var toast = document.createElement('div');
    toast.id = 'apmcToast';
    toast.style.cssText = 'position: fixed; bottom: 20px; right: 20px; background: #064e3b; color: #ffffff; padding: 0.75rem 1.25rem; border-radius: 8px; border-left: 5px solid #f59e0b; box-shadow: 0 10px 25px rgba(0,0,0,0.3); z-index: 10000; font-size: 0.85rem; font-weight: 700; transition: opacity 0.3s;';
    toast.innerHTML = '🏛️ ' + msg;
    document.body.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      setTimeout(function () { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 300);
    }, 3000);
  };

  // Dynamically update branding in DOM elements
  window.updatePageMarketBranding = function () {
    var m = window.getActiveMarket();
    if (!m) return;

    // Header top-bar elements
    var topBarActiveEl = document.getElementById('topBarActiveMarketName');
    if (topBarActiveEl) topBarActiveEl.innerText = m.marketNameMr || m.marketName;

    var topBarHelplineEl = document.getElementById('topBarHelpline');
    if (topBarHelplineEl) topBarHelplineEl.innerText = 'मंडी हेल्पलाईन: ' + (m.phone || '०२३६५-२५२०४०');

    // Navbar Brand elements
    var brandNameEl = document.getElementById('brandMarketName');
    if (brandNameEl) brandNameEl.innerText = m.marketNameMr || m.marketName;

    var brandSubEl = document.getElementById('brandMarketSub');
    if (brandSubEl) brandSubEl.innerText = (m.marketName || 'Krushi Bajar Samiti') + ' • जि. ' + (m.district || '') + ' (' + (m.state || 'India') + ')';

    // Hero Badge & Description
    var heroBadgeEl = document.getElementById('heroBadge');
    if (heroBadgeEl) heroBadgeEl.innerText = '🌾 ' + (m.district || 'भारत') + ' थेट शेतकरी डिजिटल महा-पोर्टल';

    var heroTitleSamitiEl = document.getElementById('heroTitleSamiti');
    if (heroTitleSamitiEl) heroTitleSamitiEl.innerText = m.marketNameMr || m.marketName;

    // Rates section title
    var ratesTitleEl = document.getElementById('ratesMarketTitle');
    if (ratesTitleEl) ratesTitleEl.innerText = (m.marketNameMr || m.marketName) + ' - आजचे अधिकृत बाजार भाव';

    var yardInfoEl = document.getElementById('yardInfo');
    if (yardInfoEl) yardInfoEl.innerText = 'मुख्य यार्ड: ' + (m.address || m.district);

    // Dashboard specific titles
    var dashTitle = document.getElementById('dashboardSubTitle');
    if (dashTitle) dashTitle.innerText = (m.marketNameMr || m.marketName) + ' • व्यवस्थापन नियंत्रण कक्ष';

    var activeYardStat = document.getElementById('statActiveYard');
    if (activeYardStat) activeYardStat.innerText = (m.taluka || m.district || 'मुख्य यार्ड');

    var regCropsStat = document.getElementById('statRegCrops');
    if (regCropsStat && m.cropsDesc) regCropsStat.innerText = m.cropsDesc.substring(0, 24) + '...';

    // Footers
    var footerSamitiName = document.getElementById('footerSamitiName');
    if (footerSamitiName) footerSamitiName.innerText = (m.marketNameMr || m.marketName) + ' (जि. ' + (m.district || '') + ', ' + (m.state || '') + ')';

    var footerAddress = document.getElementById('footerAddress');
    if (footerAddress) footerAddress.innerText = 'मुख्य यार्ड: ' + (m.address || '') + ' | संपर्क: ' + (m.phone || '');
  };

  // -------------------------------------------------------------
  // MARKET SELECTOR MODAL (Popup dialog with search and custom APMC)
  // -------------------------------------------------------------
  window.openMarketSelectorModal = function () {
    var existing = document.getElementById('marketSelectorModal');
    if (existing) existing.remove();

    var markets = getStorage('mlv_markets', ALL_INDIA_MARKETS);
    var active = window.getActiveMarket();

    var modal = document.createElement('div');
    modal.id = 'marketSelectorModal';
    modal.className = 'modal-backdrop';

    modal.innerHTML = '' +
      '<div class="modal-dialog">' +
        '<div class="modal-header">' +
          '<div>' +
            '<div style="font-size: 0.75rem; color: #fef3c7; font-weight: 700; text-transform: uppercase;">अखिल भारतीय कृषी उत्पन्न बाजार समिती</div>' +
            '<h3 style="font-size: 1.15rem; font-weight: 800; margin: 0.2rem 0 0;">आपली कृषी उत्पन्न बाजार समिती निवडा / जोडा</h3>' +
          '</div>' +
          '<button onclick="window.closeMarketSelectorModal()" style="background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; padding: 0.25rem 0.5rem;">✕</button>' +
        '</div>' +

        '<div class="modal-body">' +
          '<div style="margin-bottom: 1rem;">' +
            '<input type="text" id="marketSearchInput" class="form-control" placeholder="🔍 बाजार समितीचे नाव, जिल्हा किंवा राज्य शोधा (उदा. पुणे, लासलगाव, मालवण, गुजरात...)" oninput="window.filterMarketsList()">' +
          '</div>' +

          '<div style="display: flex; gap: 0.5rem; margin-bottom: 1rem; overflow-x: auto; padding-bottom: 0.35rem;" id="stateFilterPills">' +
            '<button class="btn btn-outline" style="padding: 0.3rem 0.7rem; font-size: 0.75rem; white-space: nowrap; background: #064e3b; color: white;" onclick="window.filterMarketsByState(\'ALL\', this)">सर्व राज्ये (All)</button>' +
            '<button class="btn btn-outline" style="padding: 0.3rem 0.7rem; font-size: 0.75rem; white-space: nowrap;" onclick="window.filterMarketsByState(\'Maharashtra\', this)">महाराष्ट्र</button>' +
            '<button class="btn btn-outline" style="padding: 0.3rem 0.7rem; font-size: 0.75rem; white-space: nowrap;" onclick="window.filterMarketsByState(\'Gujarat\', this)">गुजरात</button>' +
            '<button class="btn btn-outline" style="padding: 0.3rem 0.7rem; font-size: 0.75rem; white-space: nowrap;" onclick="window.filterMarketsByState(\'Madhya Pradesh\', this)">मध्य प्रदेश</button>' +
            '<button class="btn btn-outline" style="padding: 0.3rem 0.7rem; font-size: 0.75rem; white-space: nowrap;" onclick="window.filterMarketsByState(\'Delhi\', this)">दिल्ली</button>' +
            '<button class="btn btn-outline" style="padding: 0.3rem 0.7rem; font-size: 0.75rem; white-space: nowrap;" onclick="window.filterMarketsByState(\'Punjab\', this)">पंजाब</button>' +
            '<button class="btn btn-outline" style="padding: 0.3rem 0.7rem; font-size: 0.75rem; white-space: nowrap;" onclick="window.filterMarketsByState(\'Rajasthan\', this)">राजस्थान</button>' +
            '<button class="btn btn-outline" style="padding: 0.3rem 0.7rem; font-size: 0.75rem; white-space: nowrap;" onclick="window.filterMarketsByState(\'Andhra Pradesh\', this)">आंध्र प्रदेश</button>' +
          '</div>' +

          '<div id="marketsListContainer" style="max-height: 260px; overflow-y: auto; margin-bottom: 1.25rem;">' +
            // dynamically populated
          '</div>' +

          '<!-- Custom Samiti Form Accordion -->' +
          '<div style="background: #f8fafc; border: 1px dashed #cbd5e1; border-radius: 10px; padding: 1rem;">' +
            '<div style="display: flex; justify-content: space-between; align-items: center; cursor: pointer;" onclick="window.toggleCustomMarketForm()">' +
              '<div>' +
                '<strong style="font-size: 0.85rem; color: #064e3b;">➕ आपल्या स्वतःच्या बाजार समितीचे नाव टाका (Add Custom APMC)</strong>' +
                '<p style="font-size: 0.7rem; color: #64748b; margin-top: 0.15rem;">यादीत नाव नसल्यास येथे थेट नवीन कृषी उत्पन्न बाजार समिती जोडून सक्रिय करा.</p>' +
              '</div>' +
              '<span id="toggleCustomIcon" style="font-size: 1.2rem; color: #064e3b; font-weight: bold;">+</span>' +
            '</div>' +

            '<div id="customMarketFormSection" style="display: none; margin-top: 1rem; border-top: 1px solid #e2e8f0; padding-top: 1rem;">' +
              '<div class="grid-2" style="margin-bottom: 0.75rem;">' +
                '<div>' +
                  '<label class="form-label">कृषी उत्पन्न बाजार समितीचे नाव *</label>' +
                  '<input type="text" id="custSamitiName" class="form-control" placeholder="उदा. कृषी उत्पन्न बाजार समिती कराड">' +
                '</div>' +
                '<div>' +
                  '<label class="form-label">English Name</label>' +
                  '<input type="text" id="custSamitiNameEn" class="form-control" placeholder="e.g. Krushi Bajar Samiti Karad">' +
                '</div>' +
              '</div>' +
              '<div class="grid-3" style="margin-bottom: 0.75rem;">' +
                '<div>' +
                  '<label class="form-label">राज्य (State) *</label>' +
                  '<input type="text" id="custState" class="form-control" placeholder="उदा. Maharashtra">' +
                '</div>' +
                '<div>' +
                  '<label class="form-label">जिल्हा (District) *</label>' +
                  '<input type="text" id="custDistrict" class="form-control" placeholder="उदा. सातारा">' +
                '</div>' +
                '<div>' +
                  '<label class="form-label">तालुका (Taluka)</label>' +
                  '<input type="text" id="custTaluka" class="form-control" placeholder="उदा. कराड">' +
                '</div>' +
              '</div>' +
              '<div class="grid-2" style="margin-bottom: 0.75rem;">' +
                '<div>' +
                  '<label class="form-label">मुख्य यार्ड पत्ता (Yard Address)</label>' +
                  '<input type="text" id="custAddress" class="form-control" placeholder="उदा. मार्केट यार्ड, कराड, सातारा ४१५११०">' +
                '</div>' +
                '<div>' +
                  '<label class="form-label">संपर्क फोन / हेल्पलाईन</label>' +
                  '<input type="text" id="custPhone" class="form-control" placeholder="उदा. ०२१६४-२२४४००">' +
                '</div>' +
              '</div>' +
              '<div style="text-align: right;">' +
                '<button type="button" class="btn btn-primary" onclick="window.saveAndSelectCustomMarket()">या बाजार समितीची निवड करा (Save & Activate)</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="modal-footer">' +
          '<button type="button" class="btn btn-outline" onclick="window.closeMarketSelectorModal()">बंद करा (Close)</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);
    window.renderMarketsList(markets);
  };

  window.closeMarketSelectorModal = function () {
    var modal = document.getElementById('marketSelectorModal');
    if (modal) modal.remove();
  };

  window.toggleCustomMarketForm = function () {
    var sec = document.getElementById('customMarketFormSection');
    var icon = document.getElementById('toggleCustomIcon');
    if (!sec) return;
    if (sec.style.display === 'none') {
      sec.style.display = 'block';
      if (icon) icon.innerText = '−';
    } else {
      sec.style.display = 'none';
      if (icon) icon.innerText = '+';
    }
  };

  window.renderMarketsList = function (list) {
    var cont = document.getElementById('marketsListContainer');
    if (!cont) return;

    var active = window.getActiveMarket();
    if (!list || list.length === 0) {
      cont.innerHTML = '<div style="text-align: center; color: #64748b; padding: 1.5rem; font-size: 0.85rem;">कोणतीही बाजार समिती आढळली नाही. खाली स्वतःचे नाव टाका.</div>';
      return;
    }

    var html = '';
    list.forEach(function (m) {
      var isActive = active && (String(active.marketId) === String(m.marketId) || active.marketNameMr === m.marketNameMr);
      html += '' +
        '<div class="market-card-item ' + (isActive ? 'active' : '') + '" onclick="window.selectMarketById(' + m.marketId + ')">' +
          '<div style="flex: 1;">' +
            '<div style="display: flex; align-items: center; gap: 0.5rem;">' +
              '<strong style="font-size: 0.95rem; color: #064e3b;">' + m.marketNameMr + '</strong>' +
              '<span class="badge" style="font-size: 0.65rem; padding: 0.1rem 0.4rem; background: #e0f2fe; color: #0369a1;">' + m.state + '</span>' +
              (isActive ? '<span class="status-pill status-paid" style="font-size: 0.65rem;">सक्रिय (Selected)</span>' : '') +
            '</div>' +
            '<div style="font-size: 0.75rem; color: #64748b; margin-top: 0.2rem;">' +
              'जिल्हा: <strong>' + m.district + '</strong> | मुख्य पिके: ' + (m.cropsDesc || 'काजू, आंबा, कांदा, धान्य, सोयाबीन') +
            '</div>' +
            '<div style="font-size: 0.7rem; color: #94a3b8; margin-top: 0.15rem;">' +
              'पत्ता: ' + (m.address || 'मुख्य यार्ड') + ' | फोन: ' + (m.phone || '-') +
            '</div>' +
          '</div>' +
          '<div style="margin-left: 1rem;">' +
            (isActive
              ? '<button class="btn btn-primary" style="padding: 0.35rem 0.75rem; font-size: 0.75rem; pointer-events: none;">✓ निवडलेली</button>'
              : '<button class="btn btn-outline" style="padding: 0.35rem 0.75rem; font-size: 0.75rem;">निवडा (Select)</button>') +
          '</div>' +
        '</div>';
    });

    cont.innerHTML = html;
  };

  window.selectMarketById = function (id) {
    var markets = getStorage('mlv_markets', ALL_INDIA_MARKETS);
    var found = markets.find(function (m) { return Number(m.marketId) === Number(id); });
    if (found) {
      window.setActiveMarket(found);
      window.closeMarketSelectorModal();
    }
  };

  window.filterMarketsList = function () {
    var term = (document.getElementById('marketSearchInput').value || '').toLowerCase().trim();
    var markets = getStorage('mlv_markets', ALL_INDIA_MARKETS);

    if (!term) {
      window.renderMarketsList(markets);
      return;
    }

    var filtered = markets.filter(function (m) {
      return (m.marketNameMr && m.marketNameMr.toLowerCase().includes(term)) ||
             (m.marketName && m.marketName.toLowerCase().includes(term)) ||
             (m.district && m.district.toLowerCase().includes(term)) ||
             (m.state && m.state.toLowerCase().includes(term)) ||
             (m.cropsDesc && m.cropsDesc.toLowerCase().includes(term));
    });

    window.renderMarketsList(filtered);
  };

  window.filterMarketsByState = function (stateName, btnEl) {
    // Highlight pill
    var pills = document.querySelectorAll('#stateFilterPills button');
    pills.forEach(function (b) {
      b.style.background = '';
      b.style.color = '';
    });
    if (btnEl) {
      btnEl.style.background = '#064e3b';
      btnEl.style.color = '#ffffff';
    }

    var markets = getStorage('mlv_markets', ALL_INDIA_MARKETS);
    if (stateName === 'ALL') {
      window.renderMarketsList(markets);
      return;
    }

    var filtered = markets.filter(function (m) {
      return m.state && m.state.toLowerCase().includes(stateName.toLowerCase());
    });

    window.renderMarketsList(filtered);
  };

  window.saveAndSelectCustomMarket = function () {
    var nameMr = (document.getElementById('custSamitiName').value || '').trim();
    if (!nameMr) {
      alert('कृपया बाजार समितीचे नाव प्रविष्ट करा!');
      return;
    }

    var nameEn = (document.getElementById('custSamitiNameEn').value || '').trim() || nameMr;
    var state = (document.getElementById('custState').value || '').trim() || 'Maharashtra';
    var dist = (document.getElementById('custDistrict').value || '').trim() || 'जिल्हा';
    var taluka = (document.getElementById('custTaluka').value || '').trim() || dist;
    var addr = (document.getElementById('custAddress').value || '').trim() || (nameMr + ' मुख्य यार्ड');
    var phone = (document.getElementById('custPhone').value || '').trim() || '०२३६५-२५२०४०';

    var markets = getStorage('mlv_markets', ALL_INDIA_MARKETS);
    var newId = markets.length > 0 ? (Math.max.apply(null, markets.map(function(m){ return m.marketId; })) + 1) : 100;

    var newMarket = {
      marketId: newId,
      marketCode: 'APMC-CUST-' + newId,
      marketName: nameEn,
      marketNameMr: nameMr,
      state: state,
      district: dist,
      taluka: taluka,
      address: addr,
      phone: phone,
      hours: 'सकाळी ७:०० ते संध्या. ६:३०',
      cropsDesc: 'कांदा, धान्य, डाळी, तेलबिया, भाजीपाला, फळे',
      crops: DEFAULT_CROPS
    };

    markets.unshift(newMarket);
    setStorage('mlv_markets', markets);

    window.setActiveMarket(newMarket);
    window.closeMarketSelectorModal();
  };

  // -------------------------------------------------------------
  // 1. PUBLIC COMMODITY RATES RENDERING
  // -------------------------------------------------------------
  window.renderMalvanPrices = function (containerId) {
    var container = document.getElementById(containerId);
    if (!container) return;

    var crops = getStorage('mlv_crops', DEFAULT_CROPS);
    var html = '';

    crops.forEach(function (crop) {
      var trendBadge = crop.trend === 'up'
        ? '<span style="color: #059669; font-weight: 700; font-size: 0.8rem;">▲ भाव तेजीत</span>'
        : '<span style="color: #d97706; font-weight: 700; font-size: 0.8rem;">● स्थिर</span>';

      html += '<div class="card" style="margin: 0; display: flex; flex-direction: column; justify-content: space-between;">' +
        '<div>' +
          '<div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">' +
            '<span style="font-size: 1.8rem;">' + (crop.icon || '🌾') + '</span>' +
            trendBadge +
          '</div>' +
          '<h4 style="font-size: 0.95rem; font-weight: 800; color: var(--primary-dark); line-height: 1.3;">' + crop.name + '</h4>' +
          '<div style="font-size: 0.7rem; color: var(--text-muted); margin-bottom: 0.75rem;">' + crop.category + ' | ' + crop.unit + '</div>' +
        '</div>' +

        '<div style="background: var(--surface-alt); padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border); margin-top: 0.5rem;">' +
          '<div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 0.25rem;">' +
            '<span style="color: var(--text-muted);">किमान भाव:</span>' +
            '<strong>₹' + Number(crop.minPrice).toLocaleString('en-IN') + '</strong>' +
          '</div>' +
          '<div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 800; color: var(--primary); margin-bottom: 0.25rem;">' +
            '<span>सरासरी भाव:</span>' +
            '<span>₹' + Number(crop.modalPrice).toLocaleString('en-IN') + '</span>' +
          '</div>' +
          '<div style="display: flex; justify-content: space-between; font-size: 0.75rem;">' +
            '<span style="color: var(--text-muted);">कमाल भाव:</span>' +
            '<strong>₹' + Number(crop.maxPrice).toLocaleString('en-IN') + '</strong>' +
          '</div>' +
        '</div>' +

        '<div style="margin-top: 0.75rem; font-size: 0.7rem; color: var(--text-muted); display: flex; justify-content: space-between;">' +
          '<span>आजची आवक:</span>' +
          '<strong>' + (crop.arrivalToday || 'उपलब्ध') + '</strong>' +
        '</div>' +
      '</div>';
    });

    container.innerHTML = html;
  };

  // -------------------------------------------------------------
  // 2. AUTHENTICATION (Login, Register, Logout)
  // -------------------------------------------------------------
  window.loginUser = function (identifier, password) {
    var users = getStorage('mlv_users', DEFAULT_USERS);
    var cleanId = (identifier || '').trim().toLowerCase();

    var match = users.find(function (u) {
      var uName = (u.username || '').toLowerCase();
      var uMobile = (u.mobile || '').replace(/\s+/g, '');
      var uReg = (u.registrationNumber || '').toLowerCase();

      return uName === cleanId || uMobile === cleanId || uReg === cleanId;
    });

    if (!match) {
      return { success: false, message: 'नोंदणी आढळली नाही. कृपया मोबाईल किंवा Username तपासा.' };
    }

    // In local mode, standard test password or any 4+ char is accepted
    setStorage('mlv_current_user', match);
    return { success: true, user: match };
  };

  window.registerFarmer = function (data) {
    var users = getStorage('mlv_users', DEFAULT_USERS);
    var nextId = users.length + 1;
    var regNum = 'MLV-FRM-2026-' + String(100 + nextId);

    var newFarmer = {
      userId: nextId,
      username: (data.username || ('farmer_' + data.mobile)).trim(),
      fullName: data.fullName,
      role: 'ROLE_FARMER',
      mobile: data.mobile,
      registrationNumber: regNum,
      village: data.village || 'मालवण (सिंधुदुर्ग)',
      pinCode: '416606',
      landAcre: 3.0,
      cropTypes: 'काजू, हापूस, नारळ'
    };

    users.push(newFarmer);
    setStorage('mlv_users', users);
    setStorage('mlv_current_user', newFarmer);

    return { success: true, user: newFarmer };
  };

  window.registerAdmin = function (data) {
    var users = getStorage('mlv_users', DEFAULT_USERS);
    var nextId = users.length + 1;
    var regNum = 'MLV-ADM-' + String(100 + nextId);

    var newAdmin = {
      userId: nextId,
      username: data.username.trim(),
      fullName: data.fullName,
      role: 'ROLE_ADMIN',
      mobile: data.mobile,
      registrationNumber: regNum,
      village: 'मालवण शहर',
      designation: 'सहायक बाजार नियंत्रक'
    };

    users.push(newAdmin);
    setStorage('mlv_users', users);
    setStorage('mlv_current_user', newAdmin);

    return { success: true, user: newAdmin };
  };

  window.getCurrentUser = function () {
    return getStorage('mlv_current_user', null);
  };

  window.logoutUser = function () {
    localStorage.removeItem('mlv_current_user');
  };

  // -------------------------------------------------------------
  // 3. ROLE-BASED DASHBOARD RENDERING
  // -------------------------------------------------------------
  window.renderDashboardForRole = function (user, containerId) {
    var container = document.getElementById(containerId);
    if (!container) return;

    if (user.role === 'ROLE_FARMER') {
      renderFarmerDashboard(user, container);
    } else if (user.role === 'ROLE_STAFF') {
      renderStaffDashboard(user, container);
    } else if (user.role === 'ROLE_SUPERVISOR') {
      renderSupervisorDashboard(user, container);
    } else if (user.role === 'ROLE_ADMIN') {
      renderAdminDashboard(user, container);
    } else {
      container.innerHTML = '<div class="card"><p>अज्ञात वापरकर्ता भूमिका.</p></div>';
    }
  };

  // -------------------------------------------------------------
  // 3A. FARMER DASHBOARD (शेतकरी कक्ष)
  // -------------------------------------------------------------
  function renderFarmerDashboard(user, container) {
    var lots = getStorage('mlv_lots', DEFAULT_LOTS);
    var crops = getStorage('mlv_crops', DEFAULT_CROPS);

    var farmerLots = lots.filter(function (l) {
      return l.farmerId === user.userId || l.farmerMobile === user.mobile;
    });

    var html = '' +
      '<div class="grid-3" style="margin-bottom: 1.5rem;">' +
        '<div class="card" style="margin: 0; background: linear-gradient(135deg, #064e3b, #022c22); color: white;">' +
          '<div style="font-size: 0.75rem; color: #a7f3d0; text-transform: uppercase; font-weight: 700;">शेतकरी ओळखपत्र</div>' +
          '<h3 style="font-size: 1.15rem; font-weight: 800; margin-top: 0.25rem;">' + user.fullName + '</h3>' +
          '<p style="font-size: 0.75rem; color: #cbd5e1; margin-top: 0.25rem;">गावं: <strong>' + (user.village || 'मालवण') + '</strong> | नोंदणी क्र: <strong>' + (user.registrationNumber || 'MLV-FRM-2026') + '</strong></p>' +
          '<div style="margin-top: 0.75rem; font-size: 0.7rem; background: rgba(255,255,255,0.1); padding: 0.4rem 0.6rem; border-radius: 6px;">' +
            '🌴 कोकण विभाग: मालवण कृषी उत्पन्न बाजार समिती (सिंधुदुर्ग)' +
          '</div>' +
        '</div>' +

        '<div class="card" style="margin: 0;">' +
          '<div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">सक्रिय लॉट व आवक</div>' +
          '<h3 style="font-size: 1.75rem; font-weight: 900; color: var(--primary); margin-top: 0.25rem;">' + farmerLots.length + ' लॉट्स</h3>' +
          '<p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">शेतमाल आवक व हिशोब स्थिती</p>' +
        '</div>' +

        '<div class="card" style="margin: 0;">' +
          '<div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">कॅश काऊंटर हिशोब रक्कम</div>' +
          '<h3 style="font-size: 1.75rem; font-weight: 900; color: #d97706; margin-top: 0.25rem;">' +
            '₹' + farmerLots.reduce(function(acc, l) { return acc + (l.totalAmount || 0); }, 0).toLocaleString('en-IN') +
          '</h3>' +
          '<p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">Form-J अधिकृत शासकीय खरेदी पावती</p>' +
        '</div>' +
      '</div>' +

      // Form to create new sale request
      '<div class="card" style="margin-bottom: 1.5rem;">' +
        '<div class="card-header">' +
          '<h3 class="card-title">📝 नवीन शेतमाल विक्री नोंदणी (शेतमाल आवक मागणी)</h3>' +
          '<span class="badge">थेट मालवण यार्ड</span>' +
        '</div>' +
        '<form onsubmit="handleFarmerSubmitSale(event)" style="margin-top: 1rem;">' +
          '<div class="grid-3">' +
            '<div class="form-group">' +
              '<label class="form-label">शेतमाल निवडा (Crop) *</label>' +
              '<select id="fCropSelect" class="form-control" required>' +
                crops.map(function(c) {
                  return '<option value="' + c.name + '" data-unit="' + c.unit + '">' + c.name + '</option>';
                }).join('') +
              '</select>' +
            '</div>' +

            '<div class="form-group">' +
              '<label class="form-label">अंदाजे प्रमाण / नग / पोती *</label>' +
              '<input type="number" step="0.1" id="fApproxQty" class="form-control" placeholder="उदा. 25.0" required>' +
            '</div>' +

            '<div class="form-group">' +
              '<label class="form-label">वाहन क्रमांक (उदा. टेम्पो/रिक्षा/पिकअप) *</label>' +
              '<input type="text" id="fVehicle" class="form-control" placeholder="उदा. MH-07-Q-4455" required>' +
            '</div>' +
          '</div>' +

          '<div style="display: flex; justify-content: flex-end; margin-top: 0.5rem;">' +
            '<button type="submit" class="btn btn-primary">विक्री मागणी नोंदवा व ई-टोकन मिळवा →</button>' +
          '</div>' +
        '</form>' +
      '</div>' +

      // Farmer Lots List
      '<div class="card">' +
        '<div class="card-header">' +
          '<h3 class="card-title">📦 माझे शेतमाल लॉट्स व व्यवहार ट्रॅकर</h3>' +
          '<button onclick="window.location.reload()" class="btn btn-outline" style="padding: 0.3rem 0.6rem; font-size: 0.75rem;">🔄 रिफ्रेश</button>' +
        '</div>' +

        '<div class="table-responsive" style="margin-top: 1rem;">' +
          '<table class="table">' +
            '<thead>' +
              '<tr>' +
                '<th>लॉट क्र. / टोकन</th>' +
                '<th>शेतमाल</th>' +
                '<th>निव्वळ वजन</th>' +
                '<th>गुणवत्ता चाचणी</th>' +
                '<th>मंजूर दर (Rate)</th>' +
                '<th>एकूण रक्कम</th>' +
                '<th>स्थिती व कार्यवाही</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' +
              (farmerLots.length === 0 ? '<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 2rem;">कोणतेही शेतमाल लॉट्स आढळले नाहीत. वरून नवीन नोंदणी करा.</td></tr>' : '') +
              farmerLots.map(function(l) {
                var statusBadge = '';
                var actionBtn = '';

                if (l.status === 'GATE_TOKEN') {
                  statusBadge = '<span class="role-badge badge-staff">गेट आगमन (टोकन: ' + l.tokenNumber + ')</span>';
                  actionBtn = '<span style="font-size: 0.75rem; color: var(--text-muted);">वजनकाट्यावर प्रलंबित</span>';
                } else if (l.status === 'WEIGHED') {
                  statusBadge = '<span class="role-badge badge-supervisor">वजन पूर्ण (गुणवत्ता तपासणी सुरू)</span>';
                  actionBtn = '<span style="font-size: 0.75rem; color: var(--text-muted);">दर प्रस्तावाची प्रतीक्षा</span>';
                } else if (l.status === 'OFFER_PENDING_APPROVAL') {
                  statusBadge = '<span class="role-badge badge-supervisor" style="background: #f59e0b;">दर प्रस्ताव आला आहे!</span>';
                  actionBtn = '<div style="display: flex; gap: 0.5rem;">' +
                    '<button onclick="handleFarmerAcceptOffer(' + l.lotId + ')" class="btn btn-primary" style="padding: 0.3rem 0.6rem; font-size: 0.75rem;">स्वीकारा ✓</button>' +
                    '<button onclick="handleFarmerRejectOffer(' + l.lotId + ')" class="btn btn-danger" style="padding: 0.3rem 0.6rem; font-size: 0.75rem;">नामंजूर ✕</button>' +
                  '</div>';
                } else if (l.status === 'PURCHASED') {
                  if (l.paymentStatus === 'DISBURSED') {
                    statusBadge = '<span class="role-badge badge-farmer">खरेदी पूर्ण • कॅश काऊंटर पेमेंट अदा</span>';
                    actionBtn = '<button onclick="viewFormJModal(' + l.lotId + ')" class="btn btn-gold" style="padding: 0.3rem 0.6rem; font-size: 0.75rem;">Form-J पावती पहा 📜</button>';
                  } else {
                    statusBadge = '<span class="role-badge badge-farmer">खरेदी मान्य • काऊंटरवर हिशोब बाकी</span>';
                    actionBtn = '<button onclick="viewFormJModal(' + l.lotId + ')" class="btn btn-outline" style="padding: 0.3rem 0.6rem; font-size: 0.75rem;">पावती दाखवा 📜</button>';
                  }
                } else if (l.status === 'OFFER_REJECTED') {
                  statusBadge = '<span class="role-badge badge-admin" style="background: #ef4444;">दर नामंजूर (परत प्रक्रिया)</span>';
                  actionBtn = '<span style="font-size: 0.75rem; color: #ef4444;">पर्यवेक्षकांशी संपर्क करा</span>';
                }

                return '<tr>' +
                  '<td><strong>' + l.lotNumber + '</strong><br><span style="font-size: 0.7rem; color: var(--text-muted);">टोकन: ' + (l.tokenNumber || '-') + '</span></td>' +
                  '<td>' + l.commodityName + '<br><span style="font-size: 0.7rem; color: var(--text-muted);">वाहन: ' + l.vehicleNumber + '</span></td>' +
                  '<td>' + (l.netWeightQuintal ? (l.netWeightQuintal + ' क्विंटल') : (l.approxQuantity + ' ' + (l.unit || ''))) + '</td>' +
                  '<td>' + (l.faqStatus || 'तपासणी सुरू') + '</td>' +
                  '<td>' + (l.offeredRate ? ('₹' + Number(l.offeredRate).toLocaleString('en-IN')) : 'निश्चित होत आहे') + '</td>' +
                  '<td><strong>' + (l.totalAmount ? ('₹' + Number(l.totalAmount).toLocaleString('en-IN')) : '-') + '</strong></td>' +
                  '<td>' + statusBadge + '<div style="margin-top: 0.35rem;">' + actionBtn + '</div></td>' +
                '</tr>';
              }).join('') +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';

    container.innerHTML = html;
  }

  // -------------------------------------------------------------
  // 3B. STAFF / WEIGHBRIDGE CLERK DASHBOARD (लिपिक व काटा ऑपरेटर)
  // -------------------------------------------------------------
  function renderStaffDashboard(user, container) {
    var lots = getStorage('mlv_lots', DEFAULT_LOTS);
    var crops = getStorage('mlv_crops', DEFAULT_CROPS);

    var html = '' +
      '<div class="grid-3" style="margin-bottom: 1.5rem;">' +
        '<div class="card" style="margin: 0; background: linear-gradient(135deg, #1e3a8a, #172554); color: white;">' +
          '<div style="font-size: 0.75rem; color: #93c5fd; text-transform: uppercase; font-weight: 700;">गेट व वजनकाटा कक्ष</div>' +
          '<h3 style="font-size: 1.15rem; font-weight: 800; margin-top: 0.25rem;">' + user.fullName + '</h3>' +
          '<p style="font-size: 0.75rem; color: #cbd5e1; margin-top: 0.25rem;">पद: <strong>लिपिक व वजनकाटा ऑपरेटर</strong> | मालवण यार्ड</p>' +
          '<div style="margin-top: 0.75rem; font-size: 0.7rem; background: rgba(255,255,255,0.1); padding: 0.4rem 0.6rem; border-radius: 6px;">' +
            '⚖️ प्रमाणित इलेक्ट्रॉनिक वजनकाटा (६० टन क्षमता - सिरीयल #WB-MLV-01)' +
          '</div>' +
        '</div>' +

        '<div class="card" style="margin: 0;">' +
          '<div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">आजची गेट आवक</div>' +
          '<h3 style="font-size: 1.75rem; font-weight: 900; color: #2563eb; margin-top: 0.25rem;">' + lots.length + ' वाहने</h3>' +
          '<p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">टोकन निर्मिती व पडताळणी</p>' +
        '</div>' +

        '<div class="card" style="margin: 0;">' +
          '<div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">वजन पूर्ण लॉट्स</div>' +
          '<h3 style="font-size: 1.75rem; font-weight: 900; color: #059669; margin-top: 0.25rem;">' +
            lots.filter(function(l) { return l.netWeightKg > 0; }).length + ' लॉट्स' +
          '</h3>' +
          '<p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">डिजिटल पावती प्रमाणित</p>' +
        '</div>' +
      '</div>' +

      // Form 1: Gate Token Entry
      '<div class="grid-2" style="margin-bottom: 1.5rem;">' +
        '<div class="card" style="margin: 0;">' +
          '<div class="card-header">' +
            '<h3 class="card-title">🎫 १. गेट आगमन टोकन व लॉट निर्मिती</h3>' +
          '</div>' +
          '<form onsubmit="handleStaffCreateGateToken(event)" style="margin-top: 1rem;">' +
            '<div class="form-group">' +
              '<label class="form-label">शेतकऱ्याचे नाव *</label>' +
              '<input type="text" id="gFarmerName" class="form-control" placeholder="उदा. आनंद रामचंद्र सावंत" required>' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label">मोबाईल क्रमांक *</label>' +
              '<input type="tel" id="gFarmerMobile" class="form-control" placeholder="९८XXXXXXXX" required>' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label">गाव / पत्ता *</label>' +
              '<input type="text" id="gFarmerVillage" class="form-control" placeholder="उदा. आचरा, मालवण" required>' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label">शेतमाल *</label>' +
              '<select id="gCropSelect" class="form-control" required>' +
                crops.map(function(c) {
                  return '<option value="' + c.name + '">' + c.name + '</option>';
                }).join('') +
              '</select>' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label">वाहन क्रमांक *</label>' +
              '<input type="text" id="gVehicleNumber" class="form-control" placeholder="MH-07-XX-XXXX" required>' +
            '</div>' +
            '<button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center;">गेट टोकन द्या व लॉट नोंदवा</button>' +
          '</form>' +
        '</div>' +

        // Form 2: Digital Weighment Recording
        '<div class="card" style="margin: 0;">' +
          '<div class="card-header">' +
            '<h3 class="card-title">⚖️ २. प्रमाणित इलेक्ट्रॉनिक वजनकाटा नोंद</h3>' +
          '</div>' +
          '<form onsubmit="handleStaffRecordWeighment(event)" style="margin-top: 1rem;">' +
            '<div class="form-group">' +
              '<label class="form-label">लॉट निवडा *</label>' +
              '<select id="wLotSelect" class="form-control" required onchange="handleWeighLotChange(this.value)">' +
                '<option value="">-- लॉट निवडा --</option>' +
                lots.map(function(l) {
                  return '<option value="' + l.lotId + '">' + l.lotNumber + ' - ' + l.farmerName + ' (' + l.commodityName + ')</option>';
                }).join('') +
              '</select>' +
            '</div>' +
            '<div class="grid-2">' +
              '<div class="form-group">' +
                '<label class="form-label">एकूण वजन (Gross Wt. kg) *</label>' +
                '<input type="number" id="wGrossWeight" class="form-control" placeholder="उदा. 4200" required oninput="calculateNetWeight()">' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label">रिकामे वाहन वजन (Tare kg) *</label>' +
                '<input type="number" id="wTareWeight" class="form-control" placeholder="उदा. 1500" required oninput="calculateNetWeight()">' +
              '</div>' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label">निव्वळ वजन (Net Weight kg / क्विंटल)</label>' +
              '<input type="text" id="wNetWeightDisplay" class="form-control" readonly style="background: var(--surface-alt); font-weight: 800; color: var(--primary);">' +
            '</div>' +
            '<div class="grid-2">' +
              '<div class="form-group">' +
                '<label class="form-label">आर्द्रता % (Moisture)</label>' +
                '<input type="number" step="0.1" id="wMoisture" class="form-control" placeholder="उदा. 9.2">' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label">गुणवत्ता प्रत (FAQ Grade)</label>' +
                '<select id="wGrade" class="form-control">' +
                  '<option value="PASSED (उत्कृष्ट प्रतवारी - FAQ Grade 1)">FAQ Grade 1 (उत्कृष्ट)</option>' +
                  '<option value="PASSED (मध्यम प्रतवारी - FAQ Grade 2)">FAQ Grade 2 (मध्यम)</option>' +
                  '<option value="CONDITIONAL (कमी प्रतवारी)">कमी प्रतवारी</option>' +
                '</select>' +
              '</div>' +
            '</div>' +
            '<button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center; background: #2563eb;">वजन लॉक करा व वजन पावती तयार करा</button>' +
          '</form>' +
        '</div>' +
      '</div>';

    container.innerHTML = html;
  }

  // -------------------------------------------------------------
  // 3C. SUPERVISOR DASHBOARD (समिती पर्यवेक्षक)
  // -------------------------------------------------------------
  function renderSupervisorDashboard(user, container) {
    var lots = getStorage('mlv_lots', DEFAULT_LOTS);

    var html = '' +
      '<div class="grid-3" style="margin-bottom: 1.5rem;">' +
        '<div class="card" style="margin: 0; background: linear-gradient(135deg, #b45309, #78350f); color: white;">' +
          '<div style="font-size: 0.75rem; color: #fde68a; text-transform: uppercase; font-weight: 700;">पर्यवेक्षक नियंत्रण कक्ष</div>' +
          '<h3 style="font-size: 1.15rem; font-weight: 800; margin-top: 0.25rem;">' + user.fullName + '</h3>' +
          '<p style="font-size: 0.75rem; color: #fef3c7; margin-top: 0.25rem;">पद: <strong>मंडी पर्यवेक्षक (APMC Supervisor)</strong></p>' +
          '<div style="margin-top: 0.75rem; font-size: 0.7rem; background: rgba(255,255,255,0.1); padding: 0.4rem 0.6rem; border-radius: 6px;">' +
            '🎯 दर निर्धारण, वजन तपासणी व शेतकरी मंजुरी नियंत्रण' +
          '</div>' +
        '</div>' +

        '<div class="card" style="margin: 0;">' +
          '<div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">दर प्रस्तावासाठी प्रलंबित</div>' +
          '<h3 style="font-size: 1.75rem; font-weight: 900; color: #d97706; margin-top: 0.25rem;">' +
            lots.filter(function(l) { return l.netWeightKg > 0 && !l.offeredRate; }).length + ' लॉट्स' +
          '</h3>' +
          '<p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">दैनिक बाजार भावानुसार दर निश्चिती</p>' +
        '</div>' +

        '<div class="card" style="margin: 0;">' +
          '<div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">शेतकऱ्याने मान्य केलेले</div>' +
          '<h3 style="font-size: 1.75rem; font-weight: 900; color: #059669; margin-top: 0.25rem;">' +
            lots.filter(function(l) { return l.status === 'PURCHASED'; }).length + ' खरेदी' +
          '</h3>' +
          '<p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">कॅश काऊंटरवर पाठवलेले</p>' +
        '</div>' +
      '</div>' +

      // Supervisor Action Table
      '<div class="card">' +
        '<div class="card-header">' +
          '<h3 class="card-title">⚖️ लॉट गुणवत्ता पुनरावलोकन व शासकीय दर प्रस्ताव फॉर्म</h3>' +
        '</div>' +

        '<div class="table-responsive" style="margin-top: 1rem;">' +
          '<table class="table">' +
            '<thead>' +
              '<tr>' +
                '<th>लॉट क्र.</th>' +
                '<th>शेतकरी</th>' +
                '<th>शेतमाल</th>' +
                '<th>निव्वळ वजन</th>' +
                '<th>गुणवत्ता प्रत</th>' +
                '<th>चालू स्थिती</th>' +
                '<th>दर प्रस्ताव पाठवा (Rate Offer)</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' +
              lots.map(function(l) {
                var isWeighed = l.netWeightKg > 0;
                var rateInput = '';

                if (l.status === 'PURCHASED') {
                  rateInput = '<span style="color: #059669; font-weight: 800;">खरेदी पूर्ण (₹' + Number(l.offeredRate).toLocaleString('en-IN') + ')</span>';
                } else if (l.status === 'OFFER_PENDING_APPROVAL') {
                  rateInput = '<span style="color: #d97706; font-weight: 700;">प्रस्ताव पाठवला: ₹' + Number(l.offeredRate).toLocaleString('en-IN') + ' (शेतकरी मंजुरी बाकी)</span>';
                } else if (isWeighed) {
                  rateInput = '<div style="display: flex; gap: 0.5rem; align-items: center;">' +
                    '<input type="number" id="supRate_' + l.lotId + '" class="form-control" placeholder="दर (₹)" style="width: 100px; padding: 0.3rem;" value="' + (l.offeredRate || 12600) + '">' +
                    '<button onclick="handleSupervisorSendOffer(' + l.lotId + ')" class="btn btn-primary" style="padding: 0.3rem 0.6rem; font-size: 0.75rem;">दर पाठवा →</button>' +
                  '</div>';
                } else {
                  rateInput = '<span style="color: var(--text-muted); font-size: 0.75rem;">पहिले वजन पूर्ण करा</span>';
                }

                return '<tr>' +
                  '<td><strong>' + l.lotNumber + '</strong></td>' +
                  '<td>' + l.farmerName + '<br><span style="font-size: 0.7rem; color: var(--text-muted);">' + l.farmerVillage + '</span></td>' +
                  '<td>' + l.commodityName + '</td>' +
                  '<td>' + (l.netWeightQuintal ? (l.netWeightQuintal + ' क्विंटल') : '-') + '</td>' +
                  '<td>' + (l.faqStatus || 'तपासणी बाकी') + '</td>' +
                  '<td><span class="role-badge badge-supervisor">' + l.status + '</span></td>' +
                  '<td>' + rateInput + '</td>' +
                '</tr>';
              }).join('') +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';

    container.innerHTML = html;
  }

  // -------------------------------------------------------------
  // 3D. ADMIN DASHBOARD (मुख्य प्रशासक)
  // -------------------------------------------------------------
  function renderAdminDashboard(user, container) {
    var lots = getStorage('mlv_lots', DEFAULT_LOTS);
    var crops = getStorage('mlv_crops', DEFAULT_CROPS);
    var users = getStorage('mlv_users', DEFAULT_USERS);

    var purchasedLots = lots.filter(function (l) { return l.status === 'PURCHASED'; });
    var pendingPaymentLots = purchasedLots.filter(function (l) { return l.paymentStatus !== 'DISBURSED'; });

    var html = '' +
      '<div class="grid-4" style="margin-bottom: 1.5rem;">' +
        '<div class="card" style="margin: 0; background: linear-gradient(135deg, #581c87, #3b0764); color: white;">' +
          '<div style="font-size: 0.75rem; color: #d8b4fe; text-transform: uppercase; font-weight: 700;">मुख्य प्रशासक कक्ष</div>' +
          '<h3 style="font-size: 1.15rem; font-weight: 800; margin-top: 0.25rem;">' + user.fullName + '</h3>' +
          '<p style="font-size: 0.75rem; color: #f3e8ff; margin-top: 0.25rem;">सचिव, APMC मालवण</p>' +
        '</div>' +

        '<div class="card" style="margin: 0;">' +
          '<div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">नोंदणीकृत वापरकर्ते</div>' +
          '<h3 style="font-size: 1.75rem; font-weight: 900; color: #7c3aed; margin-top: 0.25rem;">' + users.length + '</h3>' +
          '<p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">शेतकरी, कर्मचारी व अधिकारी</p>' +
        '</div>' +

        '<div class="card" style="margin: 0;">' +
          '<div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">काऊंटरवर हिशोब बाकी</div>' +
          '<h3 style="font-size: 1.75rem; font-weight: 900; color: #ef4444; margin-top: 0.25rem;">' + pendingPaymentLots.length + '</h3>' +
          '<p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">कॅश काऊंटर वाटप प्रलंबित</p>' +
        '</div>' +

        '<div class="card" style="margin: 0;">' +
          '<div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">एकूण अदा केलेली रक्कम</div>' +
          '<h3 style="font-size: 1.75rem; font-weight: 900; color: #059669; margin-top: 0.25rem;">' +
            '₹' + purchasedLots.filter(function(l) { return l.paymentStatus === 'DISBURSED'; }).reduce(function(a, b) { return a + (b.totalAmount || 0); }, 0).toLocaleString('en-IN') +
          '</h3>' +
          '<p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">रोख हिशोब पूर्ण</p>' +
        '</div>' +
      '</div>' +

      // Admin Section 1: Mandi Cash Counter Payment Settlement
      '<div class="card" style="margin-bottom: 1.5rem;">' +
        '<div class="card-header">' +
          '<h3 class="card-title">💵 मालवण APMC कॅश काऊंटर - थेट रोख वाटप व Form-J पावती निर्मिती</h3>' +
          '<span class="badge" style="background: #059669; color: white;">कॅशियर डेस्क</span>' +
        '</div>' +

        '<div class="table-responsive" style="margin-top: 1rem;">' +
          '<table class="table">' +
            '<thead>' +
              '<tr>' +
                '<th>लॉट क्र.</th>' +
                '<th>शेतकरी</th>' +
                '<th>शेतमाल</th>' +
                '<th>निव्वळ वजन</th>' +
                '<th>देय रक्कम (₹)</th>' +
                '<th>हिशोब स्थिती</th>' +
                '<th>काऊंटरवर अदा करा</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' +
              (purchasedLots.length === 0 ? '<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 1.5rem;">सध्या मंजुरी मिळालेले कोणतेही खरेदी व्यवहार नाहीत.</td></tr>' : '') +
              purchasedLots.map(function(l) {
                var isPaid = l.paymentStatus === 'DISBURSED';
                var payBtn = isPaid
                  ? '<div style="display: flex; gap: 0.5rem; align-items: center;"><span style="color: #059669; font-weight: 800;">वाटप पूर्ण ✓</span><button onclick="viewFormJModal(' + l.lotId + ')" class="btn btn-gold" style="padding: 0.25rem 0.5rem; font-size: 0.7rem;">पावती 📜</button></div>'
                  : '<button onclick="handleAdminDisburseCash(' + l.lotId + ')" class="btn btn-primary" style="padding: 0.35rem 0.75rem; font-size: 0.75rem; background: #059669;">रोख रक्कम द्या व पावती द्या 💵</button>';

                return '<tr>' +
                  '<td><strong>' + l.lotNumber + '</strong></td>' +
                  '<td>' + l.farmerName + '<br><span style="font-size: 0.7rem; color: var(--text-muted);">' + l.farmerMobile + '</span></td>' +
                  '<td>' + l.commodityName + '</td>' +
                  '<td>' + (l.netWeightQuintal ? (l.netWeightQuintal + ' क्विंटल') : '-') + '</td>' +
                  '<td><strong style="font-size: 1.05rem; color: var(--primary);">₹' + Number(l.totalAmount).toLocaleString('en-IN') + '</strong></td>' +
                  '<td>' + (isPaid ? '<span class="role-badge badge-farmer">अदा केले</span>' : '<span class="role-badge badge-admin" style="background: #f59e0b;">काऊंटरवर प्रलंबित</span>') + '</td>' +
                  '<td>' + payBtn + '</td>' +
                '</tr>';
              }).join('') +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>' +

      // Admin Section 2: Update Market Prices
      '<div class="card">' +
        '<div class="card-header">' +
          '<h3 class="card-title">📈 मालवण बाजार समिती - दैनिक बाजार भाव अपडेट करा</h3>' +
        '</div>' +

        '<div class="table-responsive" style="margin-top: 1rem;">' +
          '<table class="table">' +
            '<thead>' +
              '<tr>' +
                '<th>शेतमाल</th>' +
                '<th>एकक</th>' +
                '<th>किमान भाव (₹)</th>' +
                '<th>सरासरी भाव (₹)</th>' +
                '<th>कमाल भाव (₹)</th>' +
                '<th>बदल जतन करा</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' +
              crops.map(function(c) {
                return '<tr>' +
                  '<td><strong>' + c.name + '</strong></td>' +
                  '<td>' + c.unit + '</td>' +
                  '<td><input type="number" id="admMin_' + c.id + '" class="form-control" value="' + c.minPrice + '" style="width: 100px; padding: 0.3rem;"></td>' +
                  '<td><input type="number" id="admMod_' + c.id + '" class="form-control" value="' + c.modalPrice + '" style="width: 100px; padding: 0.3rem;"></td>' +
                  '<td><input type="number" id="admMax_' + c.id + '" class="form-control" value="' + c.maxPrice + '" style="width: 100px; padding: 0.3rem;"></td>' +
                  '<td><button onclick="handleAdminUpdateCropPrice(' + c.id + ')" class="btn btn-outline" style="padding: 0.3rem 0.6rem; font-size: 0.75rem;">अपडेट करा</button></td>' +
                '</tr>';
              }).join('') +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';

    container.innerHTML = html;
  }

  // -------------------------------------------------------------
  // 4. ACTION HANDLERS & BUSINESS LOGIC
  // -------------------------------------------------------------

  // Farmer: Submit Sale Request
  window.handleFarmerSubmitSale = function (e) {
    e.preventDefault();
    var user = getCurrentUser();
    if (!user) return;

    var cropName = document.getElementById('fCropSelect').value;
    var approxQty = parseFloat(document.getElementById('fApproxQty').value) || 10;
    var vehicle = document.getElementById('fVehicle').value.trim();

    var lots = getStorage('mlv_lots', DEFAULT_LOTS);
    var nextLotId = 100 + lots.length + 1;
    var lotNum = 'LOT-2026-MLV-' + String(100 + lots.length + 1);
    var tokenNum = 'TK-MLV-' + String(50 + lots.length + 1);

    var newLot = {
      lotId: nextLotId,
      lotNumber: lotNum,
      tokenNumber: tokenNum,
      farmerId: user.userId,
      farmerName: user.fullName,
      farmerMobile: user.mobile,
      farmerVillage: user.village || 'मालवण',
      commodityName: cropName,
      approxQuantity: approxQty,
      unit: 'क्विंटल',
      vehicleNumber: vehicle,
      status: 'GATE_TOKEN',
      date: new Date().toISOString().split('T')[0],
      paymentStatus: 'UNPAID'
    };

    lots.unshift(newLot);
    setStorage('mlv_lots', lots);
    alert('शेतमाल नोंदणी यशस्वी!\nई-टोकन क्रमांक: ' + tokenNum + '\nलॉट क्रमांक: ' + lotNum + '\nकृपया मालवण यार्ड गेटवर हे टोकन दाखवा.');
    window.location.reload();
  };

  // Farmer: Accept Supervisor Offer
  window.handleFarmerAcceptOffer = function (lotId) {
    var lots = getStorage('mlv_lots', DEFAULT_LOTS);
    var lot = lots.find(function (l) { return l.lotId === lotId; });
    if (!lot) return;

    lot.status = 'PURCHASED';
    lot.paymentStatus = 'PENDING';
    lot.voucherNumber = 'VCH-MLV-2026-' + (1200 + lotId);
    setStorage('mlv_lots', lots);

    alert('अभिनंदन! आपण ₹' + Number(lot.offeredRate).toLocaleString('en-IN') + ' प्रति दर मान्य केला आहे.\n\nअधिकृत Form-J खरेदी पावती तयार झाली आहे.\nकृपया बाजार समितीच्या मुख्य कॅश काऊंटरवर जाऊन ₹' + Number(lot.totalAmount).toLocaleString('en-IN') + ' रोख रक्कम स्वीकारा.');
    window.location.reload();
  };

  // Farmer: Reject Supervisor Offer
  window.handleFarmerRejectOffer = function (lotId) {
    var reason = prompt('दर नामंजूर करण्याचे कारण किंवा आपली अपेक्षित मागणी लिहा:');
    if (reason === null) return;

    var lots = getStorage('mlv_lots', DEFAULT_LOTS);
    var lot = lots.find(function (l) { return l.lotId === lotId; });
    if (!lot) return;

    lot.status = 'OFFER_REJECTED';
    setStorage('mlv_lots', lots);
    alert('दर नामंजूर नोंदवण्यात आला आहे. पर्यवेक्षक आपल्याशी संपर्क साधतील.');
    window.location.reload();
  };

  // Staff: Create Gate Token
  window.handleStaffCreateGateToken = function (e) {
    e.preventDefault();
    var name = document.getElementById('gFarmerName').value.trim();
    var mobile = document.getElementById('gFarmerMobile').value.trim();
    var village = document.getElementById('gFarmerVillage').value.trim();
    var crop = document.getElementById('gCropSelect').value;
    var vehicle = document.getElementById('gVehicleNumber').value.trim();

    var lots = getStorage('mlv_lots', DEFAULT_LOTS);
    var nextLotId = 100 + lots.length + 1;
    var lotNum = 'LOT-2026-MLV-' + String(100 + lots.length + 1);
    var tokenNum = 'TK-MLV-' + String(50 + lots.length + 1);

    var newLot = {
      lotId: nextLotId,
      lotNumber: lotNum,
      tokenNumber: tokenNum,
      farmerId: 999,
      farmerName: name,
      farmerMobile: mobile,
      farmerVillage: village,
      commodityName: crop,
      approxQuantity: 20,
      unit: 'क्विंटल',
      vehicleNumber: vehicle,
      status: 'GATE_TOKEN',
      date: new Date().toISOString().split('T')[0],
      paymentStatus: 'UNPAID'
    };

    lots.unshift(newLot);
    setStorage('mlv_lots', lots);
    alert('गेट आगमन टोकन जारी झाले!\nटोकन: ' + tokenNum + '\nलॉट: ' + lotNum);
    window.location.reload();
  };

  // Staff: Weigh Lot Change listener
  window.handleWeighLotChange = function (lotId) {
    var lots = getStorage('mlv_lots', DEFAULT_LOTS);
    var lot = lots.find(function (l) { return String(l.lotId) === String(lotId); });
    if (lot && lot.grossWeight) {
      document.getElementById('wGrossWeight').value = lot.grossWeight;
      document.getElementById('wTareWeight').value = lot.tareWeight || '';
      window.calculateNetWeight();
    }
  };

  // Staff: Calculate Net Weight dynamically
  window.calculateNetWeight = function () {
    var gross = parseFloat(document.getElementById('wGrossWeight').value) || 0;
    var tare = parseFloat(document.getElementById('wTareWeight').value) || 0;
    var netKg = Math.max(0, gross - tare);
    var netQ = (netKg / 100).toFixed(2);

    var disp = document.getElementById('wNetWeightDisplay');
    if (disp) {
      disp.value = netKg + ' kg (' + netQ + ' क्विंटल)';
    }
  };

  // Staff: Record Weighment
  window.handleStaffRecordWeighment = function (e) {
    e.preventDefault();
    var lotId = document.getElementById('wLotSelect').value;
    if (!lotId) {
      alert('कृपया लॉट निवडा.');
      return;
    }

    var gross = parseFloat(document.getElementById('wGrossWeight').value) || 0;
    var tare = parseFloat(document.getElementById('wTareWeight').value) || 0;
    var moisture = parseFloat(document.getElementById('wMoisture').value) || 8.5;
    var grade = document.getElementById('wGrade').value;

    if (gross <= tare) {
      alert('एकूण वजन (Gross) रिकाम्या वजनापेक्षा (Tare) जास्त असणे आवश्यक आहे!');
      return;
    }

    var netKg = gross - tare;
    var netQ = parseFloat((netKg / 100).toFixed(2));

    var lots = getStorage('mlv_lots', DEFAULT_LOTS);
    var lot = lots.find(function (l) { return String(l.lotId) === String(lotId); });
    if (!lot) return;

    lot.grossWeight = gross;
    lot.tareWeight = tare;
    lot.netWeightKg = netKg;
    lot.netWeightQuintal = netQ;
    lot.moisturePercent = moisture;
    lot.faqStatus = grade;
    lot.status = 'WEIGHED';

    setStorage('mlv_lots', lots);
    alert('वजनकाटा नोंदणी यशस्वी व प्रमाणित!\nनिव्वळ वजन: ' + netKg + ' kg (' + netQ + ' क्विंटल)\nआता पर्यवेक्षक दर निश्चित करतील.');
    window.location.reload();
  };

  // Supervisor: Send Rate Offer
  window.handleSupervisorSendOffer = function (lotId) {
    var rateEl = document.getElementById('supRate_' + lotId);
    var rate = parseFloat(rateEl ? rateEl.value : 0);
    if (!rate || rate <= 0) {
      alert('कृपया वैध दर टाका.');
      return;
    }

    var lots = getStorage('mlv_lots', DEFAULT_LOTS);
    var lot = lots.find(function (l) { return l.lotId === lotId; });
    if (!lot) return;

    var qty = lot.netWeightQuintal || (lot.approxQuantity || 1);
    var total = Math.round(qty * rate);

    lot.offeredRate = rate;
    lot.totalAmount = total;
    lot.status = 'OFFER_PENDING_APPROVAL';

    setStorage('mlv_lots', lots);
    alert('दर प्रस्ताव यशस्वी!\nलॉट: ' + lot.lotNumber + '\nमंजूर दर: ₹' + rate + ' प्रति क्विंटल\nएकूण देय रक्कम: ₹' + total.toLocaleString('en-IN') + '\nशेतकऱ्याला मंजुरीसाठी पाठवण्यात आला आहे.');
    window.location.reload();
  };

  // Admin: Disburse Cash at Mandi Counter
  window.handleAdminDisburseCash = function (lotId) {
    var lots = getStorage('mlv_lots', DEFAULT_LOTS);
    var lot = lots.find(function (l) { return l.lotId === lotId; });
    if (!lot) return;

    var m = window.getActiveMarket();
    var marketName = m ? (m.marketNameMr || m.marketName) : 'बाजार समिती';

    var conf = confirm('शेतकरी ' + lot.farmerName + ' यांना ₹' + Number(lot.totalAmount).toLocaleString('en-IN') + ' रोख रक्कम काऊंटरवर अदा करत आहात का?');
    if (!conf) return;

    lot.paymentStatus = 'DISBURSED';
    lot.disbursementDate = new Date().toLocaleDateString('mr-IN') + ', ' + new Date().toLocaleTimeString('mr-IN');
    lot.disbursementCounter = marketName + ' मुख्य कॅश काऊंटर नं. १';
    if (!lot.voucherNumber) {
      lot.voucherNumber = 'VCH-' + (m ? m.marketCode.replace(/[^a-zA-Z0-9]/g, '') : 'APMC') + '-' + (1200 + lotId);
    }

    setStorage('mlv_lots', lots);
    alert('पेमेंट यशस्वी!\nरक्कम: ₹' + Number(lot.totalAmount).toLocaleString('en-IN') + ' रोख अदा केली.\nForm-J खरेदी पावती जनरेट झाली आहे.');
    window.location.reload();
  };

  // Admin: Update Crop Price
  window.handleAdminUpdateCropPrice = function (cropId) {
    var minVal = parseFloat(document.getElementById('admMin_' + cropId).value);
    var modVal = parseFloat(document.getElementById('admMod_' + cropId).value);
    var maxVal = parseFloat(document.getElementById('admMax_' + cropId).value);

    var crops = getStorage('mlv_crops', DEFAULT_CROPS);
    var crop = crops.find(function (c) { return c.id === cropId; });
    if (!crop) return;

    crop.minPrice = minVal;
    crop.modalPrice = modVal;
    crop.maxPrice = maxVal;

    setStorage('mlv_crops', crops);
    alert('बाजार भाव यशस्वीरित्या अपडेट झाले!');
  };

  // -------------------------------------------------------------
  // 5. OFFICIAL FORM-J RECEIPT MODAL
  // -------------------------------------------------------------
  window.viewFormJModal = function (lotId) {
    var lots = getStorage('mlv_lots', DEFAULT_LOTS);
    var lot = lots.find(function (l) { return l.lotId === lotId; });
    if (!lot) return;

    var m = window.getActiveMarket();
    var samitiNameMr = m ? (m.marketNameMr || m.marketName) : 'कृषी उत्पन्न बाजार समिती';
    var samitiDist = m ? (m.district || '') : '';
    var samitiAddr = m ? (m.address || '') : '';
    var samitiPhone = m ? (m.phone || '') : '';
    var samitiCode = m ? (m.marketCode || 'APMC') : 'APMC';

    var existingModal = document.getElementById('formJModal');
    if (existingModal) existingModal.remove();

    var modalHtml = '' +
      '<div id="formJModal" style="position: fixed; inset: 0; background: rgba(0,0,0,0.65); z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 1rem;">' +
        '<div style="background: white; border-radius: 12px; max-width: 650px; width: 100%; max-height: 90vh; overflow-y: auto; padding: 1.5rem; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.3); border: 2px solid var(--primary);">' +
          '<div style="text-align: center; border-bottom: 2px dashed #cbd5e1; padding-bottom: 1rem; margin-bottom: 1rem;">' +
            '<div style="font-size: 0.75rem; color: #64748b; font-weight: 700;">अखिल भारतीय कृषी उत्पन्न पणन (विकास व विनियमन) महा-पोर्टल</div>' +
            '<h2 style="font-size: 1.3rem; font-weight: 900; color: #064e3b; margin: 0.25rem 0;">' + samitiNameMr + (samitiDist ? ' (जि. ' + samitiDist + ')' : '') + '</h2>' +
            '<div style="font-size: 0.85rem; font-weight: 800; background: #fef3c7; color: #92400e; display: inline-block; padding: 0.2rem 0.6rem; border-radius: 4px; margin-top: 0.25rem;">' +
              'नियम २८(१) अन्वये - अधिकृत खरेदी पावती (FORM - J RECEIPT)' +
            '</div>' +
            '<div style="font-size: 0.75rem; color: #64748b; margin-top: 0.4rem;">मुख्य यार्ड: ' + samitiAddr + ' | फोन: ' + samitiPhone + '</div>' +
          '</div>' +

          '<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; font-size: 0.8rem; margin-bottom: 1rem;">' +
            '<div><strong>पावती / व्हाऊचर क्र:</strong> ' + (lot.voucherNumber || ('VCH-' + samitiCode + '-001')) + '</div>' +
            '<div style="text-align: right;"><strong>दिनांक:</strong> ' + (lot.date || '२०२६-०३-१५') + '</div>' +
            '<div><strong>लॉट क्रमांक:</strong> ' + lot.lotNumber + '</div>' +
            '<div style="text-align: right;"><strong>टोकन क्र:</strong> ' + (lot.tokenNumber || '-') + '</div>' +
            '<div><strong>शेतकऱ्याचे नाव:</strong> ' + lot.farmerName + '</div>' +
            '<div style="text-align: right;"><strong>गाव/पत्ता:</strong> ' + lot.farmerVillage + '</div>' +
            '<div><strong>मोबाईल:</strong> ' + lot.farmerMobile + '</div>' +
            '<div style="text-align: right;"><strong>वाहन क्र:</strong> ' + lot.vehicleNumber + '</div>' +
          '</div>' +

          '<table style="width: 100%; border-collapse: collapse; font-size: 0.8rem; margin-bottom: 1rem;">' +
            '<thead>' +
              '<tr style="background: #f1f5f9; border-top: 1px solid #cbd5e1; border-bottom: 1px solid #cbd5e1;">' +
                '<th style="padding: 0.5rem; text-align: left;">तपशील / शेतमाल</th>' +
                '<th style="padding: 0.5rem; text-align: right;">वजन / प्रमाण</th>' +
                '<th style="padding: 0.5rem; text-align: right;">मंजूर दर</th>' +
                '<th style="padding: 0.5rem; text-align: right;">एकूण रक्कम (₹)</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' +
              '<tr>' +
                '<td style="padding: 0.5rem; border-bottom: 1px solid #e2e8f0;">' +
                  '<strong>' + lot.commodityName + '</strong><br>' +
                  '<span style="font-size: 0.7rem; color: #64748b;">' + (lot.faqStatus || 'FAQ Grade-1') + ' | आर्द्रता: ' + (lot.moisturePercent || '8.5') + '%</span>' +
                '</td>' +
                '<td style="padding: 0.5rem; text-align: right; border-bottom: 1px solid #e2e8f0;">' + (lot.netWeightQuintal ? (lot.netWeightQuintal + ' क्विंटल') : (lot.approxQuantity + ' ' + (lot.unit || ''))) + '</td>' +
                '<td style="padding: 0.5rem; text-align: right; border-bottom: 1px solid #e2e8f0;">₹' + Number(lot.offeredRate || 0).toLocaleString('en-IN') + '</td>' +
                '<td style="padding: 0.5rem; text-align: right; border-bottom: 1px solid #e2e8f0; font-weight: 800;">₹' + Number(lot.totalAmount || 0).toLocaleString('en-IN') + '</td>' +
              '</tr>' +
            '</tbody>' +
            '<tfoot>' +
              '<tr style="font-weight: 900; font-size: 0.9rem; background: #ecfdf5;">' +
                '<td colspan="3" style="padding: 0.6rem; text-align: right; color: #064e3b;">एकूण देय रक्कम (Total Payable):</td>' +
                '<td style="padding: 0.6rem; text-align: right; color: #064e3b;">₹' + Number(lot.totalAmount || 0).toLocaleString('en-IN') + '</td>' +
              '</tr>' +
            '</tfoot>' +
          '</table>' +

          '<div style="background: #f8fafc; padding: 0.75rem; border-radius: 8px; border: 1px solid #e2e8f0; font-size: 0.75rem; margin-bottom: 1.25rem;">' +
            '<div><strong>पेमेंट पद्धत:</strong> ' + (lot.paymentStatus === 'DISBURSED' ? ('✅ ' + samitiNameMr + ' कॅश काऊंटरवर रोख रक्कम अदा केली') : ('⏳ ' + samitiNameMr + ' कॅश काऊंटरवर हिशोब बाकी')) + '</div>' +
            '<div><strong>काऊंटर:</strong> ' + (lot.disbursementCounter || (samitiNameMr + ' मुख्य कॅश काऊंटर नं. १')) + '</div>' +
            '<div><strong>तारीख व वेळ:</strong> ' + (lot.disbursementDate || 'खरेदी वेळी थेट') + '</div>' +
          '</div>' +

          '<div style="display: flex; justify-content: space-between; align-items: flex-end; font-size: 0.75rem; padding-top: 1rem; border-top: 1px solid #e2e8f0;">' +
            '<div style="text-align: center;">' +
              '<div style="margin-bottom: 1.5rem; color: #64748b;">(शेतकऱ्याची स्वाक्षरी/अंगठा)</div>' +
              '<strong>' + lot.farmerName + '</strong>' +
            '</div>' +
            '<div style="text-align: center;">' +
              '<div style="margin-bottom: 1.5rem; color: #064e3b; font-weight: 700;">[ ' + samitiCode + ' OFFICIAL APMC STAMP ]</div>' +
              '<strong>बाजार समिती अधिकृत कॅशियर</strong>' +
            '</div>' +
          '</div>' +

          '<div style="display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.5rem;">' +
            '<button onclick="window.print()" class="btn btn-primary" style="padding: 0.5rem 1rem;">🖨️ प्रिंट काढा (Print)</button>' +
            '<button onclick="document.getElementById(\'formJModal\').remove()" class="btn btn-outline" style="padding: 0.5rem 1rem;">बंद करा</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

})();
