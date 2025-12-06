import React, { useState, useEffect } from 'react';
import { MessageCircle, Loader2 } from 'lucide-react';

export const WhatsAppBtn: React.FC = () => {
  const [isReady, setIsReady] = useState(false);
  
  // Updated Number for Mathias
  const phoneNumber = "491715060008"; 
  const text = "Hallo Mathias! 👋 Ich interessiere mich für das Business. Bitte sende mir das kostenlose Info-Paket oder lass uns kurz sprechen.";
  const link = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <a 
      href={isReady ? link : undefined}
      target={isReady ? "_blank" : undefined}
      rel={isReady ? "noopener noreferrer" : undefined}
      onClick={(e) => !isReady && e.preventDefault()}
      className={`fixed bottom-8 right-8 z-50 flex items-center gap-4 pl-6 pr-2 py-3 rounded-full backdrop-blur-xl border transition-all duration-500 ease-out group ${
        isReady 
          ? 'bg-black/40 border-white/20 hover:bg-white/10 hover:border-white/40 hover:scale-105 cursor-pointer shadow-[0_0_40px_rgba(255,255,255,0.15)]' 
          : 'bg-black/60 border-white/5 cursor-wait grayscale'
      }`}
    >
      <div className="flex flex-col items-start mr-2">
          <span className={`text-[9px] font-bold uppercase tracking-wider leading-none mb-1 ${isReady ? 'text-white' : 'text-slate-500'}`}>
            {isReady ? 'Mathias' : 'Verbinde...'}
          </span>
          <span className="font-serif italic text-sm leading-tight text-white/90">
            Info-Paket anfordern
          </span>
      </div>
      
      <div className={`rounded-full p-3 bg-white text-black shadow-lg group-hover:shadow-[0_0_20px_white] transition-all duration-500`}>
        {isReady ? (
          <MessageCircle size={20} fill="currentColor" />
        ) : (
          <Loader2 size={20} className="animate-spin text-black/50" />
        )}
      </div>
    </a>
  );
};