import {
  User, Market, GrainType, MarketPrice, SaleRequest, QueueToken,
  Lot, Weighment, QualityCheck, GrainPhoto, PurchaseOffer, Purchase,
  Payment, Complaint, AuditLog, Notification, KisanAlert
} from '../types';

// Zero demo users - accounts are created through authentic registration
export const INITIAL_USERS: User[] = [];

// APMC Master Market Yards
export const INITIAL_MARKETS: Market[] = [
  {
    marketId: 1,
    marketCode: "APMC-PUN-01",
    marketName: "Pune Main Yard (Gultekdi)",
    marketNameMr: "पुणे मुख्य यार्ड (गुलटेकडी)",
    district: "Pune",
    taluka: "Haveli",
    locationAddress: "Marketyard, Gultekdi, Pune 411037",
    contactPhone: "020-24268000",
    workingHours: "07:30 AM - 06:30 PM"
  },
  {
    marketId: 2,
    marketCode: "APMC-BAR-02",
    marketName: "Baramati Sub-Market Yard",
    marketNameMr: "बारामती उप-बाजार यार्ड",
    district: "Pune",
    taluka: "Baramati",
    locationAddress: "MIDC Area, Near Railway Station, Baramati 413102",
    contactPhone: "02112-243200",
    workingHours: "08:00 AM - 06:00 PM"
  },
  {
    marketId: 3,
    marketCode: "APMC-NSK-03",
    marketName: "Nashik Agricultural Produce Yard",
    marketNameMr: "नाशिक कृषी उत्पन्न बाजार समिती",
    district: "Nashik",
    taluka: "Nashik",
    locationAddress: "Dindori Road, Panchavati, Nashik 422003",
    contactPhone: "0253-2512100",
    workingHours: "08:00 AM - 07:00 PM"
  }
];

// APMC Standard Commodity Master
export const INITIAL_GRAINS: GrainType[] = [
  {
    grainId: 1,
    grainCode: "GRN-SOY",
    grainName: "Soybean (Yellow)",
    grainNameMr: "सोयाबीन (पिवळी)",
    category: "Oilseed",
    standardUnit: "QUINTAL",
    faqMoistureLimitPct: 12.0,
    faqDamagedLimitPct: 3.0,
    faqForeignMatterLimitPct: 2.0
  },
  {
    grainId: 2,
    grainCode: "GRN-WHT",
    grainName: "Wheat (Lokwan/Sharbati)",
    grainNameMr: "गहू (लोकवान/शरबती)",
    category: "Cereal",
    standardUnit: "QUINTAL",
    faqMoistureLimitPct: 12.0,
    faqDamagedLimitPct: 2.5,
    faqForeignMatterLimitPct: 1.5
  },
  {
    grainId: 3,
    grainCode: "GRN-CHN",
    grainName: "Gram / Chickpea (Chana)",
    grainNameMr: "हरभरा (चना)",
    category: "Pulse",
    standardUnit: "QUINTAL",
    faqMoistureLimitPct: 10.0,
    faqDamagedLimitPct: 3.0,
    faqForeignMatterLimitPct: 2.0
  },
  {
    grainId: 4,
    grainCode: "GRN-TUR",
    grainName: "Pigeon Pea (Tur/Arhar)",
    grainNameMr: "तूर (अरहर लाल/पांढरी)",
    category: "Pulse",
    standardUnit: "QUINTAL",
    faqMoistureLimitPct: 11.0,
    faqDamagedLimitPct: 3.0,
    faqForeignMatterLimitPct: 1.5
  },
  {
    grainId: 5,
    grainCode: "GRN-COT",
    grainName: "Cotton (Medium/Long Staple)",
    grainNameMr: "कापूस (मध्यम/लांब धागा)",
    category: "Cash Crop",
    standardUnit: "QUINTAL",
    faqMoistureLimitPct: 8.5,
    faqDamagedLimitPct: 4.0,
    faqForeignMatterLimitPct: 2.5
  },
  {
    grainId: 6,
    grainCode: "GRN-JOW",
    grainName: "Sorghum (Jowar/Maldandi)",
    grainNameMr: "ज्वारी (मालदांडी)",
    category: "Cereal",
    standardUnit: "QUINTAL",
    faqMoistureLimitPct: 12.0,
    faqDamagedLimitPct: 3.0,
    faqForeignMatterLimitPct: 2.0
  },
  {
    grainId: 7,
    grainCode: "GRN-BAJ",
    grainName: "Pearl Millet (Bajra)",
    grainNameMr: "बाजरी",
    category: "Cereal",
    standardUnit: "QUINTAL",
    faqMoistureLimitPct: 13.0,
    faqDamagedLimitPct: 3.5,
    faqForeignMatterLimitPct: 2.0
  },
  {
    grainId: 8,
    grainCode: "GRN-MAZ",
    grainName: "Yellow Maize",
    grainNameMr: "पिवळा मका",
    category: "Cereal",
    standardUnit: "QUINTAL",
    faqMoistureLimitPct: 14.0,
    faqDamagedLimitPct: 4.0,
    faqForeignMatterLimitPct: 2.0
  }
];

// APMC Daily Base Benchmark Rates
export const INITIAL_PRICES: MarketPrice[] = [
  { priceId: 1, marketId: 1, grainId: 1, minPrice: 4650, modalPrice: 4880, maxPrice: 5120, effectiveDate: "2026-09-30", isPublished: true, trend: "up" },
  { priceId: 2, marketId: 1, grainId: 2, minPrice: 2600, modalPrice: 2820, maxPrice: 3100, effectiveDate: "2026-09-30", isPublished: true, trend: "stable" },
  { priceId: 3, marketId: 1, grainId: 3, minPrice: 5600, modalPrice: 5850, maxPrice: 6150, effectiveDate: "2026-09-30", isPublished: true, trend: "up" },
  { priceId: 4, marketId: 1, grainId: 4, minPrice: 7200, modalPrice: 7550, maxPrice: 8100, effectiveDate: "2026-09-30", isPublished: true, trend: "up" },
  { priceId: 5, marketId: 1, grainId: 5, minPrice: 6800, modalPrice: 7150, maxPrice: 7450, effectiveDate: "2026-09-30", isPublished: true, trend: "down" },
  { priceId: 6, marketId: 1, grainId: 6, minPrice: 2900, modalPrice: 3150, maxPrice: 3400, effectiveDate: "2026-09-30", isPublished: true, trend: "stable" },
  { priceId: 7, marketId: 1, grainId: 7, minPrice: 2200, modalPrice: 2380, maxPrice: 2550, effectiveDate: "2026-09-30", isPublished: true, trend: "up" },
  { priceId: 8, marketId: 1, grainId: 8, minPrice: 2150, modalPrice: 2290, maxPrice: 2420, effectiveDate: "2026-09-30", isPublished: true, trend: "stable" }
];

// Production Clean Slate: All transactional tables start empty
export const INITIAL_REQUESTS: SaleRequest[] = [];
export const INITIAL_TOKENS: QueueToken[] = [];
export const INITIAL_LOTS: Lot[] = [];
export const INITIAL_WEIGHMENTS: Weighment[] = [];
export const INITIAL_PHOTOS: GrainPhoto[] = [];
export const INITIAL_QUALITY_CHECKS: QualityCheck[] = [];
export const INITIAL_OFFERS: PurchaseOffer[] = [];
export const INITIAL_PURCHASES: Purchase[] = [];
export const INITIAL_PAYMENTS: Payment[] = [];
export const INITIAL_COMPLAINTS: Complaint[] = [];
export const INITIAL_AUDIT_LOGS: AuditLog[] = [];
export const INITIAL_NOTIFICATIONS: Notification[] = [];
export const INITIAL_KISAN_ALERTS: KisanAlert[] = [];
