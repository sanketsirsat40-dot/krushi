import React, { useState } from 'react';
import { User, Language, UserRole } from '../types';
import { t } from '../translations/i18n';
import {
  Lock, UserCheck, Shield, Key, Eye, EyeOff, User as UserIcon,
  CheckCircle, AlertCircle, X, Wheat, Building2, Phone, MapPin,
  Sparkles, ArrowRight, HardHat, FileCheck
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  initialTab?: 'login' | 'register_farmer' | 'register_admin';
  currentLang: Language;
  users: User[];
  onClose?: () => void;
  onLoginSuccess: (user: User) => void;
  onRegisterUser: (newUser: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialTab = 'login',
  currentLang,
  users,
  onClose,
  onLoginSuccess,
  onRegisterUser
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register_farmer' | 'register_admin'>(initialTab);

  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Farmer registration state
  const [farmerName, setFarmerName] = useState('');
  const [farmerNameMr, setFarmerNameMr] = useState('');
  const [farmerMobile, setFarmerMobile] = useState('');
  const [farmerUsername, setFarmerUsername] = useState('');
  const [farmerPassword, setFarmerPassword] = useState('');
  const [farmerVillage, setFarmerVillage] = useState('');
  const [farmerTaluka, setFarmerTaluka] = useState('');
  const [farmerDistrict, setFarmerDistrict] = useState('');
  const [farmerLandRecord, setFarmerLandRecord] = useState('');

  // Admin registration state
  const [adminSecurityKey, setAdminSecurityKey] = useState('');
  const [adminName, setAdminName] = useState('');
  const [adminNameMr, setAdminNameMr] = useState('');
  const [adminMobile, setAdminMobile] = useState('');
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminWing, setAdminWing] = useState('');

  const [regError, setRegError] = useState<string | null>(null);
  const [regSuccess, setRegSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  // Handle Login
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    const term = loginIdentifier.trim().toLowerCase();
    const cleanTerm = term.replace(/[^a-z0-9]/g, '');
    const found = users.find(u => {
      const uUsername = u.username.toLowerCase();
      const uMobile = u.mobileNumber.toLowerCase();
      const uReg = u.registrationNumber ? u.registrationNumber.toLowerCase() : '';
      const uCleanReg = uReg.replace(/[^a-z0-9]/g, '');
      return (
        uUsername === term ||
        uMobile === term ||
        uReg === term ||
        (cleanTerm.length > 2 && uCleanReg === cleanTerm)
      );
    });

    if (!found) {
      setLoginError(
        currentLang === 'mr'
          ? "नोंदणी क्रमांक, मोबाईल किंवा वापरकर्ता सापडला नाही. कृपया पुन्हा तपासा किंवा नवीन नोंदणी करा."
          : "Registration No., Mobile Number or Username not found. Please verify or register."
      );
      return;
    }

    if (found.password && found.password !== loginPassword) {
      setLoginError(
        currentLang === 'mr'
          ? "पासवर्ड चुकीचा आहे. कृपया योग्य पासवर्ड प्रविष्ट करा."
          : "Invalid password. Please enter the correct password."
      );
      return;
    }

    onLoginSuccess(found);
  };

  // Handle Farmer Registration
  const handleFarmerRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError(null);

    if (!farmerName.trim() || !farmerMobile.trim() || !farmerUsername.trim() || !farmerPassword.trim()) {
      setRegError(currentLang === 'mr' ? "कृपया सर्व आवश्यक माहिती आणि पासवर्ड प्रविष्ट करा." : "Please fill in all required fields and password.");
      return;
    }

    if (users.some(u => u.username.toLowerCase() === farmerUsername.trim().toLowerCase())) {
      setRegError(currentLang === 'mr' ? "हा Username आधीपासून वापरात आहे." : "This username is already taken.");
      return;
    }

    const nextId = Math.max(0, ...users.map(u => u.userId)) + 1;
    const regNum = `MH-APMC-FMR-${1000 + nextId}`;
    const newFarmer: User = {
      userId: nextId,
      username: farmerUsername.trim().toLowerCase(),
      registrationNumber: regNum,
      mobileNumber: farmerMobile.trim(),
      password: farmerPassword.trim(),
      role: "ROLE_FARMER",
      fullName: farmerName.trim(),
      fullNameMr: farmerNameMr.trim() || farmerName.trim(),
      village: farmerVillage.trim() || "Maharashtra",
      taluka: farmerTaluka.trim(),
      district: farmerDistrict.trim(),
      preferredLanguage: "mr"
    };

    onRegisterUser(newFarmer);
    setRegSuccess(
      currentLang === 'mr'
        ? `शेतकरी नोंदणी यशस्वी! आपला नोंदणी क्र.: ${regNum}. थेट डॅशबोर्ड उघडत आहे...`
        : `Farmer registered! Your Reg No: ${regNum}. Opening your dashboard...`
    );
    setTimeout(() => {
      onLoginSuccess(newFarmer);
    }, 1200);
  };

  // Handle Admin Registration
  const handleAdminRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError(null);

    if (adminSecurityKey.trim().toUpperCase() !== 'APMC@ADMIN' && adminSecurityKey.trim().toUpperCase() !== 'ADMIN2026') {
      setRegError(
        currentLang === 'mr'
          ? "अमान्य प्रशासकीय सुरक्षा कोड! कृपया अधिकृत प्रशासक की प्रविष्ट करा."
          : "Invalid Admin Security Key! Please enter authorized administrator key."
      );
      return;
    }

    if (!adminName.trim() || !adminMobile.trim() || !adminUsername.trim() || !adminPassword.trim()) {
      setRegError(currentLang === 'mr' ? "कृपया सर्व माहिती आणि पासवर्ड भरा." : "Please complete all fields and password.");
      return;
    }

    if (users.some(u => u.username.toLowerCase() === adminUsername.trim().toLowerCase())) {
      setRegError(currentLang === 'mr' ? "हा Username आधीपासून नोंदणीकृत आहे." : "Username already registered.");
      return;
    }

    const nextId = Math.max(0, ...users.map(u => u.userId)) + 1;
    const regNum = `MH-APMC-ADM-${4000 + nextId}`;
    const newAdmin: User = {
      userId: nextId,
      username: adminUsername.trim().toLowerCase(),
      registrationNumber: regNum,
      mobileNumber: adminMobile.trim(),
      password: adminPassword.trim(),
      role: "ROLE_ADMIN",
      fullName: adminName.trim(),
      fullNameMr: adminNameMr.trim() || adminName.trim(),
      village: adminWing.trim() || "Main Administration Wing",
      taluka: "Pune",
      district: "Pune",
      preferredLanguage: "en"
    };

    onRegisterUser(newAdmin);
    setRegSuccess(
      currentLang === 'mr'
        ? `प्रशासक खाते तयार झाले! नोंदणी क्र.: ${regNum}. थेट डॅशबोर्ड उघडत आहे...`
        : `Admin account registered! Reg No: ${regNum}. Opening your dashboard...`
    );
    setTimeout(() => {
      onLoginSuccess(newAdmin);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full overflow-hidden border border-gray-200 text-gray-900 flex flex-col max-h-[95vh]">
        {/* Header */}
        <div className="bg-emerald-950 text-white p-5 border-b-4 border-amber-500 relative">
          {onClose && (
            <button
              onClick={onClose}
              className="absolute right-4 top-4 text-emerald-300 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          <div className="text-[10px] font-black tracking-widest text-amber-300 uppercase">
            महाराष्ट्र शासन • कृषी पणन संचालनालय
          </div>
          <h2 className="text-lg font-black text-white mt-0.5 flex items-center gap-2">
            <span>{t(currentLang, 'appShortTitle')}</span>
            <span className="text-xs bg-amber-400 text-emerald-950 px-2 py-0.5 rounded-full font-bold">
              Secure Access
            </span>
          </h2>
          <p className="text-xs text-emerald-200 mt-1">
            {currentLang === 'mr' 
              ? "सुरक्षित शेतकरी व प्रशासकीय लॉगिन व नोंदणी पोर्टल" 
              : "Digital Mandi Access & Role-Based Authentication Gateway"}
          </p>

          {/* Navigation Sub-Tabs */}
          <div className="flex gap-1.5 mt-4 bg-emerald-900/70 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setActiveTab('login');
                setLoginError(null);
                setRegError(null);
              }}
              className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
                activeTab === 'login' ? 'bg-amber-400 text-emerald-950 shadow-xs' : 'text-emerald-200 hover:bg-emerald-800'
              }`}
            >
              {currentLang === 'mr' ? "लॉगिन (Sign In)" : "Sign In"}
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('register_farmer');
                setLoginError(null);
                setRegError(null);
              }}
              className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
                activeTab === 'register_farmer' ? 'bg-amber-400 text-emerald-950 shadow-xs' : 'text-emerald-200 hover:bg-emerald-800'
              }`}
            >
              {currentLang === 'mr' ? "शेतकरी नोंदणी" : "Register Farmer"}
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('register_admin');
                setLoginError(null);
                setRegError(null);
              }}
              className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
                activeTab === 'register_admin' ? 'bg-amber-400 text-emerald-950 shadow-xs' : 'text-emerald-200 hover:bg-emerald-800'
              }`}
            >
              {currentLang === 'mr' ? "प्रशासक नोंदणी" : "Register Admin"}
            </button>
          </div>
        </div>

        {/* Body content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 text-xs">
          {/* TAB 1: LOGIN */}
          {activeTab === 'login' && (
            <div className="space-y-4">
              {loginError && (
                <div className="bg-red-50 border border-red-200 text-red-800 p-3 rounded-lg flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    {currentLang === 'mr' 
                      ? "नोंदणी क्रमांक / मोबाईल क्रमांक / Username" 
                      : "Registration No. / Mobile Number / Username"} *
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={loginIdentifier}
                      onChange={e => setLoginIdentifier(e.target.value)}
                      required
                      placeholder={
                        currentLang === 'mr'
                          ? "नोंदणी क्रमांक, १० अंकी मोबाईल किंवा युजरनेम"
                          : "Registration No., 10-digit Mobile or Username"
                      }
                      className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg text-xs font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>
                  <span className="text-[10px] text-gray-500 mt-1 block">
                    {currentLang === 'mr'
                      ? "💡 नोंदणी क्रमांक, १० अंकी मोबाईल किंवा युजरनेम वापरून लॉगिन करा."
                      : "💡 Enter your Registration Number, 10-digit Mobile, or Username."}
                  </span>
                </div>

                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    {t(currentLang, 'password') || "Password"} *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={loginPassword}
                      onChange={e => setLoginPassword(e.target.value)}
                      required
                      placeholder="••••••••"
                      className="w-full pl-9 pr-9 py-2.5 border border-gray-300 rounded-lg text-xs font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2.5 rounded-xl shadow-xs transition-colors cursor-pointer text-xs flex items-center justify-center gap-1.5"
                >
                  <Lock className="w-4 h-4" />
                  <span>{currentLang === 'mr' ? "लॉगिन करा (Sign In)" : "Sign In to Mandi Portal"}</span>
                </button>
              </form>
            </div>
          )}

          {/* TAB 2: REGISTER AS FARMER */}
          {activeTab === 'register_farmer' && (
            <div className="space-y-4">
              {regError && (
                <div className="bg-red-50 border border-red-200 text-red-800 p-3 rounded-lg flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{regError}</span>
                </div>
              )}
              {regSuccess && (
                <div className="bg-emerald-50 border border-emerald-300 text-emerald-950 p-3 rounded-lg flex items-center gap-2 font-bold">
                  <CheckCircle className="w-4 h-4 shrink-0 text-emerald-700" />
                  <span>{regSuccess}</span>
                </div>
              )}

              <form onSubmit={handleFarmerRegisterSubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      Full Name (English) *
                    </label>
                    <input
                      type="text"
                      value={farmerName}
                      onChange={e => setFarmerName(e.target.value)}
                      required
                      placeholder="e.g. Tukaram Kisan More"
                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      पूर्ण नाव (मराठीत)
                    </label>
                    <input
                      type="text"
                      value={farmerNameMr}
                      onChange={e => setFarmerNameMr(e.target.value)}
                      placeholder="उदा. तुकाराम किसन मोरे"
                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      10-Digit Mobile Number *
                    </label>
                    <input
                      type="tel"
                      pattern="[0-9]{10}"
                      value={farmerMobile}
                      onChange={e => setFarmerMobile(e.target.value)}
                      required
                      placeholder="98XXXXXXXX"
                      className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      Choose Username *
                    </label>
                    <input
                      type="text"
                      value={farmerUsername}
                      onChange={e => setFarmerUsername(e.target.value)}
                      required
                      placeholder="e.g. farmer_tukaram"
                      className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">गाव (Village)</label>
                    <input
                      type="text"
                      value={farmerVillage}
                      onChange={e => setFarmerVillage(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">तालुका (Taluka)</label>
                    <input
                      type="text"
                      value={farmerTaluka}
                      onChange={e => setFarmerTaluka(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">जिल्हा (District)</label>
                    <input
                      type="text"
                      value={farmerDistrict}
                      onChange={e => setFarmerDistrict(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">7/12 Land Record (Optional)</label>
                    <input
                      type="text"
                      value={farmerLandRecord}
                      onChange={e => setFarmerLandRecord(e.target.value)}
                      placeholder="e.g. 7/12 Gat No. 142"
                      className="w-full border border-gray-300 rounded-lg p-2.5 text-gray-600 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">Password *</label>
                    <input
                      type="password"
                      value={farmerPassword}
                      onChange={e => setFarmerPassword(e.target.value)}
                      required
                      placeholder="••••••••"
                      className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2.5 rounded-xl shadow-xs transition-colors cursor-pointer text-xs mt-2"
                >
                  {currentLang === 'mr' ? "नवीन शेतकरी नोंदणी पूर्ण करा व प्रवेश करा" : "Register as Farmer & Enter Portal"}
                </button>
              </form>
            </div>
          )}

          {/* TAB 3: REGISTER AS ADMIN */}
          {activeTab === 'register_admin' && (
            <div className="space-y-4">
              {regError && (
                <div className="bg-red-50 border border-red-200 text-red-800 p-3 rounded-lg flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{regError}</span>
                </div>
              )}
              {regSuccess && (
                <div className="bg-emerald-50 border border-emerald-300 text-emerald-950 p-3 rounded-lg flex items-center gap-2 font-bold">
                  <CheckCircle className="w-4 h-4 shrink-0 text-emerald-700" />
                  <span>{regSuccess}</span>
                </div>
              )}

              <div className="bg-purple-50 p-3 rounded-xl border border-purple-200 text-purple-950 space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-purple-700" />
                  <span>APMC Directorate Administrator Clearance:</span>
                </div>
                <p className="text-[11px] text-purple-800">
                  {currentLang === 'mr'
                    ? "प्रशासकीय खात्यासाठी अधिकृत सुरक्षा पासकोड आवश्यक आहे (उदा. APMC@ADMIN किंवा ADMIN2026)."
                    : "Admin registration requires Directorate Security Key (e.g. APMC@ADMIN or ADMIN2026)."}
                </p>
              </div>

              <form onSubmit={handleAdminRegisterSubmit} className="space-y-3">
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    Directorate Security Key (सुरक्षा पासकोड) *
                  </label>
                  <input
                    type="text"
                    value={adminSecurityKey}
                    onChange={e => setAdminSecurityKey(e.target.value)}
                    required
                    placeholder="Enter security key"
                    className="w-full border border-purple-300 rounded-lg p-2.5 font-mono font-bold uppercase focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      Administrator Name *
                    </label>
                    <input
                      type="text"
                      value={adminName}
                      onChange={e => setAdminName(e.target.value)}
                      required
                      placeholder="e.g. Rameshwar S. Kadam"
                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      प्रशासकाचे नाव (मराठीत)
                    </label>
                    <input
                      type="text"
                      value={adminNameMr}
                      onChange={e => setAdminNameMr(e.target.value)}
                      placeholder="उदा. रामेश्वर एस. कदम"
                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      Official Mobile Number *
                    </label>
                    <input
                      type="tel"
                      pattern="[0-9]{10}"
                      value={adminMobile}
                      onChange={e => setAdminMobile(e.target.value)}
                      required
                      placeholder="98XXXXXXXX"
                      className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      Admin Username *
                    </label>
                    <input
                      type="text"
                      value={adminUsername}
                      onChange={e => setAdminUsername(e.target.value)}
                      required
                      placeholder="e.g. admin_kadam"
                      className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      Department / Mandi Wing *
                    </label>
                    <input
                      type="text"
                      value={adminWing}
                      onChange={e => setAdminWing(e.target.value)}
                      required
                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      Password *
                    </label>
                    <input
                      type="password"
                      value={adminPassword}
                      onChange={e => setAdminPassword(e.target.value)}
                      required
                      placeholder="••••••••"
                      className="w-full border border-gray-300 rounded-lg p-2.5 font-mono focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-purple-800 hover:bg-purple-900 text-white font-bold py-2.5 rounded-xl shadow-xs transition-colors cursor-pointer text-xs mt-2"
                >
                  {currentLang === 'mr' ? "प्रशासकीय नोंदणी पूर्ण करा व अधिकार मिळवा" : "Register as APMC Administrator"}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
