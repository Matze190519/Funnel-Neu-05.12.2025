import React, { useState } from 'react';
import { analyzeMarketingCopy } from '../services/geminiService';
import { BrainCircuit, Sparkles, AlertTriangle } from 'lucide-react';

export const MarketingAudit: React.FC = () => {
  const [inputCopy, setInputCopy] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!inputCopy) return;
    setLoading(true);
    const result = await analyzeMarketingCopy(inputCopy);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20 px-4 pb-12">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-indigo-100 p-3 rounded-full">
              <BrainCircuit className="w-8 h-8 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">AI Marketing Auditor</h1>
              <p className="text-slate-500">Kopiere deinen Landingpage-Text hier rein. Ich prüfe ihn auf Schwachstellen.</p>
            </div>
          </div>

          <div className="space-y-4">
            <textarea 
              className="w-full h-48 p-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-y font-mono text-sm"
              placeholder="Füge hier deinen Werbetext ein..."
              value={inputCopy}
              onChange={(e) => setInputCopy(e.target.value)}
            />
            
            <button 
              onClick={handleAnalyze}
              disabled={loading || !inputCopy}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition disabled:opacity-50"
            >
              {loading ? (
                <Sparkles className="animate-spin" />
              ) : (
                <Sparkles />
              )}
              {loading ? "Analysiere..." : "Text jetzt prüfen"}
            </button>
          </div>

          {analysis && (
            <div className="mt-8 p-6 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2 mb-4 text-indigo-800 font-bold">
                <AlertTriangle size={20} />
                <h3>Analyse Ergebnis</h3>
              </div>
              <div className="prose prose-slate max-w-none text-sm whitespace-pre-wrap">
                {analysis}
              </div>
            </div>
          )}

          <div className="mt-8 text-xs text-slate-400 text-center border-t pt-4">
            Powered by Gemini 2.5 Flash • Experte für Network Marketing Conversion
          </div>
        </div>
      </div>
    </div>
  );
};