import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-black relative overflow-hidden border-t border-white/5">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-white/5 to-transparent opacity-10 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          
          {/* Image Grid */}
          <div className="relative group perspective-[1000px]">
            <div className="absolute -inset-4 bg-white/5 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-40 transition duration-1000"></div>
            
            <div className="relative rounded-[2rem] overflow-hidden border border-white/10 transform transition duration-1000 group-hover:rotate-1">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-10"></div>
                {/* Mathias Real Image */}
                <img 
                src="Mathias Bild_11zon.jpg" 
                alt="Mathias - Founder Lifestyle Team" 
                className="w-full object-cover h-[650px] object-top hover:scale-105 transition duration-[1.5s]"
                />
                
                {/* Overlay Text */}
                <div className="absolute bottom-10 left-10 z-20 bg-black/30 backdrop-blur-md p-6 rounded-xl border border-white/10">
                    <p className="text-white font-serif text-3xl mb-1">Mathias</p>
                    <p className="text-slate-300 text-[10px] uppercase tracking-[0.3em]">Lifestyle Team Founder</p>
                </div>
            </div>
            
            {/* Floating Quote */}
            <div className="absolute top-10 -right-10 bg-[#0a0a0a] p-8 rounded-xl border border-white/10 shadow-2xl max-w-xs hidden md:block animate-float" style={{animationDelay: '1s'}}>
              <p className="text-white text-sm font-serif italic leading-relaxed">"Erfolg ist kein Zufall. Es ist die logische Folge eines funktionierenden Systems."</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 mb-8 opacity-70">
                <span className="w-8 h-[1px] bg-white"></span>
                <span className="text-white text-[10px] uppercase tracking-[0.3em]">Das Team</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-serif font-medium text-white mb-10 leading-tight">
              Mathias & <br/>
              <span className="text-slate-500">das Lifestyle Team.</span>
            </h2>
            
            <p className="text-slate-400 text-lg leading-relaxed mb-12 font-light border-l border-white/10 pl-6">
              Wir sind keine klassischen "Verkäufer". Wir sind Unternehmer, die Technologie nutzen. <br/>
              Mathias hat das <strong>Lifestyle Team</strong> gegründet, um Menschen eine echte Alternative zum Hamsterrad zu bieten. Ohne Namensliste. Ohne Druck. Mit <strong>Lina AI</strong>.
            </p>

            <div className="space-y-6">
              {[
                { title: "High-Tech Support", desc: "Du nutzt unsere Infrastruktur. Landingpages, Lina AI, Funnels." },
                { title: "Persönliches Mentoring", desc: "Direkter Draht zu Mathias. Wir lassen niemanden zurück." },
                { title: "Echtes Business", desc: "Kein 'Schnell-Reich'. Wir bauen Substanz auf. Made in Germany." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group p-4 rounded-xl hover:bg-white/5 transition duration-300 border border-transparent hover:border-white/5">
                  <div className="mt-1 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white group-hover:text-black transition duration-300 text-white shrink-0">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base mb-1 tracking-wide">{item.title}</h4>
                    <p className="text-slate-500 text-sm font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16">
               <div className="text-white font-serif italic text-3xl opacity-50">Mathias</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};