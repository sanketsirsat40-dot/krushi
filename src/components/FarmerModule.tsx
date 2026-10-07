import React, { useState } from 'react';
import {
  User, Market, GrainType, MarketPrice, SaleRequest, Lot,
  PurchaseOffer, Purchase, Payment, Complaint, Language
} from '../types';
import { t } from '../translations/i18n';
import {
  TrendingUp, TrendingDown, Minus, PlusCircle, CheckCircle,
  Clock, AlertCircle, FileText, QrCode, CreditCard, MessageSquare,
  Eye, Check, X, ShieldAlert, MapPin, Calendar, IndianRupee
} from 'lucide-react';

interface FarmerModuleProps {
  currentUser: User;
  currentLang: Language;
  markets: Market[];
  grains: GrainType[];
  prices: MarketPrice[];
  requests: SaleRequest[];
  lots: Lot[];
  offers: PurchaseOffer[];
  purchases: Purchase[];
  payments: Payment[];
  complaints: Complaint[];
  onCreateRequest: (req: Partial<SaleRequest>) => void;
  onRespondOffer: (offerId: number, accept: boolean) => void;
  onCreateComplaint: (comp: Partial<Complaint>) => void;
  onOpenReceipt: (purchase: Purchase) => void;
  onOpenQrTrace: (lot: Lot) => void;
}

export const FarmerModule: React.FC<FarmerModuleProps> = ({
  currentUser,
  currentLang,
  markets,
  grains,
  prices,
  requests,
  lots,
  offers,
  purchases,
  payments,
  complaints,
  onCreateRequest,
  onRespondOffer,
  onCreateComplaint,
  onOpenReceipt,
  onOpenQrTrace
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'prices' | 'newRequest' | 'myRequests' | 'offers' | 'payments' | 'complaints'>('dashboard');

  // New Request Form State
  const [selectedMarketId, setSelectedMarketId] = useState<number>(markets[0]?.marketId || 1);
  const [selectedGrainId, setSelectedGrainId] = useState<number>(grains[0]?.grainId || 1);
  const [quantity, setQuantity] = useState<string>('40');
  const [expectedPrice, setExpectedPrice] = useState<string>('4950');
  const [cropYear, setCropYear] = useState<string>('2025-2026 (Kharif)');
  const [sellingDate, setSellingDate] = useState<string>('2026-10-05');
  const [villageLocation, setVillageLocation] = useState<string>(currentUser.village || 'Baramati');
  const [remarks, setRemarks] = useState<string>('Clean dry produce, bagged');
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  // New Complaint Form State
  const [complaintCategory, setComplaintCategory] = useState<Complaint['category']>('WRONG_WEIGHMENT');
  const [complaintSubject, setComplaintSubject] = useState<string>('');
  const [complaintDesc, setComplaintDesc] = useState<string>('');
  const [complaintMsg, setComplaintMsg] = useState<string | null>(null);

  const myRequests = requests.filter(r => r.farmerId === currentUser.userId);
  const pendingRequests = myRequests.filter(r => r.status === 'PENDING');
  const scheduledRequests = myRequests.filter(r => r.status === 'SCHEDULED' || r.status === 'APPROVED');
  const myPurchases = purchases.filter(p => p.farmerId === currentUser.userId);
  const myPayments = payments.filter(p => p.farmerId === currentUser.userId);
  const myComplaints = complaints.filter(c => c.farmerId === currentUser.userId);

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const grainObj = grains.find(g => g.grainId === selectedGrainId);
    onCreateRequest({
      farmerId: currentUser.userId,
      farmerName: currentUser.fullName,
      farmerMobile: currentUser.mobileNumber,
      marketId: selectedMarketId,
      grainId: selectedGrainId,
      grainName: grainObj?.grainName || "Grain",
      grainNameMr: grainObj?.grainNameMr || "धान्य",
      approxQuantity: parseFloat(quantity) || 10,
      unit: "QUINTAL",
      expectedPricePerUnit: parseFloat(expectedPrice) || 0,
      cropYear,
      expectedSellingDate: sellingDate,
      villageLocation,
      remarks,
      status: "PENDING"
    });
    setFormSuccess(
      currentLang === 'mr'
        ? "तुमची धान्य विक्री विनंती यशस्वीरीत्या नोंदवली गेली! पर्यवेक्षकांच्या मंजुरीनंतर आगमन वेळ स्लॉट दिला जाईल."
        : "Sale Request created successfully! Arrival slot will be allocated upon Supervisor approval."
    );
    setTimeout(() => {
      setFormSuccess(null);
      setActiveTab('myRequests');
    }, 1500);
  };

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!complaintSubject.trim() || !complaintDesc.trim()) return;
    onCreateComplaint({
      farmerId: currentUser.userId,
      farmerName: currentUser.fullName,
      category: complaintCategory,
      subject: complaintSubject,
      description: complaintDesc,
      status: "OPEN"
    });
    setComplaintMsg(
      currentLang === 'mr'
        ? "तक्रार नोंदवली गेली! बाजार समिती चौकशी अधिकारी लवकरच निर्णय देतील."
        : "Grievance registered! APMC Inquiry officer will review shortly."
    );
    setComplaintSubject('');
    setComplaintDesc('');
    setTimeout(() => setComplaintMsg(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Navigation tabs */}
      <div className="flex overflow-x-auto border-b border-gray-200 bg-white rounded-xl shadow-xs p-1 gap-1">
        {[
          { id: 'dashboard', labelEn: 'Farmer Dashboard', labelMr: 'शेतकरी डॅशबोर्ड', icon: <FileText className="w-4 h-4" /> },
          { id: 'prices', labelEn: 'Live Market Prices', labelMr: 'थेट बाजार भाव', icon: <TrendingUp className="w-4 h-4" /> },
          { id: 'newRequest', labelEn: 'New Sale Request', labelMr: 'नवीन विक्री विनंती', icon: <PlusCircle className="w-4 h-4" /> },
          { id: 'myRequests', labelEn: 'My Requests', labelMr: 'माझ्या विनंत्या', count: myRequests.length, icon: <Clock className="w-4 h-4" /> },
          { id: 'offers', labelEn: 'Purchase Offers', labelMr: 'दर प्रस्ताव', count: offers.length, icon: <CheckCircle className="w-4 h-4" /> },
          { id: 'payments', labelEn: 'Payments & Receipts', labelMr: 'पेमेंट व खरेदी पावत्या', count: myPurchases.length, icon: <CreditCard className="w-4 h-4" /> },
          { id: 'complaints', labelEn: 'Complaints', labelMr: 'तक्रार निवारण', count: myComplaints.length, icon: <MessageSquare className="w-4 h-4" /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'text-gray-600 hover:text-emerald-950 hover:bg-emerald-50'
            }`}
          >
            {tab.icon}
            <span>{currentLang === 'mr' ? tab.labelMr : tab.labelEn}</span>
            {tab.count !== undefined && (
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                activeTab === tab.id ? 'bg-amber-400 text-emerald-950' : 'bg-gray-200 text-gray-700'
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* TAB 1: DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 text-white rounded-2xl p-6 shadow-md border-b-4 border-amber-400 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
                {currentLang === 'mr' ? "आपले स्वागत आहे" : "Welcome, Farmer Partner"}
              </div>
              <h2 className="text-xl sm:text-2xl font-black">
                {currentLang === 'mr' && currentUser.fullNameMr ? currentUser.fullNameMr : currentUser.fullName}
              </h2>
              <p className="text-xs text-emerald-200 mt-1 flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>{currentUser.village}, {currentUser.taluka}, {currentUser.district}</span>
                <span>•</span>
                <span>{currentUser.mobileNumber}</span>
              </p>
            </div>
            <button
              onClick={() => setActiveTab('newRequest')}
              className="flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 px-4 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t(currentLang, 'createSaleRequest')}</span>
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
              <span className="text-xs text-gray-500 block">{currentLang === 'mr' ? "एकूण विनंत्या" : "Total Requests"}</span>
              <span className="text-2xl font-bold text-gray-900">{myRequests.length}</span>
              <span className="text-[11px] text-amber-600 block mt-1">{pendingRequests.length} {currentLang === 'mr' ? "मंजुरी प्रलंबित" : "pending"}</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
              <span className="text-xs text-gray-500 block">{currentLang === 'mr' ? "निश्चित आगमन स्लॉट" : "Scheduled Arrivals"}</span>
              <span className="text-2xl font-bold text-blue-700">{scheduledRequests.length}</span>
              <span className="text-[11px] text-emerald-700 block mt-1">{currentLang === 'mr' ? "गेट पडताळणी तयार" : "Ready for gate check"}</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
              <span className="text-xs text-gray-500 block">{currentLang === 'mr' ? "खरेदी झालेला माल" : "Procured Lots"}</span>
              <span className="text-2xl font-bold text-emerald-700">{myPurchases.length}</span>
              <span className="text-[11px] text-gray-500 block mt-1">{currentLang === 'mr' ? "पावती उपलब्ध" : "Receipts generated"}</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
              <span className="text-xs text-gray-500 block">{currentLang === 'mr' ? "जमा झालेली रक्कम" : "Disbursed Amount"}</span>
              <span className="text-xl sm:text-2xl font-extrabold text-emerald-800">
                ₹{myPurchases.reduce((acc, p) => acc + p.netPayableAmount, 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </span>
              <span className="text-[11px] text-emerald-600 block mt-1">{currentLang === 'mr' ? "समिती रोख काऊंटर हिशोब" : "Mandi Cash Counter"}</span>
            </div>
          </div>

          {/* High Priority Active Lot Trace */}
          {lots.length > 0 && (
            <div className="bg-white rounded-xl border-2 border-emerald-500/40 p-5 shadow-xs">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b pb-3 mb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                    {currentLang === 'mr' ? "सध्याचा सक्रिय लॉट" : "Active Processing Lot"}
                  </span>
                  <h3 className="text-base font-bold text-gray-900 mt-1">
                    {lots[0].lotNumber} — {currentLang === 'mr' ? lots[0].grainNameMr : lots[0].grainName}
                  </h3>
                </div>
                <button
                  onClick={() => onOpenQrTrace(lots[0])}
                  className="flex items-center gap-1.5 bg-emerald-800 hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                >
                  <QrCode className="w-4 h-4 text-amber-300" />
                  <span>{t(currentLang, 'qrTraceability')}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <span className="text-gray-500 block text-[10px]">{t(currentLang, 'tokenNumber')}</span>
                  <span className="font-bold text-gray-800 font-mono">{lots[0].tokenNumber}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">{t(currentLang, 'status')}</span>
                  <span className="font-semibold text-emerald-700">{lots[0].status}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">{t(currentLang, 'village')}</span>
                  <span className="font-medium text-gray-800">{lots[0].village}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">{t(currentLang, 'date')}</span>
                  <span className="font-medium text-gray-800">{lots[0].createdAt}</span>
                </div>
              </div>
            </div>
          )}

          {/* Quick Price Snapshot Table */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-xs">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-sm text-gray-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-700" />
                <span>{currentLang === 'mr' ? "आजचे बाजार भाव (थोडक्यात)" : "Today's APMC Market Rates"}</span>
              </h3>
              <button
                onClick={() => setActiveTab('prices')}
                className="text-xs text-emerald-700 hover:text-emerald-900 font-bold"
              >
                {currentLang === 'mr' ? "सर्व भाव पहा →" : "View All Rates →"}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {prices.slice(0, 4).map(p => {
                const grain = grains.find(g => g.grainId === p.grainId);
                return (
                  <div key={p.priceId} className="p-3 rounded-lg bg-emerald-50/50 border border-emerald-100 text-xs">
                    <div className="font-bold text-gray-900 mb-1">
                      {currentLang === 'mr' ? grain?.grainNameMr : grain?.grainName}
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="text-gray-500 text-[10px]">{t(currentLang, 'modalPrice')}:</span>
                      <span className="font-bold text-emerald-900 text-sm">₹{p.modalPrice}</span>
                    </div>
                    <div className="text-[10px] text-gray-400 mt-1 flex justify-between">
                      <span>Min: ₹{p.minPrice}</span>
                      <span>Max: ₹{p.maxPrice}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MARKET PRICES */}
      {activeTab === 'prices' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b pb-4">
            <div>
              <h3 className="text-base font-bold text-gray-900">
                {t(currentLang, 'marketPrices')}
              </h3>
              <p className="text-xs text-gray-500">
                {currentLang === 'mr' ? "पुणे मुख्य यार्ड व संलग्न उप-बाजार अधिकृत दैनिक दर" : "Official daily published auction and modal rates"}
              </p>
            </div>
            <span className="text-xs bg-emerald-100 text-emerald-800 font-mono px-2.5 py-1 rounded-full font-semibold">
              Date: 2026-09-30
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-600 font-bold border-y border-gray-200">
                <tr>
                  <th className="py-3 px-4">{t(currentLang, 'grain')}</th>
                  <th className="py-3 px-4">{currentLang === 'mr' ? "प्रकार" : "Category"}</th>
                  <th className="py-3 px-4 text-right">{t(currentLang, 'minPrice')}</th>
                  <th className="py-3 px-4 text-right bg-emerald-50 text-emerald-950">{t(currentLang, 'modalPrice')}</th>
                  <th className="py-3 px-4 text-right">{t(currentLang, 'maxPrice')}</th>
                  <th className="py-3 px-4 text-center">{currentLang === 'mr' ? "प्रवृत्ती" : "Trend"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {prices.map(p => {
                  const grain = grains.find(g => g.grainId === p.grainId);
                  return (
                    <tr key={p.priceId} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4 font-bold text-gray-900">
                        {currentLang === 'mr' ? grain?.grainNameMr : grain?.grainName}
                      </td>
                      <td className="py-3 px-4 text-gray-500">{grain?.category}</td>
                      <td className="py-3 px-4 text-right font-mono text-gray-700">₹{p.minPrice}</td>
                      <td className="py-3 px-4 text-right font-mono font-extrabold text-emerald-900 bg-emerald-50/50 text-sm">
                        ₹{p.modalPrice}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-gray-700">₹{p.maxPrice}</td>
                      <td className="py-3 px-4 text-center">
                        {p.trend === 'up' && (
                          <span className="inline-flex items-center text-emerald-700 font-bold text-[11px] gap-0.5">
                            <TrendingUp className="w-3.5 h-3.5" /> +2.4%
                          </span>
                        )}
                        {p.trend === 'down' && (
                          <span className="inline-flex items-center text-red-600 font-bold text-[11px] gap-0.5">
                            <TrendingDown className="w-3.5 h-3.5" /> -1.2%
                          </span>
                        )}
                        {p.trend === 'stable' && (
                          <span className="inline-flex items-center text-gray-500 font-medium text-[11px] gap-0.5">
                            <Minus className="w-3.5 h-3.5" /> Stable
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: NEW SALE REQUEST FORM */}
      {activeTab === 'newRequest' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs max-w-2xl mx-auto space-y-4">
          <div className="border-b pb-3">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-emerald-700" />
              <span>{t(currentLang, 'createSaleRequest')}</span>
            </h3>
            <p className="text-xs text-gray-500">
              {currentLang === 'mr' 
                ? "आपला शेतमाल विक्रीसाठी नोंदवा. पर्यवेक्षक तपासणीनंतर वाहन आगमनाची तारीख व वेळ निश्चित करतील." 
                : "Register grain for sale. APMC Supervisor will approve and assign your arrival queue slot."}
            </p>
          </div>

          {formSuccess && (
            <div className="bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs p-3 rounded-lg flex items-center gap-2 animate-in fade-in">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>{formSuccess}</span>
            </div>
          )}

          <form onSubmit={handleRequestSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {t(currentLang, 'marketYard')} *
                </label>
                <select
                  value={selectedMarketId}
                  onChange={e => setSelectedMarketId(Number(e.target.value))}
                  className="w-full border border-gray-300 rounded-lg p-2.5 bg-white text-gray-900 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                >
                  {markets.map(m => (
                    <option key={m.marketId} value={m.marketId}>
                      {currentLang === 'mr' ? m.marketNameMr : m.marketName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {t(currentLang, 'grainType')} *
                </label>
                <select
                  value={selectedGrainId}
                  onChange={e => setSelectedGrainId(Number(e.target.value))}
                  className="w-full border border-gray-300 rounded-lg p-2.5 bg-white text-gray-900 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                >
                  {grains.map(g => (
                    <option key={g.grainId} value={g.grainId}>
                      {currentLang === 'mr' ? g.grainNameMr : g.grainName} ({g.category})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {t(currentLang, 'approxQuantity')} *
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={quantity}
                  onChange={e => setQuantity(e.target.value)}
                  required
                  placeholder="e.g. 45"
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden font-mono"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {t(currentLang, 'expectedPrice')}
                </label>
                <input
                  type="number"
                  step="10"
                  value={expectedPrice}
                  onChange={e => setExpectedPrice(e.target.value)}
                  placeholder="e.g. 4900"
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {t(currentLang, 'sellingDate')} *
                </label>
                <input
                  type="date"
                  value={sellingDate}
                  onChange={e => setSellingDate(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {t(currentLang, 'cropYear')} *
                </label>
                <input
                  type="text"
                  value={cropYear}
                  onChange={e => setCropYear(e.target.value)}
                  required
                  placeholder="2025-2026 (Kharif)"
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">
                {t(currentLang, 'village')} *
              </label>
              <input
                type="text"
                value={villageLocation}
                onChange={e => setVillageLocation(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">
                {t(currentLang, 'remarks')}
              </label>
              <textarea
                rows={2}
                value={remarks}
                onChange={e => setRemarks(e.target.value)}
                placeholder="Quality details, bag condition, etc."
                className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-800 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-md transition-colors cursor-pointer text-xs"
            >
              {t(currentLang, 'submitRequest')}
            </button>
          </form>
        </div>
      )}

      {/* TAB 4: MY REQUESTS */}
      {activeTab === 'myRequests' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="flex justify-between items-center border-b pb-3">
            <h3 className="text-base font-bold text-gray-900">
              {t(currentLang, 'requestHistory')}
            </h3>
            <button
              onClick={() => setActiveTab('newRequest')}
              className="flex items-center gap-1 text-xs font-bold text-emerald-800 hover:text-emerald-950"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t(currentLang, 'createSaleRequest')}</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-600 font-bold border-y border-gray-200">
                <tr>
                  <th className="py-3 px-3">Req ID</th>
                  <th className="py-3 px-3">{t(currentLang, 'grain')}</th>
                  <th className="py-3 px-3 text-right">{t(currentLang, 'quantity')}</th>
                  <th className="py-3 px-3">{t(currentLang, 'sellingDate')}</th>
                  <th className="py-3 px-3">{currentLang === 'mr' ? "वेळ व गेट" : "Slot & Gate"}</th>
                  <th className="py-3 px-3">{t(currentLang, 'status')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {myRequests.map(r => (
                  <tr key={r.requestId} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-3 font-mono font-bold text-emerald-900">{r.requestCode}</td>
                    <td className="py-3 px-3 font-semibold text-gray-900">
                      {currentLang === 'mr' ? r.grainNameMr : r.grainName}
                    </td>
                    <td className="py-3 px-3 text-right font-mono">{r.approxQuantity} Qt</td>
                    <td className="py-3 px-3 text-gray-600">{r.expectedSellingDate}</td>
                    <td className="py-3 px-3">
                      {r.arrivalSlot ? (
                        <div className="text-[11px] leading-tight text-gray-800">
                          <span className="font-semibold text-emerald-800">{r.arrivalSlot.scheduledTimeSlot}</span>
                          <span className="block text-[10px] text-gray-500">{r.arrivalSlot.collectionGate}</span>
                        </div>
                      ) : (
                        <span className="text-gray-400 italic text-[11px]">
                          {r.status === 'REJECTED' ? r.rejectionReason : "Awaiting schedule"}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        r.status === 'PENDING' ? 'bg-amber-100 text-amber-800' :
                        r.status === 'APPROVED' ? 'bg-blue-100 text-blue-800' :
                        r.status === 'SCHEDULED' ? 'bg-indigo-100 text-indigo-800' :
                        r.status === 'ARRIVED' ? 'bg-emerald-100 text-emerald-800' :
                        r.status === 'REJECTED' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: PURCHASE OFFERS */}
      {activeTab === 'offers' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="border-b pb-3">
            <h3 className="text-base font-bold text-gray-900">
              {t(currentLang, 'purchaseOffer')}
            </h3>
            <p className="text-xs text-gray-500">
              {currentLang === 'mr' 
                ? "समितीने गुणवत्ता चाचणी व बाजार भावानुसार दिलेले अधिकृत खरेदी दर प्रस्ताव" 
                : "Official APMC Sanctioned purchase offers based on certified weighment and grading."}
            </p>
          </div>

          {offers.length === 0 ? (
            <div className="p-8 text-center text-gray-400 text-xs">
              {currentLang === 'mr' ? "सध्या कोणताही नवीन दर प्रस्ताव प्रलंबित नाही" : "No pending purchase offers at this moment."}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {offers.map(off => {
                const relatedLot = lots.find(l => l.lotId === off.lotId) || lots[0];
                return (
                  <div key={off.offerId} className="border border-emerald-200 rounded-xl p-4 bg-emerald-50/40 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-mono text-xs font-bold text-emerald-900">{off.offerCode}</span>
                        <div className="font-bold text-gray-900 text-sm mt-0.5">
                          {relatedLot?.lotNumber}
                        </div>
                      </div>
                      <span className="text-[10px] bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded">
                        {off.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs bg-white p-3 rounded-lg border border-gray-100">
                      <div>
                        <span className="text-gray-500 block text-[10px]">{t(currentLang, 'offeredRate')}</span>
                        <span className="font-bold text-emerald-800 text-sm">₹{off.offeredRatePerUnit}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 block text-[10px]">{t(currentLang, 'totalAmount')}</span>
                        <span className="font-extrabold text-gray-900 text-sm">₹{off.totalOfferAmount.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    {off.status === 'PENDING_FARMER_ACCEPTANCE' ? (
                      <div className="flex gap-2 pt-1">
                        <button
                          onClick={() => onRespondOffer(off.offerId, true)}
                          className="flex-1 flex items-center justify-center gap-1 bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2 rounded-lg text-xs transition-colors cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{t(currentLang, 'btnAcceptOffer')}</span>
                        </button>
                        <button
                          onClick={() => onRespondOffer(off.offerId, false)}
                          className="flex-1 flex items-center justify-center gap-1 bg-red-100 hover:bg-red-200 text-red-800 font-bold py-2 rounded-lg text-xs transition-colors cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>{t(currentLang, 'btnRejectOffer')}</span>
                        </button>
                      </div>
                    ) : (
                      <div className="text-[11px] text-emerald-800 font-semibold bg-emerald-100/70 p-2 rounded text-center">
                        ✓ {currentLang === 'mr' ? "हा दर प्रस्ताव शेतकऱ्याने स्वीकारला आहे" : "Offer accepted by farmer"}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 6: PAYMENTS & DIGITAL RECEIPTS */}
      {activeTab === 'payments' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="border-b pb-3">
            <h3 className="text-base font-bold text-gray-900">
              {t(currentLang, 'digitalReceipt')} & {t(currentLang, 'paymentStatus')}
            </h3>
            <p className="text-xs text-gray-500">
              {currentLang === 'mr' 
                ? "अधिकृत खरेदी पावत्या (Form-J) व समिती रोख काऊंटर हिशोब नोंदी" 
                : "Itemized purchase vouchers and APMC cash counter settlement tracking."}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-600 font-bold border-y border-gray-200">
                <tr>
                  <th className="py-3 px-3">Voucher #</th>
                  <th className="py-3 px-3">{t(currentLang, 'grain')}</th>
                  <th className="py-3 px-3 text-right">{t(currentLang, 'netWeight')}</th>
                  <th className="py-3 px-3 text-right">{t(currentLang, 'netPayable')}</th>
                  <th className="py-3 px-3">{t(currentLang, 'paymentStatus')}</th>
                  <th className="py-3 px-3 text-center">{t(currentLang, 'action')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {myPurchases.map(pur => {
                  const pay = myPayments.find(p => p.purchaseId === pur.purchaseId);
                  return (
                    <tr key={pur.purchaseId} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-3 font-mono font-bold text-emerald-900">{pur.purchaseCode}</td>
                      <td className="py-3 px-3 font-semibold text-gray-900">
                        {currentLang === 'mr' ? pur.grainNameMr : pur.grainName}
                      </td>
                      <td className="py-3 px-3 text-right font-mono">{pur.verifiedQuantity} Qt</td>
                      <td className="py-3 px-3 text-right font-mono font-black text-emerald-900 text-sm">
                        ₹{pur.netPayableAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          pay?.paymentStatus === 'PAID' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {pay?.paymentStatus || "PROCESSING"}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <button
                          onClick={() => onOpenReceipt(pur)}
                          className="inline-flex items-center gap-1 bg-emerald-800 hover:bg-emerald-700 text-white px-2.5 py-1 rounded text-xs font-semibold cursor-pointer"
                        >
                          <FileText className="w-3 h-3" />
                          <span>{t(currentLang, 'digitalReceipt')}</span>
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

      {/* TAB 7: COMPLAINTS & GRIEVANCES */}
      {activeTab === 'complaints' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Lodge Complaint Form */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b pb-3">
              <MessageSquare className="w-5 h-5 text-amber-600" />
              <span>{t(currentLang, 'lodgeComplaint')}</span>
            </h3>

            {complaintMsg && (
              <div className="bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs p-3 rounded-lg flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>{complaintMsg}</span>
              </div>
            )}

            <form onSubmit={handleComplaintSubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {t(currentLang, 'complaintCategory')} *
                </label>
                <select
                  value={complaintCategory}
                  onChange={e => setComplaintCategory(e.target.value as any)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 bg-white text-gray-900 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                >
                  <option value="WRONG_WEIGHMENT">{t(currentLang, 'wrongWeighment')}</option>
                  <option value="QUALITY_ISSUE">{t(currentLang, 'qualityDispute')}</option>
                  <option value="PAYMENT_DELAY">{t(currentLang, 'paymentDelay')}</option>
                  <option value="PRICE_ISSUE">Market Price Discrepancy</option>
                  <option value="OTHER">{t(currentLang, 'otherIssue')}</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {currentLang === 'mr' ? "तक्रारीचा विषय" : "Subject"} *
                </label>
                <input
                  type="text"
                  value={complaintSubject}
                  onChange={e => setComplaintSubject(e.target.value)}
                  required
                  placeholder="e.g. Weighbridge calibration difference"
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  {currentLang === 'mr' ? "तपशीलवार वर्णन" : "Detailed Description"} *
                </label>
                <textarea
                  rows={3}
                  value={complaintDesc}
                  onChange={e => setComplaintDesc(e.target.value)}
                  required
                  placeholder="Provide date, vehicle or lot details..."
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2.5 rounded-xl shadow-xs transition-colors cursor-pointer text-xs"
              >
                {t(currentLang, 'lodgeComplaint')}
              </button>
            </form>
          </div>

          {/* History of Complaints */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-gray-900 border-b pb-3">
              {currentLang === 'mr' ? "माझ्या तक्रारी व निवारण स्थिती" : "My Complaints & Official Decisions"}
            </h3>

            {myComplaints.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-6">
                {currentLang === 'mr' ? "कोणतीही तक्रार नोंदवलेली नाही" : "No complaints recorded."}
              </p>
            ) : (
              <div className="space-y-3">
                {myComplaints.map(c => (
                  <div key={c.complaintId} className="border border-gray-200 rounded-xl p-3.5 text-xs bg-gray-50/50 space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="font-mono font-bold text-gray-800">{c.complaintCode}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        c.status === 'RESOLVED' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {c.status}
                      </span>
                    </div>
                    <div className="font-semibold text-gray-900">{c.subject}</div>
                    <p className="text-gray-600 text-[11px]">{c.description}</p>
                    {c.officialResponse && (
                      <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded text-[11px] text-emerald-950 mt-1">
                        <strong>{t(currentLang, 'officialResponse')}:</strong> {c.officialResponse}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
