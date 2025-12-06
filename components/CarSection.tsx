import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const CarSection: React.FC = () => {
  const cars = [
    {
      tier: "JUNIOR MANAGER",
      model: "Mercedes A-Klasse / CLA",
      image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2670&auto=format&fit=crop", // Dark Mercedes
      leasing: "ab 110€*",
    },
    {
      tier: "ORGALEITER",
      model: "Mercedes C-Klasse / GLC",
      image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=2574&auto=format&fit=crop", // Dark Mercedes Interior/Exterior
      leasing: "0€ (Gratis)*",
    },
    {
      tier: "PRESIDENT",
      model: "Porsche 911 / Panamera",
      image: "https://images.unsplash.com/photo-1503376763036-066120622c74?auto=format&fit=crop&q=80&w=2574", // Dark Porsche
      leasing: "Freie Auswahl",
    }
  ];

  return (
    <section id="cars" className="py-32 bg-black relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-left mb-20 flex flex-col items-start">
            <div className="px-4 py-1 border border-white/20 rounded-full mb-6">
                <span className="text-white font-bold tracking-[0.2em] uppercase text-[9px]">The Fleet</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-medium text-white mb-6">LR Autokonzept.</h2>
            <p className="text-slate-400 text-lg max-w-2xl font-light leading-relaxed">
                Großkunden-Konditionen für alle Partner. Fahren, was andere träumen.
            </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-1 px-4 md:px-0">
          {cars.map((car, idx) => (
            <div key={idx} className="group relative bg-[#050505] overflow-hidden h-[550px] border border-white/5 hover:border-white/20 transition-all duration-700">
              
              {/* Image Area */}
              <div className="absolute inset-0 grayscale contrast-125 group-hover:grayscale-[50%] transition duration-1000">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-90 group-hover:opacity-40 transition duration-700"></div>
                <img src={car.image} alt={car.model} className="w-full h-full object-cover transform group-hover:scale-105 transition duration-[1.5s]" />
              </div>
              
              <div className="absolute bottom-0 left-0 w-full p-8 z-20">
                    <div className="overflow-hidden mb-3">
                        <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/70 transform translate-y-0 transition duration-500">{car.tier}</p>
                    </div>
                    <h3 className="text-2xl font-serif text-white mb-4">{car.model}</h3>
                    <div className="w-10 h-[1px] bg-white/30 mb-4"></div>
                    <p className="text-xs text-white/90 font-mono">{car.leasing}</p>
              </div>

              {/* Hover Content */}
              <div className="absolute top-6 right-6 z-20 opacity-0 group-hover:opacity-100 transition duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_20px_white]">
                    <ArrowUpRight size={20} />
                  </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};