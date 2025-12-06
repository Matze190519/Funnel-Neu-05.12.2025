import React from 'react';
import { ArrowRight } from 'lucide-react';

export const FastTrack: React.FC = () => {
  const steps = [
    {
      level: 1,
      earning: "250 €",
      desc: "Junior Manager",
      progress: "30%"
    },
    {
      level: 2,
      earning: "1.000 €",
      desc: "Manager",
      progress: "60%"
    },
    {
      level: 3,
      earning: "2.000 €",
      desc: "Jr. Orgaleiter",
      progress: "100%"
    }
  ];

  return (
    <section id="fasttrack" className="py-32 bg-[#020202] relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
            
            <div>
                 <span className="text-white/60 font-bold tracking-[0.2em] uppercase text-[10px] mb-6 block border-l border-white pl-4">Guaranteed Income</span>
                 <h2 className="text-4xl md:text-5xl font-serif font-medium text-white mb-8">
                    Der Fast Track.<br/>
                    <span className="text-slate-500">Sicherheit statt Risiko.</span>
                 </h2>
                 <p className="text-slate-400 text-lg leading-relaxed mb-8 font-light">
                    Das gibt es nur bei LR: Erreiche deine Ziele und bekomme ein <strong>garantiertes monatliches Einkommen</strong> für 12 Monate. 
                    Unabhängig vom Umsatz deines Teams.
                 </p>
                 <a href="#kontakt" className="group inline-flex items-center gap-3 text-white px-6 py-3 border border-white/20 rounded-full hover:bg-white hover:text-black transition duration-300 text-xs uppercase tracking-widest font-bold">
                    Zum detaillierten Vergütungsplan <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                 </a>
            </div>

            <div className="space-y-6">
                {steps.map((step, idx) => (
                    <div key={idx} className="group relative bg-black border border-white/10 p-8 hover:border-white/40 transition duration-500 rounded-2xl overflow-hidden">
                        {/* Background Glow on Hover */}
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition duration-500"></div>
                        
                        <div className="relative z-10 flex items-center justify-between mb-4">
                            <div>
                                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1 block">Level 0{step.level}</span>
                                <h3 className="text-3xl font-serif font-medium text-white group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] transition">{step.earning}</h3>
                            </div>
                            <div className="text-right">
                                 <span className="text-xs font-bold text-white border border-white/20 px-3 py-1 rounded-full bg-white/5">{step.desc}</span>
                            </div>
                        </div>
                        
                        {/* Progress Bar Visual */}
                        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden relative">
                            <div className="absolute top-0 left-0 h-full bg-white shadow-[0_0_10px_white] transition-all duration-1000 ease-out" style={{width: step.progress}}></div>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-3 uppercase tracking-wider text-right">Fixum garantiert*</p>
                    </div>
                ))}
            </div>

        </div>
      </div>
    </section>
  );
};