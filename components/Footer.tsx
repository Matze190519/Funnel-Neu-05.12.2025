import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-slate-500 py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12 text-sm">
        
        <div className="col-span-2">
          <div className="flex items-center gap-3 mb-6">
             <img 
                src="Loewenstarkes_Team_Logo_Gold_auf_Schwarz_11zon.webp" 
                alt="Löwenstarkes Team Logo" 
                className="h-16 w-auto object-contain opacity-80"
             />
          </div>
          <p className="max-w-sm leading-relaxed text-slate-500 font-light pl-1">
            Unabhängige Vertriebspartner der LR Health & Beauty Systems GmbH. 
            Betrieben von Mathias & dem Löwenstarken Team.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[10px]">Rechtliches</h4>
          <ul className="space-y-3 font-light">
            <li><a href="#" className="hover:text-white transition">Impressum</a></li>
            <li><a href="#" className="hover:text-white transition">Datenschutzerklärung</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[10px]">Kontakt</h4>
          <ul className="space-y-3 font-light">
            <li className="text-white">Mathias & Team</li>
            <li>WhatsApp: +49 171 5060008</li>
            <li>Email: info@lrlifestyle.pro</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-white/5 text-center text-[10px] uppercase tracking-widest text-slate-700 flex flex-col md:flex-row justify-between items-center">
        <p>&copy; {new Date().getFullYear()} Mathias Lifestyle Team.</p>
        <p className="mt-2 md:mt-0 opacity-50">Unofficial Page.</p>
      </div>
    </footer>
  );
};