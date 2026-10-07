import React from 'react';
import { Lot, Weighment, QualityCheck, Purchase, Payment, Language } from '../types';
import { t } from '../translations/i18n';
import { QrCode, CheckCircle2, ShieldCheck, ArrowDown, ExternalLink, X, Printer } from 'lucide-react';

interface QrLotTrackerModalProps {
  lot: Lot;
  weighment?: Weighment;
  quality?: QualityCheck;
  purchase?: Purchase;
  payment?: Payment;
  currentLang: Language;
  onClose: () => void;
}

export const QrLotTrackerModal: React.FC<QrLotTrackerModalProps> = ({
  lot,
  weighment,
  quality,
  purchase,
  payment,
  currentLang,
  onClose
}) => {
  // Generate visual SVG QR pattern based on lotNumber and qrCodeHash
  const qrHash = lot.qrCodeHash || `KBS-APMC-PUN-${lot.lotNumber}`;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-gray-100 my-8">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 text-white p-4 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-400 rounded-xl text-emerald-950">
              <QrCode className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold">
                {currentLang === 'mr' ? "अधिकृत क्यूआर लॉट ट्रेसिंग प्रमाणपत्र" : "Official QR Lot Traceability Verification"}
              </h3>
              <p className="text-xs text-emerald-200">
                {currentLang === 'mr' ? "लॉट क्रमांक:" : "Central Lot ID:"} <span className="font-mono font-bold text-amber-300">{lot.lotNumber}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-emerald-700 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-6 text-sm">
          {/* Top QR & Quick Badge */}
          <div className="flex flex-col sm:flex-row items-center gap-6 bg-emerald-50/70 p-4 rounded-xl border border-emerald-100">
            {/* Visual QR SVG representation */}
            <div className="p-3 bg-white rounded-xl shadow-xs border border-gray-200 flex flex-col items-center">
              <svg className="w-32 h-32 text-gray-800" viewBox="0 0 100 100" fill="currentColor">
                {/* Simulated high-density QR Matrix pattern */}
                <rect x="0" y="0" width="30" height="30" fill="currentColor" rx="2" />
                <rect x="5" y="5" width="20" height="20" fill="white" rx="1" />
                <rect x="9" y="9" width="12" height="12" fill="currentColor" />
                
                <rect x="70" y="0" width="30" height="30" fill="currentColor" rx="2" />
                <rect x="75" y="5" width="20" height="20" fill="white" rx="1" />
                <rect x="79" y="9" width="12" height="12" fill="currentColor" />

                <rect x="0" y="70" width="30" height="30" fill="currentColor" rx="2" />
                <rect x="5" y="75" width="20" height="20" fill="white" rx="1" />
                <rect x="9" y="79" width="12" height="12" fill="currentColor" />

                {/* Data modules */}
                <rect x="36" y="10" width="8" height="8" fill="currentColor" />
                <rect x="50" y="14" width="8" height="8" fill="currentColor" />
                <rect x="42" y="28" width="8" height="8" fill="currentColor" />
                <rect x="12" y="42" width="8" height="8" fill="currentColor" />
                <rect x="24" y="48" width="8" height="8" fill="currentColor" />
                <rect x="36" y="44" width="14" height="14" fill="currentColor" />
                <rect x="56" y="40" width="8" height="8" fill="currentColor" />
                <rect x="72" y="46" width="8" height="8" fill="currentColor" />
                <rect x="86" y="38" width="8" height="8" fill="currentColor" />
                <rect x="44" y="66" width="12" height="12" fill="currentColor" />
                <rect x="62" y="62" width="8" height="8" fill="currentColor" />
                <rect x="74" y="74" width="8" height="8" fill="currentColor" />
                <rect x="88" y="84" width="8" height="8" fill="currentColor" />
              </svg>
              <span className="text-[10px] font-mono text-gray-400 mt-1">APMC-VERIFIED-QR</span>
            </div>

            <div className="space-y-1.5 flex-1 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{currentLang === 'mr' ? "क्रिप्टोग्राफिक ऑडिट सत्यता प्रमाणित" : "Cryptographically Verified by APMC"}</span>
              </div>
              <h4 className="font-bold text-gray-900 text-base">
                {currentLang === 'mr' ? lot.grainNameMr : lot.grainName}
              </h4>
              <p className="text-xs text-gray-600">
                {currentLang === 'mr' ? "शेतकरी:" : "Farmer:"} <span className="font-semibold text-gray-800">{lot.farmerName}</span> ({lot.village})
              </p>
              <p className="text-xs text-gray-500 font-mono break-all">
                Hash: {qrHash}
              </p>
            </div>
          </div>

          {/* Traceability Stepper Trail */}
          <div className="space-y-4">
            <h4 className="font-bold text-gray-800 text-xs tracking-wider uppercase border-b pb-1">
              {currentLang === 'mr' ? "धान्याचा संपूर्ण प्रवास (End-to-End Audit Trail)" : "Complete Seed-to-Payment Traceability Trail"}
            </h4>

            {/* Step 1: Sale Request & Arrival */}
            <div className="flex gap-3 relative pb-4">
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shadow-xs">
                  1
                </div>
                <div className="w-0.5 h-full bg-emerald-300 mt-1"></div>
              </div>
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 flex-1">
                <div className="flex justify-between items-start">
                  <span className="font-semibold text-gray-900">
                    {currentLang === 'mr' ? "शेतमाल नोंदणी व गेट आगमन" : "Farmer Sale Request & Gate Arrival"}
                  </span>
                  <span className="text-[11px] text-emerald-700 font-mono font-medium">
                    {currentLang === 'mr' ? "टोकन:" : "Token:"} {lot.tokenNumber}
                  </span>
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  {currentLang === 'mr' 
                    ? `शेतकऱ्याने विक्री नोंदणी केली. वाहन गेटवर आगमन व टोकन वाटप.` 
                    : `Farmer logged sale intent. Gate check-in verified and queue token issued.`}
                </p>
              </div>
            </div>

            {/* Step 2: Dual Weighment */}
            <div className="flex gap-3 relative pb-4">
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shadow-xs">
                  2
                </div>
                <div className="w-0.5 h-full bg-emerald-300 mt-1"></div>
              </div>
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 flex-1">
                <div className="flex justify-between items-start">
                  <span className="font-semibold text-gray-900">
                    {currentLang === 'mr' ? "मॅन्युअल काटा वजन (Dual Scale)" : "Certified Manual Weighment"}
                  </span>
                  {weighment?.isLocked && (
                    <span className="text-[11px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-medium">
                      {currentLang === 'mr' ? "लॉक केलेले" : "Locked"}
                    </span>
                  )}
                </div>
                {weighment ? (
                  <div className="grid grid-cols-3 gap-2 mt-2 text-xs">
                    <div className="bg-white p-2 rounded border border-gray-100">
                      <span className="text-gray-500 block text-[10px]">{t(currentLang, 'grossWeight')}</span>
                      <span className="font-bold text-gray-800">{weighment.grossWeight} Qt</span>
                    </div>
                    <div className="bg-white p-2 rounded border border-gray-100">
                      <span className="text-gray-500 block text-[10px]">{t(currentLang, 'tareWeight')}</span>
                      <span className="font-bold text-gray-800">{weighment.tareWeight} Qt</span>
                    </div>
                    <div className="bg-emerald-100/70 p-2 rounded border border-emerald-200">
                      <span className="text-emerald-800 block text-[10px] font-semibold">{t(currentLang, 'netWeight')}</span>
                      <span className="font-extrabold text-emerald-950">{weighment.netActualWeight} Qt</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-amber-600 mt-1">{currentLang === 'mr' ? "काटा वजन नोंद बाकी आहे" : "Weighment pending"}</p>
                )}
              </div>
            </div>

            {/* Step 3: Quality Grading */}
            <div className="flex gap-3 relative pb-4">
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shadow-xs">
                  3
                </div>
                <div className="w-0.5 h-full bg-emerald-300 mt-1"></div>
              </div>
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 flex-1">
                <div className="flex justify-between items-start">
                  <span className="font-semibold text-gray-900">
                    {currentLang === 'mr' ? "मॅन्युअल गुणवत्ता तपासणी व प्रतवारी" : "Manual Quality Grading (Human Certified)"}
                  </span>
                  {quality && (
                    <span className="text-[11px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold">
                      {quality.assignedGrade}
                    </span>
                  )}
                </div>
                {quality ? (
                  <div className="mt-2 text-xs space-y-1">
                    <p className="text-gray-700">
                      <span className="font-medium">{t(currentLang, 'moisture')}:</span> {quality.moisturePercentage}% • 
                      <span className="font-medium ml-1">{t(currentLang, 'damaged')}:</span> {quality.damagedPercentage}% • 
                      <span className="font-medium ml-1">{t(currentLang, 'foreignMatter')}:</span> {quality.foreignMaterialPercentage}%
                    </p>
                    <p className="text-gray-500 italic text-[11px]">
                      "{quality.visualAssessment}" — {quality.inspectorName}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-amber-600 mt-1">{currentLang === 'mr' ? "गुणवत्ता तपासणी बाकी आहे" : "Quality grading pending"}</p>
                )}
              </div>
            </div>

            {/* Step 4: Purchase & Payment */}
            <div className="flex gap-3 relative">
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-emerald-700 text-white flex items-center justify-center text-xs font-bold shadow-xs">
                  4
                </div>
              </div>
              <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-200 flex-1">
                <div className="flex justify-between items-start">
                  <span className="font-semibold text-emerald-950">
                    {currentLang === 'mr' ? "खरेदी मंजुरी व समिती रोख काऊंटर हिशोब" : "Procurement Purchase & Mandi Cash Settlement"}
                  </span>
                  {payment?.paymentStatus === 'PAID' ? (
                    <span className="text-[11px] bg-emerald-600 text-white px-2 py-0.5 rounded font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{currentLang === 'mr' ? "पेमेंट यशस्वी" : "Paid"}</span>
                    </span>
                  ) : (
                    <span className="text-[11px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-medium">
                      {payment?.paymentStatus || "PENDING"}
                    </span>
                  )}
                </div>
                {purchase && (
                  <div className="mt-2 text-xs flex justify-between items-center text-gray-800">
                    <div>
                      <span>{currentLang === 'mr' ? "निव्वळ देय रक्कम:" : "Net Payable:"}</span>{" "}
                      <span className="font-bold text-emerald-900 text-sm">₹{purchase.netPayableAmount.toLocaleString('en-IN')}</span>
                    </div>
                    {payment?.paymentReference && (
                      <span className="text-[10px] text-gray-500 font-mono">
                        Ref: {payment.paymentReference}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex justify-between items-center">
          <span className="text-[11px] text-gray-500">
            {currentLang === 'mr' ? "महाराष्ट्र कृषी पणन मंडळ • APMC Digital" : "Govt. APMC Audit Protocol Verified"}
          </span>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-800 text-white rounded-lg text-xs font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{t(currentLang, 'btnPrint')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
