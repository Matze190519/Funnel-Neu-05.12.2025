import React from 'react';
import { Sparkles } from 'lucide-react';

export const Ticker: React.FC = () => {
  const items = [
    "LR HEALTH & BEAUTY", "MERCEDES BENZ", "MADE IN GERMANY", 
    "MATHIAS & TEAM", "PORSCHE", "LIFESTYLE TEAM", "GARANTIERTER BONUS", "FAST TRACK"
  ];

  return (
    <div className="bg-black border-y border-white/5 overflow-hidden py-6 relative z-20">
      <div className="whitespace-nowrap flex animate-marquee">
        {[...items, ...items, ...items, ...items].map((item, index) => (
          <div key={index} className="inline-flex items-center mx-12 opacity-40 hover:opacity-100 transition duration-500">
             <Sparkles className="w-2 h-2 text-white mr-4" />
             <span className="text-white font-bold tracking-[0.3em] text-[10px] uppercase font-sans">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};