import React from 'react';
import { ShieldCheck, Star, Users } from 'lucide-react';

export const Benefits: React.FC = () => {
  return (
    <section id="system" className="py-24 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12">
            {[
                { icon: ShieldCheck, title: "Made in Germany", desc: "Seit 1985 am Markt. Börsennotierter Standard (Anleihe). TÜV zertifizierte Produkte." },
                { icon: Star, title: "Premium Branding", desc: "Du arbeitest mit Marken wie Bruce Willis oder Guido Maria Kretschmer." },
                { icon: Users, title: "Community", desc: "Zugang zu unseren exklusiven WhatsApp Gruppen und Live-Events." }
            ].map((item, i) => (
                <div key={i} className="text-center group">
                    <div className="w-12 h-12 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white group-hover:text-black transition duration-500 text-white">
                        <item.icon size={20} />
                    </div>
                    <h3 className="text-white font-serif font-medium text-lg mb-3">{item.title}</h3>
                    <p className="text-slate-500 text-sm font-light leading-relaxed max-w-xs mx-auto">
                        {item.desc}
                    </p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};