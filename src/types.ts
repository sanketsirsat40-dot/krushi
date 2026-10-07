export type UserRole = 'ROLE_FARMER' | 'ROLE_STAFF' | 'ROLE_SUPERVISOR' | 'ROLE_ADMIN';

export type Language = 'mr' | 'en';

export interface User {
  userId: number;
  username: string;
  registrationNumber?: string;
  mobileNumber: string;
  password?: string;
  email?: string;
  role: UserRole;
  fullName: string;
  fullNameMr?: string;
  village?: string;
  taluka?: string;
  district?: string;
  preferredLanguage: Language;
}

export interface Market {
  marketId: number;
  marketCode: string;
  marketName: string;
  marketNameMr: string;
  state?: string;
  district: string;
  taluka: string;
  locationAddress: string;
  contactPhone: string;
  workingHours: string;
}

export interface GrainType {
  grainId: number;
  grainCode: string;
  grainName: string;
  grainNameMr: string;
  category: string;
  standardUnit: string;
  faqMoistureLimitPct: number;
  faqDamagedLimitPct: number;
  faqForeignMatterLimitPct: number;
}

export interface MarketPrice {
  priceId: number;
  marketId: number;
  grainId: number;
  minPrice: number;
  modalPrice: number;
  maxPrice: number;
  effectiveDate: string;
  isPublished: boolean;
  trend?: 'up' | 'down' | 'stable';
}

export type RequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'SCHEDULED' | 'ARRIVED' | 'COMPLETED' | 'CANCELLED';

export interface SaleRequest {
  requestId: number;
  requestCode: string;
  farmerId: number;
  farmerName: string;
  farmerMobile: string;
  marketId: number;
  grainId: number;
  grainName: string;
  grainNameMr: string;
  approxQuantity: number;
  unit: string;
  expectedSellingDate: string;
  expectedPricePerUnit: number;
  cropYear: string;
  villageLocation: string;
  remarks: string;
  status: RequestStatus;
  rejectionReason?: string;
  createdAt: string;
  arrivalSlot?: {
    scheduledDate: string;
    scheduledTimeSlot: string;
    collectionGate: string;
  };
}

export type TokenStatus = 'WAITING' | 'WEIGHING' | 'QUALITY_CHECK' | 'AUCTION_READY' | 'COMPLETED';

export interface QueueToken {
  tokenId: number;
  tokenNumber: string;
  requestId: number;
  farmerId: number;
  farmerName: string;
  queuePosition: number;
  vehicleNumber: string;
  arrivalTime: string;
  status: TokenStatus;
}

export type LotStatus = 'CREATED' | 'WEIGHED' | 'INSPECTED' | 'OFFER_MADE' | 'PURCHASED' | 'PAYMENT_PENDING' | 'PAID' | 'DISPUTED';

export interface Lot {
  lotId: number;
  lotNumber: string; // e.g. LOT-2026-00001
  requestId: number;
  farmerId: number;
  farmerName: string;
  farmerMobile: string;
  village: string;
  marketId: number;
  grainId: number;
  grainName: string;
  grainNameMr: string;
  tokenId: number;
  tokenNumber: string;
  qrCodeHash: string;
  status: LotStatus;
  createdAt: string;
}

export interface Weighment {
  weighmentId: number;
  lotId: number;
  declaredWeight: number;
  grossWeight: number;
  tareWeight: number;
  netActualWeight: number;
  unit: string;
  operatorStaffId: number;
  operatorName: string;
  scaleIdentifier: string;
  isLocked: boolean;
  weighmentDate: string;
  correctionPending?: {
    proposedWeight: number;
    reason: string;
    requestedBy: string;
    requestedAt: string;
  };
}

export type QualityGrade = 'GRADE_A' | 'GRADE_B' | 'GRADE_C' | 'FAQ' | 'BELOW_STANDARD';
export type QualityResult = 'ACCEPTED' | 'CONDITIONAL_ACCEPT' | 'REJECTED';

export interface QualityCheck {
  qualityCheckId: number;
  lotId: number;
  moisturePercentage: number;
  damagedPercentage: number;
  foreignMaterialPercentage: number;
  visualAssessment: string;
  assignedGrade: QualityGrade;
  inspectionResult: QualityResult;
  inspectorRemarks: string;
  inspectorStaffId: number;
  inspectorName: string;
  inspectionTimestamp: string;
}

export interface GrainPhoto {
  photoId: number;
  lotId: number;
  filename: string;
  imageUrl: string;
  fileSizeBytes: number;
  capturedVia: 'DEVICE_CAMERA' | 'FILE_UPLOAD';
  uploadedBy: string;
  createdAt: string;
}

export type OfferStatus = 'PENDING_FARMER_ACCEPTANCE' | 'ACCEPTED_BY_FARMER' | 'REJECTED_BY_FARMER' | 'SUPERVISOR_APPROVED';

export interface PurchaseOffer {
  offerId: number;
  offerCode: string;
  lotId: number;
  offerType: 'FIXED_COMMITTEE_PRICE' | 'AUCTION_BID' | 'MSP_SCHEME';
  offeredRatePerUnit: number;
  totalOfferAmount: number;
  status: OfferStatus;
  createdAt: string;
}

export interface Purchase {
  purchaseId: number;
  purchaseCode: string;
  lotId: number;
  farmerId: number;
  farmerName: string;
  grainName: string;
  grainNameMr: string;
  verifiedQuantity: number;
  applicableRate: number;
  grossAmount: number;
  deductionsMandiCess: number;
  deductionsHandlingUnloading: number;
  netPayableAmount: number;
  purchaseDate: string;
  status: 'CONFIRMED' | 'CANCELLED';
}

export type PaymentStatus = 'PENDING' | 'PROCESSING' | 'PAID' | 'FAILED';

export interface Payment {
  paymentId: number;
  paymentReference: string;
  purchaseId: number;
  purchaseCode: string;
  farmerId: number;
  farmerName: string;
  grossAmount: number;
  totalDeductions: number;
  netAmount: number;
  paymentMode: string;
  paymentStatus: PaymentStatus;
  paymentDate?: string;
  disbursementReference?: string;
}

export type ComplaintCategory = 'WRONG_WEIGHMENT' | 'QUALITY_ISSUE' | 'PRICE_ISSUE' | 'PAYMENT_DELAY' | 'AUCTION_BID_ISSUE' | 'OTHER';
export type ComplaintStatus = 'OPEN' | 'UNDER_REVIEW' | 'RESOLVED' | 'REJECTED';

export interface Complaint {
  complaintId: number;
  complaintCode: string;
  farmerId: number;
  farmerName: string;
  lotId?: number;
  category: ComplaintCategory;
  subject: string;
  description: string;
  status: ComplaintStatus;
  officialResponse?: string;
  resolvedAt?: string;
  createdAt: string;
}

export interface AuditLog {
  auditId: number;
  userId: number;
  userName: string;
  userRole: UserRole;
  actionType: string;
  moduleName: string;
  recordId: string;
  oldValue?: string;
  newValue?: string;
  reason?: string;
  timestamp: string;
}

export interface Notification {
  id: number;
  userId: number;
  title: string;
  titleMr: string;
  message: string;
  messageMr: string;
  category: string;
  isRead: boolean;
  createdAt: string;
}

export type KisanAlertEventType = 'TOKEN_ISSUED' | 'WEIGHMENT_LOCKED' | 'OFFER_SANCTIONED' | 'PAYMENT_CREDITED' | 'LOT_REGISTERED' | 'PRICE_TICKER';

export interface KisanAlert {
  id: string;
  recipientMobile: string;
  farmerName: string;
  senderId: string;
  eventType: KisanAlertEventType;
  titleMr: string;
  titleEn: string;
  bodyMr: string;
  bodyEn: string;
  timestamp: string;
  channel: 'WHATSAPP' | 'SMS';
  status: 'DELIVERED' | 'READ';
  metadata?: Record<string, string | number>;
}

