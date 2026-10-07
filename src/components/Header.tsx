import React, { useState } from 'react';
import { User, Language, Notification } from '../types';
import { t } from '../translations/i18n';
import { Bell, Globe, Shield, User as UserIcon, CheckCheck, LogOut, LogIn, Home, Smartphone } from 'lucide-react';

interface HeaderProps {
  currentUser: User | null;
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  notifications: Notification[];
  onMarkNotificationRead: (id: number) => void;
  onLogout?: () => void;
  onOpenAuthModal?: () => void;
  onGoHome?: () => void;
  onOpenKisanAlerts?: () => void;
  kisanAlertsCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  currentLang,
  onLanguageChange,
  notifications,
  onMarkNotificationRead,
  onLogout,
  onOpenAuthModal,
  onGoHome,
  onOpenKisanAlerts,
  kisanAlertsCount
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const roleNameMap: Record<string, { en: string; mr: string; color: string }> = {
    ROLE_FARMER: { en: "Farmer (Producer)", mr: "शेतकरी (उत्पादक)", color: "bg-emerald-700" },
    ROLE_STAFF: { en: "Mandi Clerk / Inspector", mr: "समिती लिपिक / काटा ऑपरेटर", color: "bg-blue-700" },
    ROLE_SUPERVISOR: { en: "APMC Supervisor", mr: "समिती पर्यवेक्षक / अधिकारी", color: "bg-amber-700" },
    ROLE_ADMIN: { en: "APMC Administrator", mr: "मुख्य प्रशासक (Admin)", color: "bg-purple-700" }
  };

  const roleInfo = currentUser ? (roleNameMap[currentUser.role] || roleNameMap.ROLE_FARMER) : null;

  return (
    <header className="bg-emerald-900 text-white shadow-md border-b-4 border-amber-500 sticky top-0 z-40">
      {/* Top micro-bar with tricolor theme & Maharashtra APMC Directorate header */}
      <div className="bg-emerald-950 px-4 py-1 text-xs flex justify-between items-center border-b border-emerald-800">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
          <span className="font-medium tracking-wide">
            {currentLang === 'mr' 
              ? "महाराष्ट्र शासन • कृषी पणन संचालनालय • कृषी उत्पन्न बाजार समिती"
              : "Govt. of Maharashtra • Directorate of Agricultural Marketing • APMC Network"}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-emerald-300 hidden sm:inline">
            {currentLang === 'mr' ? "सुरक्षित डिजिटल पोर्टल v2.4" : "Secure Digital Mandi Portal v2.4"}
          </span>
          <button
            onClick={() => onLanguageChange(currentLang === 'mr' ? 'en' : 'mr')}
            className="flex items-center gap-1 bg-emerald-800 hover:bg-emerald-700 text-amber-300 px-2 py-0.5 rounded text-xs font-semibold transition-colors cursor-pointer"
            title="Switch Language"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{currentLang === 'mr' ? "English" : "मराठी"}</span>
          </button>
        </div>
      </div>

      {/* Main navigation header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Emblem logo */}
          <div className="w-12 h-12 rounded-lg bg-amber-500 flex items-center justify-center text-emerald-950 font-black text-2xl shadow-inner border-2 border-amber-300">
            🌾
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-2">
              <span>{t(currentLang, 'appTitle')}</span>
            </h1>
            <p className="text-xs text-emerald-200">
              {t(currentLang, 'mandiName')}
            </p>
          </div>
        </div>

        {/* Right side user info & notification */}
        <div className="flex items-center gap-2.5">
          {/* Kisan SMS & WhatsApp Feed Button */}
          {onOpenKisanAlerts && (
            <button
              onClick={onOpenKisanAlerts}
              className="flex items-center gap-1.5 bg-emerald-800/90 hover:bg-emerald-700 text-amber-300 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border border-emerald-700 cursor-pointer shadow-xs active:scale-95"
              title={currentLang === 'mr' ? "किसान एसएमएस व व्हॉट्सॲप थेट सूचना (Kisan Feed)" : "Live Kisan SMS & WhatsApp Feed"}
            >
              <Smartphone className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">
                {currentLang === 'mr' ? "किसान संदेश" : "Kisan Alerts"}
              </span>
              {kisanAlertsCount && kisanAlertsCount > 0 ? (
                <span className="bg-amber-400 text-emerald-950 text-[10px] font-black px-1.5 py-0.2 rounded-full">
                  {kisanAlertsCount}
                </span>
              ) : null}
            </button>
          )}

          {/* Notification bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-lg bg-emerald-800/80 hover:bg-emerald-700 text-emerald-100 relative transition-colors cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white text-gray-800 rounded-xl shadow-2xl border border-gray-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-4 py-2 border-b border-gray-100 flex items-center justify-between">
                  <span className="font-bold text-sm text-gray-800">
                    {currentLang === 'mr' ? "सूचना व संदेश" : "Notifications & Alerts"}
                  </span>
                  <span className="text-xs text-gray-500">
                    {unreadCount} {currentLang === 'mr' ? "नवीन" : "unread"}
                  </span>
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-gray-100">
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-gray-400 text-sm">
                      {currentLang === 'mr' ? "कोणतीही नवीन सूचना नाही" : "No new notifications"}
                    </div>
                  ) : (
                    notifications.map(n => (
                      <div
                        key={n.id}
                        className={`p-3 text-xs transition-colors hover:bg-gray-50 ${!n.isRead ? 'bg-amber-50/70' : ''}`}
                      >
                        <div className="flex justify-between items-start gap-2 mb-1">
                          <span className="font-semibold text-gray-900">
                            {currentLang === 'mr' ? n.titleMr : n.title}
                          </span>
                          <span className="text-[10px] text-gray-400 shrink-0">{n.createdAt}</span>
                        </div>
                        <p className="text-gray-600 mb-1.5 leading-relaxed">
                          {currentLang === 'mr' ? n.messageMr : n.message}
                        </p>
                        {!n.isRead && (
                          <button
                            onClick={() => onMarkNotificationRead(n.id)}
                            className="flex items-center gap-1 text-[11px] text-emerald-700 hover:text-emerald-900 font-medium"
                          >
                            <CheckCheck className="w-3.5 h-3.5" />
                            <span>{currentLang === 'mr' ? "वाचले म्हणून खूण करा" : "Mark as read"}</span>
                          </button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Current User Badge & Logout */}
          {currentUser && roleInfo ? (
            <div className="flex items-center gap-2">
              {onGoHome && (
                <button
                  onClick={onGoHome}
                  className="flex items-center gap-1.5 bg-emerald-900/90 hover:bg-emerald-800 text-emerald-200 hover:text-white px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer border border-emerald-700"
                  title="Landing Page"
                >
                  <Home className="w-3.5 h-3.5 text-amber-300" />
                  <span className="hidden md:inline">{currentLang === 'mr' ? "मुख्य पृष्ठ" : "Landing Page"}</span>
                </button>
              )}

              <div className="hidden sm:flex items-center gap-2 bg-emerald-800/80 px-3 py-1.5 rounded-lg border border-emerald-700 text-xs">
                <UserIcon className="w-4 h-4 text-amber-300" />
                <div className="text-left">
                  <div className="font-semibold text-white leading-tight">
                    {currentLang === 'mr' && currentUser.fullNameMr ? currentUser.fullNameMr : currentUser.fullName}
                  </div>
                  <div className="text-[10px] text-amber-200 flex items-center gap-1.5">
                    <Shield className="w-3 h-3" />
                    <span>{currentLang === 'mr' ? roleInfo.mr : roleInfo.en}</span>
                    {currentUser.registrationNumber && (
                      <span className="font-mono bg-emerald-950/70 border border-emerald-600/50 px-1 py-0.2 rounded text-[9px] text-amber-300">
                        {currentUser.registrationNumber}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {onLogout && (
                <button
                  onClick={onLogout}
                  className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shadow-xs border border-red-500"
                  title={currentLang === 'mr' ? "पोर्टलमधून बाहेर पडा (Logout)" : "Logout"}
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{currentLang === 'mr' ? "बाहेर पडा" : "Logout"}</span>
                </button>
              )}
            </div>
          ) : (
            onOpenAuthModal && (
              <button
                onClick={onOpenAuthModal}
                className="flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 px-3.5 py-1.5 rounded-lg text-xs font-black transition-colors cursor-pointer shadow-xs"
              >
                <LogIn className="w-4 h-4" />
                <span>{currentLang === 'mr' ? "लॉगिन / नोंदणी" : "Sign In / Register"}</span>
              </button>
            )
          )}
        </div>
      </div>
    </header>
  );
};
