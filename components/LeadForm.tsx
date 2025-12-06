import React, { useState } from 'react';
import { SubmissionStatus } from '../types';
import { generateSuccessMessage } from '../services/geminiService';
import { Loader2, CheckCircle2, Lock, ArrowRight, AlertCircle, ShieldCheck, Sparkles } from 'lucide-react';

export const LeadForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    privacy: false
  });
  
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [status, setStatus] = useState<SubmissionStatus>(SubmissionStatus.IDLE);
  const [successMsg, setSuccessMsg] = useState<string>("");

  const validateField = (name: string, value: any) => {
    let error = '';
    switch (name) {
      case 'name':
        if (!value.trim()) error = 'Name erforderlich';
        break;
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value.trim()) error = 'E-Mail fehlt';
        else if (!emailRegex.test(value)) error = 'E-Mail ungültig';
        break;
      case 'phone':
        if (!value.trim()) error = 'Nummer fehlt';
        else if (value.trim().length < 6) error = 'Zu kurz';
        break;
      case 'privacy':
        if (!value) error = 'Zustimmung erforderlich';
        break;
    }
    return error;
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    const error = validateField(name, val);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, type, checked, value } = e.target;
    const val = type === 'checkbox' ? checked : value;
    setFormData({ ...formData, [name]: val });
    
    if (errors[name]) {
        setErrors(prev => {
            const newErrors = { ...prev };
            delete newErrors[name];
            return newErrors;
        });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: {[key: string]: string} = {};
    let isValid = true;
    const fieldsToValidate = ['name', 'email', 'phone', 'privacy'];
    
    fieldsToValidate.forEach(key => {
        const val = formData[key as keyof typeof formData];
        const error = validateField(key, val);
        if (error) {
            newErrors[key] = error;
            isValid = false;
        }
    });

    if (!isValid) {
        setErrors(newErrors);
        return;
    }

    setStatus(SubmissionStatus.SUBMITTING);
    
    // Simulate API call / Gemini
    setTimeout(async () => {
        const msg = await generateSuccessMessage(formData.name);
        setSuccessMsg(msg);
        setStatus(SubmissionStatus.SUCCESS);
    }, 1500);
  };
  
  return (
    <section id="kontakt" className="py-24 bg-black relative overflow-hidden flex items-center justify-center">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white opacity-[0.05] blur-[100px] rounded-full pointer-events-none"></div>

      <div className="w-full max-w-lg px-4 relative z-10">
        
        {/* High Contrast Conversion Card */}
        <div className="bg-white rounded-3xl shadow-[0_0_80px_rgba(255,255,255,0.15)] relative overflow-hidden transform transition-all hover:scale-[1.005] duration-500 border border-slate-100">
            
            {status === SubmissionStatus.SUCCESS ? (
                <div className="text-center py-16 px-8 animate-in fade-in zoom-in duration-500">
                    <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6 border border-green-100">
                        <CheckCircle2 size={40} className="text-green-600" />
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-slate-900 mb-3">Anfrage erhalten!</h3>
                    <p className="text-slate-500 text-sm mb-8 px-4 leading-relaxed">
                        Vielen Dank, {formData.name.split(' ')[0]}.<br/>
                        Mathias meldet sich in Kürze persönlich bei dir.
                    </p>
                    <a href="https://wa.me/491715060008" className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-xl hover:bg-[#1ebc57] transition w-full font-bold shadow-lg shadow-green-200/50">
                        Direkt auf WhatsApp schreiben
                    </a>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="p-8 md:p-10 space-y-6 relative z-10" noValidate>
                    
                    {/* Header */}
                    <div className="text-center mb-6">
                        <div className="inline-flex items-center gap-2 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full mb-4">
                            <Sparkles size={12} className="text-black fill-black" />
                            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-800">Hohe Nachfrage</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-2 tracking-tight">Info-Paket sichern.</h2>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Kostenlos. Unverbindlich. 100% Diskret.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="relative">
                            <input 
                                name="name" 
                                value={formData.name} 
                                onChange={handleChange} 
                                onBlur={handleBlur}
                                className={`w-full bg-slate-50 border-2 ${errors.name ? 'border-red-500 bg-red-50' : 'border-slate-100 focus:border-black focus:bg-white'} rounded-xl px-4 h-14 text-slate-900 outline-none transition-all placeholder:text-slate-400 font-medium`}
                                placeholder="Dein Vor- und Nachname" 
                            />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="relative">
                                <input 
                                    name="phone" 
                                    value={formData.phone} 
                                    onChange={handleChange} 
                                    onBlur={handleBlur}
                                    className={`w-full bg-slate-50 border-2 ${errors.phone ? 'border-red-500 bg-red-50' : 'border-slate-100 focus:border-black focus:bg-white'} rounded-xl px-4 h-14 text-slate-900 outline-none transition-all placeholder:text-slate-400 font-medium`}
                                    placeholder="Handynummer" 
                                    type="tel"
                                />
                            </div>
                            
                            <div className="relative">
                                <input 
                                    name="email" 
                                    value={formData.email} 
                                    onChange={handleChange} 
                                    onBlur={handleBlur}
                                    className={`w-full bg-slate-50 border-2 ${errors.email ? 'border-red-500 bg-red-50' : 'border-slate-100 focus:border-black focus:bg-white'} rounded-xl px-4 h-14 text-slate-900 outline-none transition-all placeholder:text-slate-400 font-medium`}
                                    placeholder="E-Mail" 
                                    type="email"
                                />
                            </div>
                        </div>
                        
                        {(errors.name || errors.phone || errors.email) && (
                            <div className="text-red-500 text-xs flex items-center gap-1 justify-center animate-pulse">
                                <AlertCircle size={12} /> Bitte alle Felder ausfüllen.
                            </div>
                        )}
                    </div>

                    <div className="pt-2">
                        <label className="flex items-start gap-3 cursor-pointer group">
                            <div className="relative flex items-center mt-0.5">
                               <input 
                                   type="checkbox" 
                                   name="privacy" 
                                   checked={formData.privacy} 
                                   onChange={handleChange} 
                                   className={`peer h-5 w-5 cursor-pointer appearance-none border-2 rounded transition-all ${errors.privacy ? 'border-red-500 bg-red-50' : 'border-slate-300 checked:bg-black checked:border-black'}`} 
                               />
                               <CheckCircle2 size={12} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
                            </div>
                            <span className={`text-xs transition leading-snug ${errors.privacy ? 'text-red-500' : 'text-slate-400 group-hover:text-slate-600'}`}>
                                Ich stimme der Kontaktaufnahme durch Mathias zu.
                            </span>
                        </label>
                    </div>

                    <button 
                        type="submit" 
                        disabled={status === SubmissionStatus.SUBMITTING} 
                        className="w-full h-16 bg-black text-white text-lg font-bold rounded-xl hover:bg-slate-800 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-3 shadow-xl shadow-slate-200 disabled:opacity-70 disabled:cursor-not-allowed group"
                    >
                        {status === SubmissionStatus.SUBMITTING ? (
                            <Loader2 className="animate-spin" />
                        ) : (
                            <>Info-Paket jetzt sichern <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>
                        )}
                    </button>
                    
                    <div className="flex items-center justify-center gap-6 pt-2 border-t border-slate-50 mt-2">
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                             <Lock size={10} /> SSL Encrypted
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                             <ShieldCheck size={10} /> 100% Privacy
                        </div>
                    </div>
                </form>
            )}
        </div>
      </div>
    </section>
  );
};