import React, { useState, useEffect } from 'react';
import { MarketPrice, GrainType, Language, UserRole } from '../types';
import { t } from '../translations/i18n';
import { LiveBackground } from './LiveBackground';
import {
  Wheat, Scale, CheckCircle, ShieldCheck, ArrowRight, LogIn,
  UserPlus, Phone, MapPin, Building2, TrendingUp, Sparkles,
  FileText, Clock, AlertCircle, HardHat, FileCheck, Shield,
  ChevronRight, Award, Lock, ExternalLink, Eye, Check,
  Activity, BarChart3, Truck, Smartphone, MessageSquare
} from 'lucide-react';

interface LandingPageProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  prices: MarketPrice[];
  grains: GrainType[];
  onOpenLogin: () => void;
  onOpenRegisterFarmer: () => void;
  onOpenRegisterAdmin: () => void;
  onOpenKisanAlerts?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  currentLang,
  onLanguageChange,
  prices,
  grains,
  onOpenLogin,
  onOpenRegisterFarmer,
  onOpenRegisterAdmin,
  onOpenKisanAlerts
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeTab, setActiveTab] = useState<'rates' | 'weighbridge' | 'lab' | 'steps'>('rates');
  
  // Interactive live electronic weighbridge ticker
  const [simGrossWeight, setSimGrossWeight] = useState<number>(14250);
  const [simTareWeight, setSimTareWeight] = useState<number>(4120);
  const [isWeighingLive, setIsWeighingLive] = useState<boolean>(true);

  useEffect(() => {
    const interval = setInterval(() => {
      // Real-time micro-fluctuation in scale load-cells (+/- 5kg)
      setSimGrossWeight(prev => prev + (Math.floor(Math.random() * 5) - 2) * 5);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const filteredPrices = prices.filter(p => {
    if (selectedCategory === 'ALL') return true;
    const g = grains.find(grain => grain.grainId === p.grainId);
    return g?.category === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-amber-400 selection:text-emerald-950 relative overflow-x-hidden">
      {/* Live Background with glowing particles and ambient aura */}
      <LiveBackground variant="dark" particleCount={42} />

      {/* 1. Live APMC Market Marquee Ticker */}
      <div className="bg-emerald-950/90 border-b border-emerald-800/80 backdrop-blur-md relative z-30 overflow-hidden py-1.5 px-4 text-xs font-mono">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0 bg-emerald-900/90 text-amber-300 font-bold px-2.5 py-0.5 rounded border border-emerald-700/80 text-[11px]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{currentLang === 'mr' ? "थेट बाजार भाव (LIVE)" : "LIVE APMC RATES"}</span>
          </div>

          {/* Continuous scrolling marquee */}
          <div className="overflow-hidden whitespace-nowrap flex-1 relative">
            <div className="animate-marquee flex items-center gap-8 text-[11px] text-emerald-200">
              {prices.map(p => {
                const grain = grains.find(g => g.grainId === p.grainId);
                const name = currentLang === 'mr' && grain?.grainNameMr ? grain.grainNameMr : (grain?.grainName || "Commodity");
                return (
                  <span key={p.priceId} className="inline-flex items-center gap-2">
                    <span className="font-semibold text-white">{name}:</span>
                    <span className="text-amber-300 font-bold">₹{p.modalPrice}</span>
                    <span className="text-emerald-400 text-[10px]">/क्विंटल</span>
                    <span className="text-emerald-300 text-[10px] flex items-center">
                      <TrendingUp className="w-3 h-3 inline mr-0.5" />+1.4%
                    </span>
                    <span className="text-emerald-700 mx-2">|</span>
                  </span>
                );
              })}
              {/* Duplicate for seamless looping marquee */}
              {prices.map(p => {
                const grain = grains.find(g => g.grainId === p.grainId);
                const name = currentLang === 'mr' && grain?.grainNameMr ? grain.grainNameMr : (grain?.grainName || "Commodity");
                return (
                  <span key={`dup-${p.priceId}`} className="inline-flex items-center gap-2">
                    <span className="font-semibold text-white">{name}:</span>
                    <span className="text-amber-300 font-bold">₹{p.modalPrice}</span>
                    <span className="text-emerald-400 text-[10px]">/क्विंटल</span>
                    <span className="text-emerald-300 text-[10px] flex items-center">
                      <TrendingUp className="w-3 h-3 inline mr-0.5" />+1.4%
                    </span>
                    <span className="text-emerald-700 mx-2">|</span>
                  </span>
                );
              })}
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-[11px] text-emerald-300 shrink-0">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>पुणे मुख्य यार्ड • २४x७ कार्यरत</span>
          </div>
        </div>
      </div>

      {/* 2. Official Government Header Bar */}
      <header className="bg-emerald-950/85 text-white border-b border-emerald-800/80 sticky top-0 z-40 backdrop-blur-xl shadow-lg transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          {/* Logo & Emblems */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-emerald-950 flex items-center justify-center font-black text-2xl shadow-lg border border-amber-300/80 shrink-0 transform hover:scale-105 transition-transform duration-300">
              🌾
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 bg-emerald-900/90 px-2 py-0.5 rounded border border-emerald-700/80">
                  महाराष्ट्र शासन • कृषी पणन मंडळ
                </span>
                <span className="hidden sm:inline-block text-[10px] text-emerald-300 font-mono">
                  Govt. of Maharashtra APMC
                </span>
              </div>
              <h1 className="text-base sm:text-lg font-black text-white leading-tight mt-0.5 tracking-tight">
                {t(currentLang, 'appTitle')}
              </h1>
            </div>
          </div>

          {/* Right Header Navigation */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <div className="flex bg-emerald-900/90 rounded-lg p-0.5 border border-emerald-700/70 shadow-inner">
              <button
                onClick={() => onLanguageChange('mr')}
                className={`px-3 py-1 text-xs font-bold rounded cursor-pointer transition-all duration-200 ${
                  currentLang === 'mr' ? 'bg-amber-400 text-emerald-950 shadow-md font-black' : 'text-emerald-200 hover:text-white'
                }`}
              >
                मराठी
              </button>
              <button
                onClick={() => onLanguageChange('en')}
                className={`px-3 py-1 text-xs font-bold rounded cursor-pointer transition-all duration-200 ${
                  currentLang === 'en' ? 'bg-amber-400 text-emerald-950 shadow-md font-black' : 'text-emerald-200 hover:text-white'
                }`}
              >
                English
              </button>
            </div>

            {/* Kisan SMS & WhatsApp Alerts Preview CTA */}
            {onOpenKisanAlerts && (
              <button
                onClick={onOpenKisanAlerts}
                className="hidden sm:flex items-center gap-1.5 bg-emerald-900/90 hover:bg-emerald-800 text-amber-300 px-3 py-2 rounded-xl text-xs font-bold transition-all border border-emerald-700/80 cursor-pointer shadow-xs active:scale-95"
                title={currentLang === 'mr' ? "थेट शेतकरी एसएमएस व व्हॉट्सॲप सूचना पाहा" : "Live Kisan SMS & WhatsApp Alerts"}
              >
                <Smartphone className="w-4 h-4 text-amber-400" />
                <span>{currentLang === 'mr' ? "किसान संदेश" : "Kisan Alerts"}</span>
              </button>
            )}

            {/* Sign In CTA */}
            <button
              onClick={onOpenLogin}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-emerald-950 px-4 py-2 rounded-xl text-xs font-black transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer shadow-lg shadow-amber-500/20 border border-amber-300/80"
            >
              <LogIn className="w-4 h-4" />
              <span>{currentLang === 'mr' ? "लॉगिन करा" : "Sign In"}</span>
            </button>

            {/* Register CTA */}
            <button
              onClick={onOpenRegisterFarmer}
              className="hidden md:flex items-center gap-2 bg-emerald-700/80 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer shadow-md border border-emerald-500/60"
            >
              <UserPlus className="w-4 h-4 text-amber-300" />
              <span>{currentLang === 'mr' ? "शेतकरी नोंदणी" : "Register"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* 3. Hero Section with Cinematic Image Backdrop & Live Glassmorphic Cards */}
      <section className="relative overflow-hidden pt-12 pb-20 px-4 sm:px-6 z-10">
        {/* Background Image with layered deep gradients */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/landing_hero_bg_1790769248586.jpg"
            alt="APMC Agricultural Mandi at Golden Sunrise"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center scale-105 animate-float-slow opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/90 via-slate-900/90 to-slate-950" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Bold Copy & Action Buttons */}
            <div className="lg:col-span-7 space-y-6 text-center sm:text-left">
              <div className="inline-flex items-center gap-2.5 bg-gradient-to-r from-amber-500/20 to-emerald-500/20 border border-amber-400/40 text-amber-300 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide backdrop-blur-md shadow-sm">
                <Sparkles className="w-4 h-4 text-amber-400 animate-spin [animation-duration:8s]" />
                <span>
                  {currentLang === 'mr' 
                    ? "सत्यमेव जयते • ई-कृषी बाजारपेठ थेट शेतकरी महा-पोर्टल" 
                    : "Official Government e-Mandi & Direct Farmer Payment Gateway"}
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
                {currentLang === 'mr' ? (
                  <>
                    पारदर्शक डिजिटल बाजार समिती,{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 underline decoration-amber-500 underline-offset-8">
                      प्रमाणित वजनकाटा
                    </span>{' '}
                    व त्वरित रोख काऊंटर हिशोब!
                  </>
                ) : (
                  <>
                    Transparent Digital APMC Mandi,{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 underline decoration-amber-500 underline-offset-8">
                      Certified Weighbridge
                    </span>{' '}
                    & Mandi Cash Counter Settlement!
                  </>
                )}
              </h2>

              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-normal">
                {currentLang === 'mr'
                  ? "दलालांशिवाय थेट शेतमाल विक्री, ऑटोमॅटिक लोड-सेल वजनकाटा पावती, वैज्ञानिक गुणवत्ता चाचणी (FAQ) आणि खरेदीनंतर बाजार समिती काऊंटरवर थेट रोख हिशोब व अधिकृत Form-J पावती. शेतकरी, समिती लिपिक, पर्यवेक्षक आणि प्रशासक सर्वांसाठी एकात्मिक प्रणाली."
                  : "Zero middleman produce trading, legally certified electronic weighbridge receipts, automated FAQ grain quality grading, and direct APMC cash counter voucher settlement."}
              </p>

              {/* Primary Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  onClick={onOpenLogin}
                  className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-emerald-950 px-7 py-4 rounded-xl font-black text-sm flex items-center justify-center gap-2.5 shadow-xl shadow-amber-500/25 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer border border-amber-300"
                >
                  <LogIn className="w-5 h-5 text-emerald-950" />
                  <span>{currentLang === 'mr' ? "नोंदणी क्र. / मोबाईलने लॉगिन करा" : "Sign In with Mobile / Reg No."}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onOpenRegisterFarmer}
                  className="bg-emerald-800/80 hover:bg-emerald-700 text-white px-6 py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg backdrop-blur-md transition-all duration-300 transform hover:-translate-y-1 cursor-pointer border border-emerald-500/50"
                >
                  <Wheat className="w-5 h-5 text-amber-300" />
                  <span>{currentLang === 'mr' ? "नवीन शेतकरी नोंदणी" : "Register as New Farmer"}</span>
                </button>

                <button
                  onClick={onOpenRegisterAdmin}
                  className="bg-purple-900/60 hover:bg-purple-800/80 text-purple-200 px-5 py-4 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 border border-purple-500/40 backdrop-blur-md transition-all duration-300 cursor-pointer"
                >
                  <Shield className="w-4 h-4 text-purple-300" />
                  <span>{currentLang === 'mr' ? "प्रशासक नोंदणी" : "Admin Signup"}</span>
                </button>
              </div>
            </div>

            {/* Right Column: Hero Visual Spotlight Card with Indian Farmer Image & Live Mandi Badge */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md rounded-2xl overflow-hidden border border-amber-500/40 bg-gradient-to-b from-emerald-950/80 to-slate-900/90 shadow-2xl backdrop-blur-xl group">
                {/* Farmer Image */}
                <div className="relative h-72 sm:h-80 overflow-hidden">
                  <img
                    src="/src/assets/images/farmer_digital_mandi_1790769284690.jpg"
                    alt="Indian Farmer Checking APMC Produce Rates"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  {/* Floating Live Badge */}
                  <div className="absolute top-4 left-4 bg-emerald-950/90 border border-emerald-500/60 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2 shadow-lg">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-bold text-emerald-200">
                      {currentLang === 'mr' ? "थेट शेतमाल खरेदी सुरू" : "Live Mandi Procurement"}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 bg-amber-400 text-emerald-950 font-black text-xs px-2.5 py-1 rounded-lg shadow-md font-mono">
                    MH-APMC-2026
                  </div>

                  {/* Overlaid Farmer Testimonial Highlight */}
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <p className="font-bold text-sm text-amber-300">
                      {currentLang === 'mr' ? "रमेश बाबन पाटील (शेतकरी)" : "Ramesh Baban Patil (Farmer)"}
                    </p>
                    <p className="text-[11px] text-slate-300">
                      {currentLang === 'mr' 
                        ? "“पूर्वी दलालांना कमिशन द्यावे लागायचे. आता थेट वजनकाट्यावर पारदर्शक पावती आणि काऊंटरवर त्वरित रोख पावती हिशोब!”" 
                        : "“Zero commission to middlemen. Direct certified weighing slip and instant mandi counter cash settlement!”"}
                    </p>
                  </div>
                </div>

                {/* Live Stats Bar inside the Card */}
                <div className="p-4 grid grid-cols-3 gap-2 border-t border-slate-800 bg-slate-950/70 text-center">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase block">आजची आवक</span>
                    <strong className="text-sm font-black text-amber-300 font-mono">1,480 क्विंटल</strong>
                  </div>
                  <div className="border-x border-slate-800">
                    <span className="text-[10px] text-slate-400 uppercase block">काटा वजन अचूकता</span>
                    <strong className="text-sm font-black text-emerald-400 font-mono">99.98%</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase block">DBT वाटप</span>
                    <strong className="text-sm font-black text-white font-mono">२४ तास</strong>
                  </div>
                </div>
              </div>

              {/* Decorative floating badge */}
              <div className="hidden sm:flex absolute -bottom-5 -left-5 bg-gradient-to-r from-emerald-900 to-emerald-950 border border-emerald-500/60 rounded-xl p-3 shadow-xl backdrop-blur-md items-center gap-3 animate-float-reverse">
                <div className="w-10 h-10 rounded-lg bg-amber-400 text-emerald-950 flex items-center justify-center font-bold text-xl shadow-md">
                  ⚖️
                </div>
                <div>
                  <span className="text-[10px] font-bold text-amber-400 block uppercase">प्रमाणित वजनकाटा</span>
                  <span className="text-xs font-black text-white">डिजिटल लोड-सेल लॉक</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating statistics counter banner */}
        <div className="max-w-7xl mx-auto mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10">
          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-4.5 text-center sm:text-left transition-all duration-300 transform hover:-translate-y-1 shadow-lg">
            <span className="text-[11px] text-emerald-400 uppercase font-bold tracking-wider block">
              {currentLang === 'mr' ? "जोडलेल्या बाजार समित्या" : "Connected APMCs"}
            </span>
            <strong className="text-2xl sm:text-3xl font-black text-amber-300 font-mono">305+</strong>
            <span className="text-[11px] text-slate-400 block mt-0.5">Across Maharashtra</span>
          </div>

          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-4.5 text-center sm:text-left transition-all duration-300 transform hover:-translate-y-1 shadow-lg">
            <span className="text-[11px] text-emerald-400 uppercase font-bold tracking-wider block">
              {currentLang === 'mr' ? "थेट शेतकरी वाटप" : "Direct Farmer Payouts"}
            </span>
            <strong className="text-2xl sm:text-3xl font-black text-emerald-300 font-mono">₹450+ Cr</strong>
            <span className="text-[11px] text-slate-400 block mt-0.5">Direct DBT Transfers</span>
          </div>

          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-4.5 text-center sm:text-left transition-all duration-300 transform hover:-translate-y-1 shadow-lg">
            <span className="text-[11px] text-emerald-400 uppercase font-bold tracking-wider block">
              {currentLang === 'mr' ? "प्रमाणित वजनकाटे" : "Certified Scales"}
            </span>
            <strong className="text-2xl sm:text-3xl font-black text-white font-mono">100%</strong>
            <span className="text-[11px] text-slate-400 block mt-0.5">Tamper-Proof Scale Lock</span>
          </div>

          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-4.5 text-center sm:text-left transition-all duration-300 transform hover:-translate-y-1 shadow-lg">
            <span className="text-[11px] text-emerald-400 uppercase font-bold tracking-wider block">
              {currentLang === 'mr' ? "तक्रार निवारण दर" : "Grievance Resolution"}
            </span>
            <strong className="text-2xl sm:text-3xl font-black text-amber-300 font-mono">99.8%</strong>
            <span className="text-[11px] text-slate-400 block mt-0.5">24x7 Mandi Redressal</span>
          </div>
        </div>
      </section>

      {/* 4. Live Visual Facilities Showcase (Images & Interactive Weighbridge) */}
      <section className="py-14 px-4 sm:px-6 bg-slate-950/70 border-y border-slate-800/80 relative z-10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block">
              {currentLang === 'mr' ? "आधुनिक APMC तंत्रज्ञान" : "Modern Mandi Infrastructure"}
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-white mt-1">
              {currentLang === 'mr' ? "डिजिटल वजनकाटा व गुणवत्ता प्रयोगशाळा" : "Certified Weighbridges & Quality Testing Labs"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              {currentLang === 'mr'
                ? "उच्च तंत्रज्ञानावर आधारित इलेक्ट्रॉनिक वजनकाटा आणि वैज्ञानिक धान्य प्रतवारी चाचणी."
                : "Real-time load-cell telemetry and automated FAQ moisture testing standards."}
            </p>
          </div>

          {/* 2-Column Visual Showcase with Generated High-Res Images */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Facility 1: Electronic Weighbridge Yard */}
            <div className="bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden shadow-xl hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between group">
              <div className="relative h-64 sm:h-72 overflow-hidden">
                <img
                  src="/src/assets/images/mandi_weighbridge_1790769260465.jpg"
                  alt="Modern APMC Electronic Weighbridge Platform"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                <div className="absolute top-4 left-4 bg-emerald-950/90 border border-emerald-500/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-amber-400" />
                  <span>प्रमाणित इलेक्ट्रॉनिक वजनकाटा</span>
                </div>

                {/* Certified Electronic Scale Readout */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 border border-emerald-500/50 backdrop-blur-md p-3.5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-mono">CERTIFIED LOAD-CELL #01</span>
                      <span className="text-xs font-bold text-white">डिजिटल लोड-सेल काटा (Gross / Tare)</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-emerald-400 block font-mono">GROSS WT</span>
                    <span className="text-base sm:text-lg font-black text-amber-300 font-mono">
                      {simGrossWeight.toLocaleString('en-IN')} kg
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <h4 className="text-lg font-bold text-white">
                  {currentLang === 'mr' ? "डिजिटल लोड-सेल वजनकाटा (Tamper-Proof)" : "Electronic Weighbridge Integration"}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {currentLang === 'mr'
                    ? "वाहन भरलेले असताना Gross वजन आणि माल उतरवल्यानंतर Tare वजन थेट सिस्टीममध्ये सुरक्षितपणे नोंद होते. कोणत्याही हस्तक्षेपाशिवाय आपोआप Net वजन काढले जाते."
                    : "Automatic Gross and Tare recording directly via electronic load-cells. Tamper-evident locking prevents manual manipulation."}
                </p>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-center">
                  <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Gross Wt</span>
                    <span className="text-xs font-bold text-emerald-300 font-mono">14,250 kg</span>
                  </div>
                  <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Tare Wt</span>
                    <span className="text-xs font-bold text-amber-300 font-mono">4,120 kg</span>
                  </div>
                  <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Net Grain</span>
                    <span className="text-xs font-bold text-white font-mono">10,130 kg</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Facility 2: Grain Quality Testing Lab */}
            <div className="bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden shadow-xl hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between group">
              <div className="relative h-64 sm:h-72 overflow-hidden">
                <img
                  src="/src/assets/images/grain_quality_lab_1790769272365.jpg"
                  alt="APMC Grain Quality Inspection Laboratory"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                <div className="absolute top-4 left-4 bg-amber-950/90 border border-amber-500/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>शासकीय FAQ गुणवत्ता प्रयोगशाळा</span>
                </div>

                {/* Certified Lab Specs Overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 border border-amber-500/50 backdrop-blur-md p-3.5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                    <div>
                      <span className="text-[10px] text-slate-400 block font-mono">FAQ STANDARDS LAB</span>
                      <span className="text-xs font-bold text-white">सोयाबीन ग्रेड-१ (Grade A)</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-emerald-400 block font-mono">MOISTURE</span>
                    <span className="text-base sm:text-lg font-black text-emerald-300 font-mono">
                      10.5% (मानक &lt; 12%)
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <h4 className="text-lg font-bold text-white">
                  {currentLang === 'mr' ? "वैज्ञानिक प्रतवारी व सॅम्पल फोटो तपासणी" : "Scientific Grain Testing & Photo Inspection"}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {currentLang === 'mr'
                    ? "धान्याची आर्द्रता, डागी दाणे आणि कचरा यांचे डिजिटल मापन. पर्यवेक्षक हाय-डेफिनिशन कॅमेरा फोटो पाहून शासकीय FAQ निकषांनुसार थेट योग्य दर मंजूर करतात."
                    : "Moisture meters, damaged grain percentages, and high-resolution grain sample photos ensure farmers receive top market prices without bias."}
                </p>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-center">
                  <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">आर्द्रता मर्यादा</span>
                    <span className="text-xs font-bold text-emerald-300 font-mono">Max 12.0%</span>
                  </div>
                  <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">कचरा प्रमाण</span>
                    <span className="text-xs font-bold text-emerald-300 font-mono">&lt; 1.5%</span>
                  </div>
                  <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">गुणवत्ता ग्रेड</span>
                    <span className="text-xs font-bold text-amber-300 font-mono">Grade-I Premium</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Live Daily APMC Market Rates (दैनिक बाजार भाव) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 w-full relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
              <TrendingUp className="w-4 h-4 text-amber-400" />
              <span>{currentLang === 'mr' ? "थेट बाजार भाव माहिती" : "Official Mandi Rates"}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
              {currentLang === 'mr' ? "पुणे व महाराष्ट्र दैनिक बाजार भाव (APMC Modal Rates)" : "Today's APMC Modal Market Prices"}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              {currentLang === 'mr'
                ? "महाराष्ट्र शासनाच्या प्रमाणित बाजार समित्यांमधील आजचे अधिकृत दर (दर प्रति क्विंटल)"
                : "Official market rates published daily by Maharashtra APMC Yards (Rates in ₹ / Quintal)"}
            </p>
          </div>

          {/* Filter Pills with modern styling */}
          <div className="flex flex-wrap gap-2">
            {['ALL', 'Pulse', 'Cereal', 'Cash Crop'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-amber-400 text-emerald-950 shadow-md font-black'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {cat === 'ALL' ? (currentLang === 'mr' ? "सर्व धान्य" : "All Grains") : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Commodity Prices Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredPrices.map(p => {
            const grain = grains.find(g => g.grainId === p.grainId);
            return (
              <div
                key={p.priceId}
                className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 shadow-lg hover:border-amber-400/60 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group backdrop-blur-md"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wide px-2.5 py-0.5 rounded-full bg-emerald-900/80 text-emerald-300 border border-emerald-700/80">
                      {grain?.category || "Produce"}
                    </span>
                    <h4 className="font-bold text-white text-base mt-2 group-hover:text-amber-300 transition-colors">
                      {currentLang === 'mr' && grain?.grainNameMr ? grain.grainNameMr : grain?.grainName}
                    </h4>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-700/60 px-2 py-0.5 rounded-full flex items-center gap-1 font-mono">
                    <TrendingUp className="w-3 h-3 text-emerald-400" />
                    <span>Active</span>
                  </span>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-baseline justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block">
                      {currentLang === 'mr' ? "सरासरी भाव (Modal):" : "Modal Rate:"}
                    </span>
                    <strong className="text-2xl font-black text-amber-300 font-mono">
                      ₹{p.modalPrice.toLocaleString('en-IN')}
                    </strong>
                    <span className="text-xs text-slate-400 font-normal"> / क्विंटल</span>
                  </div>

                  <div className="text-right text-[11px] font-mono text-slate-400">
                    <div>किमान: <span className="font-bold text-slate-200">₹{p.minPrice}</span></div>
                    <div>कमाल: <span className="font-bold text-slate-200">₹{p.maxPrice}</span></div>
                  </div>
                </div>

                <div className="mt-4 pt-3 text-[11px] text-slate-400 flex items-center justify-between border-t border-slate-800/80">
                  <span className="text-emerald-400 flex items-center gap-1 font-medium">
                    <Building2 className="w-3 h-3" /> Pune APMC Yard
                  </span>
                  <button
                    onClick={onOpenLogin}
                    className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 transition-transform group-hover:translate-x-1 cursor-pointer"
                  >
                    <span>{currentLang === 'mr' ? "विक्री करा →" : "Sell Now →"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Four Dedicated Role Portals Overview with Modern Cards */}
      <section className="bg-slate-950/80 py-16 px-4 sm:px-6 border-y border-slate-800/80 relative z-10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block">
              {currentLang === 'mr' ? "भूमिका आधारित प्रवेश" : "Role-Based Portals"}
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-white mt-1">
              {currentLang === 'mr' ? "चार प्रमुख वापरकर्ता विभाग" : "Four Core Operating Modules"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              {currentLang === 'mr'
                ? "लॉगिन केल्यानंतर संबंधित वापरकर्त्याला त्याच्या अधिकारानुसार थेट डॅशबोर्ड उपलब्ध होतो."
                : "Upon logging in with your registration credentials, access your specific role dashboard."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* 1. Farmer Portal */}
            <div className="bg-slate-900/90 rounded-2xl border-2 border-emerald-500/80 p-5 shadow-xl flex flex-col justify-between hover:border-emerald-400 hover:-translate-y-1.5 transition-all duration-300 backdrop-blur-md">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-600/50 flex items-center justify-center font-bold text-2xl shadow-inner">
                  🌾
                </div>
                <div>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
                    {currentLang === 'mr' ? "शेतकरी पोर्टल" : "Farmer Portal"}
                  </span>
                  <h4 className="text-lg font-black text-white mt-0.5">
                    {currentLang === 'mr' ? "शेतकरी बंधू (Farmer)" : "Farmer Dashboard"}
                  </h4>
                </div>
                <ul className="text-xs text-slate-300 space-y-2 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>शेतमाल विक्री मागणी नोंदणी (Sale Requests)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>काटा वजन पावती व थेट दर प्रस्ताव मंजुरी</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>अधिकृत Form-J खरेदी पावती व QR लॉट ट्रॅकिंग</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-800">
                <button
                  onClick={onOpenLogin}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer text-center block shadow-md hover:shadow-emerald-600/30"
                >
                  {currentLang === 'mr' ? "शेतकरी पोर्टल लॉगिन करा →" : "Farmer Portal Login →"}
                </button>
              </div>
            </div>

            {/* 2. Staff / Clerk Portal */}
            <div className="bg-slate-900/90 rounded-2xl border-2 border-blue-500/80 p-5 shadow-xl flex flex-col justify-between hover:border-blue-400 hover:-translate-y-1.5 transition-all duration-300 backdrop-blur-md">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-950 text-blue-400 border border-blue-600/50 flex items-center justify-center font-bold text-2xl shadow-inner">
                  👷
                </div>
                <div>
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider block">
                    {currentLang === 'mr' ? "समिती लिपिक व काटा ऑपरेटर" : "Clerk & Weighbridge"}
                  </span>
                  <h4 className="text-lg font-black text-white mt-0.5">
                    {currentLang === 'mr' ? "समिती लिपिक (Staff)" : "Clerk & Scale Desk"}
                  </h4>
                </div>
                <ul className="text-xs text-slate-300 space-y-2 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>गेट आगमन पडताळणी व ई-टोकन जारी करणे</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>प्रमाणित डिजिटल वजनकाटा (Gross/Tare/Net)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>वजन पावती छपाई व FAQ गुणवत्ता चाचणी</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-800">
                <button
                  onClick={onOpenLogin}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer text-center block shadow-md hover:shadow-blue-600/30"
                >
                  {currentLang === 'mr' ? "लिपिक डेस्क लॉगिन करा →" : "Clerk Desk Login →"}
                </button>
              </div>
            </div>

            {/* 3. Supervisor Portal */}
            <div className="bg-slate-900/90 rounded-2xl border-2 border-amber-500/80 p-5 shadow-xl flex flex-col justify-between hover:border-amber-400 hover:-translate-y-1.5 transition-all duration-300 backdrop-blur-md">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-amber-950 text-amber-400 border border-amber-600/50 flex items-center justify-center font-bold text-2xl shadow-inner">
                  📋
                </div>
                <div>
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
                    {currentLang === 'mr' ? "समिती पर्यवेक्षक" : "APMC Supervisor"}
                  </span>
                  <h4 className="text-lg font-black text-white mt-0.5">
                    {currentLang === 'mr' ? "पर्यवेक्षक (Supervisor)" : "Supervisor Module"}
                  </h4>
                </div>
                <ul className="text-xs text-slate-300 space-y-2 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>शेतमाल सॅम्पल फोटो हाय-डेफिनिशन तपासणी</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>वजन दुरुस्ती विनंती पडताळणी व मंजुरी</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>बाजार भावानुसार अधिकृत दर प्रस्ताव मंजुरी</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-800">
                <button
                  onClick={onOpenLogin}
                  className="w-full bg-amber-600 hover:bg-amber-500 text-emerald-950 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer text-center block shadow-md hover:shadow-amber-500/30"
                >
                  {currentLang === 'mr' ? "पर्यवेक्षक कक्ष लॉगिन करा →" : "Supervisor Desk Login →"}
                </button>
              </div>
            </div>

            {/* 4. Administrator Portal */}
            <div className="bg-slate-900/90 rounded-2xl border-2 border-purple-500/80 p-5 shadow-xl flex flex-col justify-between hover:border-purple-400 hover:-translate-y-1.5 transition-all duration-300 backdrop-blur-md">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-purple-950 text-purple-400 border border-purple-600/50 flex items-center justify-center font-bold text-2xl shadow-inner">
                  🛡️
                </div>
                <div>
                  <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider block">
                    {currentLang === 'mr' ? "बाजार समिती प्रशासन" : "APMC Administration"}
                  </span>
                  <h4 className="text-lg font-black text-white mt-0.5">
                    {currentLang === 'mr' ? "प्रशासक (Admin)" : "Admin Directorate"}
                  </h4>
                </div>
                <ul className="text-xs text-slate-300 space-y-2 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>लिपिक व पर्यवेक्षक खाते तयार / डिलीट करणे</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>दैनिक भाव निर्धारण व धान्य कॅटलॉग विस्तार</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>खरेदी पावत्या मंजुरी, हिशोब व ऑडीट लॉग</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-800">
                <button
                  onClick={onOpenLogin}
                  className="w-full bg-purple-600 hover:bg-purple-500 text-white py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer text-center block shadow-md hover:shadow-purple-600/30"
                >
                  {currentLang === 'mr' ? "प्रशासक लॉगिन करा →" : "Admin Login →"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Modern Grain Silos & Warehouse Storage Infrastructure Section */}
      <section className="py-16 px-4 sm:px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden border border-emerald-500/40 shadow-2xl">
            <img
              src="/src/assets/images/grain_storage_silos_1790769294078.jpg"
              alt="APMC Modern Grain Storage Silos and Logistics Distribution"
              referrerPolicy="no-referrer"
              className="w-full h-80 sm:h-96 object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-950/80 to-transparent flex items-center p-6 sm:p-12">
              <div className="max-w-xl space-y-4">
                <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 px-3 py-1 rounded-full text-xs font-bold border border-amber-400/40 backdrop-blur-md">
                  <Building2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>शासकीय धान्य साठवणूक व लॉजिस्टिक्स</span>
                </div>
                <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  {currentLang === 'mr' 
                    ? "सुरक्षित धान्य साठवणूक व जलद माल उचल" 
                    : "High-Capacity Warehousing & Fast Logistics"}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {currentLang === 'mr'
                    ? "शेतकऱ्यांचा माल सुरक्षित ठेवण्यासाठी आधुनिक सायलो व गोडाऊन व्यवस्था. डिजिटल QR कोडद्वारे प्रत्येक पोत्याचे व लॉटचे संपूर्ण ट्रॅकिंग."
                    : "State-of-the-art climate-controlled silos and secure warehouse storage. QR-code enabled lot tracking from mandi gate to final dispatch."}
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={onOpenLogin}
                    className="bg-amber-400 hover:bg-amber-300 text-emerald-950 px-5 py-2.5 rounded-xl font-black text-xs transition-colors cursor-pointer shadow-md"
                  >
                    {currentLang === 'mr' ? "शेतमाल विक्री सुरू करा →" : "Start Trading Produce →"}
                  </button>
                  <button
                    onClick={onOpenRegisterFarmer}
                    className="bg-emerald-800/90 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs border border-emerald-500/50 backdrop-blur-md transition-colors cursor-pointer"
                  >
                    {currentLang === 'mr' ? "नवीन खाते तयार करा" : "Register Free"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. How It Works Timeline (५ सोप्या पायऱ्या) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 w-full relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block">
            {currentLang === 'mr' ? "पारदर्शक कार्यप्रणाली" : "Step-by-Step Flow"}
          </span>
          <h3 className="text-2xl sm:text-4xl font-black text-white mt-1">
            {currentLang === 'mr' ? "शेतापासून थेट खरेदी पावतीपर्यंत ५ टप्पे" : "From Farm to Official Form-J Voucher in 5 Simple Steps"}
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            {currentLang === 'mr'
              ? "प्रत्येक पायरीवर सुरक्षित डिजिटल पडताळणी, पारदर्शक वजन आणि थेट शेतकरी हित."
              : "End-to-end transparent process guaranteed by Maharashtra Agricultural Produce Marketing laws."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {[
            {
              step: "१",
              titleMr: "नोंदणी व मागणी",
              titleEn: "Register & Request",
              descMr: "शेतकरी आपले खाते उघडून घरबसल्या शेतमाल विक्री मागणी व वाहन क्रमांक नोंदवतात.",
              descEn: "Farmer registers and logs sale request with crop quantity and arrival slot.",
              icon: "📱"
            },
            {
              step: "२",
              titleMr: "गेट आगमन व टोकन",
              titleEn: "Gate Token",
              descMr: "बाजार समितीत आगमन होताच लिपिक पडताळणी करून रांगेचे ई-टोकन जारी करतात.",
              descEn: "Clerk verifies vehicle arrival at gate and issues electronic queue token.",
              icon: "🎫"
            },
            {
              step: "३",
              titleMr: "डिजिटल वजनकाटा",
              titleEn: "Digital Scale",
              descMr: "प्रमाणित काट्यावर संपूर्ण वाहन (Gross) व नंतर रिकामे (Tare) वजन स्वयंचलित लॉक होते.",
              descEn: "Certified weighbridge records gross and tare weights, locking net reading securely.",
              icon: "⚖️"
            },
            {
              step: "४",
              titleMr: "गुणवत्ता व दर प्रस्ताव",
              titleEn: "Quality & Rate",
              descMr: "लॅबमध्ये आर्द्रता व ग्रेड तपासून पर्यवेक्षक आजच्या बाजार भावानुसार थेट दर देतात.",
              descEn: "Lab checks FAQ parameters and supervisor sanctions official purchase offer.",
              icon: "🏆"
            },
            {
              step: "५",
              titleMr: "अधिकृत खरेदी पावती (Form-J)",
              titleEn: "Form-J Purchase Voucher",
              descMr: "शेतकऱ्याने दर मान्य करताच शासकीय खरेदी पावती (Form-J) तयार होऊन हिशोब पूर्ण होतो.",
              descEn: "Upon offer acceptance, official Form-J purchase voucher is generated and settled.",
              icon: "📜"
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 shadow-lg relative flex flex-col justify-between hover:border-amber-400/50 hover:-translate-y-1 transition-all duration-300 backdrop-blur-md"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-500 text-emerald-950 font-black text-sm flex items-center justify-center shadow-md">
                    {item.step}
                  </span>
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <h4 className="font-bold text-sm text-white mb-2">
                  {currentLang === 'mr' ? item.titleMr : item.titleEn}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {currentLang === 'mr' ? item.descMr : item.descEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Why Krushi Bajar Samiti (Core Benefits) */}
      <section className="bg-slate-950 text-white py-16 px-4 sm:px-6 relative z-10 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block">
              {currentLang === 'mr' ? "शेतकरी हिताची हमी" : "Trust & Transparency"}
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-white mt-1">
              {currentLang === 'mr' ? "डिजिटल बाजार समितीचे ३ प्रमुख स्तंभ" : "Key Pillars of Krushi Bajar Samiti"}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3 hover:border-emerald-500/50 transition-all duration-300 backdrop-blur-md">
              <div className="w-11 h-11 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center font-bold shadow-md">
                <Scale className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-lg text-amber-300">
                {currentLang === 'mr' ? "१००% बिनचूक वजन (No Cheating)" : "Tamper-Proof Scale Weighing"}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {currentLang === 'mr'
                  ? "वजनकाट्यावर रीडिंग लॉक होते. कोणत्याही मानवी हस्तक्षेपाशिवाय Gross, Tare आणि Net वजन पावतीवर छापता येते."
                  : "Electronic load-cell weights locked permanently to prevent tare or manipulation."}
              </p>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3 hover:border-emerald-500/50 transition-all duration-300 backdrop-blur-md">
              <div className="w-11 h-11 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center font-bold shadow-md">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-lg text-amber-300">
                {currentLang === 'mr' ? "योग्य भाव व अचूक प्रतवारी" : "Scientific Fair Grading"}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {currentLang === 'mr'
                  ? "शासकीय FAQ निकषांनुसार आर्द्रता, कचरा व डागी दाण्यांची अचूक तपासणी करून सर्वोच्च बाजार भाव मिळवून दिला जातो."
                  : "Transparent moisture and damage testing aligning with Maharashtra Agricultural Marketing board FAQ."}
              </p>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3 hover:border-emerald-500/50 transition-all duration-300 backdrop-blur-md">
              <div className="w-11 h-11 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center font-bold shadow-md">
                <Lock className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-lg text-amber-300">
                {currentLang === 'mr' ? "अधिकृत रोख काऊंटर पावती हिशोब" : "Official Mandi Cash Counter Settlement"}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {currentLang === 'mr'
                  ? "शासकीय खरेदी पावती (Form-J) तयार होताच शेतकरी बांधवांना बाजार समितीच्या रोख काऊंटरवर अधिकृत हिशोब व रोख पावती मिळते."
                  : "Upon Form-J voucher generation, farmers receive instant authorized cash counter settlement and official certified voucher at the APMC Mandi counter."}
              </p>
            </div>
          </div>

          {/* Quick CTA Bottom */}
          <div className="bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 rounded-3xl p-6 sm:p-10 text-emerald-950 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
            <div className="text-center sm:text-left">
              <h4 className="text-2xl sm:text-3xl font-black">
                {currentLang === 'mr' ? "आजच डिजिटल बाजार समितीत सामील व्हा!" : "Join the Digital APMC Mandi Today!"}
              </h4>
              <p className="text-xs sm:text-sm text-emerald-950/90 font-medium mt-1">
                {currentLang === 'mr'
                  ? "आपल्या नोंदणी क्रमांकाने किंवा मोबाईलने लॉगिन करून शेतमाल विक्री सुरू करा."
                  : "Sign in with your mobile / registration number to start online trading."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenLogin}
                className="bg-emerald-950 hover:bg-black text-amber-300 px-7 py-3.5 rounded-xl font-black text-sm shadow-xl transition-all transform hover:scale-105 cursor-pointer"
              >
                {currentLang === 'mr' ? "लॉगिन करा →" : "Sign In Now →"}
              </button>
              <button
                onClick={onOpenRegisterFarmer}
                className="bg-white hover:bg-emerald-50 text-emerald-950 px-6 py-3.5 rounded-xl font-black text-sm shadow-xl transition-all transform hover:scale-105 cursor-pointer"
              >
                {currentLang === 'mr' ? "शेतकरी नोंदणी करा" : "Register Farmer"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Footer & Toll-Free Helpline */}
      <footer className="bg-slate-950 text-white border-t border-slate-800 pt-10 pb-8 px-4 sm:px-6 text-xs mt-auto relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left space-y-2">
            <p className="font-bold text-amber-300 text-sm">
              {t(currentLang, 'appTitle')}
            </p>
            <p className="text-slate-400 text-[11px]">
              {t(currentLang, 'tagline')}
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-5 text-[11px] text-emerald-400 pt-2">
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>टोल-फ्री किसान हेल्पलाईन: <strong className="text-white">१८००-२३३-०२४४</strong></span>
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>पुणे मुख्य बाजार समिती यार्ड, गुलटेकडी</span>
              </span>
            </div>
          </div>

          <div className="text-[10px] text-slate-500 text-center md:text-right max-w-md space-y-1">
            <p>{t(currentLang, 'statutoryNotice')}</p>
            <p className="text-slate-600">
              महाराष्ट्र कृषी उत्पन्न पणन (विकास व विनियमन) अधिनियम १९६३ अंतर्गत संचालित.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
