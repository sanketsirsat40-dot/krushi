import React, { useState } from 'react';
import { KisanAlert, Language } from '../types';
import { 
  X, MessageSquare, Phone, Send, CheckCheck, Smartphone, 
  ExternalLink, Copy, Check, Sparkles, Filter, BellRing, ArrowLeft
} from 'lucide-react';

interface KisanAlertsModalProps {
  alerts: KisanAlert[];
  currentLang: Language;
  recipientMobile?: string;
  farmerName?: string;
  onClose: () => void;
}

export const KisanAlertsModal: React.FC<KisanAlertsModalProps> = ({
  alerts,
  currentLang,
  recipientMobile = "9822000004",
  farmerName = "Ramesh Baban Patil",
  onClose
}) => {
  const [activeChannel, setActiveChannel] = useState<'WHATSAPP' | 'SMS'>('WHATSAPP');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string>('ALL');

  const filteredAlerts = alerts
    .filter(a => a.channel === activeChannel)
    .filter(a => {
      if (selectedFilter === 'ALL') return true;
      return a.eventType === selectedFilter;
    });

  const handleCopy = (alert: KisanAlert) => {
    const text = currentLang === 'mr' ? alert.bodyMr : alert.bodyEn;
    navigator.clipboard.writeText(text);
    setCopiedId(alert.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Smartphone Device Frame Container */}
      <div className="relative w-full max-w-md bg-slate-900 rounded-[38px] p-3 sm:p-4 shadow-2xl border-4 border-slate-700 max-h-[94vh] flex flex-col my-auto overflow-hidden">
        
        {/* Smartphone Speaker & Camera Notch */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 w-32 h-4 bg-slate-950 rounded-full flex items-center justify-center gap-2 z-30">
          <div className="w-10 h-1 bg-slate-800 rounded-full"></div>
          <div className="w-2 h-2 rounded-full bg-slate-900 border border-slate-800"></div>
        </div>

        {/* Inner Phone Screen */}
        <div className="w-full flex-1 flex flex-col bg-slate-950 rounded-[30px] overflow-hidden border border-slate-800 relative">
          
          {/* Phone Status Bar */}
          <div className="bg-slate-950 text-slate-400 text-[10px] px-6 pt-2 pb-1 flex justify-between items-center shrink-0 z-20 font-mono">
            <span>09:41</span>
            <div className="flex items-center gap-1.5">
              <span>APMC 5G</span>
              <span className="w-3.5 h-2 border border-slate-400 rounded-xs inline-block relative">
                <span className="bg-emerald-400 h-full w-[80%] block"></span>
              </span>
            </div>
          </div>

          {/* Top Bar inside App */}
          <div className={`p-3 text-white flex items-center justify-between shrink-0 shadow-md ${
            activeChannel === 'WHATSAPP' 
              ? 'bg-emerald-800 border-b border-emerald-700' 
              : 'bg-blue-900 border-b border-blue-800'
          }`}>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-lg border border-white/20">
                {activeChannel === 'WHATSAPP' ? '🌾' : '🏛️'}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-xs tracking-tight text-white">
                    {activeChannel === 'WHATSAPP' ? 'APMC Mandi Maharashtra' : 'MH-GOVMND'}
                  </span>
                  {activeChannel === 'WHATSAPP' && (
                    <span className="w-3.5 h-3.5 rounded-full bg-emerald-400 text-emerald-950 flex items-center justify-center text-[9px] font-black" title="Official Verified Mandi Account">
                      ✓
                    </span>
                  )}
                </div>
                <span className="text-[10px] text-emerald-200 block">
                  {currentLang === 'mr' ? 'अधिकृत शेतकरी सूचना सेवा' : 'Official Farmer Notification Service'}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-black/20 text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Channel Selector Tab (WhatsApp vs SMS) */}
          <div className="bg-slate-900 p-2 border-b border-slate-800 flex items-center justify-between gap-2 shrink-0">
            <div className="flex bg-slate-950 rounded-xl p-0.5 border border-slate-800 flex-1">
              <button
                onClick={() => setActiveChannel('WHATSAPP')}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeChannel === 'WHATSAPP' 
                    ? 'bg-emerald-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>💬 WhatsApp</span>
              </button>
              <button
                onClick={() => setActiveChannel('SMS')}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeChannel === 'SMS' 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>📱 Govt SMS</span>
              </button>
            </div>
          </div>

          {/* Event Filter Pills */}
          <div className="bg-slate-900/60 px-3 py-1.5 border-b border-slate-800/80 flex items-center gap-1.5 overflow-x-auto text-[10px] shrink-0">
            {[
              { id: 'ALL', labelMr: 'सर्व (All)', labelEn: 'All' },
              { id: 'PAYMENT_CREDITED', labelMr: 'पेमेंट (DBT)', labelEn: 'Payments' },
              { id: 'OFFER_SANCTIONED', labelMr: 'दर प्रस्ताव', labelEn: 'Offers' },
              { id: 'WEIGHMENT_LOCKED', labelMr: 'वजनकाटा', labelEn: 'Weights' },
              { id: 'TOKEN_ISSUED', labelMr: 'टोकन', labelEn: 'Tokens' }
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setSelectedFilter(f.id)}
                className={`px-2.5 py-1 rounded-full whitespace-nowrap font-medium transition-colors cursor-pointer ${
                  selectedFilter === f.id
                    ? 'bg-amber-400 text-emerald-950 font-bold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {currentLang === 'mr' ? f.labelMr : f.labelEn}
              </button>
            ))}
          </div>

          {/* Messages Feed Container (Styled as WhatsApp or SMS chat room) */}
          <div className={`flex-1 overflow-y-auto p-3.5 space-y-3.5 ${
            activeChannel === 'WHATSAPP' 
              ? 'bg-[#0b141a] bg-[radial-gradient(#1f2c34_1px,transparent_1px)] [background-size:16px_16px]' 
              : 'bg-slate-950'
          }`}>
            
            {/* Encryption & Mandi Header Notice */}
            <div className="text-center my-1">
              <span className="inline-block bg-slate-900/90 text-amber-300 text-[10px] px-3 py-1 rounded-lg border border-slate-800 shadow-xs">
                🔒 {currentLang === 'mr' 
                  ? "महाराष्ट्र शासन अधिकृत सुरक्षित शेतकरी संदेश प्रणाली" 
                  : "End-to-end statutory encrypted Mandi gateway"}
              </span>
            </div>

            {filteredAlerts.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-xs">
                {currentLang === 'mr' ? "या विभागात कोणतेही संदेश नाहीत." : "No messages found for this filter."}
              </div>
            ) : (
              filteredAlerts.map(alert => (
                <div key={alert.id} className="space-y-1">
                  {/* Sender Header for SMS view */}
                  {activeChannel === 'SMS' && (
                    <div className="flex items-center justify-between text-[10px] text-slate-400 px-1">
                      <span className="font-mono font-bold text-blue-400">{alert.senderId}</span>
                      <span>{alert.timestamp}</span>
                    </div>
                  )}

                  {/* Message Bubble */}
                  <div className={`p-3.5 rounded-2xl shadow-md border relative text-xs leading-relaxed ${
                    activeChannel === 'WHATSAPP'
                      ? 'bg-[#1f2c34] text-slate-100 border-[#2a3942] rounded-tl-xs'
                      : 'bg-slate-900 text-slate-200 border-slate-800'
                  }`}>
                    {/* Event Title Badge */}
                    <div className="font-black text-amber-300 text-xs mb-1.5 flex items-center justify-between gap-2 border-b border-white/10 pb-1">
                      <span>{currentLang === 'mr' ? alert.titleMr : alert.titleEn}</span>
                      <span className="text-[9px] font-mono text-slate-400 font-normal">
                        {alert.timestamp.split(' ')[1] || alert.timestamp}
                      </span>
                    </div>

                    {/* Message Body with line breaks */}
                    <div className="whitespace-pre-line text-slate-200 text-[11px] leading-relaxed">
                      {currentLang === 'mr' ? alert.bodyMr : alert.bodyEn}
                    </div>

                    {/* Metadata details if available */}
                    {alert.metadata && (
                      <div className="mt-2.5 pt-2 border-t border-white/10 flex flex-wrap gap-2 text-[10px] font-mono">
                        {alert.metadata.utr && (
                          <span className="bg-emerald-950/80 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800">
                            UTR: {String(alert.metadata.utr)}
                          </span>
                        )}
                        {alert.metadata.amount && (
                          <span className="bg-amber-950/80 text-amber-300 px-2 py-0.5 rounded border border-amber-800 font-bold">
                            ₹{Number(alert.metadata.amount).toLocaleString('en-IN')}
                          </span>
                        )}
                        {alert.metadata.netWeightQt && (
                          <span className="bg-blue-950/80 text-blue-300 px-2 py-0.5 rounded border border-blue-800">
                            वजन: {String(alert.metadata.netWeightQt)} Qt
                          </span>
                        )}
                      </div>
                    )}

                    {/* Bottom Action Footer inside bubble */}
                    <div className="mt-2.5 pt-1.5 flex items-center justify-between text-[10px] text-slate-400 border-t border-white/5">
                      <div className="flex items-center gap-1 text-emerald-400">
                        <CheckCheck className="w-3.5 h-3.5" />
                        <span>{alert.status === 'READ' ? 'Read' : 'Delivered'}</span>
                      </div>

                      <button
                        onClick={() => handleCopy(alert)}
                        className="flex items-center gap-1 text-slate-300 hover:text-amber-300 transition-colors cursor-pointer bg-white/5 hover:bg-white/10 px-2 py-0.5 rounded"
                      >
                        {copiedId === alert.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">कॉपी झाले!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>कॉपी करा (Copy)</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Smartphone Bottom Home Bar */}
          <div className="bg-slate-950 p-2 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400 shrink-0">
            <span>शेतकरी: <strong className="text-white">{farmerName}</strong></span>
            <span className="font-mono text-emerald-400">{recipientMobile}</span>
          </div>

        </div>
      </div>
    </div>
  );
};
