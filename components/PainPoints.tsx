import React from 'react';

export const PainPoints: React.FC = () => {
  return (
    <section className="py-32 bg-black border-y border-white/5">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <span className="text-white font-bold tracking-[0.2em] uppercase text-[10px] mb-6 block">Realitäts-Check</span>
        <h2 className="text-3xl lg:text-5xl font-serif font-medium text-white mb-8">Läuft dein Leben nach Plan?</h2>
        <p className="text-lg text-slate-400 font-light max-w-2xl mx-auto mb-16">
          Hand aufs Herz: Die meisten tauschen Zeit gegen Geld. Bis beides weg ist.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
                { t: "Inflation", d: "Dein Geld wird jeden Tag weniger wert." },
                { t: "Hamsterrad", d: "Du arbeitest für die Träume deines Chefs." },
                { t: "Rente", d: "Wird es reichen, um den Standard zu halten?" }
            ].map((item, i) => (
                <div key={i} className="p-8 border border-white/10 hover:border-white/30 transition duration-500 bg-[#050505]">
                    <h3 className="text-white font-bold text-lg mb-2">{item.t}</h3>
                    <p className="text-slate-500 text-sm font-light">{item.d}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};