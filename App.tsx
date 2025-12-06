import React from 'react';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { PainPoints } from './components/PainPoints';
import { Benefits } from './components/Benefits';
import { LeadForm } from './components/LeadForm';
import { WhatsAppBtn } from './components/WhatsAppBtn';
import { Footer } from './components/Footer';
import { TargetAudience } from './components/TargetAudience';
import { LinaFeature } from './components/LinaFeature';
import { CarSection } from './components/CarSection';
import { FastTrack } from './components/FastTrack';
import { VideoSection } from './components/VideoSection';
import { AboutUs } from './components/AboutUs';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-slate-200 font-sans selection:bg-white selection:text-black overflow-x-hidden">
      
      <header className="fixed w-full top-6 z-40 transition-all duration-300 pointer-events-none">
        <div className="max-w-7xl mx-auto px-6 pointer-events-auto">
            <div className="glass rounded-full px-6 h-20 flex items-center justify-between shadow-[0_4px_30px_rgba(0,0,0,0.5)] bg-black/40 backdrop-blur-xl border border-white/10">
                
                <div className="flex items-center gap-3">
                    <img 
                      src="Loewenstarkes_Team_Logo_Gold_auf_Schwarz_11zon.webp" 
                      alt="Löwenstarkes Team Logo" 
                      className="h-12 w-auto object-contain drop-shadow-[0_0_10px_rgba(255,215,0,0.3)]"
                    />
                </div>
                
                <nav className="hidden md:flex space-x-8 font-medium text-[10px] uppercase tracking-[0.25em] items-center text-slate-400">
                    <a href="#video" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-300">Konzept</a>
                    <a href="#cars" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-300">Cars</a>
                    <a href="#about" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-300">Team</a>
                </nav>
                
                <a href="#kontakt" className="bg-white text-black px-8 py-3 rounded-full hover:bg-slate-200 transition font-bold text-[10px] uppercase tracking-widest shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-105 active:scale-95 duration-200">
                    Gratis Info-Paket
                </a>
            </div>
        </div>
      </header>

      <main className="relative">
        <div className="relative z-10">
            <Hero />
            <Ticker />
            <VideoSection />
            <AboutUs />
            <FastTrack />
            <LinaFeature />
            <CarSection />
            <PainPoints />
            <Benefits />
            <TargetAudience />
            <div id="kontakt" className="scroll-mt-32">
              <LeadForm />
            </div>
        </div>
      </main>

      <Footer />
      <WhatsAppBtn />
    </div>
  );
};

export default App;