import React, { useState, useEffect } from 'react';
import {
  User, SaleRequest, Lot, Weighment, QualityCheck, GrainPhoto,
  PurchaseOffer, Complaint, Language, GrainType, MarketPrice
} from '../types';
import { t } from '../translations/i18n';
import {
  FileCheck, Clock, Check, X, AlertTriangle, IndianRupee,
  Calendar, Eye, ShieldAlert, MessageSquare, ArrowRight, CheckCircle,
  ZoomIn, ZoomOut, Maximize2, Camera, ShieldCheck, Tag, Info, UserCheck,
  QrCode, Filter, PlusCircle
} from 'lucide-react';

interface SupervisorModuleProps {
  currentUser: User;
  currentLang: Language;
  grains?: GrainType[];
  prices?: MarketPrice[];
  requests: SaleRequest[];
  lots: Lot[];
  weighments: Weighment[];
  qualities: QualityCheck[];
  photos: GrainPhoto[];
  offers: PurchaseOffer[];
  complaints: Complaint[];
  onApproveRequest: (reqId: number, slotData: {
    scheduledDate: string;
    timeSlot: string;
    collectionGate: string;
  }) => void;
  onRejectRequest: (reqId: number, reason: string) => void;
  onApproveCorrection: (weighmentId: number, approved: boolean, remarks: string) => void;
  onCreatePurchaseOffer: (lotId: number, rate: number, offerType: PurchaseOffer['offerType']) => void;
  onResolveComplaint: (complaintId: number, resolution: string) => void;
  onOpenPhotoModal: (lot: Lot) => void;
  onOpenQrTrace: (lot: Lot) => void;
}

export const SupervisorModule: React.FC<SupervisorModuleProps> = ({
  currentUser,
  currentLang,
  grains = [],
  prices = [],
  requests,
  lots,
  weighments,
  qualities,
  photos,
  offers,
  complaints,
  onApproveRequest,
  onRejectRequest,
  onApproveCorrection,
  onCreatePurchaseOffer,
  onResolveComplaint,
  onOpenPhotoModal,
  onOpenQrTrace
}) => {
  const [activeTab, setActiveTab] = useState<'requests' | 'corrections' | 'qualityReview' | 'offers' | 'complaints'>('requests');

  // Request review modal state
  const [selectedReqForApproval, setSelectedReqForApproval] = useState<SaleRequest | null>(null);
  const [scheduleDate, setScheduleDate] = useState('2026-10-02');
  const [timeSlot, setTimeSlot] = useState('09:00 AM - 11:00 AM');
  const [gate, setGate] = useState('Gate No. 2 (Heavy Weighbridge)');

  const [selectedReqForRejection, setSelectedReqForRejection] = useState<SaleRequest | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  // Purchase offer creation state
  const [selectedLotForOffer, setSelectedLotForOffer] = useState<number>(() => lots[0]?.lotId || 1);
  const [offeredRate, setOfferedRate] = useState<string>('4880');
  const [offerType, setOfferType] = useState<PurchaseOffer['offerType']>('FIXED_COMMITTEE_PRICE');
  const [offerSuccess, setOfferSuccess] = useState<string | null>(null);
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offerFilter, setOfferFilter] = useState<'ALL' | 'READY' | 'DISPATCHED'>('ALL');

  // Dedicated Grain Photo Evidence Inspector Modal state
  const [inspectedPhotoLot, setInspectedPhotoLot] = useState<Lot | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  // Complaint resolution state
  const [resolvingComplaint, setResolvingComplaint] = useState<Complaint | null>(null);
  const [officialResolution, setOfficialResolution] = useState('');

  const pendingRequests = requests.filter(r => r.status === 'PENDING');
  const correctionPendingWeighments = weighments.filter(w => w.correctionPending);

  // Helper to get modal market price for a lot
  const getLotModalPrice = (lot: Lot): number => {
    const priceObj = prices.find(p => p.grainId === lot.grainId);
    return priceObj ? priceObj.modalPrice : 4880;
  };

  // Helper to get certified net weight for a lot
  const getLotNetWeight = (lotId: number): number => {
    const weigh = weighments.find(w => w.lotId === lotId);
    if (weigh) return weigh.netActualWeight;
    const lot = lots.find(l => l.lotId === lotId);
    const req = requests.find(r => r.requestId === lot?.requestId);
    return req?.approxQuantity || 30.0;
  };

  // When selected lot changes in offer form, update offered rate with daily APMC modal price
  useEffect(() => {
    const lot = lots.find(l => l.lotId === selectedLotForOffer);
    if (lot) {
      const modalPrice = getLotModalPrice(lot);
      setOfferedRate(modalPrice.toString());
    }
  }, [selectedLotForOffer, lots, prices]);

  const handleApprovalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReqForApproval) return;
    onApproveRequest(selectedReqForApproval.requestId, {
      scheduledDate: scheduleDate,
      timeSlot,
      collectionGate: gate
    });
    setSelectedReqForApproval(null);
  };

  const handleRejectionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReqForRejection || !rejectionReason.trim()) return;
    onRejectRequest(selectedReqForRejection.requestId, rejectionReason);
    setSelectedReqForRejection(null);
    setRejectionReason('');
  };

  const handleOfferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLotForOffer || !lots.some(l => l.lotId === selectedLotForOffer)) {
      return;
    }
    const rate = parseFloat(offeredRate) || 0;
    onCreatePurchaseOffer(selectedLotForOffer, rate, offerType);
    setOfferSuccess(
      currentLang === 'mr'
        ? "खरेदी दर प्रस्ताव यशस्वीरीत्या तयार करून शेतकऱ्याकडे मंजुरीसाठी पाठवला!"
        : "Purchase offer sanctioned and dispatched to farmer for acceptance!"
    );
    setShowOfferModal(false);
    setTimeout(() => setOfferSuccess(null), 3500);
  };

  const handleResolveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resolvingComplaint || !officialResolution.trim()) return;
    onResolveComplaint(resolvingComplaint.complaintId, officialResolution);
    setResolvingComplaint(null);
    setOfficialResolution('');
  };

  // Open sanction offer modal for a specific lot
  const openSanctionOfferForLot = (lot: Lot) => {
    setSelectedLotForOffer(lot.lotId);
    const modalPrice = getLotModalPrice(lot);
    setOfferedRate(modalPrice.toString());
    setShowOfferModal(true);
  };

  // Filter lots for offer tab
  const lotsWithOffers = lots.filter(l => offers.some(o => o.lotId === l.lotId));
  const lotsReadyForOffers = lots.filter(l => !offers.some(o => o.lotId === l.lotId));

  const filteredLotsForOffers = lots.filter(l => {
    const hasOffer = offers.some(o => o.lotId === l.lotId);
    if (offerFilter === 'READY') return !hasOffer;
    if (offerFilter === 'DISPATCHED') return hasOffer;
    return true; // ALL
  });

  const activeLotForOfferObj = lots.find(l => l.lotId === selectedLotForOffer);
  const activeLotWeight = getLotNetWeight(selectedLotForOffer);
  const activeLotRateNum = parseFloat(offeredRate) || 0;
  const activeLotTotalAmount = (activeLotWeight * activeLotRateNum).toFixed(2);
  const activeLotPriceObj = activeLotForOfferObj ? prices.find(p => p.grainId === activeLotForOfferObj.grainId) : null;

  return (
    <div className="space-y-6">
      {/* Navigation tabs */}
      <div className="flex overflow-x-auto border-b border-gray-200 bg-white rounded-xl shadow-xs p-1 gap-1">
        {[
          { id: 'requests', labelEn: 'Sale Requests Review', labelMr: 'विक्री विनंत्या मंजुरी', count: pendingRequests.length, icon: <FileCheck className="w-4 h-4" /> },
          { id: 'corrections', labelEn: 'Weighment Corrections', labelMr: 'वजन दुरुस्ती मंजुरी', count: correctionPendingWeighments.length, icon: <AlertTriangle className="w-4 h-4" /> },
          { id: 'qualityReview', labelEn: 'Operations & Quality Review', labelMr: 'गुणवत्ता व फोटो तपासणी', count: lots.length, icon: <Eye className="w-4 h-4" /> },
          { id: 'offers', labelEn: 'Sanction Purchase Offers', labelMr: 'खरेदी दर प्रस्ताव', count: lotsReadyForOffers.length, icon: <IndianRupee className="w-4 h-4" /> },
          { id: 'complaints', labelEn: 'Grievance Redressal', labelMr: 'तक्रार निवारण', count: complaints.filter(c => c.status !== 'RESOLVED').length, icon: <MessageSquare className="w-4 h-4" /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-amber-700 text-white shadow-xs'
                : 'text-gray-600 hover:text-amber-950 hover:bg-amber-50'
            }`}
          >
            {tab.icon}
            <span>{currentLang === 'mr' ? tab.labelMr : tab.labelEn}</span>
            {tab.count !== undefined && (
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                activeTab === tab.id ? 'bg-amber-300 text-amber-950' : 'bg-gray-200 text-gray-700'
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* TAB 1: SALE REQUESTS REVIEW & ARRIVAL SCHEDULING */}
      {activeTab === 'requests' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="border-b pb-3">
            <h3 className="text-base font-bold text-gray-900">
              {currentLang === 'mr' ? "शेतकरी धान्य विक्री विनंत्या पडताळणी" : "Farmer Sale Request Review & Slot Allocation"}
            </h3>
            <p className="text-xs text-gray-500">
              {currentLang === 'mr' 
                ? "विनंती मंजूर करताना शेतमालासाठी आगमन तारीख, वेळ स्लॉट आणि वजन काटा गेट निश्चित करा." 
                : "Approve or reject incoming requests. Approvals require assigning an arrival date and gate."}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-600 font-bold border-y border-gray-200">
                <tr>
                  <th className="py-3 px-3">Req Code</th>
                  <th className="py-3 px-3">{t(currentLang, 'farmerName')}</th>
                  <th className="py-3 px-3">{t(currentLang, 'grain')}</th>
                  <th className="py-3 px-3 text-right">{t(currentLang, 'quantity')}</th>
                  <th className="py-3 px-3">{t(currentLang, 'expectedPrice')}</th>
                  <th className="py-3 px-3">{t(currentLang, 'status')}</th>
                  <th className="py-3 px-3 text-center">{t(currentLang, 'action')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {requests.map(r => (
                  <tr key={r.requestId} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-3 font-mono font-bold text-amber-900">{r.requestCode}</td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-gray-900">{r.farmerName}</div>
                      <div className="text-[10px] text-gray-400">{r.farmerMobile} • {r.villageLocation}</div>
                    </td>
                    <td className="py-3 px-3 font-medium">
                      {currentLang === 'mr' ? r.grainNameMr : r.grainName}
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-bold">{r.approxQuantity} Qt</td>
                    <td className="py-3 px-3 font-mono text-gray-700">₹{r.expectedPricePerUnit || "—"}/Qt</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        r.status === 'ARRIVED' ? 'bg-purple-100 text-purple-800' :
                        r.status === 'SCHEDULED' || r.status === 'APPROVED' ? 'bg-blue-100 text-blue-800' :
                        r.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                        'bg-amber-100 text-amber-800'
                      }`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center">
                      {r.status === 'PENDING' ? (
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => setSelectedReqForApproval(r)}
                            className="bg-emerald-700 hover:bg-emerald-800 text-white px-2.5 py-1 rounded text-xs font-bold transition-colors cursor-pointer"
                          >
                            {t(currentLang, 'btnApprove')}
                          </button>
                          <button
                            onClick={() => setSelectedReqForRejection(r)}
                            className="bg-red-600 hover:bg-red-700 text-white px-2.5 py-1 rounded text-xs font-bold transition-colors cursor-pointer"
                          >
                            {t(currentLang, 'btnReject')}
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-gray-400">Processed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Approval Modal with Scheduling Details */}
          {selectedReqForApproval && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-5 space-y-4">
                <h4 className="font-bold text-gray-900 text-sm border-b pb-2 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-700" />
                  <span>{currentLang === 'mr' ? "विक्री विनंती मंजुरी व वेळ स्लॉट निश्चिती" : "Approve Request & Schedule Mandi Arrival"}</span>
                </h4>
                <div className="text-xs space-y-1 bg-emerald-50/60 p-3 rounded-lg border border-emerald-100">
                  <div><strong>Farmer:</strong> {selectedReqForApproval.farmerName}</div>
                  <div><strong>Commodity:</strong> {selectedReqForApproval.grainName} ({selectedReqForApproval.approxQuantity} Qt)</div>
                  <div><strong>Code:</strong> {selectedReqForApproval.requestCode}</div>
                </div>

                <form onSubmit={handleApprovalSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      {t(currentLang, 'scheduledDate')} *
                    </label>
                    <input
                      type="date"
                      value={scheduleDate}
                      onChange={e => setScheduleDate(e.target.value)}
                      required
                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      {t(currentLang, 'timeSlot')} *
                    </label>
                    <select
                      value={timeSlot}
                      onChange={e => setTimeSlot(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg p-2.5 bg-white focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                    >
                      <option value="08:00 AM - 10:00 AM">08:00 AM - 10:00 AM</option>
                      <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</option>
                      <option value="12:00 PM - 02:00 PM">12:00 PM - 02:00 PM</option>
                      <option value="02:00 PM - 04:00 PM">02:00 PM - 04:00 PM</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      {t(currentLang, 'assignedGate')} *
                    </label>
                    <select
                      value={gate}
                      onChange={e => setGate(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg p-2.5 bg-white focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                    >
                      <option value="Gate No. 1 (Light Vehicles / Mini Truck)">Gate No. 1 (Light Vehicles / Mini Truck)</option>
                      <option value="Gate No. 2 (Heavy Weighbridge)">Gate No. 2 (Heavy Weighbridge Platform)</option>
                      <option value="Gate No. 3 (Tractor-Trolley Bay)">Gate No. 3 (Tractor-Trolley Bay)</option>
                    </select>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedReqForApproval(null)}
                      className="px-3 py-2 border rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
                    >
                      {t(currentLang, 'btnCancel')}
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer"
                    >
                      {currentLang === 'mr' ? "मंजूर करा व स्लॉट द्या" : "Confirm Schedule & Approve"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Rejection Modal with Mandatory Reason */}
          {selectedReqForRejection && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-5 space-y-4">
                <h4 className="font-bold text-red-900 text-sm border-b pb-2">
                  {currentLang === 'mr' ? "विनंती नाकारण्याचे कारण नमूद करा" : "Reject Sale Request (Mandatory Justification)"}
                </h4>
                <p className="text-xs text-gray-600">
                  {currentLang === 'mr'
                    ? "शासकीय नियमानुसार विनंती नाकारताना कारण देणे बंधनकारक आहे."
                    : "APMC regulations require an official justification when rejecting a farmer request."}
                </p>

                <form onSubmit={handleRejectionSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      {t(currentLang, 'rejectionReason')} *
                    </label>
                    <textarea
                      rows={3}
                      value={rejectionReason}
                      onChange={e => setRejectionReason(e.target.value)}
                      required
                      placeholder="e.g. Daily yard intake capacity exceeded, please schedule for next week"
                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-red-500 focus:outline-hidden"
                    ></textarea>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedReqForRejection(null)}
                      className="px-3 py-2 border rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
                    >
                      {t(currentLang, 'btnCancel')}
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer"
                    >
                      {t(currentLang, 'btnReject')}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: WEIGHMENT CORRECTION APPROVALS */}
      {activeTab === 'corrections' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="border-b pb-3">
            <h3 className="text-base font-bold text-gray-900">
              {currentLang === 'mr' ? "वजन काटा दुरुस्ती मंजुरी (Audit Controlled)" : "Weighbridge Correction Approvals"}
            </h3>
            <p className="text-xs text-gray-500">
              {currentLang === 'mr' 
                ? "लिपिकाने सादर केलेल्या काटा वजन दुरुस्ती विनंत्यांची तपासणी करा. मंजुरीनंतर ऑडिट नोंद तयार होते." 
                : "Supervisory review for modifications to locked weighment values. Approvals create an immutable audit log."}
            </p>
          </div>

          {correctionPendingWeighments.length === 0 ? (
            <div className="p-8 text-center text-gray-400 text-xs">
              {currentLang === 'mr' ? "कोणतीही वजन दुरुस्ती विनंती प्रलंबित नाही" : "No pending weighment correction requests."}
            </div>
          ) : (
            <div className="space-y-4">
              {correctionPendingWeighments.map(w => {
                const relatedLot = lots.find(l => l.lotId === w.lotId);
                return (
                  <div key={w.weighmentId} className="border border-amber-300 bg-amber-50/40 rounded-xl p-4 space-y-3 text-xs">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-mono font-bold text-amber-900 text-sm">
                          {relatedLot?.lotNumber}
                        </span>
                        <div className="text-gray-600 mt-0.5">
                          Farmer: <strong>{relatedLot?.farmerName}</strong> • Operator: {w.operatorName}
                        </div>
                      </div>
                      <span className="bg-amber-200 text-amber-900 px-2 py-0.5 rounded font-bold text-[10px]">
                        Pending Review
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-white p-3 rounded-lg border border-amber-200">
                      <div>
                        <span className="text-gray-500 block text-[10px]">Current Locked Net:</span>
                        <span className="font-bold text-gray-800 text-sm">{w.netActualWeight} Qt</span>
                      </div>
                      <div>
                        <span className="text-amber-800 block text-[10px] font-bold">Proposed New Net:</span>
                        <span className="font-bold text-amber-900 text-sm">{w.correctionPending?.proposedWeight} Qt</span>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <span className="text-gray-500 block text-[10px]">Reason:</span>
                        <span className="text-gray-800 italic">"{w.correctionPending?.reason}"</span>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        onClick={() => onApproveCorrection(w.weighmentId, false, "Declined after manual scale log check")}
                        className="px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-800 font-bold rounded-lg transition-colors cursor-pointer"
                      >
                        {t(currentLang, 'btnReject')}
                      </button>
                      <button
                        onClick={() => onApproveCorrection(w.weighmentId, true, "Supervisor verified platform test weight")}
                        className="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg shadow-xs transition-colors cursor-pointer"
                      >
                        {currentLang === 'mr' ? "दुरुस्ती मंजूर करा" : "Approve Correction"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: QUALITY & OPERATIONS REVIEW */}
      {activeTab === 'qualityReview' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b pb-3">
            <div>
              <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <Eye className="w-5 h-5 text-amber-700" />
                <span>{currentLang === 'mr' ? "गुणवत्ता व यार्ड कामकाज पुनरावलोकन" : "Operations & Certified Quality Audit"}</span>
              </h3>
              <p className="text-xs text-gray-500">
                {currentLang === 'mr' 
                  ? "लॉटनिहाय वजन, धान्याचा प्रत्यक्ष पुरावा फोटो, आर्द्रता आणि निरीक्षकाचा ग्रेड शेरा तपासा." 
                  : "Supervise lot scale weights, photographic visual evidence, moisture parameters, and inspector notes."}
              </p>
            </div>
            <span className="text-xs bg-amber-50 text-amber-900 font-bold px-3 py-1 rounded-full border border-amber-200">
              Total Lots: {lots.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lots.map(l => {
              const w = weighments.find(item => item.lotId === l.lotId);
              const q = qualities.find(item => item.lotId === l.lotId);
              const p = photos.find(item => item.lotId === l.lotId);
              const hasOffer = offers.some(o => o.lotId === l.lotId);

              return (
                <div key={l.lotId} className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 space-y-3 text-xs shadow-2xs hover:shadow-xs transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-mono font-bold text-amber-900 text-sm">{l.lotNumber}</span>
                      <div className="font-semibold text-gray-800 mt-0.5">
                        {currentLang === 'mr' ? l.grainNameMr : l.grainName} — {l.farmerName}
                      </div>
                      <div className="text-[10px] text-gray-400">Token: {l.tokenNumber} • {l.village || "APMC Area"}</div>
                    </div>
                    <button
                      onClick={() => onOpenQrTrace(l)}
                      className="text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1 text-xs"
                      title="Inspect Traceability QR"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>Trace</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2 bg-white p-2.5 rounded-lg border border-gray-100">
                    <div>
                      <span className="text-gray-500 block text-[10px]">Net Actual Weight:</span>
                      <span className="font-bold text-gray-800 font-mono">{w ? `${w.netActualWeight} Qt` : "Pending Scale"}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 block text-[10px]">Grade & Result:</span>
                      <span className="font-bold text-emerald-800">{q ? `${q.assignedGrade} (${q.inspectionResult})` : "Pending Quality"}</span>
                    </div>
                  </div>

                  {q && (
                    <div className="text-[11px] text-gray-600 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100 space-y-1">
                      <div><strong>Inspector:</strong> {q.inspectorName}</div>
                      <div><strong>Luster / Visual:</strong> {q.visualAssessment}</div>
                      <div className="flex items-center gap-3 pt-0.5 text-gray-700">
                        <span>Moisture: <strong>{q.moisturePercentage}%</strong></span>
                        <span>Damaged: <strong>{q.damagedPercentage}%</strong></span>
                        <span>Foreign: <strong>{q.foreignMaterialPercentage}%</strong></span>
                      </div>
                    </div>
                  )}

                  {/* Photo Evidence Section with Direct Inspection Viewer */}
                  <div className="bg-white p-2.5 rounded-lg border border-gray-200 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {p ? (
                        <div
                          onClick={() => {
                            setInspectedPhotoLot(l);
                            setZoomLevel(1);
                          }}
                          className="w-12 h-12 rounded-lg overflow-hidden border border-amber-300 shrink-0 cursor-pointer relative group"
                          title="Click to zoom and inspect photo"
                        >
                          <img
                            src={p.imageUrl}
                            alt="Grain Evidence Sample"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                          />
                          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors flex items-center justify-center">
                            <Eye className="w-3.5 h-3.5 text-white drop-shadow" />
                          </div>
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-gray-100 border border-dashed border-gray-300 flex items-center justify-center text-gray-400 shrink-0">
                          <Camera className="w-4 h-4" />
                        </div>
                      )}

                      <div className="min-w-0">
                        <span className="text-[11px] font-bold text-gray-800 block truncate">
                          {p ? "Grain Photo Evidence" : "No Photo Evidence"}
                        </span>
                        <span className="text-[10px] text-gray-400 block truncate">
                          {p ? `${p.capturedVia} • ${p.createdAt}` : "Awaiting staff camera capture"}
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center gap-1.5">
                      {p ? (
                        <button
                          onClick={() => {
                            setInspectedPhotoLot(l);
                            setZoomLevel(1);
                          }}
                          className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer shadow-2xs"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{currentLang === 'mr' ? "फोटो तपासा" : "Inspect Photo"}</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => onOpenPhotoModal(l)}
                          className="px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded text-[11px] font-medium cursor-pointer"
                        >
                          + Upload
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Quick Shortcut to Sanction Offer */}
                  <div className="pt-1 flex justify-end">
                    {!hasOffer ? (
                      <button
                        onClick={() => openSanctionOfferForLot(l)}
                        className="bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <IndianRupee className="w-3.5 h-3.5" />
                        <span>{currentLang === 'mr' ? "खरेदी दर प्रस्ताव द्या →" : "Sanction Offer →"}</span>
                      </button>
                    ) : (
                      <span className="text-[11px] text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        ✓ Offer Sanctioned
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: SANCTION PURCHASE OFFERS */}
      {activeTab === 'offers' && (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b pb-4">
              <div>
                <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                  <IndianRupee className="w-5 h-5 text-amber-600" />
                  <span>{currentLang === 'mr' ? "खरेदी दर प्रस्ताव व्यवस्थापन व मंजुरी" : "Procurement Purchase Offer Sanction Desk"}</span>
                </h3>
                <p className="text-xs text-gray-500">
                  {currentLang === 'mr' 
                    ? "सर्व नवीन व तपासणी झालेल्या लॉट्ससाठी अधिकृत समिती दर, हमीभाव किंवा लिलाव दर निश्चित करून शेतकऱ्याला पाठवा." 
                    : "Review all lots, certify net weights, select procurement rate, and sanction purchase offers."}
                </p>
              </div>

              {/* Create Offer CTA */}
              <button
                onClick={() => {
                  if (lots.length > 0) {
                    const firstUnsanctioned = lots.find(l => !offers.some(o => o.lotId === l.lotId)) || lots[0];
                    openSanctionOfferForLot(firstUnsanctioned);
                  }
                }}
                className="bg-amber-700 hover:bg-amber-800 text-white px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{currentLang === 'mr' ? "+ नवीन दर प्रस्ताव द्या" : "+ Sanction New Offer"}</span>
              </button>
            </div>

            {offerSuccess && (
              <div className="bg-emerald-50 border border-emerald-300 text-emerald-950 text-xs p-3.5 rounded-lg flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0 text-emerald-700" />
                <span>{offerSuccess}</span>
              </div>
            )}

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[
                { id: 'ALL', labelEn: `All Mandi Lots (${lots.length})`, labelMr: `सर्व लॉट्स (${lots.length})` },
                { id: 'READY', labelEn: `Awaiting Purchase Offer (${lotsReadyForOffers.length})`, labelMr: `प्रस्ताव प्रलंबित (${lotsReadyForOffers.length})` },
                { id: 'DISPATCHED', labelEn: `Offers Dispatched (${lotsWithOffers.length})`, labelMr: `पाठवलेले प्रस्ताव (${lotsWithOffers.length})` }
              ].map(chip => (
                <button
                  key={chip.id}
                  onClick={() => setOfferFilter(chip.id as any)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    offerFilter === chip.id
                      ? 'bg-amber-700 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {currentLang === 'mr' ? chip.labelMr : chip.labelEn}
                </button>
              ))}
            </div>

            {/* Table of Lots for Purchase Offers */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-gray-50 text-gray-600 font-bold border-y border-gray-200">
                  <tr>
                    <th className="py-3 px-3">Lot Identifier</th>
                    <th className="py-3 px-3">{t(currentLang, 'farmerName')}</th>
                    <th className="py-3 px-3">{t(currentLang, 'grain')}</th>
                    <th className="py-3 px-3 text-right">Net Actual</th>
                    <th className="py-3 px-3">Quality Grade</th>
                    <th className="py-3 px-3 text-right">Modal Rate</th>
                    <th className="py-3 px-3">Offer Status</th>
                    <th className="py-3 px-3 text-center">{t(currentLang, 'action')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredLotsForOffers.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-gray-400">
                        {currentLang === 'mr' ? "कोणतेही लॉट उपलब्ध नाहीत." : "No lots matching filter."}
                      </td>
                    </tr>
                  ) : (
                    filteredLotsForOffers.map(l => {
                      const weigh = weighments.find(w => w.lotId === l.lotId);
                      const quality = qualities.find(q => q.lotId === l.lotId);
                      const existingOffer = offers.find(o => o.lotId === l.lotId);
                      const modalPrice = getLotModalPrice(l);
                      const netWeight = getLotNetWeight(l.lotId);

                      return (
                        <tr key={l.lotId} className="hover:bg-gray-50 transition-colors">
                          <td className="py-3 px-3">
                            <span className="font-mono font-bold text-amber-950 block">{l.lotNumber}</span>
                            <span className="text-[10px] text-gray-400 font-mono">Token: {l.tokenNumber}</span>
                          </td>
                          <td className="py-3 px-3">
                            <div className="font-semibold text-gray-900">{l.farmerName}</div>
                            <div className="text-[10px] text-gray-400">{l.farmerMobile}</div>
                          </td>
                          <td className="py-3 px-3 font-medium">
                            {currentLang === 'mr' ? l.grainNameMr : l.grainName}
                          </td>
                          <td className="py-3 px-3 text-right font-mono font-bold text-gray-900">
                            {weigh ? `${weigh.netActualWeight} Qt` : `${netWeight} Qt*`}
                          </td>
                          <td className="py-3 px-3">
                            {quality ? (
                              <span className="font-bold text-emerald-800">
                                {quality.assignedGrade} ({quality.inspectionResult})
                              </span>
                            ) : (
                              <span className="text-gray-400 italic">Pending Inspection</span>
                            )}
                          </td>
                          <td className="py-3 px-3 text-right font-mono text-gray-700">
                            ₹{modalPrice}/Qt
                          </td>
                          <td className="py-3 px-3">
                            {existingOffer ? (
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                existingOffer.status === 'ACCEPTED_BY_FARMER' ? 'bg-emerald-100 text-emerald-800' :
                                existingOffer.status === 'REJECTED_BY_FARMER' ? 'bg-red-100 text-red-800' :
                                'bg-amber-100 text-amber-800'
                              }`}>
                                ₹{existingOffer.offeredRatePerUnit}/Qt ({existingOffer.status.replace(/_/g, ' ')})
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">
                                Ready for Offer
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-3 text-center">
                            {!existingOffer ? (
                              <button
                                onClick={() => openSanctionOfferForLot(l)}
                                className="bg-amber-700 hover:bg-amber-800 text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer shadow-2xs"
                              >
                                <IndianRupee className="w-3.5 h-3.5" />
                                <span>{currentLang === 'mr' ? "दर प्रस्ताव द्या" : "Sanction Offer"}</span>
                              </button>
                            ) : (
                              <button
                                onClick={() => openSanctionOfferForLot(l)}
                                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-2.5 py-1 rounded text-xs font-medium cursor-pointer"
                              >
                                Revise Rate
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Active Sanctioned Offers History */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-3">
            <h4 className="text-sm font-bold text-gray-900 border-b pb-2 flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-emerald-700" />
              <span>{currentLang === 'mr' ? "जारी केलेले खरेदी दर प्रस्ताव व शेतकरी प्रतिसाद" : "Active Sanctioned Purchase Offers Register"}</span>
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-gray-50 text-gray-600 font-bold border-y border-gray-200">
                  <tr>
                    <th className="py-2.5 px-3">Offer Code</th>
                    <th className="py-2.5 px-3">Lot ID</th>
                    <th className="py-2.5 px-3">Mechanism</th>
                    <th className="py-2.5 px-3 text-right">Offered Rate</th>
                    <th className="py-2.5 px-3 text-right font-extrabold text-emerald-950">Total Amount</th>
                    <th className="py-2.5 px-3">Farmer Status</th>
                    <th className="py-2.5 px-3">Dispatched Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {offers.map(o => {
                    const relatedLot = lots.find(l => l.lotId === o.lotId);

                    return (
                      <tr key={o.offerId} className="hover:bg-gray-50">
                        <td className="py-2.5 px-3 font-mono font-bold text-blue-900">{o.offerCode}</td>
                        <td className="py-2.5 px-3 font-mono text-amber-900">{relatedLot?.lotNumber}</td>
                        <td className="py-2.5 px-3 text-gray-700 text-[11px]">{o.offerType.replace(/_/g, ' ')}</td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold text-gray-900">₹{o.offeredRatePerUnit}/Qt</td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold text-emerald-900">₹{o.totalOfferAmount.toLocaleString('en-IN')}</td>
                        <td className="py-2.5 px-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            o.status === 'ACCEPTED_BY_FARMER' ? 'bg-emerald-100 text-emerald-800' :
                            o.status === 'REJECTED_BY_FARMER' ? 'bg-red-100 text-red-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                            {o.status.replace(/_/g, ' ')}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-gray-400 text-[10px]">{o.createdAt}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SANCTION PURCHASE OFFER MODAL */}
      {showOfferModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 space-y-4 max-h-[92vh] overflow-y-auto border border-amber-300">
            <div className="flex justify-between items-center border-b pb-2">
              <h4 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                <IndianRupee className="w-5 h-5 text-amber-600" />
                <span>{currentLang === 'mr' ? "नवीन खरेदी दर प्रस्ताव निश्चित करा" : "Sanction Procurement Purchase Offer"}</span>
              </h4>
              <button
                onClick={() => setShowOfferModal(false)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-gray-500">
              {currentLang === 'mr' 
                ? "तपासणी झालेल्या लॉटसाठी अधिकृत समिती दर किंवा लिलाव दर निश्चित करून प्रस्ताव जारी करा." 
                : "Select certified lot, verify net weight & market price, then issue binding offer to farmer."}
            </p>

            <form onSubmit={handleOfferSubmit} className="space-y-4 text-xs">
              {/* Lot Selector */}
              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {currentLang === 'mr' ? "लॉट निवडा (Select Lot ID)" : "Select Certified Lot"} *
                </label>
                <select
                  value={selectedLotForOffer}
                  onChange={e => setSelectedLotForOffer(Number(e.target.value))}
                  disabled={lots.length === 0}
                  className="w-full border border-gray-300 rounded-lg p-2.5 bg-white font-mono font-bold text-gray-900 focus:ring-2 focus:ring-amber-500 focus:outline-hidden disabled:bg-gray-100 disabled:text-gray-400"
                >
                  {lots.length === 0 ? (
                    <option value="">{currentLang === 'mr' ? "कोणताही लॉट उपलब्ध नाही" : "No lots available"}</option>
                  ) : (
                    lots.map(l => {
                      const hasO = offers.some(o => o.lotId === l.lotId);
                      return (
                        <option key={l.lotId} value={l.lotId}>
                          {l.lotNumber} — {l.grainName} ({l.farmerName}) {hasO ? "[✓ Offer Already Made]" : "[✨ Ready for Offer]"}
                        </option>
                      );
                    })
                  )}
                </select>
              </div>

              {/* Active Lot Overview Card */}
              {activeLotForOfferObj && (
                <div className="bg-amber-50/60 p-3 rounded-xl border border-amber-200 text-xs space-y-1.5">
                  <div className="flex justify-between font-bold text-amber-950">
                    <span>{activeLotForOfferObj.farmerName}</span>
                    <span className="font-mono text-gray-700">{activeLotForOfferObj.grainName}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1 border-t border-amber-200/70 text-[11px] text-gray-700">
                    <div>
                      <span>Certified Net Weight:</span>
                      <strong className="font-mono text-gray-900 block">{activeLotWeight} Qt</strong>
                    </div>
                    <div>
                      <span>Daily APMC Modal Price:</span>
                      <strong className="font-mono text-amber-900 block">
                        ₹{activeLotPriceObj ? activeLotPriceObj.modalPrice : 4880}/Qt
                      </strong>
                    </div>
                  </div>

                  {activeLotPriceObj && (
                    <div className="text-[10px] text-gray-500 pt-0.5">
                      Today's Mandi Price Band: Min ₹{activeLotPriceObj.minPrice} | Modal ₹{activeLotPriceObj.modalPrice} | Max ₹{activeLotPriceObj.maxPrice} per Quintal
                    </div>
                  )}
                </div>
              )}

              {/* Offer Rate & Mechanism */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    {t(currentLang, 'offeredRate')} (₹/Qt) *
                  </label>
                  <input
                    type="number"
                    step="10"
                    value={offeredRate}
                    onChange={e => setOfferedRate(e.target.value)}
                    required
                    className="w-full border border-gray-300 rounded-lg p-2.5 font-mono text-sm font-bold text-gray-900 focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    {currentLang === 'mr' ? "दर मंजुरी प्रकार" : "Price Mechanism"} *
                  </label>
                  <select
                    value={offerType}
                    onChange={e => setOfferType(e.target.value as any)}
                    className="w-full border border-gray-300 rounded-lg p-2.5 bg-white focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                  >
                    <option value="FIXED_COMMITTEE_PRICE">Fixed APMC Committee Price</option>
                    <option value="AUCTION_BID">Highest Mandi Auction Bid</option>
                    <option value="MSP_SCHEME">Govt. MSP Procurement Scheme</option>
                  </select>
                </div>
              </div>

              {/* Real-Time Total Amount Calculation Box */}
              <div className="bg-emerald-50 border-2 border-emerald-600 rounded-xl p-3 flex justify-between items-center">
                <div>
                  <span className="text-[11px] font-bold text-emerald-950 uppercase block">Total Sanctioned Offer Value:</span>
                  <span className="text-[10px] text-emerald-700">
                    {activeLotWeight} Qt × ₹{offeredRate || 0}/Qt
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-lg font-black font-mono text-emerald-900 block">
                    ₹{Number(activeLotTotalAmount).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t">
                <button
                  type="button"
                  onClick={() => setShowOfferModal(false)}
                  className="px-3 py-2 border rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                  {t(currentLang, 'btnCancel')}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white font-bold rounded-lg shadow-xs transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>{currentLang === 'mr' ? "शेतकऱ्याला दर प्रस्ताव पाठवा" : "Sanction & Dispatch Offer"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DEDICATED GRAIN PHOTO EVIDENCE INSPECTION MODAL */}
      {inspectedPhotoLot && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full p-6 space-y-4 max-h-[92vh] overflow-y-auto border border-gray-300">
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <h4 className="font-bold text-gray-900 text-base flex items-center gap-2">
                  <Eye className="w-5 h-5 text-amber-700" />
                  <span>{currentLang === 'mr' ? "धान्य नमुना छायाचित्र पुरावा तपासणी" : "Grain Visual Evidence & Quality Inspection Audit"}</span>
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">
                  Lot Identifier: <strong className="font-mono text-amber-900">{inspectedPhotoLot.lotNumber}</strong> • Farmer: {inspectedPhotoLot.farmerName} ({inspectedPhotoLot.grainName})
                </p>
              </div>
              <button
                onClick={() => setInspectedPhotoLot(null)}
                className="text-gray-400 hover:text-gray-600 p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {(() => {
              const photo = photos.find(p => p.lotId === inspectedPhotoLot.lotId);
              const quality = qualities.find(q => q.lotId === inspectedPhotoLot.lotId);
              const weigh = weighments.find(w => w.lotId === inspectedPhotoLot.lotId);

              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left: High-Resolution Photo Viewer with Zoom Controls */}
                  <div className="space-y-3">
                    <div className="relative rounded-xl border border-gray-300 overflow-hidden bg-gray-950 flex items-center justify-center min-h-[320px] max-h-[420px]">
                      {photo ? (
                        <div className="overflow-auto w-full h-full flex items-center justify-center p-2">
                          <img
                            src={photo.imageUrl}
                            alt="Grain Evidence Sample"
                            style={{ transform: `scale(${zoomLevel})` }}
                            className="max-h-[380px] object-contain rounded transition-transform duration-200"
                          />
                        </div>
                      ) : (
                        <div className="text-center p-6 text-gray-400 space-y-2">
                          <Camera className="w-10 h-10 mx-auto text-gray-500 opacity-60" />
                          <p className="text-xs font-semibold text-gray-300">
                            No photo captured yet for this lot.
                          </p>
                          <p className="text-[11px] text-gray-500 max-w-xs">
                            Staff operators at the weighbridge scale capture photographic evidence upon intake.
                          </p>
                          <button
                            onClick={() => {
                              onOpenPhotoModal(inspectedPhotoLot);
                              setInspectedPhotoLot(null);
                            }}
                            className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-3 py-1.5 rounded cursor-pointer"
                          >
                            + Capture Evidence Now
                          </button>
                        </div>
                      )}

                      {/* Zoom Controls Overlay */}
                      {photo && (
                        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-xs p-1 rounded-lg border border-white/20">
                          <button
                            onClick={() => setZoomLevel(prev => Math.max(0.75, prev - 0.25))}
                            className="p-1 rounded text-white hover:bg-white/20 cursor-pointer"
                            title="Zoom Out"
                          >
                            <ZoomOut className="w-4 h-4" />
                          </button>
                          <span className="text-[11px] font-mono text-white px-1">{(zoomLevel * 100).toFixed(0)}%</span>
                          <button
                            onClick={() => setZoomLevel(prev => Math.min(2.5, prev + 0.25))}
                            className="p-1 rounded text-white hover:bg-white/20 cursor-pointer"
                            title="Zoom In"
                          >
                            <ZoomIn className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setZoomLevel(1)}
                            className="p-1 rounded text-white hover:bg-white/20 cursor-pointer text-[10px] font-bold"
                            title="Reset Zoom"
                          >
                            Reset
                          </button>
                        </div>
                      )}
                    </div>

                    {photo && (
                      <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-200 text-[11px] text-gray-600 flex justify-between items-center">
                        <div>
                          <span>Captured Via: <strong>{photo.capturedVia}</strong></span> • <span>Date: {photo.createdAt}</span>
                        </div>
                        <div className="text-gray-500 font-mono">
                          {((photo.fileSizeBytes || 1250000) / 1024 / 1024).toFixed(2)} MB
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right: Certified Quality & Inspection Checklist */}
                  <div className="space-y-4 text-xs">
                    <div className="bg-emerald-50/60 p-3.5 rounded-xl border border-emerald-200 space-y-2">
                      <div className="font-bold text-emerald-950 flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-emerald-700" />
                          <span>Quality Lab Certification</span>
                        </span>
                        <span className="font-mono bg-emerald-700 text-white text-[11px] px-2 py-0.5 rounded font-extrabold">
                          {quality?.assignedGrade || "GRADE A"}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-emerald-200 text-center">
                        <div className="bg-white p-2 rounded border border-emerald-100">
                          <span className="text-[10px] text-gray-500 block">Moisture %</span>
                          <strong className="text-sm font-mono text-gray-900">{quality ? `${quality.moisturePercentage}%` : "11.4%"}</strong>
                        </div>
                        <div className="bg-white p-2 rounded border border-emerald-100">
                          <span className="text-[10px] text-gray-500 block">Damaged %</span>
                          <strong className="text-sm font-mono text-gray-900">{quality ? `${quality.damagedPercentage}%` : "2.2%"}</strong>
                        </div>
                        <div className="bg-white p-2 rounded border border-emerald-100">
                          <span className="text-[10px] text-gray-500 block">Foreign %</span>
                          <strong className="text-sm font-mono text-gray-900">{quality ? `${quality.foreignMaterialPercentage}%` : "1.1%"}</strong>
                        </div>
                      </div>

                      <div className="pt-2 text-gray-700 space-y-1">
                        <div>
                          <strong>Visual Assessment:</strong> {quality?.visualAssessment || "Uniform luster, minimal broken seeds"}
                        </div>
                        <div>
                          <strong>Official Inspector Remarks:</strong> {quality?.inspectorRemarks || "Complies with APMC FAQ standards"}
                        </div>
                        <div className="text-[10px] text-gray-500 pt-1">
                          Inspected By: {quality?.inspectorName || "Sunil Vitthal Jadhav (Inspector)"}
                        </div>
                      </div>
                    </div>

                    {/* Scale Weight Snapshot */}
                    <div className="border border-gray-200 p-3 rounded-xl bg-gray-50 space-y-1.5">
                      <div className="font-bold text-gray-900 flex justify-between">
                        <span>Weighbridge Measurement:</span>
                        <span className="font-mono text-emerald-900">{weigh ? `${weigh.netActualWeight} Qt` : "44.3 Qt"}</span>
                      </div>
                      <div className="text-[11px] text-gray-600 flex justify-between">
                        <span>Gross: {weigh ? weigh.grossWeight : 68.4} Qt | Tare: {weigh ? weigh.tareWeight : 24.1} Qt</span>
                        <span className="text-gray-500">{weigh?.scaleIdentifier || "Platform Scale #02"}</span>
                      </div>
                    </div>

                    {/* Modal Footer Actions */}
                    <div className="flex justify-end gap-2 pt-2 border-t">
                      <button
                        onClick={() => setInspectedPhotoLot(null)}
                        className="px-4 py-2 border rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        Close Inspector
                      </button>
                      <button
                        onClick={() => {
                          const lotToSanction = inspectedPhotoLot;
                          setInspectedPhotoLot(null);
                          openSanctionOfferForLot(lotToSanction);
                        }}
                        className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <IndianRupee className="w-3.5 h-3.5" />
                        <span>{currentLang === 'mr' ? "या लॉटसाठी दर प्रस्ताव द्या →" : "Sanction Offer for Lot →"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* TAB 5: GRIEVANCE REDRESSAL */}
      {activeTab === 'complaints' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="border-b pb-3">
            <h3 className="text-base font-bold text-gray-900">
              {currentLang === 'mr' ? "शेतकरी तक्रारी व अधिकृत निवारण" : "Grievance Redressal & Investigation"}
            </h3>
            <p className="text-xs text-gray-500">
              {currentLang === 'mr' 
                ? "काटा वजन, प्रतवारी किंवा पेमेंट संदर्भातील तक्रारींचे अधिकृत पुनरावलोकन करून निर्णय नोंदवा." 
                : "Review farmer complaints regarding weight, grading disputes, or disbursement delays."}
            </p>
          </div>

          <div className="space-y-3">
            {complaints.map(c => (
              <div key={c.complaintId} className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 space-y-2 text-xs">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-mono font-bold text-gray-900">{c.complaintCode}</span>
                    <span className="ml-2 font-semibold text-gray-800">Farmer: {c.farmerName}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    c.status === 'RESOLVED' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {c.status}
                  </span>
                </div>

                <div className="font-bold text-gray-900">{c.subject}</div>
                <p className="text-gray-600">{c.description}</p>

                {c.officialResponse ? (
                  <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded text-emerald-950">
                    <strong>Official Resolution:</strong> {c.officialResponse}
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setResolvingComplaint(c);
                      setOfficialResolution("APMC inquiry officer verified scale log and settled discrepancy.");
                    }}
                    className="mt-1 bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 rounded text-xs font-bold transition-colors cursor-pointer"
                  >
                    Resolve Grievance
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Resolve Modal */}
          {resolvingComplaint && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-5 space-y-4">
                <h4 className="font-bold text-gray-900 text-sm border-b pb-2">
                  Resolve Complaint {resolvingComplaint.complaintCode}
                </h4>

                <form onSubmit={handleResolveSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      Official Committee Resolution *
                    </label>
                    <textarea
                      rows={3}
                      value={officialResolution}
                      onChange={e => setOfficialResolution(e.target.value)}
                      required
                      placeholder="e.g. Weighbridge load cells verified; differential amount sanctioned to farmer."
                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                    ></textarea>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setResolvingComplaint(null)}
                      className="px-3 py-2 border rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
                    >
                      {t(currentLang, 'btnCancel')}
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer"
                    >
                      Record Resolution
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
