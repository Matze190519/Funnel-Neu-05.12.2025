import React from 'react';
import { Play } from 'lucide-react';

export const VideoSection: React.FC = () => {
  return (
    <section id="video" className="py-24 bg-black relative">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
           <span className="text-white/50 font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Transparency First</span>
           <h2 className="text-3xl md:text-5xl font-serif font-medium text-white">So funktioniert dein Business</h2>
        </div>

        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(255,255,255,0.1)] border border-white/10 group cursor-pointer bg-slate-900">
          {/* Thumbnail / Placeholder */}
          <img 
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2574&auto=format&fit=crop" 
            alt="Business Presentation" 
            className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-60 transition duration-1000"
          />
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.2)] group-hover:scale-110 group-hover:bg-white group-hover:border-white transition duration-500">
               <Play size={32} className="text-white ml-1 fill-white group-hover:text-black group-hover:fill-black transition-colors" />
            </div>
          </div>
          
          <div className="absolute bottom-0 left-0 w-full p-10 bg-gradient-to-t from-black via-black/80 to-transparent">
             <h3 className="text-white font-serif text-2xl mb-2">LR Geschäftsmodell in 3 Minuten</h3>
             <p className="text-slate-400 text-sm font-light">Erfahre, wie du ohne Risiko startest.</p>
          </div>
        </div>
        
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
           {[
             { label: "Partner", val: "300k+" },
             { label: "Länder", val: "32" },
             { label: "Gegründet", val: "1985" },
             { label: "Made in", val: "Germany" },
           ].map((stat, i) => (
             <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition duration-500 group">
                <div className="text-3xl md:text-4xl font-serif font-medium text-white mb-2 group-hover:scale-110 transition-transform duration-500">{stat.val}</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-[0.2em]">{stat.label}</div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};