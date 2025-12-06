import React from 'react';
import { Sparkles, Check } from 'lucide-react';

export const LinaFeature: React.FC = () => {
  return (
    <section id="lina" className="py-32 relative overflow-hidden bg-black border-t border-white/5">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-white opacity-[0.02] blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
            
            {/* Content */}
            <div className="order-2 lg:order-1">
                <div className="inline-block border border-white/20 px-3 py-1 rounded-full mb-8">
                    <span className="text-white font-bold tracking-[0.2em] uppercase text-[9px]">Team Exclusive</span>
                </div>
                
                <h2 className="text-4xl md:text-6xl font-serif font-medium text-white mb-8 leading-tight">
                    Lina AI.<br/>
                    <span className="text-slate-500">Dein unfaire Vorteil.</span>
                </h2>
                <p className="text-lg text-slate-400 leading-relaxed mb-12 font-light border-l border-white/10 pl-6">
                    Warum scheitern 90% im Network Marketing? Weil sie nicht wissen, was sie sagen sollen. 
                    <br/><br/>
                    <strong>Lina löst das.</strong> Sie ist trainiert auf Millionen von erfolgreichen Verkaufsgesprächen. 
                    Sie schreibt deine Posts. Sie beantwortet Einwände. Sie arbeitet, während du schläfst.
                </p>

                <div className="space-y-4">
                    {[
                        "Automatische Content-Erstellung (Social Media)",
                        "Einwandbehandlung in Echtzeit",
                        "24/7 Training & Onboarding",
                        "Nur im Mathias Lifestyle Team verfügbar"
                    ].map((item, i) => (
                        <div key={i} className="flex items-center gap-4 group">
                             <div className="w-5 h-5 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition duration-300">
                                <Check size={10} className="text-white group-hover:text-black" />
                             </div>
                             <span className="text-slate-300 text-sm font-light">{item}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Visual: Holographic Glass Card - Clean Design */}
            <div className="relative order-1 lg:order-2">
                <div className="absolute -inset-4 bg-white/5 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
                
                <div className="relative glass p-8 rounded-3xl min-h-[500px] flex flex-col border border-white/10 shadow-[0_0_50px_rgba(255,255,255,0.05)]">
                    
                    {/* Header */}
                    <div className="flex justify-between items-center mb-12">
                        <div className="flex items-center gap-3">
                            <Sparkles size={14} className="text-white" />
                            <span className="font-mono text-[9px] text-white uppercase tracking-[0.2em]">Lina Intelligence</span>
                        </div>
                        <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_white] animate-pulse"></div>
                    </div>

                    {/* Chat Flow */}
                    <div className="space-y-8 flex-1 relative">
                        {/* Vertical Line */}
                        <div className="absolute left-[19px] top-4 bottom-4 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent"></div>

                        {/* Step 1 */}
                        <div className="flex gap-6 relative z-10">
                            <div className="w-10 h-10 rounded-full bg-black border border-white/20 flex items-center justify-center shrink-0">
                                <span className="text-[10px] text-white">1</span>
                            </div>
                            <div className="bg-white/5 border border-white/5 p-5 rounded-xl backdrop-blur-md w-full">
                                <span className="text-[9px] text-slate-400 uppercase tracking-widest block mb-2">User Request</span>
                                <p className="text-white text-sm font-light">"Erstelle einen Instagram Post über Homeoffice mit Kind."</p>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="flex gap-6 relative z-10">
                            <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shrink-0 shadow-[0_0_15px_white]">
                                <Sparkles size={14} />
                            </div>
                            <div className="bg-white/10 border border-white/10 p-5 rounded-xl w-full shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                                <span className="text-[9px] text-white uppercase tracking-widest block mb-2">Lina Generated Output</span>
                                <p className="text-slate-200 text-sm font-light leading-relaxed mb-3">
                                    "Hier ist dein Entwurf: <br/> <br/>
                                    <i>'Mama sein & Karriere? 💼👶 Früher dachte ich, das geht nicht. Heute arbeite ich, während der Kleine schläft...'</i>"
                                </p>
                                <div className="flex gap-2 mt-2">
                                    <span className="px-2 py-1 bg-white/10 rounded text-[9px] text-white">#mompreneur</span>
                                    <span className="px-2 py-1 bg-white/10 rounded text-[9px] text-white">#lrlifestyle</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
};