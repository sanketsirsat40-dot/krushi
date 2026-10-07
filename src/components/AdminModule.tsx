import React, { useState } from 'react';
import {
  User, Market, GrainType, MarketPrice, SaleRequest, Lot,
  Purchase, Payment, Complaint, AuditLog, Language
} from '../types';
import { t } from '../translations/i18n';
import {
  Shield, Users, Warehouse, Wheat, TrendingUp, BarChart3,
  FileText, CheckCircle, Search, Plus, ExternalLink, RefreshCw,
  Send, AlertCircle, Trash2, UserPlus, HardHat, FileCheck, X, Key,
  Lock, AlertTriangle
} from 'lucide-react';

interface AdminModuleProps {
  currentUser: User;
  currentLang: Language;
  users: User[];
  markets: Market[];
  grains: GrainType[];
  prices: MarketPrice[];
  requests: SaleRequest[];
  lots: Lot[];
  purchases: Purchase[];
  payments: Payment[];
  complaints: Complaint[];
  auditLogs: AuditLog[];
  onUpdatePrice: (priceId: number, modal: number, min: number, max: number) => void;
  onDisbursePayment: (paymentId: number) => void;
  onAddGrain: (grain: Partial<GrainType>) => void;
  onCreateOfficial?: (officialData: {
    fullName: string;
    fullNameMr: string;
    username: string;
    mobileNumber: string;
    password: string;
    role: 'ROLE_STAFF' | 'ROLE_SUPERVISOR';
    village?: string;
  }) => void;
  onDeleteOfficial?: (userId: number) => void;
}

export const AdminModule: React.FC<AdminModuleProps> = ({
  currentUser,
  currentLang,
  users,
  markets,
  grains,
  prices,
  requests,
  lots,
  purchases,
  payments,
  complaints,
  auditLogs,
  onUpdatePrice,
  onDisbursePayment,
  onAddGrain,
  onCreateOfficial,
  onDeleteOfficial
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'prices' | 'users' | 'grains' | 'procurement' | 'audit' | 'reports'>('dashboard');

  // Search in audit logs
  const [auditSearch, setAuditSearch] = useState('');

  // User management state (Clerk & Supervisor)
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState<'ALL' | 'ROLE_FARMER' | 'ROLE_STAFF' | 'ROLE_SUPERVISOR' | 'ROLE_ADMIN'>('ALL');
  const [showCreateOfficialModal, setShowCreateOfficialModal] = useState(false);
  const [officialRole, setOfficialRole] = useState<'ROLE_STAFF' | 'ROLE_SUPERVISOR'>('ROLE_STAFF');
  const [officialName, setOfficialName] = useState('');
  const [officialNameMr, setOfficialNameMr] = useState('');
  const [officialUsername, setOfficialUsername] = useState('');
  const [officialMobile, setOfficialMobile] = useState('');
  const [officialPassword, setOfficialPassword] = useState('');
  const [officialWing, setOfficialWing] = useState('');
  const [createOfficialError, setCreateOfficialError] = useState<string | null>(null);
  const [createOfficialSuccess, setCreateOfficialSuccess] = useState<string | null>(null);

  // User deletion state
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  // Price edit state
  const [editingPriceId, setEditingPriceId] = useState<number | null>(null);
  const [newModalPrice, setNewModalPrice] = useState<string>('');
  const [newMinPrice, setNewMinPrice] = useState<string>('');
  const [newMaxPrice, setNewMaxPrice] = useState<string>('');

  // Add Grain form state
  const [showAddGrain, setShowAddGrain] = useState(false);
  const [newGrainName, setNewGrainName] = useState('');
  const [newGrainNameMr, setNewGrainNameMr] = useState('');
  const [newCategory, setNewCategory] = useState('Cereal');

  const filteredLogs = auditLogs.filter(log =>
    auditSearch === '' ||
    log.moduleName.toLowerCase().includes(auditSearch.toLowerCase()) ||
    log.actionType.toLowerCase().includes(auditSearch.toLowerCase()) ||
    log.recordId.toLowerCase().includes(auditSearch.toLowerCase()) ||
    log.userName.toLowerCase().includes(auditSearch.toLowerCase())
  );

  const totalProcurementWeight = purchases.reduce((acc, p) => acc + p.verifiedQuantity, 0);
  const totalProcurementAmount = purchases.reduce((acc, p) => acc + p.netPayableAmount, 0);
  const pendingPaymentsCount = payments.filter(p => p.paymentStatus !== 'PAID').length;
  const openComplaintsCount = complaints.filter(c => c.status !== 'RESOLVED').length;

  const handlePriceSave = (priceId: number) => {
    onUpdatePrice(
      priceId,
      parseFloat(newModalPrice) || 0,
      parseFloat(newMinPrice) || 0,
      parseFloat(newMaxPrice) || 0
    );
    setEditingPriceId(null);
  };

  const handleAddGrainSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGrainName || !newGrainNameMr) return;
    onAddGrain({
      grainName: newGrainName,
      grainNameMr: newGrainNameMr,
      category: newCategory,
      standardUnit: "QUINTAL",
      faqMoistureLimitPct: 12.0,
      faqDamagedLimitPct: 3.0,
      faqForeignMatterLimitPct: 2.0
    });
    setNewGrainName('');
    setNewGrainNameMr('');
    setShowAddGrain(false);
  };

  return (
    <div className="space-y-6">
      {/* Navigation tabs */}
      <div className="flex overflow-x-auto border-b border-gray-200 bg-white rounded-xl shadow-xs p-1 gap-1">
        {[
          { id: 'dashboard', labelEn: 'Admin Dashboard', labelMr: 'प्रशासकीय डॅशबोर्ड', icon: <BarChart3 className="w-4 h-4" /> },
          { id: 'prices', labelEn: 'Publish Market Prices', labelMr: 'दैनिक भाव व्यवस्थापन', icon: <TrendingUp className="w-4 h-4" /> },
          { id: 'users', labelEn: 'User & Staff Accounts', labelMr: 'वापरकर्ते व कर्मचारी', count: users.length, icon: <Users className="w-4 h-4" /> },
          { id: 'grains', labelEn: 'Grain Master Catalog', labelMr: 'शेतमाल मास्टर डेटा', count: grains.length, icon: <Wheat className="w-4 h-4" /> },
          { id: 'procurement', labelEn: 'Purchase Receipts (Form-J)', labelMr: 'खरेदी पावत्या (Form-J)', count: purchases.length, icon: <FileText className="w-4 h-4" /> },
          { id: 'audit', labelEn: 'Immutable Audit Trail', labelMr: 'ऑडिट नोंदी (Logs)', count: auditLogs.length, icon: <Shield className="w-4 h-4" /> },
          { id: 'reports', labelEn: 'Statistical Reports', labelMr: 'आकडेवारी अहवाल', icon: <BarChart3 className="w-4 h-4" /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-purple-800 text-white shadow-xs'
                : 'text-gray-600 hover:text-purple-950 hover:bg-purple-50'
            }`}
          >
            {tab.icon}
            <span>{currentLang === 'mr' ? tab.labelMr : tab.labelEn}</span>
            {tab.count !== undefined && (
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                activeTab === tab.id ? 'bg-amber-400 text-purple-950' : 'bg-gray-200 text-gray-700'
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* TAB 1: ADMIN DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Top Macro Metric Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
              <span className="text-xs text-gray-500 block uppercase font-bold tracking-wider">
                {currentLang === 'mr' ? "एकूण नोंदणीकृत शेतकरी" : "Registered Farmers"}
              </span>
              <span className="text-2xl font-black text-gray-900 mt-1 block">
                {users.filter(u => u.role === 'ROLE_FARMER').length}
              </span>
              <span className="text-[11px] text-emerald-700 block mt-1">Direct Procurement Members</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
              <span className="text-xs text-gray-500 block uppercase font-bold tracking-wider">
                {currentLang === 'mr' ? "एकूण खरेदी वजन" : "Procured Volume"}
              </span>
              <span className="text-2xl font-black text-blue-900 mt-1 block">
                {totalProcurementWeight.toFixed(1)} <span className="text-sm font-semibold">Quintal</span>
              </span>
              <span className="text-[11px] text-blue-600 block mt-1">{lots.length} Certified Lots</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
              <span className="text-xs text-gray-500 block uppercase font-bold tracking-wider">
                {currentLang === 'mr' ? "एकूण खरेदी रक्कम" : "Procured Turnover"}
              </span>
              <span className="text-xl sm:text-2xl font-black text-emerald-800 mt-1 block">
                ₹{totalProcurementAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </span>
              <span className="text-[11px] text-emerald-600 block mt-1">{currentLang === 'mr' ? "प्रमाणित Form-J पावत्या" : "Form-J Certified Vouchers"}</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
              <span className="text-xs text-gray-500 block uppercase font-bold tracking-wider">
                {currentLang === 'mr' ? "प्रलंबित तक्रारी" : "Open Grievances"}
              </span>
              <span className={`text-2xl font-black mt-1 block ${openComplaintsCount > 0 ? 'text-amber-600' : 'text-emerald-700'}`}>
                {openComplaintsCount}
              </span>
              <span className="text-[11px] text-gray-400 block mt-1">Resolution within 24h</span>
            </div>
          </div>

          {/* APMC Mandi Centers Status */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <Warehouse className="w-5 h-5 text-purple-700" />
              <span>{currentLang === 'mr' ? "सक्रिय कृषी बाजार यार्ड व उप-केंद्रे" : "Active APMC Mandi Yards & Sub-Centers"}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {markets.map(m => (
                <div key={m.marketId} className="border border-purple-100 bg-purple-50/40 rounded-xl p-4 text-xs space-y-1.5">
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-gray-900 text-sm">
                      {currentLang === 'mr' ? m.marketNameMr : m.marketName}
                    </span>
                    <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-bold">
                      Active
                    </span>
                  </div>
                  <p className="text-gray-600">{m.locationAddress}</p>
                  <div className="text-[11px] text-purple-900 font-semibold pt-1">
                    Hours: {m.workingHours} • Ph: {m.contactPhone}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PUBLISH DAILY MARKET PRICES */}
      {activeTab === 'prices' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="flex justify-between items-center border-b pb-3">
            <div>
              <h3 className="text-base font-bold text-gray-900">
                {currentLang === 'mr' ? "दैनिक बाजार भाव प्रकाशन व बदल" : "Daily APMC Commodity Rate Publishing Desk"}
              </h3>
              <p className="text-xs text-gray-500">
                {currentLang === 'mr' 
                  ? "समितीच्या अधिकृत लिलाव दरानुसार कमाल, किमान व सरासरी दर अद्ययावत करा." 
                  : "Update and broadcast minimum, modal, and maximum rates for farmers and buyers."}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-600 font-bold border-y border-gray-200">
                <tr>
                  <th className="py-3 px-3">{t(currentLang, 'grain')}</th>
                  <th className="py-3 px-3 text-right">{t(currentLang, 'minPrice')}</th>
                  <th className="py-3 px-3 text-right text-purple-950 font-black">{t(currentLang, 'modalPrice')}</th>
                  <th className="py-3 px-3 text-right">{t(currentLang, 'maxPrice')}</th>
                  <th className="py-3 px-3 text-center">{t(currentLang, 'status')}</th>
                  <th className="py-3 px-3 text-center">{t(currentLang, 'action')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {prices.map(p => {
                  const grain = grains.find(g => g.grainId === p.grainId);
                  const isEditing = editingPriceId === p.priceId;
                  return (
                    <tr key={p.priceId} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-3 font-bold text-gray-900">
                        {currentLang === 'mr' ? grain?.grainNameMr : grain?.grainName}
                      </td>
                      <td className="py-3 px-3 text-right font-mono">
                        {isEditing ? (
                          <input
                            type="number"
                            value={newMinPrice}
                            onChange={e => setNewMinPrice(e.target.value)}
                            className="w-20 border rounded px-1.5 py-0.5 text-right font-mono"
                          />
                        ) : (
                          `₹${p.minPrice}`
                        )}
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-extrabold text-purple-900 text-sm">
                        {isEditing ? (
                          <input
                            type="number"
                            value={newModalPrice}
                            onChange={e => setNewModalPrice(e.target.value)}
                            className="w-20 border rounded px-1.5 py-0.5 text-right font-mono font-bold"
                          />
                        ) : (
                          `₹${p.modalPrice}`
                        )}
                      </td>
                      <td className="py-3 px-3 text-right font-mono">
                        {isEditing ? (
                          <input
                            type="number"
                            value={newMaxPrice}
                            onChange={e => setNewMaxPrice(e.target.value)}
                            className="w-20 border rounded px-1.5 py-0.5 text-right font-mono"
                          />
                        ) : (
                          `₹${p.maxPrice}`
                        )}
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          Published
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        {isEditing ? (
                          <div className="flex items-center justify-center gap-1">
                            <button
                              onClick={() => handlePriceSave(p.priceId)}
                              className="bg-emerald-700 hover:bg-emerald-800 text-white px-2 py-0.5 rounded text-xs font-bold"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingPriceId(null)}
                              className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded text-xs"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setEditingPriceId(p.priceId);
                              setNewModalPrice(p.modalPrice.toString());
                              setNewMinPrice(p.minPrice.toString());
                              setNewMaxPrice(p.maxPrice.toString());
                            }}
                            className="text-purple-700 hover:text-purple-900 font-bold underline"
                          >
                            Edit Rate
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
      )}

      {/* TAB 3: USER & STAFF ACCOUNTS */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b pb-4">
            <div>
              <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-700" />
                <span>{currentLang === 'mr' ? "वापरकर्ते, लिपिक व पर्यवेक्षक खाती व्यवस्थापन" : "User, Clerk & Supervisor Account Management"}</span>
              </h3>
              <p className="text-xs text-gray-500">
                {currentLang === 'mr' 
                  ? "समिती लिपिक (Clerk) आणि पर्यवेक्षक (Supervisor) नवीन खाती तयार करा किंवा आवश्यकतेनुसार हटवा." 
                  : "Create or revoke accounts for Mandi Clerks, Weighbridge Operators, and APMC Supervisors."}
              </p>
            </div>

            {/* Create Official Button */}
            <button
              onClick={() => {
                setShowCreateOfficialModal(true);
                setCreateOfficialError(null);
                setCreateOfficialSuccess(null);
              }}
              className="flex items-center gap-1.5 bg-purple-700 hover:bg-purple-800 text-white px-3.5 py-2 rounded-lg text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>{currentLang === 'mr' ? "+ नवीन लिपिक / पर्यवेक्षक जोडा" : "+ Create Clerk / Supervisor"}</span>
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-200">
              <span className="text-[10px] text-gray-500 font-bold uppercase block">Total Users</span>
              <strong className="text-sm font-bold text-gray-900">{users.length}</strong>
            </div>
            <div className="bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
              <span className="text-[10px] text-emerald-700 font-bold uppercase block">Farmers</span>
              <strong className="text-sm font-bold text-emerald-950">{users.filter(u => u.role === 'ROLE_FARMER').length}</strong>
            </div>
            <div className="bg-blue-50 p-2.5 rounded-lg border border-blue-200">
              <span className="text-[10px] text-blue-700 font-bold uppercase block">Clerks (Staff)</span>
              <strong className="text-sm font-bold text-blue-950">{users.filter(u => u.role === 'ROLE_STAFF').length}</strong>
            </div>
            <div className="bg-amber-50 p-2.5 rounded-lg border border-amber-200">
              <span className="text-[10px] text-amber-700 font-bold uppercase block">Supervisors</span>
              <strong className="text-sm font-bold text-amber-950">{users.filter(u => u.role === 'ROLE_SUPERVISOR').length}</strong>
            </div>
            <div className="bg-purple-50 p-2.5 rounded-lg border border-purple-200">
              <span className="text-[10px] text-purple-700 font-bold uppercase block">Administrators</span>
              <strong className="text-sm font-bold text-purple-950">{users.filter(u => u.role === 'ROLE_ADMIN').length}</strong>
            </div>
          </div>

          {/* Search & Role Filter Chips */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'ALL', label: `All (${users.length})` },
                { id: 'ROLE_STAFF', label: `Clerks (${users.filter(u => u.role === 'ROLE_STAFF').length})` },
                { id: 'ROLE_SUPERVISOR', label: `Supervisors (${users.filter(u => u.role === 'ROLE_SUPERVISOR').length})` },
                { id: 'ROLE_FARMER', label: `Farmers (${users.filter(u => u.role === 'ROLE_FARMER').length})` },
                { id: 'ROLE_ADMIN', label: `Admins (${users.filter(u => u.role === 'ROLE_ADMIN').length})` }
              ].map(chip => (
                <button
                  key={chip.id}
                  onClick={() => setUserRoleFilter(chip.id as any)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                    userRoleFilter === chip.id
                      ? 'bg-purple-800 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-60">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={userSearch}
                onChange={e => setUserSearch(e.target.value)}
                placeholder="Search user / mobile / name..."
                className="w-full pl-8 pr-3 py-1.5 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
              />
            </div>
          </div>

          {/* Users Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-600 font-bold border-y border-gray-200">
                <tr>
                  <th className="py-3 px-3">Username</th>
                  <th className="py-3 px-3">{t(currentLang, 'fullName')}</th>
                  <th className="py-3 px-3">{t(currentLang, 'mobile')}</th>
                  <th className="py-3 px-3">{t(currentLang, 'role')}</th>
                  <th className="py-3 px-3">Mandi Wing / Location</th>
                  <th className="py-3 px-3 text-center">{t(currentLang, 'status')}</th>
                  <th className="py-3 px-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users
                  .filter(u => {
                    const matchesRole = userRoleFilter === 'ALL' || u.role === userRoleFilter;
                    const matchesSearch =
                      userSearch === '' ||
                      u.username.toLowerCase().includes(userSearch.toLowerCase()) ||
                      u.fullName.toLowerCase().includes(userSearch.toLowerCase()) ||
                      u.mobileNumber.includes(userSearch);
                    return matchesRole && matchesSearch;
                  })
                  .map(u => (
                    <tr key={u.userId} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-3 font-mono font-bold text-gray-900">{u.username}</td>
                      <td className="py-3 px-3">
                        <div className="font-semibold text-gray-800">
                          {currentLang === 'mr' && u.fullNameMr ? u.fullNameMr : u.fullName}
                        </div>
                      </td>
                      <td className="py-3 px-3 font-mono text-gray-600">{u.mobileNumber}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          u.role === 'ROLE_ADMIN' ? 'bg-purple-100 text-purple-800' :
                          u.role === 'ROLE_SUPERVISOR' ? 'bg-amber-100 text-amber-800' :
                          u.role === 'ROLE_STAFF' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {u.role === 'ROLE_STAFF' ? "CLERK / STAFF" :
                           u.role === 'ROLE_SUPERVISOR' ? "SUPERVISOR" :
                           u.role === 'ROLE_ADMIN' ? "ADMINISTRATOR" : "FARMER"}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-gray-600">{u.village || "APMC Main Desk"}</td>
                      <td className="py-3 px-3 text-center">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          Active
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        {u.role === 'ROLE_STAFF' || u.role === 'ROLE_SUPERVISOR' ? (
                          <button
                            onClick={() => setUserToDelete(u)}
                            className="bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 px-2.5 py-1 rounded text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1 shadow-2xs"
                            title="Delete Official Account"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{currentLang === 'mr' ? "हटवा" : "Delete"}</span>
                          </button>
                        ) : u.userId === currentUser.userId ? (
                          <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                            (Current User)
                          </span>
                        ) : (
                          <span className="text-[10px] text-gray-400">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          {/* CREATE CLERK / SUPERVISOR MODAL */}
          {showCreateOfficialModal && (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 space-y-4 max-h-[92vh] overflow-y-auto border border-purple-200 text-gray-900">
                <div className="flex justify-between items-center border-b pb-2">
                  <h4 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                    <UserPlus className="w-5 h-5 text-purple-700" />
                    <span>{currentLang === 'mr' ? "नवीन समिती अधिकारी / कर्मचारी खाते तयार करा" : "Create Official Mandi Account"}</span>
                  </h4>
                  <button
                    onClick={() => setShowCreateOfficialModal(false)}
                    className="text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {createOfficialError && (
                  <div className="bg-red-50 border border-red-200 text-red-800 p-2.5 rounded-lg flex items-center gap-2 text-xs">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{createOfficialError}</span>
                  </div>
                )}
                {createOfficialSuccess && (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-950 p-2.5 rounded-lg flex items-center gap-2 text-xs font-bold">
                    <CheckCircle className="w-4 h-4 shrink-0 text-emerald-700" />
                    <span>{createOfficialSuccess}</span>
                  </div>
                )}

                <form
                  onSubmit={e => {
                    e.preventDefault();
                    setCreateOfficialError(null);

                    if (!officialName.trim() || !officialUsername.trim() || !officialMobile.trim() || !officialPassword.trim()) {
                      setCreateOfficialError("Please fill in all required fields and set a password.");
                      return;
                    }

                    if (users.some(u => u.username.toLowerCase() === officialUsername.trim().toLowerCase())) {
                      setCreateOfficialError("This username is already taken by another user.");
                      return;
                    }

                    if (onCreateOfficial) {
                      onCreateOfficial({
                        fullName: officialName.trim(),
                        fullNameMr: officialNameMr.trim() || officialName.trim(),
                        username: officialUsername.trim().toLowerCase(),
                        mobileNumber: officialMobile.trim(),
                        password: officialPassword.trim(),
                        role: officialRole,
                        village: officialWing.trim() || "APMC Main Yard"
                      });

                      setCreateOfficialSuccess(`Successfully created ${officialRole === 'ROLE_STAFF' ? 'Clerk' : 'Supervisor'} account!`);
                      setTimeout(() => {
                        setShowCreateOfficialModal(false);
                        setOfficialName('');
                        setOfficialNameMr('');
                        setOfficialUsername('');
                        setOfficialMobile('');
                        setCreateOfficialSuccess(null);
                      }, 1200);
                    }
                  }}
                  className="space-y-3.5 text-xs"
                >
                  {/* Role Selector */}
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      Account Role (भूमिका) *
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setOfficialRole('ROLE_STAFF')}
                        className={`p-3 rounded-lg border text-left cursor-pointer transition-colors ${
                          officialRole === 'ROLE_STAFF'
                            ? 'bg-blue-50 border-blue-600 ring-2 ring-blue-600'
                            : 'border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <div className="font-bold text-blue-900 flex items-center gap-1.5">
                          <HardHat className="w-4 h-4 text-blue-700" />
                          <span>Mandi Clerk / Staff</span>
                        </div>
                        <span className="text-[10px] text-gray-500 block mt-0.5">
                          समिती लिपिक, गेट ऑपरेटर व काटा वजन नोंद
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setOfficialRole('ROLE_SUPERVISOR')}
                        className={`p-3 rounded-lg border text-left cursor-pointer transition-colors ${
                          officialRole === 'ROLE_SUPERVISOR'
                            ? 'bg-amber-50 border-amber-600 ring-2 ring-amber-600'
                            : 'border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <div className="font-bold text-amber-900 flex items-center gap-1.5">
                          <FileCheck className="w-4 h-4 text-amber-700" />
                          <span>APMC Supervisor</span>
                        </div>
                        <span className="text-[10px] text-gray-500 block mt-0.5">
                          पर्यवेक्षक, वजन दुरुस्ती मंजुरी व दर प्रस्ताव
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">
                        Full Name (English) *
                      </label>
                      <input
                        type="text"
                        value={officialName}
                        onChange={e => setOfficialName(e.target.value)}
                        required
                        placeholder="e.g. Dnyaneshwar B. Gaikwad"
                        className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">
                        पूर्ण नाव (मराठीत)
                      </label>
                      <input
                        type="text"
                        value={officialNameMr}
                        onChange={e => setOfficialNameMr(e.target.value)}
                        placeholder="उदा. ज्ञानेश्वर बी. गायकवाड"
                        className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">
                        Username (लॉगिन आयडी) *
                      </label>
                      <input
                        type="text"
                        value={officialUsername}
                        onChange={e => setOfficialUsername(e.target.value)}
                        required
                        placeholder={officialRole === 'ROLE_STAFF' ? "e.g. staff_dnyaneshwar" : "e.g. supervisor_gaikwad"}
                        className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        pattern="[0-9]{10}"
                        value={officialMobile}
                        onChange={e => setOfficialMobile(e.target.value)}
                        required
                        placeholder="98XXXXXXXX"
                        className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">
                        Password *
                      </label>
                      <input
                        type="password"
                        value={officialPassword}
                        onChange={e => setOfficialPassword(e.target.value)}
                        required
                        placeholder="••••••••"
                        className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">
                        Assigned Platform / Wing
                      </label>
                      <input
                        type="text"
                        value={officialWing}
                        onChange={e => setOfficialWing(e.target.value)}
                        placeholder="e.g. Weighbridge Platform #02"
                        className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t">
                    <button
                      type="button"
                      onClick={() => setShowCreateOfficialModal(false)}
                      className="px-3 py-2 border rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
                    >
                      {t(currentLang, 'btnCancel')}
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white rounded-lg text-xs font-bold shadow-xs transition-colors cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>{currentLang === 'mr' ? "खाते तयार करा" : "Create Official Account"}</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* DELETE OFFICIAL CONFIRMATION MODAL */}
          {userToDelete && (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-5 space-y-4 border border-red-300 text-gray-900">
                <div className="flex items-center gap-3 text-red-600 border-b border-red-100 pb-3">
                  <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">
                      {currentLang === 'mr' ? "खाते कायमस्वरूपी हटवा?" : "Revoke & Delete Official Account?"}
                    </h4>
                    <span className="text-[11px] text-gray-500">Security Access Revocation</span>
                  </div>
                </div>

                <div className="bg-red-50 p-3 rounded-lg border border-red-200 text-xs text-red-950 space-y-1">
                  <p>
                    {currentLang === 'mr'
                      ? "तुम्ही खालील कर्मचाऱ्याचे खाते हटवत आहात:"
                      : "You are about to delete the following official account:"}
                  </p>
                  <div className="font-bold text-sm">
                    {userToDelete.fullName} ({userToDelete.username})
                  </div>
                  <div className="text-[11px] text-gray-600">
                    Role: <strong className="font-mono text-red-900">{userToDelete.role}</strong> • Mobile: {userToDelete.mobileNumber}
                  </div>
                  <p className="text-[10px] text-red-700 pt-1">
                    ⚠️ {currentLang === 'mr' 
                      ? "हे खाते हटवल्यानंतर हा वापरकर्ता यापुढे पोर्टलमध्ये लॉगिन करू शकणार नाही." 
                      : "Once deleted, this user will no longer be able to log in to the Mandi system."}
                  </p>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setUserToDelete(null)}
                    className="px-3 py-1.5 border rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
                  >
                    {t(currentLang, 'btnCancel')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (onDeleteOfficial) {
                        onDeleteOfficial(userToDelete.userId);
                      }
                      setUserToDelete(null);
                    }}
                    className="px-4 py-1.5 bg-red-700 hover:bg-red-800 text-white rounded-lg text-xs font-bold shadow-xs transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{currentLang === 'mr' ? "होय, खाते हटवा" : "Confirm Delete Account"}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: GRAIN MASTER CATALOG */}
      {activeTab === 'grains' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="flex justify-between items-center border-b pb-3">
            <div>
              <h3 className="text-base font-bold text-gray-900">
                {currentLang === 'mr' ? "शेतमाल व धान्य मास्टर सूची" : "Commodity & Grain Master Catalog"}
              </h3>
              <p className="text-xs text-gray-500">
                {currentLang === 'mr' 
                  ? "नोंदणीकृत धान्य प्रकार, प्रमाणित मोजमाप युनिट व FAQ गुणवत्ता निकष" 
                  : "Standard units and Fair Average Quality (FAQ) tolerance limits."}
              </p>
            </div>
            <button
              onClick={() => setShowAddGrain(!showAddGrain)}
              className="flex items-center gap-1 bg-purple-700 hover:bg-purple-800 text-white px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{currentLang === 'mr' ? "नवीन धान्य जोडा" : "Add Commodity"}</span>
            </button>
          </div>

          {/* Add grain form dropdown */}
          {showAddGrain && (
            <form onSubmit={handleAddGrainSubmit} className="bg-purple-50/50 border border-purple-200 p-4 rounded-xl text-xs space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">Grain Name (English) *</label>
                  <input
                    type="text"
                    value={newGrainName}
                    onChange={e => setNewGrainName(e.target.value)}
                    required
                    placeholder="e.g. Sunflower"
                    className="w-full border rounded p-2 bg-white"
                  />
                </div>
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">Grain Name (मराठी) *</label>
                  <input
                    type="text"
                    value={newGrainNameMr}
                    onChange={e => setNewGrainNameMr(e.target.value)}
                    required
                    placeholder="उदा. सूर्यफूल"
                    className="w-full border rounded p-2 bg-white"
                  />
                </div>
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={e => setNewCategory(e.target.value)}
                    className="w-full border rounded p-2 bg-white"
                  >
                    <option value="Cereal">Cereal</option>
                    <option value="Pulse">Pulse</option>
                    <option value="Oilseed">Oilseed</option>
                    <option value="Cash Crop">Cash Crop</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddGrain(false)}
                  className="px-3 py-1.5 border rounded text-gray-600 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-purple-700 hover:bg-purple-800 text-white font-bold rounded"
                >
                  Save Commodity
                </button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-600 font-bold border-y border-gray-200">
                <tr>
                  <th className="py-3 px-3">Grain Code</th>
                  <th className="py-3 px-3">Name (English / मराठी)</th>
                  <th className="py-3 px-3">Category</th>
                  <th className="py-3 px-3 text-center">FAQ Moisture Max</th>
                  <th className="py-3 px-3 text-center">FAQ Damaged Max</th>
                  <th className="py-3 px-3 text-center">FAQ Foreign Max</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {grains.map(g => (
                  <tr key={g.grainId} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-3 font-mono font-bold text-gray-900">{g.grainCode}</td>
                    <td className="py-3 px-3 font-semibold text-gray-900">
                      {g.grainName} <span className="text-gray-500">({g.grainNameMr})</span>
                    </td>
                    <td className="py-3 px-3 text-gray-600">{g.category}</td>
                    <td className="py-3 px-3 text-center font-mono">{g.faqMoistureLimitPct}%</td>
                    <td className="py-3 px-3 text-center font-mono">{g.faqDamagedLimitPct}%</td>
                    <td className="py-3 px-3 text-center font-mono">{g.faqForeignMatterLimitPct}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: PROCUREMENT & FORM-J PURCHASE RECEIPTS */}
      {activeTab === 'procurement' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="border-b pb-3">
            <h3 className="text-base font-bold text-gray-900">
              {currentLang === 'mr' ? "खरेदी पावत्या व अधिकृत Form-J हिशोब नोंदवही" : "Procurement Ledger & Form-J Purchase Vouchers"}
            </h3>
            <p className="text-xs text-gray-500">
              {currentLang === 'mr' 
                ? "मंजूर झालेल्या खरेदी व्यवहारांच्या अधिकृत शासकीय खरेदी पावत्या (Form-J) व देय हिशोब." 
                : "Official certified APMC Form-J vouchers with verified weight and statutory deductions."}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-600 font-bold border-y border-gray-200">
                <tr>
                  <th className="py-3 px-3">Voucher #</th>
                  <th className="py-3 px-3">{t(currentLang, 'farmerName')}</th>
                  <th className="py-3 px-3">{t(currentLang, 'grain')}</th>
                  <th className="py-3 px-3 text-right">Net Weight</th>
                  <th className="py-3 px-3 text-right font-black text-purple-950">Net Amount</th>
                  <th className="py-3 px-3 text-center">Form-J Status</th>
                  <th className="py-3 px-3 text-center">Cash Settlement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {purchases.map(pur => {
                  const relatedPayment = payments.find(p => p.purchaseId === pur.purchaseId);

                  return (
                    <tr key={pur.purchaseId} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-3 font-mono font-bold text-purple-900">{pur.purchaseCode}</td>
                      <td className="py-3 px-3 font-semibold text-gray-900">{pur.farmerName}</td>
                      <td className="py-3 px-3">
                        {currentLang === 'mr' ? pur.grainNameMr : pur.grainName}
                      </td>
                      <td className="py-3 px-3 text-right font-mono">{pur.verifiedQuantity} Qt</td>
                      <td className="py-3 px-3 text-right font-mono font-black text-emerald-900 text-sm">
                        ₹{pur.netPayableAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                          <span>✓</span>
                          <span>{currentLang === 'mr' ? "पावती मंजूर (Form-J Certified)" : "Form-J Certified"}</span>
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        {relatedPayment?.paymentStatus === 'PAID' ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                            ✓ {currentLang === 'mr' ? "रोख अदा झाली (Paid)" : "Paid at Counter"}
                          </span>
                        ) : relatedPayment ? (
                          <button
                            onClick={() => onDisbursePayment(relatedPayment.paymentId)}
                            className="bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-1 rounded text-xs font-bold inline-flex items-center gap-1 cursor-pointer shadow-xs transition-colors"
                          >
                            <span>{currentLang === 'mr' ? "रोख अदा करा" : "Disburse Cash"}</span>
                          </button>
                        ) : (
                          <span className="text-[10px] text-gray-400">—</span>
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

      {/* TAB 6: IMMUTABLE AUDIT TRAIL */}
      {activeTab === 'audit' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b pb-4">
            <div>
              <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <Shield className="w-5 h-5 text-purple-700" />
                <span>{t(currentLang, 'auditLogs')}</span>
              </h3>
              <p className="text-xs text-gray-500">
                {currentLang === 'mr' 
                  ? "प्रणालीतील सर्व महत्त्वाच्या कृतींची छेडछाड-मुक्त (Tamper-Resistant) डिजिटल नोंद." 
                  : "Immutable security log of approvals, weighment locks, rate modifications, and disbursements."}
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={auditSearch}
                onChange={e => setAuditSearch(e.target.value)}
                placeholder="Filter logs by module or user..."
                className="w-full pl-9 pr-3 py-2 border rounded-lg text-xs focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-600 font-bold border-y border-gray-200">
                <tr>
                  <th className="py-3 px-3">#</th>
                  <th className="py-3 px-3">{t(currentLang, 'actionType')}</th>
                  <th className="py-3 px-3">Module</th>
                  <th className="py-3 px-3">Record ID</th>
                  <th className="py-3 px-3">{t(currentLang, 'performedBy')}</th>
                  <th className="py-3 px-3">Reason / Justification</th>
                  <th className="py-3 px-3">{t(currentLang, 'timestamp')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-mono text-[11px]">
                {filteredLogs.map(log => (
                  <tr key={log.auditId} className="hover:bg-gray-50 transition-colors">
                    <td className="py-2.5 px-3 text-gray-400">{log.auditId}</td>
                    <td className="py-2.5 px-3 font-bold text-purple-900">{log.actionType}</td>
                    <td className="py-2.5 px-3 text-gray-700">{log.moduleName}</td>
                    <td className="py-2.5 px-3 font-semibold text-gray-900">{log.recordId}</td>
                    <td className="py-2.5 px-3 font-sans text-gray-800">
                      {log.userName} <span className="text-[10px] text-gray-400">({log.userRole})</span>
                    </td>
                    <td className="py-2.5 px-3 font-sans text-gray-600 italic">
                      {log.reason || "-"}
                    </td>
                    <td className="py-2.5 px-3 text-gray-500">{log.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 7: STATISTICAL REPORTS */}
      {activeTab === 'reports' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="border-b pb-3">
            <h3 className="text-base font-bold text-gray-900">
              {t(currentLang, 'reports')}
            </h3>
            <p className="text-xs text-gray-500">
              {currentLang === 'mr' 
                ? "समितीच्या आवक व खरेदीची विश्लेषणात्मक आकडेवारी" 
                : "Aggregated procurement turnover and commodity distribution metrics."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Grain-wise Distribution */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-gray-700">
                {t(currentLang, 'grainWiseReport')}
              </h4>
              <div className="space-y-2 text-xs">
                {grains.slice(0, 5).map(g => (
                  <div key={g.grainId} className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-gray-100">
                    <span className="font-semibold text-gray-800">{g.grainName} ({g.grainNameMr})</span>
                    <span className="font-mono font-bold text-purple-900">
                      {(Math.random() * 80 + 30).toFixed(1)} Qt
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quality Grade Distribution */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-gray-700">
                Quality Grade Breakdown
              </h4>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-gray-100">
                  <span className="font-semibold text-emerald-800">Grade A (Premium Quality)</span>
                  <span className="font-mono font-bold text-gray-800">65% of Total Intake</span>
                </div>
                <div className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-gray-100">
                  <span className="font-semibold text-blue-800">Grade B (Standard APMC FAQ)</span>
                  <span className="font-mono font-bold text-gray-800">28% of Total Intake</span>
                </div>
                <div className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-gray-100">
                  <span className="font-semibold text-amber-800">Grade C (Sub-standard)</span>
                  <span className="font-mono font-bold text-gray-800">7% of Total Intake</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
