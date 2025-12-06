import React from 'react';
import { ArrowRight, Play, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pb-20 pt-32 lg:pt-0">
      
      {/* Background Video with Platinum Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/70 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80 z-10"></div>
        
        {/* Abstract High-End Background (Placeholder for Video) */}
        <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2583&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-30 grayscale" 
            alt="Luxury Lifestyle" 
        />
        
        {/* White Spotlight Effect */}
        <div className="absolute top-[-20%] right-[-10%] w-[1000px] h-[1000px] bg-white opacity-[0.03] blur-[120px] rounded-full pointer-events-none animate-pulse"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 w-full relative z-20 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <div className="text-left flex flex-col items-start relative">
          
          <div className="mb-8 inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
             <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shadow-[0_0_10px_white]"></span>
             <span className="text-[10px] font-bold text-white uppercase tracking-[0.3em]">Mathias Lifestyle Team</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-white leading-[1.0] tracking-tight mb-8 drop-shadow-2xl">
            Mehr Erfolg. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-500 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Ohne Kaltakquise.
            </span>
          </h1>

          <p className="text-lg text-slate-300 font-light leading-relaxed max-w-xl mb-12 border-l border-white/20 pl-6">
            Vergiss verbrannte Namenslisten und den Druck, Freunde anzusprechen. Wir haben Network Marketing revolutioniert.
            <br/><br/>
            Die perfekte Symbiose für deinen Erfolg:
            <br/>
            <strong>1. Die Sicherheit:</strong> LR Health & Beauty. Ein deutscher Milliarden-Konzern. Seit 35 Jahren stabil. <strong>Made in Germany.</strong>
            <br/>
            <strong>2. Der Motor:</strong> <strong>Lina AI.</strong> Unsere exklusive künstliche Intelligenz übernimmt die Kundengewinnung für dich.
            <br/><br/>
            <span className="text-sm uppercase tracking-widest text-slate-500 mt-4 block">Dein Business auf Autopilot.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-6 items-center w-full sm:w-auto">
            <a 
              href="#kontakt" 
              className="w-full sm:w-auto group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-full bg-white px-10 font-bold text-black transition-all hover:bg-slate-200 shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_50px_rgba(255,255,255,0.3)]"
            >
              <span className="mr-2 uppercase tracking-widest text-xs">Info-Paket jetzt sichern</span>
              <ArrowRight className="transition-transform group-hover:translate-x-1" size={16} />
            </a>
            
            <a 
              href="#video" 
              className="w-full sm:w-auto inline-flex h-14 items-center justify-center px-8 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-white font-medium hover:bg-white/10 hover:border-white/30 transition-all gap-3"
            >
              <Play size={14} fill="currentColor" />
              <span className="uppercase tracking-widest text-xs">3-Minuten Strategie</span>
            </a>
          </div>
        </div>

        {/* Visual / Chat Simulation - PLATINUM EDITION */}
        <div className="hidden lg:flex justify-center relative perspective-[1000px]">
            {/* Holographic Glow */}
            <div className="absolute -inset-10 bg-white/5 blur-[60px] rounded-full opacity-30"></div>
            
            {/* Floating Glass Interface - NO ROBOTS */}
            <div className="relative w-[360px] animate-float preserve-3d">
                <div className="glass rounded-[2rem] p-6 text-left relative overflow-hidden shadow-2xl backdrop-blur-xl border border-white/10 bg-black/20">
                    
                    {/* iOS Style Header */}
                    <div className="flex items-center justify-center mb-8 border-b border-white/5 pb-4">
                        <div className="flex flex-col items-center">
                            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">Lina AI Assistant</span>
                            <span className="text-[9px] text-white/50">Online</span>
                        </div>
                    </div>

                    {/* Messages - Clean iMessage Style */}
                    <div className="space-y-4 mb-8">
                        {/* Lina */}
                        <div className="flex flex-col items-start max-w-[90%]">
                            <div className="bg-white/10 border border-white/5 px-4 py-3 rounded-2xl rounded-tl-sm backdrop-blur-sm">
                                <p className="text-slate-200 text-xs font-light leading-relaxed">
                                    Hallo! Ich bin Lina. Ich übernehme deine Akquise, damit du niemanden anrufen musst.
                                </p>
                            </div>
                        </div>

                        {/* User */}
                        <div className="flex flex-col items-end max-w-[90%] ml-auto">
                            <div className="bg-white text-black px-4 py-3 rounded-2xl rounded-tr-sm shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                                <p className="text-xs font-medium leading-relaxed">
                                    Wie funktioniert der Fast Track Bonus?
                                </p>
                            </div>
                            <span className="text-[9px] text-slate-600 mt-1 mr-1">Gelesen</span>
                        </div>

                         {/* Lina Typing */}
                        <div className="flex flex-col items-start max-w-[90%]">
                             <div className="bg-white/10 border border-white/5 px-4 py-3 rounded-2xl rounded-tl-sm backdrop-blur-sm flex items-center gap-1.5 h-10">
                                 <span className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
                                 <span className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
                                 <span className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
                             </div>
                        </div>
                    </div>

                    {/* Input Fake */}
                    <div className="bg-black/40 rounded-full h-10 flex items-center px-4 border border-white/10">
                        <span className="text-white/20 text-[10px] tracking-wider font-light">Lina antwortet...</span>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};