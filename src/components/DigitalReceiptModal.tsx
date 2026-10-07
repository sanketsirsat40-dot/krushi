import React from 'react';
import { Purchase, Payment, Lot, Weighment, QualityCheck, Language } from '../types';
import { t } from '../translations/i18n';
import { Printer, Download, X, CheckCircle, ShieldCheck, ZoomIn, FileText } from 'lucide-react';

interface DigitalReceiptModalProps {
  purchase: Purchase;
  payment?: Payment;
  lot?: Lot;
  weighment?: Weighment;
  quality?: QualityCheck;
  currentLang: Language;
  onClose: () => void;
}

export const DigitalReceiptModal: React.FC<DigitalReceiptModalProps> = ({
  purchase,
  payment,
  lot,
  weighment,
  quality,
  currentLang,
  onClose
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Modal Dialog Container constrained to screen viewport */}
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[92vh] sm:max-h-[90vh] flex flex-col overflow-hidden border border-gray-200 my-auto print:max-h-none print:h-auto print:overflow-visible print:border-none print:shadow-none print:m-0">
        
        {/* Sticky Action Header (Always stays pinned at top of modal) */}
        <div className="bg-emerald-950 text-white p-3.5 sm:p-4 flex items-center justify-between border-b border-emerald-800 shrink-0 print:hidden z-10">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="truncate">
              <span className="font-bold text-sm block truncate">
                {currentLang === 'mr' ? "डिजिटल शेतमाल खरेदी पावती (Form-J)" : "Official APMC Procurement Receipt (Form-J)"}
              </span>
              <span className="text-[11px] text-emerald-300 font-mono">
                {purchase.purchaseCode}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 px-3.5 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer shadow-sm active:scale-95"
              title="Print Receipt"
            >
              <Printer className="w-4 h-4" />
              <span>{t(currentLang, 'btnPrint')}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-emerald-900/80 hover:bg-emerald-800 text-white transition-colors cursor-pointer"
              title="Close (बंद करा)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Receipt Body - Stays within screen viewport */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-6 bg-slate-100/60 print:p-0 print:bg-white print:overflow-visible">
          <div 
            id="printable-mandi-receipt" 
            className="bg-white text-gray-900 border-2 sm:border-4 border-double border-emerald-900 p-4 sm:p-7 rounded-xl shadow-xs relative print:border-2 print:shadow-none print:p-4"
          >
            {/* Watermark in background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04] overflow-hidden">
              <span className="text-6xl sm:text-8xl font-black text-emerald-950 rotate-[-30deg] select-none">
                APMC MAHA
              </span>
            </div>

            {/* Receipt Header */}
            <div className="text-center border-b-2 border-emerald-900 pb-3 sm:pb-4 mb-4">
              <div className="text-[10px] sm:text-xs font-bold tracking-widest text-emerald-800 uppercase mb-1">
                {currentLang === 'mr' ? "महाराष्ट्र शासन • कृषी पणन संचालनालय" : "Government of Maharashtra • Directorate of Agricultural Marketing"}
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-emerald-950 leading-tight">
                {currentLang === 'mr' ? "कृषी उत्पन्न बाजार समिती, पुणे" : "Agricultural Produce Market Committee, Pune"}
              </h2>
              <p className="text-[11px] sm:text-xs text-gray-600 mt-0.5">
                गुलटेकडी मुख्य बाजार यार्ड, पुणे ४११०३७ | फोन: ०२०-२४२६८०००
              </p>
              <div className="mt-2 inline-block bg-amber-100 text-amber-950 px-3 sm:px-4 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-extrabold uppercase border border-amber-300 shadow-xs">
                {currentLang === 'mr' ? "शेतकरी धान्य खरेदी व पेमेंट पावती (Form-J)" : "Farmer Grain Procurement & Settlement Voucher (Form-J)"}
              </div>
            </div>

            {/* Voucher Metadata Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs mb-4 bg-slate-50/80 p-3 sm:p-3.5 rounded-lg border border-gray-200">
              <div className="space-y-1">
                <p className="flex justify-between sm:justify-start sm:gap-2">
                  <span className="text-gray-500">{currentLang === 'mr' ? "पावती क्रमांक:" : "Voucher No:"}</span>
                  <strong className="font-mono text-gray-900">{purchase.purchaseCode}</strong>
                </p>
                <p className="flex justify-between sm:justify-start sm:gap-2">
                  <span className="text-gray-500">{currentLang === 'mr' ? "लॉट क्रमांक:" : "Lot ID:"}</span>
                  <strong className="font-mono text-emerald-800">{lot?.lotNumber || `LOT-2026-0000${purchase.lotId}`}</strong>
                </p>
                <p className="flex justify-between sm:justify-start sm:gap-2">
                  <span className="text-gray-500">{currentLang === 'mr' ? "शेतकऱ्याचे नाव:" : "Farmer Name:"}</span>
                  <strong className="text-gray-900">{purchase.farmerName}</strong>
                </p>
              </div>
              <div className="space-y-1 sm:text-right border-t sm:border-t-0 pt-2 sm:pt-0 border-gray-200">
                <p className="flex justify-between sm:justify-end sm:gap-2">
                  <span className="text-gray-500">{currentLang === 'mr' ? "खरेदी दिनांक:" : "Date & Time:"}</span>
                  <strong className="text-gray-900">{purchase.purchaseDate}</strong>
                </p>
                <p className="flex justify-between sm:justify-end sm:gap-2">
                  <span className="text-gray-500">{currentLang === 'mr' ? "पेमेंट संदर्भ ID:" : "Payment Ref:"}</span>
                  <strong className="font-mono text-[11px] text-gray-900">{payment?.paymentReference || "APMC-PENDING"}</strong>
                </p>
                <p className="flex justify-between sm:justify-end sm:gap-2">
                  <span className="text-gray-500">{currentLang === 'mr' ? "वितरण पद्धत:" : "Disbursement Mode:"}</span>
                  <strong className="text-emerald-700">{currentLang === 'mr' ? "समिती रोख काऊंटर (Mandi Cash Counter)" : "Mandi Cash Counter Settlement"}</strong>
                </p>
              </div>
            </div>

            {/* Itemized Table with horizontal scrolling safeguard on mobile */}
            <div className="overflow-x-auto -mx-1 sm:mx-0 mb-4">
              <table className="w-full text-xs border border-collapse border-gray-300 min-w-[420px]">
                <thead>
                  <tr className="bg-emerald-900 text-white">
                    <th className="border p-2 text-left w-8">#</th>
                    <th className="border p-2 text-left">{currentLang === 'mr' ? "शेतमाल व वाण" : "Commodity Description"}</th>
                    <th className="border p-2 text-right">{currentLang === 'mr' ? "निव्वळ वजन (Qt)" : "Verified Net Wt (Qt)"}</th>
                    <th className="border p-2 text-right">{currentLang === 'mr' ? "दर (₹/Qt)" : "Rate (₹/Qt)"}</th>
                    <th className="border p-2 text-right">{currentLang === 'mr' ? "रक्कम (₹)" : "Amount (₹)"}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2 text-center">1</td>
                    <td className="border p-2">
                      <div className="font-bold text-gray-900">
                        {currentLang === 'mr' ? purchase.grainNameMr : purchase.grainName}
                      </div>
                      {quality && (
                        <div className="text-[10px] text-gray-500 mt-0.5">
                          {currentLang === 'mr' ? "दर्जा:" : "Grade:"} {quality.assignedGrade} | {currentLang === 'mr' ? "आर्द्रता:" : "Moisture:"} {quality.moisturePercentage}%
                        </div>
                      )}
                    </td>
                    <td className="border p-2 text-right font-mono font-bold">{purchase.verifiedQuantity.toFixed(2)}</td>
                    <td className="border p-2 text-right font-mono">₹{purchase.applicableRate.toLocaleString('en-IN')}</td>
                    <td className="border p-2 text-right font-mono font-bold text-gray-900">
                      ₹{purchase.grossAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Deductions Breakdown & Net Payable */}
            <div className="flex justify-end mb-5">
              <div className="w-full sm:w-80 text-xs space-y-1.5 border border-gray-200 p-3 sm:p-3.5 rounded-lg bg-gray-50">
                <div className="flex justify-between">
                  <span className="text-gray-600">{currentLang === 'mr' ? "एकूण देय रक्कम (Gross):" : "Gross Amount:"}</span>
                  <span className="font-mono font-semibold">₹{purchase.grossAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-gray-500 text-[11px]">
                  <span>{currentLang === 'mr' ? "बाजार समिती सेस (०.५%):" : "APMC Mandi Cess (0.5%):"}</span>
                  <span className="font-mono text-red-600">- ₹{purchase.deductionsMandiCess.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500 text-[11px]">
                  <span>{currentLang === 'mr' ? "हमाली व उतराई खर्च:" : "Handling & Unloading:"}</span>
                  <span className="font-mono text-red-600">- ₹{purchase.deductionsHandlingUnloading.toFixed(2)}</span>
                </div>
                <div className="border-t-2 border-emerald-900/30 pt-2 flex justify-between font-black text-emerald-950 text-sm">
                  <span>{currentLang === 'mr' ? "शेतकऱ्यास निव्वळ देय (Net):" : "Net Payable to Farmer:"}</span>
                  <span className="font-mono text-emerald-800 text-base">
                    ₹{purchase.netPayableAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>

            {/* Signatures & Seal */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 sm:pt-6 border-t border-dashed border-gray-300 text-center text-[10px] sm:text-[11px] text-gray-600">
              <div>
                <div className="h-8 sm:h-10"></div>
                <div className="border-t border-gray-400 pt-1">
                  {currentLang === 'mr' ? "शेतकरी सही / अंगठा" : "Farmer Signature"}
                </div>
              </div>
              <div>
                <div className="h-8 sm:h-10 flex items-center justify-center">
                  <div className="w-14 sm:w-16 h-8 sm:h-10 border-2 border-emerald-800 rounded-full flex items-center justify-center text-[7px] sm:text-[8px] font-black text-emerald-900 uppercase rotate-[-5deg] bg-emerald-50/50">
                    APMC PUNE
                  </div>
                </div>
                <div className="border-t border-gray-400 pt-1">
                  {currentLang === 'mr' ? "समिती अधिकृत शिक्का" : "APMC Official Seal"}
                </div>
              </div>
              <div>
                <div className="h-8 sm:h-10 flex items-center justify-center font-serif italic text-emerald-950 text-xs sm:text-sm font-bold">
                  Sunil V. Jadhav
                </div>
                <div className="border-t border-gray-400 pt-1">
                  {currentLang === 'mr' ? "अधिकृत खरेदी कारकून" : "Authorized Officer"}
                </div>
              </div>
            </div>

            {/* Official Statutory Notice */}
            <div className="mt-4 pt-2 border-t text-[10px] text-gray-400 text-center">
              {t(currentLang, 'statutoryNotice')}
            </div>
          </div>
        </div>

        {/* Modal Bottom Close Action Bar (Helpful for mobile users) */}
        <div className="bg-slate-100 border-t border-gray-200 p-2.5 sm:p-3 flex items-center justify-between shrink-0 print:hidden text-xs text-gray-500">
          <span className="hidden sm:inline">
            {currentLang === 'mr' ? "ही पावती अधिकृत कायदेशीर दस्तऐवज आहे." : "This digital voucher is an official statutory record."}
          </span>
          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 bg-emerald-800 hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{t(currentLang, 'btnPrint')}</span>
            </button>
            <button
              onClick={onClose}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer"
            >
              {currentLang === 'mr' ? "बंद करा" : "Close"}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
