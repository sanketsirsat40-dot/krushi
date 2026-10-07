import React, { useState, useEffect } from 'react';
import {
  User, SaleRequest, QueueToken, Lot, Weighment, QualityCheck,
  GrainPhoto, Language, GrainType, Market
} from '../types';
import { t } from '../translations/i18n';
import {
  Truck, HardHat, Scale, Camera, Award, FileSpreadsheet,
  Search, Plus, CheckCircle, Lock, AlertTriangle, ArrowRight,
  UserCheck, QrCode, RefreshCw, Printer, X, Eye, FileText, Check, Clock,
  Building2, ShieldCheck, MapPin, Phone
} from 'lucide-react';

interface StaffModuleProps {
  currentUser: User;
  currentLang: Language;
  markets: Market[];
  grains: GrainType[];
  requests: SaleRequest[];
  tokens: QueueToken[];
  lots: Lot[];
  weighments: Weighment[];
  qualities: QualityCheck[];
  photos: GrainPhoto[];
  onVerifyArrivalAndCreateToken: (reqId: number, vehicleNo: string) => void;
  onDirectGateEntry: (data: {
    farmerName: string;
    farmerMobile: string;
    village: string;
    grainId: number;
    approxQuantity: number;
    vehicleNumber: string;
    gate: string;
  }) => void;
  onCreateLot: (reqId: number, tokenId: number) => void;
  onRecordWeighment: (lotId: number, declared: number, gross: number, tare: number, scaleId: string) => void;
  onRequestWeighmentCorrection: (weighmentId: number, proposedWeight: number, reason: string) => void;
  onOpenPhotoModal: (lot: Lot) => void;
  onRecordQuality: (lotId: number, data: {
    moisture: number;
    damaged: number;
    foreign: number;
    visual: string;
    grade: QualityCheck['assignedGrade'];
    result: QualityCheck['inspectionResult'];
    remarks: string;
  }) => void;
  onOpenQrTrace: (lot: Lot) => void;
}

export const StaffModule: React.FC<StaffModuleProps> = ({
  currentUser,
  currentLang,
  markets,
  grains,
  requests,
  tokens,
  lots,
  weighments,
  qualities,
  photos,
  onVerifyArrivalAndCreateToken,
  onDirectGateEntry,
  onCreateLot,
  onRecordWeighment,
  onRequestWeighmentCorrection,
  onOpenPhotoModal,
  onRecordQuality,
  onOpenQrTrace
}) => {
  const [activeTab, setActiveTab] = useState<'arrivals' | 'tokens' | 'lots' | 'weighment' | 'quality' | 'reports'>('arrivals');

  // Search & Filter state for gate arrivals
  const [searchTerm, setSearchTerm] = useState('');
  const [arrivalStatusFilter, setArrivalStatusFilter] = useState<'ALL' | 'SCHEDULED' | 'PENDING' | 'ARRIVED'>('ALL');
  const [vehicleNumber, setVehicleNumber] = useState('MH-12-FC-4921');
  const [selectedReqForArrival, setSelectedReqForArrival] = useState<SaleRequest | null>(null);

  // Direct Gate Entry (Walk-In Farmer) Modal
  const [showDirectEntryModal, setShowDirectEntryModal] = useState(false);
  const [walkinName, setWalkinName] = useState('');
  const [walkinMobile, setWalkinMobile] = useState('');
  const [walkinVillage, setWalkinVillage] = useState('Baramati Rural');
  const [walkinGrainId, setWalkinGrainId] = useState<number>(grains[0]?.grainId || 1);
  const [walkinQuantity, setWalkinQuantity] = useState<string>('35.0');
  const [walkinVehicle, setWalkinVehicle] = useState('MH-12-AB-5678');
  const [walkinGate, setWalkinGate] = useState('Gate No. 2 (Heavy Weighbridge)');

  // Weighment form state
  const [selectedLotForWeigh, setSelectedLotForWeigh] = useState<number>(() => lots[0]?.lotId || 1);
  const [declaredWeightInput, setDeclaredWeightInput] = useState<string>('45.0');
  const [grossWeightInput, setGrossWeightInput] = useState<string>('68.4');
  const [tareWeightInput, setTareWeightInput] = useState<string>('24.1');
  const [scaleIdInput, setScaleIdInput] = useState<string>('Weighbridge Platform #02 (Electronic)');
  const [weighSuccess, setWeighSuccess] = useState<string | null>(null);

  // Weighment correction form state
  const [showCorrectionModal, setShowCorrectionModal] = useState<Weighment | null>(null);
  const [proposedWeight, setProposedWeight] = useState<string>('');
  const [correctionReason, setCorrectionReason] = useState<string>('');

  // Quality check form state
  const [selectedLotForQuality, setSelectedLotForQuality] = useState<number>(() => lots[0]?.lotId || 1);
  const [moisture, setMoisture] = useState<string>('11.4');
  const [damaged, setDamaged] = useState<string>('2.2');
  const [foreign, setForeign] = useState<string>('1.1');
  const [visual, setVisual] = useState<string>('Uniform yellow luster, low broken pods, clean sample');
  const [assignedGrade, setAssignedGrade] = useState<QualityCheck['assignedGrade']>('GRADE_A');
  const [inspectionResult, setInspectionResult] = useState<QualityCheck['inspectionResult']>('ACCEPTED');
  const [inspectorRemarks, setInspectorRemarks] = useState<string>('Meets APMC FAQ standards for procurement');
  const [qualitySuccess, setQualitySuccess] = useState<string | null>(null);

  // APMC Gate Pass & Weighment Slip Modal
  const [slipModalLot, setSlipModalLot] = useState<Lot | null>(null);

  // Update declared weight whenever selected lot changes in weighment
  useEffect(() => {
    const lot = lots.find(l => l.lotId === selectedLotForWeigh);
    if (lot) {
      const relatedReq = requests.find(r => r.requestId === lot.requestId);
      if (relatedReq) {
        setDeclaredWeightInput(relatedReq.approxQuantity.toString());
      }
      const existingWeigh = weighments.find(w => w.lotId === lot.lotId);
      if (existingWeigh) {
        setGrossWeightInput(existingWeigh.grossWeight.toString());
        setTareWeightInput(existingWeigh.tareWeight.toString());
        setScaleIdInput(existingWeigh.scaleIdentifier);
      }
    }
  }, [selectedLotForWeigh, lots, requests, weighments]);

  // Update quality fields whenever selected lot changes in quality tab
  useEffect(() => {
    const lot = lots.find(l => l.lotId === selectedLotForQuality);
    if (lot) {
      const existingQuality = qualities.find(q => q.lotId === lot.lotId);
      if (existingQuality) {
        setMoisture(existingQuality.moisturePercentage.toString());
        setDamaged(existingQuality.damagedPercentage.toString());
        setForeign(existingQuality.foreignMaterialPercentage.toString());
        setVisual(existingQuality.visualAssessment);
        setAssignedGrade(existingQuality.assignedGrade);
        setInspectionResult(existingQuality.inspectionResult);
        setInspectorRemarks(existingQuality.inspectorRemarks);
      }
    }
  }, [selectedLotForQuality, lots, qualities]);

  // Filter requests for gate arrival
  const filteredRequests = requests.filter(r => {
    const matchesSearch =
      searchTerm === '' ||
      r.requestCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.farmerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.farmerMobile.includes(searchTerm) ||
      (r.villageLocation && r.villageLocation.toLowerCase().includes(searchTerm.toLowerCase())) ||
      r.grainName.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;

    if (arrivalStatusFilter === 'SCHEDULED') {
      return r.status === 'SCHEDULED' || r.status === 'APPROVED';
    }
    if (arrivalStatusFilter === 'PENDING') {
      return r.status === 'PENDING';
    }
    if (arrivalStatusFilter === 'ARRIVED') {
      return r.status === 'ARRIVED';
    }
    return true; // ALL
  });

  const handleArrivalCheckin = (req: SaleRequest) => {
    onVerifyArrivalAndCreateToken(req.requestId, vehicleNumber || "MH-12-FC-4921");
    setSelectedReqForArrival(null);
  };

  const handleDirectEntrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!walkinName.trim() || !walkinMobile.trim()) return;

    onDirectGateEntry({
      farmerName: walkinName.trim(),
      farmerMobile: walkinMobile.trim(),
      village: walkinVillage.trim(),
      grainId: Number(walkinGrainId),
      approxQuantity: parseFloat(walkinQuantity) || 10,
      vehicleNumber: walkinVehicle.trim() || "MH-12-APMC-99",
      gate: walkinGate
    });

    setShowDirectEntryModal(false);
    setWalkinName('');
    setWalkinMobile('');
    setActiveTab('tokens');
  };

  const handleWeighmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLotForWeigh || !lots.some(l => l.lotId === selectedLotForWeigh)) {
      return;
    }
    const declared = parseFloat(declaredWeightInput) || 0;
    const gross = parseFloat(grossWeightInput) || 0;
    const tare = parseFloat(tareWeightInput) || 0;
    onRecordWeighment(selectedLotForWeigh, declared, gross, tare, scaleIdInput);
    setWeighSuccess(
      currentLang === 'mr'
        ? "काटा वजन नोंद यशस्वीरीत्या लॉक करण्यात आली! अधिकृत काटा पावती तयार झाली."
        : "Dual-scale weighment certified and locked! Official weigh slip generated."
    );
    setTimeout(() => setWeighSuccess(null), 4000);
  };

  const handleCorrectionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showCorrectionModal) return;
    onRequestWeighmentCorrection(
      showCorrectionModal.weighmentId,
      parseFloat(proposedWeight) || showCorrectionModal.netActualWeight,
      correctionReason
    );
    setShowCorrectionModal(null);
    setProposedWeight('');
    setCorrectionReason('');
  };

  const handleQualitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLotForQuality || !lots.some(l => l.lotId === selectedLotForQuality)) {
      return;
    }
    onRecordQuality(selectedLotForQuality, {
      moisture: parseFloat(moisture) || 12.0,
      damaged: parseFloat(damaged) || 2.0,
      foreign: parseFloat(foreign) || 1.0,
      visual,
      grade: assignedGrade,
      result: inspectionResult,
      remarks: inspectorRemarks
    });
    setQualitySuccess(
      currentLang === 'mr'
        ? "गुणवत्ता व प्रतवारी तपासणी नोंद यशस्वीरीत्या जतन झाली!"
        : "Certified quality grading certificate generated and recorded!"
    );
    setTimeout(() => setQualitySuccess(null), 4000);
  };

  // Helper stats for Clerk Shift Dashboard
  const todayArrivalsCount = requests.filter(r => r.status === 'ARRIVED').length;
  const activeQueueCount = tokens.filter(t => t.status === 'WAITING' || t.status === 'WEIGHING').length;
  const pendingWeighCount = lots.filter(l => !weighments.some(w => w.lotId === l.lotId)).length;
  const pendingQualityCount = lots.filter(l => !qualities.some(q => q.lotId === l.lotId)).length;
  const completedWeighCount = weighments.length;

  const currentSelectedLot = lots.find(l => l.lotId === selectedLotForWeigh);
  const currentSelectedGrain = currentSelectedLot ? grains.find(g => g.grainId === currentSelectedLot.grainId) : grains[0];
  const currentQualityLot = lots.find(l => l.lotId === selectedLotForQuality);
  const currentQualityGrain = currentQualityLot ? grains.find(g => g.grainId === currentQualityLot.grainId) : grains[0];

  return (
    <div className="space-y-6">
      {/* 1. CLERK SHIFT OVERVIEW & QUICK ACTIONS BAR */}
      <div className="bg-white rounded-xl border border-blue-200 p-4 sm:p-5 shadow-xs bg-linear-to-r from-blue-50/70 via-white to-indigo-50/50">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border-b border-blue-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-700 text-white flex items-center justify-center shadow-xs">
              <HardHat className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-blue-950">
                  {currentLang === 'mr' ? "समिती लिपिक व काटा ऑपरेटर कक्ष" : "Mandi Clerk & Weighbridge Operator Desk"}
                </h2>
                <span className="bg-blue-100 text-blue-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                  Duty Active
                </span>
              </div>
              <p className="text-xs text-gray-500">
                {currentLang === 'mr'
                  ? "गेट पडताळणी, टोकन वाटप, काटा वजन नोंद, कॅमेरा पुरावा आणि गुणवत्ता प्रतवारी व्यवस्थापन"
                  : "Gate check-in, queue tokens, certified scale weighment, photo evidence & manual quality grading"}
              </p>
            </div>
          </div>

          {/* Quick Action Button for Direct Walk-in Farmer Gate Entry */}
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            <button
              onClick={() => setShowDirectEntryModal(true)}
              className="flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-2 rounded-lg text-xs font-bold shadow-xs transition-colors cursor-pointer w-full sm:w-auto justify-center"
            >
              <Plus className="w-4 h-4" />
              <span>{currentLang === 'mr' ? "+ थेट गेट नोंदणी (Walk-In)" : "+ Direct Walk-In Gate Entry"}</span>
            </button>
          </div>
        </div>

        {/* Live Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-3">
          <div className="bg-white p-2.5 rounded-lg border border-blue-100">
            <span className="text-[10px] font-bold text-gray-500 uppercase block">
              {currentLang === 'mr' ? "गेट आगमन" : "Gate Arrivals"}
            </span>
            <span className="text-lg font-black text-blue-950">{todayArrivalsCount}</span>
          </div>
          <div className="bg-white p-2.5 rounded-lg border border-amber-200">
            <span className="text-[10px] font-bold text-amber-700 uppercase block">
              {currentLang === 'mr' ? "सक्रिय रांग" : "Queue Tokens"}
            </span>
            <span className="text-lg font-black text-amber-800">{activeQueueCount}</span>
          </div>
          <div className="bg-white p-2.5 rounded-lg border border-indigo-100">
            <span className="text-[10px] font-bold text-indigo-700 uppercase block">
              {currentLang === 'mr' ? "वजन प्रलंबित" : "Pending Weigh"}
            </span>
            <span className="text-lg font-black text-indigo-900">{pendingWeighCount}</span>
          </div>
          <div className="bg-white p-2.5 rounded-lg border border-purple-100">
            <span className="text-[10px] font-bold text-purple-700 uppercase block">
              {currentLang === 'mr' ? "प्रतवारी प्रलंबित" : "Pending Quality"}
            </span>
            <span className="text-lg font-black text-purple-900">{pendingQualityCount}</span>
          </div>
          <div className="bg-white p-2.5 rounded-lg border border-emerald-200">
            <span className="text-[10px] font-bold text-emerald-700 uppercase block">
              {currentLang === 'mr' ? "पूर्ण वजने" : "Locked Weights"}
            </span>
            <span className="text-lg font-black text-emerald-800">{completedWeighCount}</span>
          </div>
        </div>
      </div>

      {/* 2. NAVIGATION TABS */}
      <div className="flex overflow-x-auto border-b border-gray-200 bg-white rounded-xl shadow-xs p-1 gap-1">
        {[
          { id: 'arrivals', labelEn: '1. Gate Entry & Token', labelMr: '१. गेट पडताळणी व टोकन', count: requests.length, icon: <Truck className="w-4 h-4" /> },
          { id: 'tokens', labelEn: '2. Active Mandi Queue', labelMr: '२. सक्रिय रांग (Queue)', count: tokens.length, icon: <HardHat className="w-4 h-4" /> },
          { id: 'lots', labelEn: '3. Central Lots', labelMr: '३. लॉट व्यवस्थापन', count: lots.length, icon: <QrCode className="w-4 h-4" /> },
          { id: 'weighment', labelEn: '4. Weighbridge Scale', labelMr: '४. काटा वजन नोंद', count: weighments.length, icon: <Scale className="w-4 h-4" /> },
          { id: 'quality', labelEn: '5. Quality Grading', labelMr: '५. गुणवत्ता तपासणी', count: qualities.length, icon: <Award className="w-4 h-4" /> },
          { id: 'reports', labelEn: '6. Register & Slips', labelMr: '६. काटा व प्रतवारी नोंदवही', icon: <FileSpreadsheet className="w-4 h-4" /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-blue-800 text-white shadow-xs'
                : 'text-gray-600 hover:text-blue-950 hover:bg-blue-50'
            }`}
          >
            {tab.icon}
            <span>{currentLang === 'mr' ? tab.labelMr : tab.labelEn}</span>
            {tab.count !== undefined && (
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                activeTab === tab.id ? 'bg-amber-400 text-blue-950' : 'bg-gray-200 text-gray-700'
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* TAB 1: GATE ENTRY & TOKEN ISSUANCE */}
      {activeTab === 'arrivals' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b pb-4">
            <div>
              <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <Truck className="w-5 h-5 text-blue-700" />
                <span>{currentLang === 'mr' ? "गेट आगमन पडताळणी व रांग टोकन" : "Gate Check-In & Queue Token Allocation"}</span>
              </h3>
              <p className="text-xs text-gray-500">
                {currentLang === 'mr' 
                  ? "शेतकऱ्याचा विनंती क्रमांक, नाव किंवा मोबाईल शोधा. कोणत्याही शेतकरी विनंतीसाठी गेटवर थेट टोकन व प्रवेश द्या." 
                  : "Search farmer by Request Code, Name, or Mobile to verify arrival and issue gate token immediately."}
              </p>
            </div>

            {/* Quick Walk-in Button & Search Input */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  placeholder={currentLang === 'mr' ? "विनंती / नाव / मोबाईल / वाहन..." : "Search Req / Name / Mobile..."}
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                />
              </div>
              <button
                onClick={() => setShowDirectEntryModal(true)}
                className="bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer"
                title="Direct Gate Entry for unscheduled farmer"
              >
                + {currentLang === 'mr' ? "थेट नोंद" : "Walk-in"}
              </button>
            </div>
          </div>

          {/* Status Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-1 pb-2">
            {[
              { id: 'ALL', labelEn: `All Requests (${requests.length})`, labelMr: `सर्व विनंत्या (${requests.length})` },
              { id: 'SCHEDULED', labelEn: `Scheduled / Approved (${requests.filter(r => r.status === 'SCHEDULED' || r.status === 'APPROVED').length})`, labelMr: `नियोजित / मंजूर (${requests.filter(r => r.status === 'SCHEDULED' || r.status === 'APPROVED').length})` },
              { id: 'PENDING', labelEn: `Pending Verification (${requests.filter(r => r.status === 'PENDING').length})`, labelMr: `पडताळणी प्रलंबित (${requests.filter(r => r.status === 'PENDING').length})` },
              { id: 'ARRIVED', labelEn: `Checked In / Arrived (${requests.filter(r => r.status === 'ARRIVED').length})`, labelMr: `गेटवर हजर (${requests.filter(r => r.status === 'ARRIVED').length})` }
            ].map(chip => (
              <button
                key={chip.id}
                onClick={() => setArrivalStatusFilter(chip.id as any)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  arrivalStatusFilter === chip.id
                    ? 'bg-blue-800 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {currentLang === 'mr' ? chip.labelMr : chip.labelEn}
              </button>
            ))}
          </div>

          {/* Requests Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-600 font-bold border-y border-gray-200">
                <tr>
                  <th className="py-3 px-3">Req Code</th>
                  <th className="py-3 px-3">{t(currentLang, 'farmerName')}</th>
                  <th className="py-3 px-3">{t(currentLang, 'grain')}</th>
                  <th className="py-3 px-3">{currentLang === 'mr' ? "नियोजित वेळ व गेट" : "Scheduled Slot"}</th>
                  <th className="py-3 px-3">{t(currentLang, 'status')}</th>
                  <th className="py-3 px-3 text-center">{t(currentLang, 'action')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredRequests.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-gray-400">
                      {currentLang === 'mr' ? "कोणतीही शेतकरी विनंती सापडली नाही." : "No matching requests found."}
                    </td>
                  </tr>
                ) : (
                  filteredRequests.map(r => {
                    const token = tokens.find(t => t.requestId === r.requestId);
                    const lot = lots.find(l => l.requestId === r.requestId);

                    return (
                      <tr key={r.requestId} className="hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-3 font-mono font-bold text-blue-900">{r.requestCode}</td>
                        <td className="py-3 px-3">
                          <div className="font-semibold text-gray-900">{r.farmerName}</div>
                          <div className="text-[10px] text-gray-400 flex items-center gap-1">
                            <span>{r.farmerMobile}</span>
                            {r.villageLocation && <span>• {r.villageLocation}</span>}
                          </div>
                        </td>
                        <td className="py-3 px-3 font-medium">
                          {currentLang === 'mr' ? r.grainNameMr : r.grainName} ({r.approxQuantity} Qt)
                        </td>
                        <td className="py-3 px-3 text-gray-700">
                          {r.arrivalSlot ? (
                            <span className="font-medium">
                              {r.arrivalSlot.scheduledTimeSlot} • {r.arrivalSlot.collectionGate}
                            </span>
                          ) : (
                            <span className="text-gray-400">Walk-In / Immediate</span>
                          )}
                        </td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            r.status === 'ARRIVED'
                              ? 'bg-emerald-100 text-emerald-800'
                              : r.status === 'SCHEDULED' || r.status === 'APPROVED'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}>
                            {r.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center">
                          {r.status !== 'ARRIVED' ? (
                            <button
                              onClick={() => setSelectedReqForArrival(r)}
                              className="bg-blue-700 hover:bg-blue-800 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1 shadow-xs"
                            >
                              <Truck className="w-3.5 h-3.5" />
                              <span>{currentLang === 'mr' ? "गेट टोकन द्या" : "Issue Token"}</span>
                            </button>
                          ) : (
                            <div className="flex items-center justify-center gap-2">
                              <span className="text-emerald-700 font-semibold text-[11px] flex items-center gap-1">
                                <CheckCircle className="w-3.5 h-3.5" />
                                <span>{token ? token.tokenNumber : "Checked-in"}</span>
                              </span>
                              {!lot ? (
                                <button
                                  onClick={() => token && onCreateLot(r.requestId, token.tokenId)}
                                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-2 py-1 rounded text-[11px] font-bold cursor-pointer"
                                >
                                  + Lot
                                </button>
                              ) : (
                                <button
                                  onClick={() => {
                                    setSelectedLotForWeigh(lot.lotId);
                                    setActiveTab('weighment');
                                  }}
                                  className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded text-[11px] font-bold cursor-pointer flex items-center gap-1"
                                  title="Proceed to weigh"
                                >
                                  <Scale className="w-3 h-3" />
                                  <span>Weigh</span>
                                </button>
                              )}
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Quick Modal for Vehicle check-in */}
          {selectedReqForArrival && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-5 space-y-4">
                <div className="flex justify-between items-center border-b pb-2">
                  <h4 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                    <Truck className="w-4 h-4 text-blue-700" />
                    <span>{currentLang === 'mr' ? "गेट आगमन पडताळणी व वाहन नोंद" : "Gate Check-in & Queue Allocation"}</span>
                  </h4>
                  <button
                    onClick={() => setSelectedReqForArrival(null)}
                    className="text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-xs space-y-1 bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <div><strong>Farmer:</strong> {selectedReqForArrival.farmerName}</div>
                  <div><strong>Produce:</strong> {selectedReqForArrival.grainName} ({selectedReqForArrival.approxQuantity} Qt)</div>
                  <div><strong>Request Code:</strong> <span className="font-mono font-bold text-blue-900">{selectedReqForArrival.requestCode}</span></div>
                  <div><strong>Contact:</strong> {selectedReqForArrival.farmerMobile}</div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">
                    {t(currentLang, 'vehicleNumber')} *
                  </label>
                  <input
                    type="text"
                    value={vehicleNumber}
                    onChange={e => setVehicleNumber(e.target.value)}
                    placeholder="MH-12-FC-4921"
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-xs font-mono uppercase focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-bold"
                  />
                  <span className="text-[10px] text-gray-400 mt-1 block">
                    e.g. Tractor Trolley, Pickup Van, or Mini Truck
                  </span>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setSelectedReqForArrival(null)}
                    className="px-3 py-2 border rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
                  >
                    {t(currentLang, 'btnCancel')}
                  </button>
                  <button
                    onClick={() => handleArrivalCheckin(selectedReqForArrival)}
                    className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>{currentLang === 'mr' ? "टोकन तयार करा व रांगेत जोडा" : "Generate Token & Queue"}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: ACTIVE TOKEN QUEUE */}
      {activeTab === 'tokens' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b pb-3">
            <div>
              <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <HardHat className="w-5 h-5 text-blue-700" />
                <span>{t(currentLang, 'queueToken')} & {currentLang === 'mr' ? "सक्रिय यार्ड रांग" : "Live Mandi Queue"}</span>
              </h3>
              <p className="text-xs text-gray-500">
                {currentLang === 'mr' 
                  ? "काटा वजन व गुणवत्ता तपासणीसाठी वाट पाहत असलेल्या वाहनांची थेट स्थिती" 
                  : "Vehicles in yard awaiting weighbridge scale platform or quality inspection."}
              </p>
            </div>
            <button
              onClick={() => setShowDirectEntryModal(true)}
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer"
            >
              + {currentLang === 'mr' ? "नवीन गेट एंट्री" : "New Gate Token"}
            </button>
          </div>

          {tokens.length === 0 ? (
            <div className="py-12 text-center text-gray-400">
              {currentLang === 'mr' ? "सध्या यार्डमध्ये कोणतेही वाहन रांगेत नाही." : "No active vehicles in yard queue."}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tokens.map(tok => {
                const assignedLot = lots.find(l => l.tokenId === tok.tokenId);
                const relatedReq = requests.find(r => r.requestId === tok.requestId);

                return (
                  <div key={tok.tokenId} className="border border-blue-200 rounded-xl p-4 bg-blue-50/30 space-y-3 shadow-2xs hover:shadow-xs transition-shadow">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] text-gray-500 block uppercase font-bold">{t(currentLang, 'tokenNumber')}</span>
                        <span className="text-xl font-black text-blue-900 font-mono tracking-wide">{tok.tokenNumber}</span>
                      </div>
                      <span className="bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded text-[10px]">
                        Queue #{tok.queuePosition}
                      </span>
                    </div>

                    <div className="text-xs text-gray-700 space-y-1 bg-white p-2.5 rounded-lg border border-blue-100">
                      <div><strong>Farmer:</strong> {tok.farmerName}</div>
                      <div><strong>Vehicle:</strong> <span className="font-mono font-bold">{tok.vehicleNumber}</span></div>
                      {relatedReq && (
                        <div><strong>Grain:</strong> {relatedReq.grainName} ({relatedReq.approxQuantity} Qt)</div>
                      )}
                      <div className="text-[10px] text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>Arrived: {tok.arrivalTime}</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-blue-100 flex flex-wrap gap-2 justify-between items-center">
                      <span className="text-[11px] font-semibold text-blue-800">{tok.status}</span>

                      {!assignedLot ? (
                        <button
                          onClick={() => onCreateLot(tok.requestId, tok.tokenId)}
                          className="flex items-center gap-1 bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shadow-2xs"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{currentLang === 'mr' ? "लॉट बनवा" : "Create Lot"}</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setSelectedLotForWeigh(assignedLot.lotId);
                              setActiveTab('weighment');
                            }}
                            className="flex items-center gap-1 bg-blue-700 hover:bg-blue-800 text-white px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer shadow-2xs"
                            title="Go to Weighbridge"
                          >
                            <Scale className="w-3.5 h-3.5" />
                            <span>{currentLang === 'mr' ? "काटा वजन करा" : "Weigh Lot"}</span>
                          </button>
                          <button
                            onClick={() => setSlipModalLot(assignedLot)}
                            className="p-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs cursor-pointer"
                            title="Print Gate Pass"
                          >
                            <Printer className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: CENTRAL LOTS */}
      {activeTab === 'lots' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b pb-3">
            <div>
              <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <QrCode className="w-5 h-5 text-blue-700" />
                <span>{t(currentLang, 'lotCreation')} & {currentLang === 'mr' ? "ट्रेसिबिलिटी नोंदी" : "Master Traceability"}</span>
              </h3>
              <p className="text-xs text-gray-500">
                {currentLang === 'mr' 
                  ? "लॉट क्रमांक (Lot ID) ही शेतमाल प्रवासातील मध्यवर्ती ओळख आहे — काटा वजन, फोटो, प्रतवारी व पेमेंटसाठी." 
                  : "Central Lot ID serves as master traceability anchor across weighment, photo evidence, grading, and payment."}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-600 font-bold border-y border-gray-200">
                <tr>
                  <th className="py-3 px-3">Lot ID</th>
                  <th className="py-3 px-3">Token #</th>
                  <th className="py-3 px-3">{t(currentLang, 'farmerName')}</th>
                  <th className="py-3 px-3">{t(currentLang, 'grain')}</th>
                  <th className="py-3 px-3">{t(currentLang, 'status')}</th>
                  <th className="py-3 px-3 text-center">{t(currentLang, 'action')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {lots.map(l => {
                  const isWeighed = weighments.some(w => w.lotId === l.lotId);
                  const isQualityDone = qualities.some(q => q.lotId === l.lotId);

                  return (
                    <tr key={l.lotId} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-3 font-mono font-bold text-emerald-900">{l.lotNumber}</td>
                      <td className="py-3 px-3 font-mono text-gray-700">{l.tokenNumber}</td>
                      <td className="py-3 px-3">
                        <div className="font-semibold text-gray-900">{l.farmerName}</div>
                        <div className="text-[10px] text-gray-400">{l.farmerMobile}</div>
                      </td>
                      <td className="py-3 px-3 font-medium">
                        {currentLang === 'mr' ? l.grainNameMr : l.grainName}
                      </td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          l.status === 'PAID' ? 'bg-purple-100 text-purple-800' :
                          l.status === 'INSPECTED' ? 'bg-blue-100 text-blue-800' :
                          l.status === 'WEIGHED' ? 'bg-amber-100 text-amber-800' :
                          'bg-emerald-100 text-emerald-800'
                        }`}>
                          {l.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center flex flex-wrap items-center justify-center gap-1.5">
                        <button
                          onClick={() => {
                            setSelectedLotForWeigh(l.lotId);
                            setActiveTab('weighment');
                          }}
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-bold cursor-pointer ${
                            isWeighed ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' : 'bg-blue-700 hover:bg-blue-800 text-white'
                          }`}
                          title="Weighbridge Scale"
                        >
                          <Scale className="w-3.5 h-3.5" />
                          <span>{isWeighed ? "✓ Weighed" : "Weigh"}</span>
                        </button>

                        <button
                          onClick={() => {
                            setSelectedLotForQuality(l.lotId);
                            setActiveTab('quality');
                          }}
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-bold cursor-pointer ${
                            isQualityDone ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' : 'bg-purple-700 hover:bg-purple-800 text-white'
                          }`}
                          title="Quality Grading"
                        >
                          <Award className="w-3.5 h-3.5" />
                          <span>{isQualityDone ? "✓ Graded" : "Grade"}</span>
                        </button>

                        <button
                          onClick={() => onOpenPhotoModal(l)}
                          className="inline-flex items-center gap-1 bg-amber-500 hover:bg-amber-600 text-emerald-950 font-bold px-2 py-1 rounded text-xs cursor-pointer"
                          title="Capture / View Evidence Photo"
                        >
                          <Camera className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setSlipModalLot(l)}
                          className="inline-flex items-center gap-1 bg-gray-800 hover:bg-gray-900 text-white font-bold px-2 py-1 rounded text-xs cursor-pointer"
                          title="Print Official Slip"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Slip</span>
                        </button>

                        <button
                          onClick={() => onOpenQrTrace(l)}
                          className="inline-flex items-center gap-1 bg-emerald-800 hover:bg-emerald-700 text-white font-bold px-2 py-1 rounded text-xs cursor-pointer"
                          title="QR Traceability"
                        >
                          <QrCode className="w-3.5 h-3.5 text-amber-300" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: MANUAL WEIGHMENT */}
      {activeTab === 'weighment' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weighment Entry Form */}
          <div className="lg:col-span-1 bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
            <div className="border-b pb-3">
              <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <Scale className="w-5 h-5 text-blue-700" />
                <span>{t(currentLang, 'manualWeighment')}</span>
              </h3>
              <p className="text-[11px] text-gray-500">
                {currentLang === 'mr' 
                  ? "इलेक्ट्रॉनिक काटा इंडिकेटरनुसार एकूण (Gross) व रिकामे (Tare) वजन नोंदवून लॉक करा." 
                  : "Certified electronic weighbridge terminal data entry for Gross, Tare, and Net Weight."}
              </p>
            </div>

            {weighSuccess && (
              <div className="bg-emerald-50 border border-emerald-300 text-emerald-950 text-xs p-3.5 rounded-lg space-y-2">
                <div className="flex items-center gap-2 font-bold text-emerald-900">
                  <CheckCircle className="w-4 h-4 shrink-0 text-emerald-700" />
                  <span>{weighSuccess}</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {currentSelectedLot && (
                    <button
                      onClick={() => setSlipModalLot(currentSelectedLot)}
                      className="bg-emerald-800 hover:bg-emerald-900 text-white text-[11px] font-bold px-2.5 py-1 rounded cursor-pointer inline-flex items-center gap-1"
                    >
                      <Printer className="w-3 h-3" />
                      <span>{currentLang === 'mr' ? "काटा पावती प्रिंट करा" : "Print Weigh Slip"}</span>
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (currentSelectedLot) {
                        setSelectedLotForQuality(currentSelectedLot.lotId);
                        setActiveTab('quality');
                      }
                    }}
                    className="bg-purple-700 hover:bg-purple-800 text-white text-[11px] font-bold px-2.5 py-1 rounded cursor-pointer inline-flex items-center gap-1"
                  >
                    <Award className="w-3 h-3" />
                    <span>{currentLang === 'mr' ? "प्रतवारी करा →" : "Next: Quality →"}</span>
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleWeighmentSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {currentLang === 'mr' ? "लॉट निवडा (Select Lot ID)" : "Select Central Lot ID"} *
                </label>
                <select
                  value={selectedLotForWeigh}
                  onChange={e => setSelectedLotForWeigh(Number(e.target.value))}
                  disabled={lots.length === 0}
                  className="w-full border border-gray-300 rounded-lg p-2.5 bg-white font-mono font-bold text-gray-900 focus:ring-2 focus:ring-blue-600 focus:outline-hidden disabled:bg-gray-100 disabled:text-gray-400"
                >
                  {lots.length === 0 ? (
                    <option value="">{currentLang === 'mr' ? "कोणताही लॉट उपलब्ध नाही (आधी गेटवर आगमन नोंदवा)" : "No lots available (Check in arrival at gate first)"}</option>
                  ) : (
                    lots.map(l => {
                      const hasW = weighments.some(w => w.lotId === l.lotId);
                      return (
                        <option key={l.lotId} value={l.lotId}>
                          {l.lotNumber} — {l.grainName} ({l.farmerName}) {hasW ? "[✓ Weighed]" : "[⏳ Awaiting Weigh]"}
                        </option>
                      );
                    })
                  )}
                </select>
              </div>

              {/* Lot Metadata Snapshot */}
              {currentSelectedLot && (
                <div className="bg-blue-50/50 p-2.5 rounded-lg border border-blue-100 text-[11px] text-gray-700 space-y-0.5">
                  <div><strong>Farmer:</strong> {currentSelectedLot.farmerName} ({currentSelectedLot.farmerMobile})</div>
                  <div><strong>Commodity:</strong> {currentSelectedLot.grainName}</div>
                  <div><strong>Token:</strong> {currentSelectedLot.tokenNumber}</div>
                </div>
              )}

              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {t(currentLang, 'declaredWeight')} (Qt)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={declaredWeightInput}
                  onChange={e => setDeclaredWeightInput(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    {t(currentLang, 'grossWeight')} (Qt) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={grossWeightInput}
                    onChange={e => setGrossWeightInput(e.target.value)}
                    required
                    className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-bold text-blue-900"
                  />
                </div>
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    {t(currentLang, 'tareWeight')} (Qt) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={tareWeightInput}
                    onChange={e => setTareWeightInput(e.target.value)}
                    required
                    className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-bold text-blue-900"
                  />
                </div>
              </div>

              {/* Calculated Net Preview */}
              <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-lg flex justify-between items-center">
                <div>
                  <span className="font-semibold text-emerald-950 block">{t(currentLang, 'netWeight')}:</span>
                  <span className="text-[10px] text-emerald-700">Gross ({grossWeightInput || 0}) - Tare ({tareWeightInput || 0})</span>
                </div>
                <div className="text-right">
                  <span className="font-mono font-extrabold text-emerald-900 text-lg">
                    {(Math.max(0, (parseFloat(grossWeightInput) || 0) - (parseFloat(tareWeightInput) || 0))).toFixed(2)} Qt
                  </span>
                  <span className="text-[10px] text-emerald-600 block">
                    (~{((Math.max(0, (parseFloat(grossWeightInput) || 0) - (parseFloat(tareWeightInput) || 0))) * 100).toFixed(0)} Kg)
                  </span>
                </div>
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {t(currentLang, 'scaleId')}
                </label>
                <input
                  type="text"
                  value={scaleIdInput}
                  onChange={e => setScaleIdInput(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white font-bold py-2.5 rounded-xl shadow-xs transition-colors cursor-pointer text-xs"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{t(currentLang, 'recordWeight')}</span>
              </button>
            </form>
          </div>

          {/* Locked Weighments Table & Correction Requests */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="text-base font-bold text-gray-900">
                {currentLang === 'mr' ? "नोंदवलेले काटा वजन व अधिकृत पावत्या" : "Certified Weighment Register & Official Slips"}
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-gray-50 text-gray-600 font-bold border-y border-gray-200">
                  <tr>
                    <th className="py-3 px-3">Lot ID</th>
                    <th className="py-3 px-3 text-right">Gross</th>
                    <th className="py-3 px-3 text-right">Tare</th>
                    <th className="py-3 px-3 text-right font-extrabold text-emerald-900">Net Actual</th>
                    <th className="py-3 px-3">{t(currentLang, 'scaleId')}</th>
                    <th className="py-3 px-3 text-center">{t(currentLang, 'action')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {weighments.map(w => {
                    const relatedLot = lots.find(l => l.lotId === w.lotId);
                    return (
                      <tr key={w.weighmentId} className="hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-3 font-mono font-bold text-gray-900">
                          {relatedLot?.lotNumber}
                        </td>
                        <td className="py-3 px-3 text-right font-mono">{w.grossWeight} Qt</td>
                        <td className="py-3 px-3 text-right font-mono">{w.tareWeight} Qt</td>
                        <td className="py-3 px-3 text-right font-mono font-extrabold text-emerald-900 bg-emerald-50/50">
                          {w.netActualWeight} Qt
                        </td>
                        <td className="py-3 px-3 text-gray-600">{w.scaleIdentifier}</td>
                        <td className="py-3 px-3 text-center flex items-center justify-center gap-2">
                          {relatedLot && (
                            <button
                              onClick={() => setSlipModalLot(relatedLot)}
                              className="text-[11px] bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold px-2 py-1 rounded cursor-pointer flex items-center gap-1"
                              title="Print Weigh Slip"
                            >
                              <Printer className="w-3 h-3" />
                              <span>Slip</span>
                            </button>
                          )}

                          {w.correctionPending ? (
                            <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded">
                              Under Review
                            </span>
                          ) : (
                            <button
                              onClick={() => {
                                setShowCorrectionModal(w);
                                setProposedWeight(w.netActualWeight.toString());
                              }}
                              className="text-[11px] text-amber-700 hover:text-amber-900 font-bold underline cursor-pointer"
                            >
                              {t(currentLang, 'btnCorrection')}
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: MANUAL QUALITY INSPECTION */}
      {activeTab === 'quality' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs max-w-3xl mx-auto space-y-4">
          <div className="border-b pb-3">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-blue-700" />
              <span>{t(currentLang, 'qualityInspection')}</span>
            </h3>
            <p className="text-xs text-gray-500">
              {currentLang === 'mr' 
                ? "अधिकृत गुणवत्ता तपासणी अधिकाऱ्याद्वारे मॅन्युअल लॅब पॅरामीटर्स नोंद (आर्द्रता, खराब दाणे व कचरा प्रमाणीकरण)" 
                : "Human inspector certification of moisture %, damaged grains %, and official grading based on APMC FAQ limits."}
            </p>
          </div>

          {qualitySuccess && (
            <div className="bg-emerald-50 border border-emerald-300 text-emerald-950 text-xs p-3.5 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div className="flex items-center gap-2 font-bold text-emerald-900">
                <CheckCircle className="w-4 h-4 shrink-0 text-emerald-700" />
                <span>{qualitySuccess}</span>
              </div>
              {currentQualityLot && (
                <button
                  onClick={() => setSlipModalLot(currentQualityLot)}
                  className="bg-emerald-800 hover:bg-emerald-900 text-white text-[11px] font-bold px-3 py-1 rounded cursor-pointer"
                >
                  {currentLang === 'mr' ? "प्रमाणपत्र पाहा 📄" : "View Certificate 📄"}
                </button>
              )}
            </div>
          )}

          <form onSubmit={handleQualitySubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">
                {currentLang === 'mr' ? "लॉट निवडा (Select Lot ID)" : "Select Central Lot ID"} *
              </label>
              <select
                value={selectedLotForQuality}
                onChange={e => setSelectedLotForQuality(Number(e.target.value))}
                disabled={lots.length === 0}
                className="w-full border border-gray-300 rounded-lg p-2.5 bg-white font-mono font-bold text-gray-900 focus:ring-2 focus:ring-blue-600 focus:outline-hidden disabled:bg-gray-100 disabled:text-gray-400"
              >
                {lots.length === 0 ? (
                  <option value="">{currentLang === 'mr' ? "कोणताही लॉट उपलब्ध नाही (आधी गेटवर आगमन नोंदवा)" : "No lots available (Check in arrival at gate first)"}</option>
                ) : (
                  lots.map(l => {
                    const hasQ = qualities.some(q => q.lotId === l.lotId);
                    return (
                      <option key={l.lotId} value={l.lotId}>
                        {l.lotNumber} — {l.grainName} ({l.farmerName}) {hasQ ? "[✓ Graded]" : "[⏳ Pending Quality]"}
                      </option>
                    );
                  })
                )}
              </select>
            </div>

            {/* Official FAQ Limits Guide for this Commodity */}
            {currentQualityGrain && (
              <div className="bg-amber-50/70 border border-amber-200 p-3 rounded-lg text-xs space-y-1">
                <div className="font-bold text-amber-900 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-amber-700" />
                  <span>APMC FAQ Limits for {currentQualityGrain.grainName}:</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-gray-700 pt-1 text-[11px]">
                  <div>Max Moisture: <strong className="text-amber-950 font-mono">≤ {currentQualityGrain.faqMoistureLimitPct}%</strong></div>
                  <div>Max Damaged: <strong className="text-amber-950 font-mono">≤ {currentQualityGrain.faqDamagedLimitPct}%</strong></div>
                  <div>Max Foreign: <strong className="text-amber-950 font-mono">≤ {currentQualityGrain.faqForeignMatterLimitPct}%</strong></div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {t(currentLang, 'moisture')} *
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={moisture}
                  onChange={e => setMoisture(e.target.value)}
                  required
                  placeholder="11.4"
                  className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-bold"
                />
              </div>
              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {t(currentLang, 'damaged')} *
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={damaged}
                  onChange={e => setDamaged(e.target.value)}
                  required
                  placeholder="2.2"
                  className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-bold"
                />
              </div>
              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {t(currentLang, 'foreignMatter')} *
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={foreign}
                  onChange={e => setForeign(e.target.value)}
                  required
                  placeholder="1.1"
                  className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {t(currentLang, 'gradeAssigned')} *
                </label>
                <select
                  value={assignedGrade}
                  onChange={e => setAssignedGrade(e.target.value as any)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 bg-white font-semibold text-gray-900 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                >
                  <option value="GRADE_A">{t(currentLang, 'gradeA')} (Grade 1 Premium)</option>
                  <option value="GRADE_B">{t(currentLang, 'gradeB')} (Grade 2 Standard)</option>
                  <option value="GRADE_C">{t(currentLang, 'gradeC')} (Grade 3 Fair)</option>
                  <option value="FAQ">{t(currentLang, 'faqGrade')} (Fair Average Quality)</option>
                  <option value="BELOW_STANDARD">Below APMC Standard (Rejection/Heavy Deduction)</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {t(currentLang, 'inspectionResult')} *
                </label>
                <select
                  value={inspectionResult}
                  onChange={e => setInspectionResult(e.target.value as any)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 bg-white font-semibold text-gray-900 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                >
                  <option value="ACCEPTED">{t(currentLang, 'accepted')}</option>
                  <option value="CONDITIONAL_ACCEPT">{t(currentLang, 'conditionalAccept')}</option>
                  <option value="REJECTED">{t(currentLang, 'rejectedQuality')}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">
                {t(currentLang, 'visualInspection')} *
              </label>
              <input
                type="text"
                value={visual}
                onChange={e => setVisual(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">
                {t(currentLang, 'remarks')}
              </label>
              <textarea
                rows={2}
                value={inspectorRemarks}
                onChange={e => setInspectorRemarks(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-xl shadow-xs transition-colors cursor-pointer text-xs flex items-center justify-center gap-2"
            >
              <Award className="w-4 h-4" />
              <span>{currentLang === 'mr' ? "अधिकृत गुणवत्ता प्रमाणपत्र नोंदवा व जतन करा" : "Submit Certified Quality Certificate"}</span>
            </button>
          </form>
        </div>
      )}

      {/* TAB 6: QUALITY & WEIGHMENT REPORTS SHEET */}
      {activeTab === 'reports' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="border-b pb-3">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-blue-700" />
              <span>{currentLang === 'mr' ? "एकत्रित काटा वजन व प्रतवारी नोंदवही" : "Consolidated Quality & Weighment Register"}</span>
            </h3>
            <p className="text-xs text-gray-500">
              {currentLang === 'mr' 
                ? "लॉटनिहाय वजन, आर्द्रता, दाणे गुणवत्ता, छायाचित्र पुरावा आणि अधिकृत प्रिंट पावती" 
                : "Complete register of certified scale weights, moisture parameters, photo evidence, and printable APMC slips."}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-600 font-bold border-y border-gray-200">
                <tr>
                  <th className="py-3 px-3">Lot ID</th>
                  <th className="py-3 px-3">{t(currentLang, 'grain')}</th>
                  <th className="py-3 px-3 text-right">Net Weight</th>
                  <th className="py-3 px-3 text-center">Moisture</th>
                  <th className="py-3 px-3 text-center">Damaged</th>
                  <th className="py-3 px-3 text-center">Foreign</th>
                  <th className="py-3 px-3">{t(currentLang, 'grade')}</th>
                  <th className="py-3 px-3">{t(currentLang, 'result')}</th>
                  <th className="py-3 px-3 text-center">Photo</th>
                  <th className="py-3 px-3 text-center">Official Slip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {lots.map(l => {
                  const w = weighments.find(item => item.lotId === l.lotId);
                  const q = qualities.find(item => item.lotId === l.lotId);
                  const p = photos.find(item => item.lotId === l.lotId);
                  return (
                    <tr key={l.lotId} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-3 font-mono font-bold text-blue-900">{l.lotNumber}</td>
                      <td className="py-3 px-3 font-medium">
                        {currentLang === 'mr' ? l.grainNameMr : l.grainName}
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold">
                        {w ? `${w.netActualWeight} Qt` : "-"}
                      </td>
                      <td className="py-3 px-3 text-center font-mono">{q ? `${q.moisturePercentage}%` : "-"}</td>
                      <td className="py-3 px-3 text-center font-mono">{q ? `${q.damagedPercentage}%` : "-"}</td>
                      <td className="py-3 px-3 text-center font-mono">{q ? `${q.foreignMaterialPercentage}%` : "-"}</td>
                      <td className="py-3 px-3 font-bold text-emerald-800">{q?.assignedGrade || "-"}</td>
                      <td className="py-3 px-3">
                        {q && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">
                            {q.inspectionResult}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-center">
                        {p ? (
                          <button
                            onClick={() => onOpenPhotoModal(l)}
                            className="text-emerald-700 hover:text-emerald-900 font-bold"
                          >
                            ✓ View
                          </button>
                        ) : (
                          <button
                            onClick={() => onOpenPhotoModal(l)}
                            className="text-amber-600 hover:text-amber-800 text-[11px] underline"
                          >
                            + Capture
                          </button>
                        )}
                      </td>
                      <td className="py-3 px-3 text-center">
                        <button
                          onClick={() => setSlipModalLot(l)}
                          className="bg-blue-50 text-blue-800 hover:bg-blue-100 px-2 py-1 rounded font-bold text-[11px] cursor-pointer inline-flex items-center gap-1"
                        >
                          <Printer className="w-3 h-3" />
                          <span>Slip</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. DIRECT GATE ENTRY (WALK-IN FARMER) MODAL */}
      {showDirectEntryModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-5 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b pb-2">
              <h4 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                <Truck className="w-4 h-4 text-emerald-700" />
                <span>{currentLang === 'mr' ? "थेट गेट नोंदणी (Walk-In Farmer Gate Entry)" : "Direct Walk-In Farmer Gate Entry"}</span>
              </h4>
              <button
                onClick={() => setShowDirectEntryModal(false)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-gray-500">
              {currentLang === 'mr'
                ? "पूर्व-नोंदणी नसलेल्या शेतकऱ्याचे गेटवर थेट आगमन नोंदवून त्वरित टोकन व लॉट क्रमांक जारी करा."
                : "Register a walk-in farmer directly at the APMC gate and immediately generate queue token & lot."}
            </p>

            <form onSubmit={handleDirectEntrySubmit} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    {t(currentLang, 'farmerName')} *
                  </label>
                  <input
                    type="text"
                    value={walkinName}
                    onChange={e => setWalkinName(e.target.value)}
                    required
                    placeholder="e.g. Tukaram Kisan More"
                    className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    {t(currentLang, 'mobile')} *
                  </label>
                  <input
                    type="tel"
                    pattern="[0-9]{10}"
                    value={walkinMobile}
                    onChange={e => setWalkinMobile(e.target.value)}
                    required
                    placeholder="98XXXXXXXX"
                    className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    {t(currentLang, 'village')}
                  </label>
                  <input
                    type="text"
                    value={walkinVillage}
                    onChange={e => setWalkinVillage(e.target.value)}
                    placeholder="e.g. Baramati Rural"
                    className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    {t(currentLang, 'vehicleNumber')} *
                  </label>
                  <input
                    type="text"
                    value={walkinVehicle}
                    onChange={e => setWalkinVehicle(e.target.value)}
                    required
                    placeholder="MH-12-FC-4921"
                    className="w-full border border-gray-300 rounded-lg p-2.5 font-mono uppercase font-bold focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    {t(currentLang, 'grainType')} *
                  </label>
                  <select
                    value={walkinGrainId}
                    onChange={e => setWalkinGrainId(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-lg p-2.5 bg-white font-semibold focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  >
                    {grains.map(g => (
                      <option key={g.grainId} value={g.grainId}>
                        {currentLang === 'mr' ? g.grainNameMr : g.grainName} ({g.category})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    {t(currentLang, 'quantity')} (Qt) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={walkinQuantity}
                    onChange={e => setWalkinQuantity(e.target.value)}
                    required
                    placeholder="35.0"
                    className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  Collection Gate / Platform
                </label>
                <select
                  value={walkinGate}
                  onChange={e => setWalkinGate(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 bg-white focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                >
                  <option value="Gate No. 2 (Heavy Weighbridge)">Gate No. 2 (Heavy Weighbridge Platform)</option>
                  <option value="Gate No. 1 (Main Yard Gate)">Gate No. 1 (Main Yard Gate)</option>
                  <option value="Gate No. 3 (Fast Track Intake)">Gate No. 3 (Fast Track Intake)</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t">
                <button
                  type="button"
                  onClick={() => setShowDirectEntryModal(false)}
                  className="px-3 py-2 border rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                  {t(currentLang, 'btnCancel')}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>{currentLang === 'mr' ? "गेट टोकन व लॉट तयार करा" : "Issue Token & Generate Lot"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. OFFICIAL APMC GATE PASS & WEIGHMENT SLIP MODAL */}
      {slipModalLot && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 space-y-4 max-h-[92vh] overflow-y-auto border border-gray-300 text-gray-900">
            {/* Header / Seal */}
            <div className="text-center border-b-2 border-emerald-800 pb-3 relative">
              <button
                onClick={() => setSlipModalLot(null)}
                className="absolute right-0 top-0 text-gray-400 hover:text-gray-600 p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="text-[11px] font-black tracking-widest text-amber-600 uppercase">
                महाराष्ट्र शासन • कृषी पणन संचालनालय
              </div>
              <h3 className="text-base font-black text-emerald-950 mt-0.5">
                {t(currentLang, 'mandiName')}
              </h3>
              <div className="text-xs font-bold text-gray-700 bg-emerald-50 inline-block px-3 py-0.5 rounded-full mt-1 border border-emerald-200">
                {currentLang === 'mr' ? "अधिकृत काटा वजन पावती व गेट पास" : "Official Weighbridge Slip & Mandi Gate Pass"}
              </div>
            </div>

            {/* Slip Meta details */}
            {(() => {
              const req = requests.find(r => r.requestId === slipModalLot.requestId);
              const tok = tokens.find(t => t.tokenId === slipModalLot.tokenId);
              const weigh = weighments.find(w => w.lotId === slipModalLot.lotId);
              const quality = qualities.find(q => q.lotId === slipModalLot.lotId);

              return (
                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-200 font-mono text-[11px]">
                    <div>
                      <span className="text-gray-500 block text-[9px] uppercase">Lot Identifier:</span>
                      <strong className="text-emerald-950 font-bold">{slipModalLot.lotNumber}</strong>
                    </div>
                    <div>
                      <span className="text-gray-500 block text-[9px] uppercase">Token & Queue:</span>
                      <strong className="text-blue-900 font-bold">{slipModalLot.tokenNumber}</strong>
                    </div>
                    <div>
                      <span className="text-gray-500 block text-[9px] uppercase">Vehicle No:</span>
                      <strong className="text-gray-800">{tok?.vehicleNumber || "MH-12-FC-4921"}</strong>
                    </div>
                    <div>
                      <span className="text-gray-500 block text-[9px] uppercase">Date & Time:</span>
                      <strong className="text-gray-800">{weigh?.weighmentDate || tok?.arrivalTime || new Date().toISOString().substring(0, 10)}</strong>
                    </div>
                  </div>

                  {/* Farmer Details */}
                  <div className="border border-gray-200 p-2.5 rounded-lg space-y-0.5 bg-white">
                    <div><strong>Farmer:</strong> {slipModalLot.farmerName}</div>
                    <div><strong>Mobile:</strong> {slipModalLot.farmerMobile}</div>
                    <div><strong>Village/Location:</strong> {slipModalLot.village || "Pune APMC Area"}</div>
                    <div><strong>Produce:</strong> {slipModalLot.grainName} ({currentLang === 'mr' ? slipModalLot.grainNameMr : ''})</div>
                  </div>

                  {/* Scale Weights Box */}
                  <div className="border-2 border-emerald-700 rounded-lg p-3 bg-emerald-50/40 space-y-2">
                    <div className="font-bold text-emerald-950 flex items-center justify-between border-b border-emerald-200 pb-1">
                      <span>Electronic Weighbridge Readout:</span>
                      <span className="text-[10px] text-emerald-800 font-mono">{weigh?.scaleIdentifier || "Platform Scale #02"}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="bg-white p-2 rounded border border-emerald-200">
                        <span className="text-[10px] text-gray-500 block">Gross Weight</span>
                        <strong className="text-sm font-mono text-gray-900">{weigh ? `${weigh.grossWeight} Qt` : "—"}</strong>
                      </div>
                      <div className="bg-white p-2 rounded border border-emerald-200">
                        <span className="text-[10px] text-gray-500 block">Tare (Vehicle)</span>
                        <strong className="text-sm font-mono text-gray-900">{weigh ? `${weigh.tareWeight} Qt` : "—"}</strong>
                      </div>
                      <div className="bg-emerald-700 text-white p-2 rounded shadow-2xs">
                        <span className="text-[10px] text-emerald-200 block uppercase font-bold">Net Actual</span>
                        <strong className="text-sm font-mono font-black">{weigh ? `${weigh.netActualWeight} Qt` : "Pending"}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Quality Check Section */}
                  {quality && (
                    <div className="border border-purple-200 bg-purple-50/30 p-2.5 rounded-lg space-y-1">
                      <div className="font-bold text-purple-900 flex justify-between">
                        <span>Quality Certification:</span>
                        <span className="font-mono">{quality.assignedGrade} ({quality.inspectionResult})</span>
                      </div>
                      <div className="grid grid-cols-3 gap-1 text-[11px] text-gray-700">
                        <div>Moisture: <strong>{quality.moisturePercentage}%</strong></div>
                        <div>Damaged: <strong>{quality.damagedPercentage}%</strong></div>
                        <div>Foreign: <strong>{quality.foreignMaterialPercentage}%</strong></div>
                      </div>
                    </div>
                  )}

                  {/* Signatures & Seal */}
                  <div className="pt-4 flex justify-between items-end text-[10px] text-gray-600 border-t border-dashed">
                    <div>
                      <div className="font-mono text-gray-400">QR: {slipModalLot.qrCodeHash.substring(0, 16)}...</div>
                      <div className="text-gray-500">Security: APMC Electronic Tamper-Proof</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-800">{currentUser.fullName}</div>
                      <div className="text-gray-500">Authorized Clerk / Weighbridge Operator</div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end gap-2 pt-3 border-t">
                    <button
                      onClick={() => setSlipModalLot(null)}
                      className="px-3 py-1.5 border rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
                    >
                      {t(currentLang, 'btnCancel')}
                    </button>
                    <button
                      onClick={() => window.print()}
                      className="px-4 py-1.5 bg-blue-800 hover:bg-blue-900 text-white rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <Printer className="w-4 h-4" />
                      <span>{currentLang === 'mr' ? "पावती प्रिंट करा (Print)" : "Print Slip"}</span>
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* 5. WEIGHMENT CORRECTION REQUEST MODAL */}
      {showCorrectionModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-5 space-y-4">
            <h4 className="font-bold text-gray-900 text-sm flex items-center gap-2 border-b pb-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <span>{t(currentLang, 'correctionRequest')}</span>
            </h4>
            <p className="text-xs text-gray-500">
              {currentLang === 'mr' 
                ? "लॉक केलेल्या वजनात बदल करण्यासाठी पर्यवेक्षकांकडे अधिकृत दुरुस्ती विनंती पाठवा." 
                : "Submit formal weighment correction request for supervisor review with audit trail."}
            </p>

            <form onSubmit={handleCorrectionSubmit} className="space-y-3 text-xs">
              <div className="bg-gray-50 p-2.5 rounded text-gray-700">
                <span>{currentLang === 'mr' ? "सध्याचे लॉक वजन:" : "Current Locked Net Weight:"}</span>{" "}
                <strong className="font-mono text-gray-900">{showCorrectionModal.netActualWeight} Qt</strong>
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {currentLang === 'mr' ? "प्रस्तावित नवीन निव्वळ वजन (Qt)" : "Proposed Net Weight (Qt)"} *
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={proposedWeight}
                  onChange={e => setProposedWeight(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {currentLang === 'mr' ? "दुरुस्तीचे कारण" : "Reason for Correction"} *
                </label>
                <textarea
                  rows={2}
                  value={correctionReason}
                  onChange={e => setCorrectionReason(e.target.value)}
                  required
                  placeholder="e.g. Platform tare scale zero-drift recalibration"
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                ></textarea>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCorrectionModal(null)}
                  className="px-3 py-2 border rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                  {t(currentLang, 'btnCancel')}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer"
                >
                  {currentLang === 'mr' ? "विनंती पाठवा" : "Submit Correction Request"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
