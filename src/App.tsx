import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  User, Language, Market, GrainType, MarketPrice, SaleRequest,
  QueueToken, Lot, Weighment, QualityCheck, GrainPhoto, PurchaseOffer,
  Purchase, Payment, Complaint, AuditLog, Notification, KisanAlert
} from './types';
import {
  INITIAL_USERS, INITIAL_MARKETS, INITIAL_GRAINS, INITIAL_PRICES,
  INITIAL_REQUESTS, INITIAL_TOKENS, INITIAL_LOTS, INITIAL_WEIGHMENTS,
  INITIAL_PHOTOS, INITIAL_QUALITY_CHECKS, INITIAL_OFFERS, INITIAL_PURCHASES,
  INITIAL_PAYMENTS, INITIAL_COMPLAINTS, INITIAL_AUDIT_LOGS, INITIAL_NOTIFICATIONS,
  INITIAL_KISAN_ALERTS
} from './data/initialData';
import { Header } from './components/Header';
import { FarmerModule } from './components/FarmerModule';
import { StaffModule } from './components/StaffModule';
import { SupervisorModule } from './components/SupervisorModule';
import { AdminModule } from './components/AdminModule';
import { QrLotTrackerModal } from './components/QrLotTrackerModal';
import { DigitalReceiptModal } from './components/DigitalReceiptModal';
import { GrainCameraModal } from './components/GrainCameraModal';
import { AuthModal } from './components/AuthModal';
import { LandingPage } from './components/LandingPage';
import { LiveBackground } from './components/LiveBackground';
import { KisanAlertsModal } from './components/KisanAlertsModal';
import { t } from './translations/i18n';

export const App: React.FC = () => {
  // Load state or fallback to realistic initial seed data
  const [currentLang, setCurrentLang] = useState<Language>(() => {
    return (localStorage.getItem('kbs_lang') as Language) || 'mr';
  });

  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem('kbs_users');
      if (saved) {
        const parsed: User[] = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.error("Failed to parse saved users:", e);
    }
    return INITIAL_USERS;
  });

  // User starts on Landing Page by default unless an active session exists
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const savedId = localStorage.getItem('kbs_user_id');
      if (!savedId) return null; // Start with landing page
      const savedUsersRaw = localStorage.getItem('kbs_users');
      let pool: User[] = INITIAL_USERS;
      if (savedUsersRaw) {
        try {
          const parsed = JSON.parse(savedUsersRaw);
          if (Array.isArray(parsed)) pool = parsed;
        } catch {}
      }
      const parsedId = parseInt(savedId, 10);
      const found = pool.find((u: User) => u && u.userId === parsedId);
      return found || null;
    } catch (e) {
      console.error("Failed to restore current user session:", e);
      return null;
    }
  });

  const [isViewingLanding, setIsViewingLanding] = useState<boolean>(() => {
    return !localStorage.getItem('kbs_user_id');
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authInitialTab, setAuthInitialTab] = useState<'login' | 'register_farmer' | 'register_admin'>('login');

  const [markets] = useState<Market[]>(INITIAL_MARKETS);
  const [grains, setGrains] = useState<GrainType[]>(INITIAL_GRAINS);
  const [prices, setPrices] = useState<MarketPrice[]>(INITIAL_PRICES);
  const [requests, setRequests] = useState<SaleRequest[]>(INITIAL_REQUESTS);
  const [tokens, setTokens] = useState<QueueToken[]>(INITIAL_TOKENS);
  const [lots, setLots] = useState<Lot[]>(INITIAL_LOTS);
  const [weighments, setWeighments] = useState<Weighment[]>(INITIAL_WEIGHMENTS);
  const [qualities, setQualities] = useState<QualityCheck[]>(INITIAL_QUALITY_CHECKS);
  const [photos, setPhotos] = useState<GrainPhoto[]>(INITIAL_PHOTOS);
  const [offers, setOffers] = useState<PurchaseOffer[]>(INITIAL_OFFERS);
  const [purchases, setPurchases] = useState<Purchase[]>(INITIAL_PURCHASES);
  const [payments, setPayments] = useState<Payment[]>(INITIAL_PAYMENTS);
  const [complaints, setComplaints] = useState<Complaint[]>(INITIAL_COMPLAINTS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [kisanAlerts, setKisanAlerts] = useState<KisanAlert[]>(() => {
    const saved = localStorage.getItem('kbs_kisan_alerts');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse kisan alerts:", e);
      }
    }
    return INITIAL_KISAN_ALERTS;
  });

  // Modals state
  const [qrModalLot, setQrModalLot] = useState<Lot | null>(null);
  const [receiptModalPurchase, setReceiptModalPurchase] = useState<Purchase | null>(null);
  const [cameraModalLot, setCameraModalLot] = useState<Lot | null>(null);
  const [isKisanAlertsModalOpen, setIsKisanAlertsModalOpen] = useState(false);

  // Helper to dispatch live bilingual SMS / WhatsApp alerts
  const dispatchKisanAlert = (alertData: Omit<KisanAlert, 'id' | 'timestamp' | 'status'>) => {
    const newAlert: KisanAlert = {
      ...alertData,
      id: `SMS-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'DELIVERED'
    };
    setKisanAlerts(prev => {
      const updated = [newAlert, ...prev];
      localStorage.setItem('kbs_kisan_alerts', JSON.stringify(updated));
      return updated;
    });
  };

  // Switch Language
  const handleLanguageChange = (lang: Language) => {
    setCurrentLang(lang);
    localStorage.setItem('kbs_lang', lang);
  };

  // Switch User/Role
  const handleSwitchUser = (user: User) => {
    setCurrentUser(user);
    setIsViewingLanding(false);
    localStorage.setItem('kbs_user_id', user.userId.toString());
  };

  // Login handler
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setIsViewingLanding(false);
    localStorage.setItem('kbs_user_id', user.userId.toString());
    setIsAuthModalOpen(false);
  };

  // Logout handler -> Returns user to landing page
  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('kbs_user_id');
    setIsViewingLanding(true);
    setIsAuthModalOpen(false);
  };

  // Register User (Farmer or Admin)
  const handleRegisterUser = (newUser: User) => {
    setUsers(prev => {
      const updated = [...prev, newUser];
      localStorage.setItem('kbs_users', JSON.stringify(updated));
      return updated;
    });
    logAudit("USER_REGISTERED", "AUTH", newUser.username, `${newUser.role} self-registered with Reg No: ${newUser.registrationNumber || newUser.userId}`);
  };

  // Admin Create Official (Clerk or Supervisor)
  const handleCreateOfficial = (officialData: {
    fullName: string;
    fullNameMr: string;
    username: string;
    mobileNumber: string;
    password: string;
    role: 'ROLE_STAFF' | 'ROLE_SUPERVISOR';
    village?: string;
  }) => {
    const nextId = Math.max(0, ...users.map(u => u.userId)) + 1;
    const regNum = officialData.role === 'ROLE_STAFF'
      ? `MH-APMC-STF-${2000 + nextId}`
      : `MH-APMC-SUP-${3000 + nextId}`;

    const newOfficial: User = {
      userId: nextId,
      username: officialData.username,
      registrationNumber: regNum,
      mobileNumber: officialData.mobileNumber,
      password: officialData.password,
      role: officialData.role,
      fullName: officialData.fullName,
      fullNameMr: officialData.fullNameMr,
      village: officialData.village || "APMC Main Desk",
      taluka: "Haveli",
      district: "Pune",
      preferredLanguage: "mr"
    };

    setUsers(prev => {
      const updated = [...prev, newOfficial];
      localStorage.setItem('kbs_users', JSON.stringify(updated));
      return updated;
    });

    logAudit("OFFICIAL_ACCOUNT_CREATED", "USER_MANAGEMENT", newOfficial.username, `Admin created ${newOfficial.role} for ${newOfficial.fullName}`);
    pushNotification(
      currentUser?.userId || 4,
      `Official Account Created: ${newOfficial.fullName}`,
      `अधिकारी खाते तयार झाले: ${newOfficial.fullNameMr || newOfficial.fullName}`,
      `Created ${newOfficial.role === 'ROLE_STAFF' ? 'Clerk' : 'Supervisor'} account (${newOfficial.username}).`,
      `${newOfficial.fullName} यांच्यासाठी नवीन खाते तयार करण्यात आले.`,
      "USER_MANAGEMENT"
    );
  };

  // Admin Delete Official
  const handleDeleteOfficial = (userId: number) => {
    const target = users.find(u => u.userId === userId);
    if (!target) return;

    setUsers(prev => {
      const updated = prev.filter(u => u.userId !== userId);
      localStorage.setItem('kbs_users', JSON.stringify(updated));
      return updated;
    });

    logAudit("OFFICIAL_ACCOUNT_DELETED", "USER_MANAGEMENT", target.username, `Admin deleted ${target.role} ${target.fullName}`);
    pushNotification(
      currentUser?.userId || 4,
      `Official Account Revoked: ${target.fullName}`,
      `अधिकारी खाते हटवले: ${target.fullName}`,
      `Deleted account for ${target.fullName} (${target.username}). Access revoked.`,
      `${target.fullName} यांचे खाते हटवण्यात आले आहे.`,
      "USER_MANAGEMENT"
    );
  };

  // Helper to add immutable audit log
  const logAudit = (
    actionType: string,
    moduleName: string,
    recordId: string,
    reason: string,
    oldValue?: string,
    newValue?: string
  ) => {
    const newLog: AuditLog = {
      auditId: auditLogs.length + 1,
      userId: currentUser ? currentUser.userId : 0,
      userName: currentUser ? currentUser.fullName : "System / Self-Registration",
      userRole: currentUser ? currentUser.role : "ROLE_ADMIN",
      actionType,
      moduleName,
      recordId,
      oldValue,
      newValue,
      reason,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Helper to push notification to user
  const pushNotification = (
    userId: number,
    titleEn: string,
    titleMr: string,
    msgEn: string,
    msgMr: string,
    category: string
  ) => {
    const newNotif: Notification = {
      id: Date.now(),
      userId,
      title: titleEn,
      titleMr,
      message: msgEn,
      messageMr: msgMr,
      category,
      isRead: false,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // 1. CREATE SALE REQUEST (Farmer)
  const handleCreateRequest = (reqData: Partial<SaleRequest>) => {
    const nextId = requests.length + 1;
    const code = `REQ-2026-${String(nextId).padStart(4, '0')}`;
    const newReq: SaleRequest = {
      requestId: nextId,
      requestCode: code,
      farmerId: reqData.farmerId || (currentUser ? currentUser.userId : 1),
      farmerName: reqData.farmerName || (currentUser ? currentUser.fullName : "Farmer"),
      farmerMobile: reqData.farmerMobile || (currentUser ? currentUser.mobileNumber : "9822000004"),
      marketId: reqData.marketId || 1,
      grainId: reqData.grainId || 1,
      grainName: reqData.grainName || "Grain",
      grainNameMr: reqData.grainNameMr || "धान्य",
      approxQuantity: reqData.approxQuantity || 10,
      unit: "QUINTAL",
      expectedSellingDate: reqData.expectedSellingDate || "2026-10-05",
      expectedPricePerUnit: reqData.expectedPricePerUnit || 0,
      cropYear: reqData.cropYear || "2025-2026",
      villageLocation: reqData.villageLocation || "Baramati",
      remarks: reqData.remarks || "",
      status: "PENDING",
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setRequests(prev => [newReq, ...prev]);
    logAudit("REQUEST_CREATED", "SALE_REQUEST", code, "Farmer submitted new grain sale request");
  };

  // 2. APPROVE SALE REQUEST & SCHEDULE ARRIVAL (Supervisor)
  const handleApproveRequest = (
    reqId: number,
    slotData: { scheduledDate: string; timeSlot: string; collectionGate: string }
  ) => {
    setRequests(prev =>
      prev.map(r => {
        if (r.requestId === reqId) {
          pushNotification(
            r.farmerId,
            "Sale Request Approved",
            "विक्री विनंती मंजूर झाली",
            `Your request ${r.requestCode} is scheduled for ${slotData.scheduledDate} (${slotData.timeSlot}) at ${slotData.collectionGate}.`,
            `तुमची विनंती ${r.requestCode} दि. ${slotData.scheduledDate} (${slotData.timeSlot}) रोजी ${slotData.collectionGate} साठी मंजूर झाली आहे.`,
            "SALE_REQUEST"
          );
          return {
            ...r,
            status: "SCHEDULED",
            arrivalSlot: {
              scheduledDate: slotData.scheduledDate,
              scheduledTimeSlot: slotData.timeSlot,
              collectionGate: slotData.collectionGate
            }
          };
        }
        return r;
      })
    );
    logAudit(
      "REQUEST_APPROVED_AND_SCHEDULED",
      "SALE_REQUEST",
      `REQ-${reqId}`,
      `Approved slot: ${slotData.scheduledDate} ${slotData.timeSlot}`
    );
  };

  // 3. REJECT SALE REQUEST (Supervisor)
  const handleRejectRequest = (reqId: number, reason: string) => {
    setRequests(prev =>
      prev.map(r => {
        if (r.requestId === reqId) {
          pushNotification(
            r.farmerId,
            "Sale Request Declined",
            "विक्री विनंती नाकारली",
            `Your request ${r.requestCode} could not be approved. Reason: ${reason}`,
            `तुमची विनंती ${r.requestCode} मंजूर करता आली नाही. कारण: ${reason}`,
            "SALE_REQUEST"
          );
          return {
            ...r,
            status: "REJECTED",
            rejectionReason: reason
          };
        }
        return r;
      })
    );
    logAudit("REQUEST_REJECTED", "SALE_REQUEST", `REQ-${reqId}`, reason);
  };

  // 4. VERIFY ARRIVAL & ISSUE TOKEN (Staff)
  const handleVerifyArrivalAndCreateToken = (reqId: number, vehicleNo: string) => {
    const targetReq = requests.find(r => r.requestId === reqId);
    if (!targetReq) return;

    const nextTokenId = tokens.length + 1;
    const tokenNum = `KBS-${1024 + nextTokenId}`;
    const newToken: QueueToken = {
      tokenId: nextTokenId,
      tokenNumber: tokenNum,
      requestId: reqId,
      farmerId: targetReq.farmerId,
      farmerName: targetReq.farmerName,
      queuePosition: tokens.filter(t => t.status === 'WAITING' || t.status === 'WEIGHING').length + 1,
      vehicleNumber: vehicleNo,
      arrivalTime: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: "WAITING"
    };

    setTokens(prev => [...prev, newToken]);
    setRequests(prev => prev.map(r => r.requestId === reqId ? { ...r, status: "ARRIVED" } : r));

    pushNotification(
      targetReq.farmerId,
      `Gate Token Issued: ${tokenNum}`,
      `गेट टोकन जारी: ${tokenNum}`,
      `Your token ${tokenNum} has been issued. Vehicle: ${vehicleNo}. Please proceed to weighbridge platform.`,
      `आपले टोकन ${tokenNum} जारी केले आहे. वाहन: ${vehicleNo}. कृपया वजन काट्याकडे गाडी आणावी.`,
      "QUEUE_TOKEN"
    );

    dispatchKisanAlert({
      recipientMobile: targetReq.farmerMobile || "9822000004",
      farmerName: targetReq.farmerName,
      senderId: "APMC PUNE",
      eventType: "TOKEN_ISSUED",
      channel: "SMS",
      titleMr: `🎫 गेट आगमन ई-टोकन: ${tokenNum}`,
      titleEn: `🎫 Mandi Gate Entry Token: ${tokenNum}`,
      bodyMr: `प्रिय ${targetReq.farmerName}, आपले वाहन ${vehicleNo} APMC पुणे गेटवर आगमन झाले. ई-टोकन क्र: ${tokenNum}. कृपया वाहन वजनकाट्याकडे आणावे. - कृषी पणन मंडळ`,
      bodyEn: `Dear ${targetReq.farmerName}, vehicle ${vehicleNo} arrival recorded at Pune APMC. Electronic Token: ${tokenNum}. Proceed to weighbridge scale. - APMC Directorate`,
      metadata: { tokenNumber: tokenNum, vehicleNumber: vehicleNo }
    });

    logAudit("ARRIVAL_VERIFIED_TOKEN_ISSUED", "TOKEN", tokenNum, `Vehicle ${vehicleNo} checked-in at gate`);
  };

  // 4b. DIRECT GATE ENTRY / WALK-IN FARMER (Staff / Clerk)
  const handleDirectGateEntry = (data: {
    farmerName: string;
    farmerMobile: string;
    village: string;
    grainId: number;
    approxQuantity: number;
    vehicleNumber: string;
    gate: string;
  }) => {
    const selectedGrain = grains.find(g => g.grainId === data.grainId) || grains[0];
    const nextReqId = Math.max(0, ...requests.map(r => r.requestId)) + 1;
    const reqCode = `REQ-2026-${String(nextReqId).padStart(4, '0')}`;
    const nextTokenId = Math.max(0, ...tokens.map(t => t.tokenId)) + 1;
    const tokenNum = `KBS-${1024 + nextTokenId}`;
    const nextLotId = Math.max(0, ...lots.map(l => l.lotId)) + 1;
    const lotNum = `LOT-2026-${String(nextLotId).padStart(5, '0')}`;
    const qrHash = `KBS-PUN-${lotNum}-QR-VERIFIED`;
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);

    const newReq: SaleRequest = {
      requestId: nextReqId,
      requestCode: reqCode,
      farmerId: 100 + nextReqId,
      farmerName: data.farmerName,
      farmerMobile: data.farmerMobile,
      marketId: 1,
      grainId: selectedGrain.grainId,
      grainName: selectedGrain.grainName,
      grainNameMr: selectedGrain.grainNameMr,
      approxQuantity: data.approxQuantity,
      unit: "QUINTAL",
      expectedSellingDate: new Date().toISOString().substring(0, 10),
      expectedPricePerUnit: 0,
      cropYear: "2025-2026",
      villageLocation: data.village || "Pune Catchment Area",
      remarks: "Direct Walk-In Arrival registered at APMC Mandi Gate",
      status: "ARRIVED",
      createdAt: nowStr,
      arrivalSlot: {
        scheduledDate: new Date().toISOString().substring(0, 10),
        scheduledTimeSlot: "Immediate Walk-In",
        collectionGate: data.gate || "Gate No. 2 (Heavy Weighbridge)"
      }
    };

    const newToken: QueueToken = {
      tokenId: nextTokenId,
      tokenNumber: tokenNum,
      requestId: nextReqId,
      farmerId: newReq.farmerId,
      farmerName: data.farmerName,
      queuePosition: tokens.filter(t => t.status === 'WAITING' || t.status === 'WEIGHING').length + 1,
      vehicleNumber: data.vehicleNumber,
      arrivalTime: nowStr,
      status: "WAITING"
    };

    const newLot: Lot = {
      lotId: nextLotId,
      lotNumber: lotNum,
      requestId: nextReqId,
      farmerId: newReq.farmerId,
      farmerName: data.farmerName,
      farmerMobile: data.farmerMobile,
      village: data.village,
      marketId: 1,
      grainId: selectedGrain.grainId,
      grainName: selectedGrain.grainName,
      grainNameMr: selectedGrain.grainNameMr,
      tokenId: nextTokenId,
      tokenNumber: tokenNum,
      qrCodeHash: qrHash,
      status: "CREATED",
      createdAt: nowStr
    };

    setRequests(prev => [newReq, ...prev]);
    setTokens(prev => [...prev, newToken]);
    setLots(prev => [newLot, ...prev]);

    dispatchKisanAlert({
      recipientMobile: data.farmerMobile,
      farmerName: data.farmerName,
      senderId: "APMC PUNE",
      eventType: "TOKEN_ISSUED",
      channel: "SMS",
      titleMr: `🎫 थेट गेट टोकन जारी: ${tokenNum}`,
      titleEn: `🎫 Direct Entry Token Issued: ${tokenNum}`,
      bodyMr: `प्रिय ${data.farmerName}, थेट आगमनाची नोंद झाली. ई-टोकन क्र: ${tokenNum}. लॉट क्र: ${lotNum}. वजनकाटा लेनकडे वाहन न्यावे. - APMC Pune`,
      bodyEn: `Dear ${data.farmerName}, walk-in entry verified. Token: ${tokenNum}, Lot: ${lotNum}. Proceed to weighbridge lane. - APMC Pune`,
      metadata: { tokenNumber: tokenNum, lotNumber: lotNum }
    });

    logAudit(
      "DIRECT_GATE_ENTRY_REGISTERED",
      "STAFF_GATE",
      tokenNum,
      `Walk-in: ${data.farmerName} (${selectedGrain.grainName}, ${data.approxQuantity} Qt, Veh: ${data.vehicleNumber})`
    );
  };

  // 5. CREATE CENTRAL LOT (Staff)
  const handleCreateLot = (reqId: number, tokenId: number) => {
    const req = requests.find(r => r.requestId === reqId);
    const tok = tokens.find(t => t.tokenId === tokenId);
    if (!req || !tok) return;

    const nextLotId = lots.length + 1;
    const lotNum = `LOT-2026-${String(nextLotId).padStart(5, '0')}`;
    const qrHash = `KBS-PUN-${lotNum}-QR-VERIFIED`;

    const newLot: Lot = {
      lotId: nextLotId,
      lotNumber: lotNum,
      requestId: reqId,
      farmerId: req.farmerId,
      farmerName: req.farmerName,
      farmerMobile: req.farmerMobile,
      village: req.villageLocation,
      marketId: req.marketId,
      grainId: req.grainId,
      grainName: req.grainName,
      grainNameMr: req.grainNameMr,
      tokenId: tokenId,
      tokenNumber: tok.tokenNumber,
      qrCodeHash: qrHash,
      status: "CREATED",
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    setLots(prev => [newLot, ...prev]);
    setTokens(prev => prev.map(t => t.tokenId === tokenId ? { ...t, status: "WEIGHING" } : t));

    logAudit("LOT_CREATED", "LOT", lotNum, `Created central traceability lot for ${req.grainName}`);
  };

  // 6. RECORD MANUAL WEIGHMENT & LOCK (Staff)
  const handleRecordWeighment = (
    lotId: number,
    declared: number,
    gross: number,
    tare: number,
    scaleId: string
  ) => {
    const net = Math.max(0, gross - tare);
    const newWeighment: Weighment = {
      weighmentId: weighments.length + 1,
      lotId,
      declaredWeight: declared,
      grossWeight: gross,
      tareWeight: tare,
      netActualWeight: parseFloat(net.toFixed(2)),
      unit: "QUINTAL",
      operatorStaffId: currentUser ? currentUser.userId : 2,
      operatorName: currentUser ? currentUser.fullName : "APMC Clerk",
      scaleIdentifier: scaleId,
      isLocked: true,
      weighmentDate: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    setWeighments(prev => {
      const filtered = prev.filter(w => w.lotId !== lotId);
      return [newWeighment, ...filtered];
    });

    setLots(prev => prev.map(l => l.lotId === lotId ? { ...l, status: "WEIGHED" } : l));

    const targetLot = lots.find(l => l.lotId === lotId);
    if (targetLot) {
      dispatchKisanAlert({
        recipientMobile: targetLot.farmerMobile || "9822000004",
        farmerName: targetLot.farmerName,
        senderId: "MH-GOVMND",
        eventType: "WEIGHMENT_LOCKED",
        channel: "SMS",
        titleMr: `⚖️ वजनकाटा पावती लॉक: ${newWeighment.netActualWeight} क्विंटल`,
        titleEn: `⚖️ Weighment Slip Locked: ${newWeighment.netActualWeight} Qt`,
        bodyMr: `आपल्या लॉट ${targetLot.lotNumber} चे वजन अधिकृतपणे नोंद झाले:\nएकूण (Gross): ${gross} Qt, रिकामे (Tare): ${tare} Qt, निव्वळ शेतमाल (Net): ${newWeighment.netActualWeight} क्विंटल.\nकाटा क्रमांक: ${scaleId}. रीडिंग लॉक झाले आहे. - APMC Pune`,
        bodyEn: `Official weighment recorded for Lot ${targetLot.lotNumber}:\nGross: ${gross} Qt, Tare: ${tare} Qt, Net: ${newWeighment.netActualWeight} Qt.\nScale: ${scaleId}. Scale lock active. - APMC Pune`,
        metadata: {
          lotNumber: targetLot.lotNumber,
          netWeightQt: newWeighment.netActualWeight,
          scaleId
        }
      });
    }

    logAudit(
      "WEIGHMENT_RECORDED_AND_LOCKED",
      "WEIGHMENT",
      `LOT-${lotId}`,
      `Gross: ${gross}, Tare: ${tare}, Net: ${net.toFixed(2)} Qt on ${scaleId}`
    );
  };

  // 7. REQUEST WEIGHMENT CORRECTION (Staff)
  const handleRequestWeighmentCorrection = (
    weighmentId: number,
    proposedWeight: number,
    reason: string
  ) => {
    setWeighments(prev =>
      prev.map(w => {
        if (w.weighmentId === weighmentId) {
          return {
            ...w,
            correctionPending: {
              proposedWeight,
              reason,
              requestedBy: currentUser ? currentUser.fullName : "APMC Staff",
              requestedAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
            }
          };
        }
        return w;
      })
    );
    logAudit("WEIGHMENT_CORRECTION_REQUESTED", "WEIGHMENT", `WEIGH-${weighmentId}`, reason);
  };

  // 8. APPROVE/REJECT WEIGHMENT CORRECTION (Supervisor)
  const handleApproveCorrection = (weighmentId: number, approved: boolean, remarks: string) => {
    setWeighments(prev =>
      prev.map(w => {
        if (w.weighmentId === weighmentId) {
          const oldVal = w.netActualWeight;
          const newVal = approved && w.correctionPending ? w.correctionPending.proposedWeight : oldVal;
          logAudit(
            approved ? "WEIGHMENT_CORRECTION_APPROVED" : "WEIGHMENT_CORRECTION_REJECTED",
            "WEIGHMENT",
            `WEIGH-${weighmentId}`,
            remarks,
            `old: ${oldVal}`,
            `new: ${newVal}`
          );
          return {
            ...w,
            netActualWeight: newVal,
            correctionPending: undefined
          };
        }
        return w;
      })
    );
  };

  // 9. SAVE GRAIN EVIDENCE PHOTO (Staff)
  const handleSavePhoto = (photoDataUrl: string, capturedVia: 'DEVICE_CAMERA' | 'FILE_UPLOAD') => {
    if (!cameraModalLot) return;
    const newPhoto: GrainPhoto = {
      photoId: photos.length + 1,
      lotId: cameraModalLot.lotId,
      filename: `${cameraModalLot.lotNumber.toLowerCase()}_sample.jpg`,
      imageUrl: photoDataUrl,
      fileSizeBytes: 1250000,
      capturedVia,
      uploadedBy: currentUser ? currentUser.fullName : "APMC Staff",
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    setPhotos(prev => [newPhoto, ...prev.filter(p => p.lotId !== cameraModalLot.lotId)]);
    logAudit("GRAIN_PHOTO_UPLOADED", "GRAIN_PHOTO", cameraModalLot.lotNumber, `Evidence photo captured via ${capturedVia}`);
  };

  // 10. RECORD QUALITY INSPECTION (Staff)
  const handleRecordQuality = (
    lotId: number,
    data: {
      moisture: number;
      damaged: number;
      foreign: number;
      visual: string;
      grade: QualityCheck['assignedGrade'];
      result: QualityCheck['inspectionResult'];
      remarks: string;
    }
  ) => {
    const newQuality: QualityCheck = {
      qualityCheckId: qualities.length + 1,
      lotId,
      moisturePercentage: data.moisture,
      damagedPercentage: data.damaged,
      foreignMaterialPercentage: data.foreign,
      visualAssessment: data.visual,
      assignedGrade: data.grade,
      inspectionResult: data.result,
      inspectorRemarks: data.remarks,
      inspectorStaffId: currentUser ? currentUser.userId : 2,
      inspectorName: currentUser ? currentUser.fullName : "APMC Quality Inspector",
      inspectionTimestamp: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    setQualities(prev => [newQuality, ...prev.filter(q => q.lotId !== lotId)]);
    setLots(prev => prev.map(l => l.lotId === lotId ? { ...l, status: "INSPECTED" } : l));

    logAudit("QUALITY_INSPECTION_RECORDED", "QUALITY_CHECK", `LOT-${lotId}`, `Assigned: ${data.grade}, Result: ${data.result}`);
  };

  // 11. ISSUE PURCHASE OFFER (Supervisor)
  const handleCreatePurchaseOffer = (
    lotId: number,
    rate: number,
    offerType: PurchaseOffer['offerType']
  ) => {
    const lot = lots.find(l => l.lotId === lotId);
    const weigh = weighments.find(w => w.lotId === lotId);
    const weight = weigh ? weigh.netActualWeight : 40;
    const totalAmount = parseFloat((weight * rate).toFixed(2));

    const nextOfferId = offers.length + 1;
    const offerCode = `OFF-2026-${String(nextOfferId).padStart(4, '0')}`;
    const newOffer: PurchaseOffer = {
      offerId: nextOfferId,
      offerCode,
      lotId,
      offerType,
      offeredRatePerUnit: rate,
      totalOfferAmount: totalAmount,
      status: "PENDING_FARMER_ACCEPTANCE",
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    setOffers(prev => [newOffer, ...prev]);
    setLots(prev => prev.map(l => l.lotId === lotId ? { ...l, status: "OFFER_MADE" } : l));

    if (lot) {
      pushNotification(
        lot.farmerId,
        `New Purchase Offer: ₹${rate}/Qt`,
        `नवीन खरेदी दर प्रस्ताव: रु. ${rate}/क्विंटल`,
        `APMC has sanctioned an offer of ₹${rate}/Qt for Lot ${lot.lotNumber}. Total: ₹${totalAmount.toLocaleString('en-IN')}. Please accept or decline.`,
        `लॉट ${lot.lotNumber} साठी रु. ${rate}/क्विंटल प्रमाणे रु. ${totalAmount.toLocaleString('en-IN')} चा दर प्रस्ताव आला आहे. कृपया मान्य किंवा अमान्य करा.`,
        "PURCHASE_OFFER"
      );

      dispatchKisanAlert({
        recipientMobile: lot.farmerMobile || "9822000004",
        farmerName: lot.farmerName,
        senderId: "APMC PUNE",
        eventType: "OFFER_SANCTIONED",
        channel: "WHATSAPP",
        titleMr: `🏆 अधिकृत दर प्रस्ताव तयार: ₹${rate}/क्विंटल`,
        titleEn: `🏆 Official Purchase Offer Ready: ₹${rate}/Qt`,
        bodyMr: `प्रिय ${lot.farmerName}, लॉट ${lot.lotNumber} (${lot.grainName}) साठी बाजार भावानुसार ₹${rate}/क्विंटल दर मंजूर करण्यात आला आहे.\nएकूण देय रक्कम: ₹${totalAmount.toLocaleString('en-IN')}.\nकृपया पोर्टलवर त्वरित स्वीकृती किंवा नकार नोंदवा. - कृषी पणन मंडळ`,
        bodyEn: `Dear ${lot.farmerName}, official purchase offer sanctioned for Lot ${lot.lotNumber} (${lot.grainName}) @ ₹${rate}/Qt.\nTotal Sanctioned: ₹${totalAmount.toLocaleString('en-IN')}.\nPlease review and approve on the portal. - APMC Pune`,
        metadata: {
          lotNumber: lot.lotNumber,
          rate,
          amount: totalAmount
        }
      });
    }

    logAudit("PURCHASE_OFFER_SANCTIONED", "PURCHASE_OFFER", offerCode, `Sanctioned rate ₹${rate}/Qt for Lot ${lotId}`);
  };

  // 12. FARMER RESPOND TO OFFER (Farmer)
  const handleRespondOffer = (offerId: number, accept: boolean) => {
    const offer = offers.find(o => o.offerId === offerId);
    if (!offer) return;

    if (!accept) {
      setOffers(prev => prev.map(o => o.offerId === offerId ? { ...o, status: "REJECTED_BY_FARMER" } : o));
      logAudit("OFFER_DECLINED_BY_FARMER", "PURCHASE_OFFER", offer.offerCode, "Farmer rejected offered rate");
      return;
    }

    // ACCEPT: Generate confirmed purchase & voucher
    setOffers(prev => prev.map(o => o.offerId === offerId ? { ...o, status: "ACCEPTED_BY_FARMER" } : o));

    const lot = lots.find(l => l.lotId === offer.lotId) || lots[0];
    const weigh = weighments.find(w => w.lotId === lot.lotId);
    const verifiedQty = weigh ? weigh.netActualWeight : 44.3;
    const gross = parseFloat((verifiedQty * offer.offeredRatePerUnit).toFixed(2));
    const mandiCess = parseFloat((gross * 0.005).toFixed(2)); // 0.5%
    const handling = parseFloat((verifiedQty * 10).toFixed(2)); // ₹10/Qt
    const net = parseFloat((gross - mandiCess - handling).toFixed(2));

    const nextPurId = purchases.length + 1;
    const purCode = `PUR-2026-${String(nextPurId).padStart(4, '0')}`;
    const newPurchase: Purchase = {
      purchaseId: nextPurId,
      purchaseCode: purCode,
      lotId: lot.lotId,
      farmerId: lot.farmerId,
      farmerName: lot.farmerName,
      grainName: lot.grainName,
      grainNameMr: lot.grainNameMr,
      verifiedQuantity: verifiedQty,
      applicableRate: offer.offeredRatePerUnit,
      grossAmount: gross,
      deductionsMandiCess: mandiCess,
      deductionsHandlingUnloading: handling,
      netPayableAmount: net,
      purchaseDate: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: "CONFIRMED"
    };

    const nextPayId = payments.length + 1;
    const payRef = `APMC-PAY-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const newPayment: Payment = {
      paymentId: nextPayId,
      paymentReference: payRef,
      purchaseId: nextPurId,
      purchaseCode: purCode,
      farmerId: lot.farmerId,
      farmerName: lot.farmerName,
      grossAmount: gross,
      totalDeductions: mandiCess + handling,
      netAmount: net,
      paymentMode: "Mandi Cash Counter (रोख काऊंटर)",
      paymentStatus: "PENDING"
    };

    setPurchases(prev => [newPurchase, ...prev]);
    setPayments(prev => [newPayment, ...prev]);
    setLots(prev => prev.map(l => l.lotId === lot.lotId ? { ...l, status: "PURCHASED" } : l));

    // Celebrate with confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {}

    logAudit("PURCHASE_CONFIRMED", "PURCHASE", purCode, `Confirmed procurement of ${verifiedQty} Qt @ ₹${offer.offeredRatePerUnit}`);
  };

  // 13. DISBURSE PAYMENT AT APMC CASH COUNTER (Admin / Supervisor)
  const handleDisbursePayment = (paymentId: number) => {
    const voucherRef = `APMC/CASH/2026/${Math.floor(100000 + Math.random() * 900000)}`;
    setPayments(prev =>
      prev.map(p => {
        if (p.paymentId === paymentId) {
          pushNotification(
            p.farmerId,
            `Mandi Cash Counter Settled: ₹${p.netAmount.toLocaleString('en-IN')}`,
            `समिती रोख काऊंटर पेमेंट: रु. ${p.netAmount.toLocaleString('en-IN')}`,
            `Payment for purchase ${p.purchaseCode} settled at APMC Cash Counter. Voucher: ${voucherRef}.`,
            `खरेदी पावती ${p.purchaseCode} ची रक्कम बाजार समिती रोख काऊंटरवर अदा करण्यात आली आहे. पावती: ${voucherRef}.`,
            "PAYMENT"
          );
          return {
            ...p,
            paymentStatus: "PAID",
            paymentDate: new Date().toISOString().replace('T', ' ').substring(0, 16),
            disbursementReference: voucherRef
          };
        }
        return p;
      })
    );

    const targetPayment = payments.find(p => p.paymentId === paymentId);
    if (targetPayment) {
      dispatchKisanAlert({
        recipientMobile: "9822000004",
        farmerName: targetPayment.farmerName,
        senderId: "MH-GOVMND",
        eventType: "PAYMENT_CREDITED",
        channel: "WHATSAPP",
        titleMr: `✅ रोख काऊंटर रक्कम ₹${targetPayment.netAmount.toLocaleString('en-IN')} अदा`,
        titleEn: `✅ Mandi Cash Settlement: ₹${targetPayment.netAmount.toLocaleString('en-IN')}`,
        bodyMr: `प्रिय ${targetPayment.farmerName}, खरेदी पावती ${targetPayment.purchaseCode} ची रु. ${targetPayment.netAmount.toLocaleString('en-IN')} ची रक्कम बाजार समिती रोख काऊंटरवर अदा करण्यात आली आहे.\n\nपावती संदर्भ: ${voucherRef}.\n- कृषी उत्पन्न बाजार समिती, महाराष्ट्र शासन`,
        bodyEn: `Dear ${targetPayment.farmerName}, payment of ₹${targetPayment.netAmount.toLocaleString('en-IN')} for ${targetPayment.purchaseCode} has been settled at the APMC Mandi Cash Counter.\n\nVoucher Ref: ${voucherRef}.\n- Directorate of Agricultural Marketing, Maharashtra`,
        metadata: {
          purchaseCode: targetPayment.purchaseCode,
          amount: targetPayment.netAmount,
          utr: voucherRef
        }
      });
    }

    logAudit("PAYMENT_DISBURSED_CASH", "PAYMENT", `PAY-${paymentId}`, `Settled at Mandi Cash Counter, voucher: ${voucherRef}`);
  };

  // 14. LODGE COMPLAINT (Farmer)
  const handleCreateComplaint = (compData: Partial<Complaint>) => {
    const nextId = complaints.length + 1;
    const code = `CMP-2026-${String(nextId).padStart(4, '0')}`;
    const newComp: Complaint = {
      complaintId: nextId,
      complaintCode: code,
      farmerId: compData.farmerId || (currentUser ? currentUser.userId : 1),
      farmerName: compData.farmerName || (currentUser ? currentUser.fullName : "Farmer"),
      category: compData.category || "WRONG_WEIGHMENT",
      subject: compData.subject || "Issue",
      description: compData.description || "",
      status: "OPEN",
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setComplaints(prev => [newComp, ...prev]);
    logAudit("COMPLAINT_LODGED", "COMPLAINT", code, compData.subject || "");
  };

  // 15. RESOLVE COMPLAINT (Supervisor / Admin)
  const handleResolveComplaint = (complaintId: number, resolution: string) => {
    setComplaints(prev =>
      prev.map(c => {
        if (c.complaintId === complaintId) {
          pushNotification(
            c.farmerId,
            `Complaint Resolved: ${c.complaintCode}`,
            `तक्रार निवारण: ${c.complaintCode}`,
            `Your grievance has been resolved: ${resolution}`,
            `तुमच्या तक्रारीवर समितीने निर्णय दिला आहे: ${resolution}`,
            "COMPLAINT"
          );
          return {
            ...c,
            status: "RESOLVED",
            officialResponse: resolution,
            resolvedAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
          };
        }
        return c;
      })
    );
    logAudit("COMPLAINT_RESOLVED", "COMPLAINT", `CMP-${complaintId}`, resolution);
  };

  // 16. UPDATE MARKET PRICE (Admin)
  const handleUpdatePrice = (priceId: number, modal: number, min: number, max: number) => {
    setPrices(prev =>
      prev.map(p => {
        if (p.priceId === priceId) {
          return {
            ...p,
            modalPrice: modal,
            minPrice: min,
            maxPrice: max,
            trend: modal > p.modalPrice ? "up" : modal < p.modalPrice ? "down" : "stable"
          };
        }
        return p;
      })
    );
    logAudit("MARKET_PRICE_UPDATED", "MARKET_PRICE", `PRICE-${priceId}`, `New modal: ₹${modal}/Qt`);
  };

  // 17. ADD GRAIN (Admin)
  const handleAddGrain = (grainData: Partial<GrainType>) => {
    const nextId = grains.length + 1;
    const newGrain: GrainType = {
      grainId: nextId,
      grainCode: `GRN-${grainData.grainName?.substring(0, 3).toUpperCase()}`,
      grainName: grainData.grainName || "Commodity",
      grainNameMr: grainData.grainNameMr || "शेतमाल",
      category: grainData.category || "Cereal",
      standardUnit: "QUINTAL",
      faqMoistureLimitPct: grainData.faqMoistureLimitPct || 12.0,
      faqDamagedLimitPct: grainData.faqDamagedLimitPct || 3.0,
      faqForeignMatterLimitPct: grainData.faqForeignMatterLimitPct || 2.0
    };
    setGrains(prev => [...prev, newGrain]);
    logAudit("GRAIN_CATALOG_EXPANDED", "MASTER_DATA", newGrain.grainCode, `Added ${newGrain.grainName}`);
  };

  // Mark notification read
  const handleMarkNotificationRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col font-sans antialiased text-slate-100 relative selection:bg-amber-400 selection:text-emerald-950">
      {/* If not logged in or user explicitly views Landing Page: Show full Landing Page */}
      {(!currentUser || isViewingLanding) ? (
        <>
          {currentUser && (
            <div className="bg-emerald-950/95 backdrop-blur-md text-white px-4 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2 border-b border-amber-500/80 sticky top-0 z-50 shadow-lg">
              <div className="flex items-center gap-2">
                <span className="font-bold text-amber-300">👤 {currentLang === 'mr' ? 'लॉगिन स्थिती:' : 'Logged In As:'}</span>
                <span className="font-bold text-white">{currentLang === 'mr' && currentUser.fullNameMr ? currentUser.fullNameMr : currentUser.fullName}</span>
                <span className="bg-emerald-900/90 px-2 py-0.5 rounded text-[10px] text-emerald-200 border border-emerald-700 font-bold">{currentUser.role}</span>
                {currentUser.registrationNumber && (
                  <span className="font-mono bg-amber-400 text-emerald-950 font-black px-2 py-0.5 rounded text-[10px] shadow-xs">
                    {currentUser.registrationNumber}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsViewingLanding(false)}
                  className="bg-amber-400 hover:bg-amber-300 text-emerald-950 px-3.5 py-1.5 rounded-lg font-black cursor-pointer transition-all duration-200 shadow-sm"
                >
                  {currentLang === 'mr' ? 'आपल्या डॅशबोर्डवर जा →' : 'Go to My Dashboard →'}
                </button>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg font-bold cursor-pointer transition-all duration-200 shadow-sm"
                >
                  {currentLang === 'mr' ? 'बाहेर पडा' : 'Logout'}
                </button>
              </div>
            </div>
          )}

          <LandingPage
            currentLang={currentLang}
            onLanguageChange={handleLanguageChange}
            prices={prices}
            grains={grains}
            onOpenLogin={() => { setAuthInitialTab('login'); setIsAuthModalOpen(true); }}
            onOpenRegisterFarmer={() => { setAuthInitialTab('register_farmer'); setIsAuthModalOpen(true); }}
            onOpenRegisterAdmin={() => { setAuthInitialTab('register_admin'); setIsAuthModalOpen(true); }}
            onOpenKisanAlerts={() => setIsKisanAlertsModalOpen(true)}
          />
        </>
      ) : (
        <div className="min-h-screen bg-slate-100 flex flex-col font-sans antialiased text-gray-900 relative">
          {/* Subtle live background for logged-in dashboard view */}
          <LiveBackground variant="light" particleCount={25} />

          {/* 1. Government Header & Profile Nav */}
          <Header
            currentUser={currentUser}
            currentLang={currentLang}
            onLanguageChange={handleLanguageChange}
            notifications={notifications}
            onMarkNotificationRead={handleMarkNotificationRead}
            onLogout={handleLogout}
            onGoHome={() => setIsViewingLanding(true)}
            onOpenAuthModal={() => { setAuthInitialTab('login'); setIsAuthModalOpen(true); }}
            onOpenKisanAlerts={() => setIsKisanAlertsModalOpen(true)}
            kisanAlertsCount={kisanAlerts.length}
          />

          {/* 2. Main Workspace Container */}
          <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 relative z-10 transition-all duration-300">

        {currentUser && currentUser.role === 'ROLE_FARMER' && (
          <FarmerModule
            currentUser={currentUser}
            currentLang={currentLang}
            markets={markets}
            grains={grains}
            prices={prices}
            requests={requests}
            lots={lots}
            offers={offers}
            purchases={purchases}
            payments={payments}
            complaints={complaints}
            onCreateRequest={handleCreateRequest}
            onRespondOffer={handleRespondOffer}
            onCreateComplaint={handleCreateComplaint}
            onOpenReceipt={p => setReceiptModalPurchase(p)}
            onOpenQrTrace={l => setQrModalLot(l)}
          />
        )}

        {currentUser && currentUser.role === 'ROLE_STAFF' && (
          <StaffModule
            currentUser={currentUser}
            currentLang={currentLang}
            markets={markets}
            grains={grains}
            requests={requests}
            tokens={tokens}
            lots={lots}
            weighments={weighments}
            qualities={qualities}
            photos={photos}
            onVerifyArrivalAndCreateToken={handleVerifyArrivalAndCreateToken}
            onDirectGateEntry={handleDirectGateEntry}
            onCreateLot={handleCreateLot}
            onRecordWeighment={handleRecordWeighment}
            onRequestWeighmentCorrection={handleRequestWeighmentCorrection}
            onOpenPhotoModal={l => setCameraModalLot(l)}
            onRecordQuality={handleRecordQuality}
            onOpenQrTrace={l => setQrModalLot(l)}
          />
        )}

        {currentUser && currentUser.role === 'ROLE_SUPERVISOR' && (
          <SupervisorModule
            currentUser={currentUser}
            currentLang={currentLang}
            grains={grains}
            prices={prices}
            requests={requests}
            lots={lots}
            weighments={weighments}
            qualities={qualities}
            photos={photos}
            offers={offers}
            complaints={complaints}
            onApproveRequest={handleApproveRequest}
            onRejectRequest={handleRejectRequest}
            onApproveCorrection={handleApproveCorrection}
            onCreatePurchaseOffer={handleCreatePurchaseOffer}
            onResolveComplaint={handleResolveComplaint}
            onOpenPhotoModal={l => setCameraModalLot(l)}
            onOpenQrTrace={l => setQrModalLot(l)}
          />
        )}

        {currentUser && currentUser.role === 'ROLE_ADMIN' && (
          <AdminModule
            currentUser={currentUser}
            currentLang={currentLang}
            users={users}
            markets={markets}
            grains={grains}
            prices={prices}
            requests={requests}
            lots={lots}
            purchases={purchases}
            payments={payments}
            complaints={complaints}
            auditLogs={auditLogs}
            onUpdatePrice={handleUpdatePrice}
            onDisbursePayment={handleDisbursePayment}
            onAddGrain={handleAddGrain}
            onCreateOfficial={handleCreateOfficial}
            onDeleteOfficial={handleDeleteOfficial}
          />
        )}
      </main>
        </div>
      )}

      {/* Global Modals */}
      {/* 1. QR Lot Traceability Modal */}
      {qrModalLot && (
        <QrLotTrackerModal
          lot={qrModalLot}
          weighment={weighments.find(w => w.lotId === qrModalLot.lotId)}
          quality={qualities.find(q => q.lotId === qrModalLot.lotId)}
          purchase={purchases.find(p => p.lotId === qrModalLot.lotId)}
          payment={payments.find(p => p.purchaseId === purchases.find(pur => pur.lotId === qrModalLot.lotId)?.purchaseId)}
          currentLang={currentLang}
          onClose={() => setQrModalLot(null)}
        />
      )}

      {/* 2. Official Digital Receipt Modal */}
      {receiptModalPurchase && (
        <DigitalReceiptModal
          purchase={receiptModalPurchase}
          payment={payments.find(p => p.purchaseId === receiptModalPurchase.purchaseId)}
          lot={lots.find(l => l.lotId === receiptModalPurchase.lotId)}
          weighment={weighments.find(w => w.lotId === receiptModalPurchase.lotId)}
          quality={qualities.find(q => q.lotId === receiptModalPurchase.lotId)}
          currentLang={currentLang}
          onClose={() => setReceiptModalPurchase(null)}
        />
      )}

      {/* 3. Live Grain Evidence Camera Stream Modal */}
      {cameraModalLot && (
        <GrainCameraModal
          lotNumber={cameraModalLot.lotNumber}
          currentLang={currentLang}
          onSavePhoto={handleSavePhoto}
          onClose={() => setCameraModalLot(null)}
        />
      )}

      {/* 4. Login & Registration Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        initialTab={authInitialTab}
        currentLang={currentLang}
        users={users}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        onRegisterUser={handleRegisterUser}
      />

      {/* 5. Real-Time Kisan SMS & WhatsApp Alerts Modal */}
      {isKisanAlertsModalOpen && (
        <KisanAlertsModal
          alerts={kisanAlerts}
          currentLang={currentLang}
          recipientMobile={currentUser?.mobileNumber || "9822000004"}
          farmerName={currentUser?.fullName || "Ramesh Baban Patil"}
          onClose={() => setIsKisanAlertsModalOpen(false)}
        />
      )}

      {/* Floating Quick Kisan Alerts Launcher (Always available on screen) */}
      <button
        onClick={() => setIsKisanAlertsModalOpen(true)}
        className="fixed bottom-5 right-5 z-40 bg-gradient-to-r from-emerald-700 to-emerald-900 hover:from-emerald-600 hover:to-emerald-800 text-white p-3 sm:px-4 sm:py-3 rounded-full shadow-2xl flex items-center gap-2.5 border-2 border-amber-400 cursor-pointer animate-float-slow transition-all duration-300 hover:scale-105 active:scale-95 group"
        title={currentLang === 'mr' ? "थेट शेतकरी एसएमएस व व्हॉट्सॲप सूचना पाहा" : "Live Kisan SMS & WhatsApp Feed"}
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-400"></span>
        </span>
        <span className="text-xl">📱</span>
        <span className="hidden sm:inline font-bold text-xs text-amber-300 group-hover:text-white transition-colors">
          {currentLang === 'mr' ? "किसान संदेश फीड" : "Kisan Live Feed"}
        </span>
        <span className="bg-amber-400 text-emerald-950 text-[10px] font-black px-2 py-0.5 rounded-full shadow-xs">
          {kisanAlerts.length}
        </span>
      </button>

      {/* Footer with Government Compliance Notices */}
      <footer className="bg-emerald-950 text-white border-t-2 border-amber-500 py-6 px-4 mt-auto text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="font-bold text-amber-300">
              {t(currentLang, 'appTitle')}
            </p>
            <p className="text-emerald-300 text-[11px] mt-0.5">
              {t(currentLang, 'tagline')}
            </p>
          </div>
          <div className="text-[10px] text-emerald-400 text-center md:text-right max-w-md">
            {t(currentLang, 'statutoryNotice')}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
