import React from 'react';

export const TargetAudience: React.FC = () => {
  return (
    <section className="py-20 bg-black text-white border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-serif mb-4">
           Für Macher. Nicht für Träumer.
        </h2>
        <p className="text-slate-500 text-sm max-w-2xl mx-auto font-light leading-relaxed">
           Wir suchen Menschen, die mehr vom Leben wollen. <br/>
           Egal ob Angestellter, Selbstständiger oder Quereinsteiger.
        </p>
      </div>
    </section>
  );
}