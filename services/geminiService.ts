import { GoogleGenAI, Type } from "@google/genai";

// Check for API key
const apiKey = process.env.API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const analyzeMarketingCopy = async (copyText: string): Promise<string> => {
  if (!ai) {
    return "API Key fehlt. Bitte konfiguriere process.env.API_KEY.";
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        Du bist einer der weltweit führenden Direktmarketing-Experten (a la Dan Kennedy oder Russell Brunson) und ein Meister für Meta Ads & Funnel-Optimierung im Network Marketing Bereich.

        Deine Aufgabe:
        Analysiere den folgenden Text-Schnipsel einer Landing Page gnadenlos auf Conversion-Schwächen.
        
        Text zur Analyse:
        "${copyText}"

        Gib mir eine strukturierte Antwort in Markdown:
        1. **Score (1-10):** Sei streng. 10 gibt es nur für Perfektion.
        2. **Die "Rote Flagge":** Was ist das größte psychologische Hindernis in diesem Text? Warum kauft/klickt der Kunde nicht?
        3. **Psychologischer Fix:** Wie würden wir das emotionaler formulieren (Schmerzpunkt oder Traumziel)?
        4. **Rewrite:** Schreibe den Text konkret um, damit er verkauft.

        Fasse dich kurz, aber sei extrem präzise. Fokus auf: Lead-Generierung für Network Marketing (LR).
      `,
      config: {
        thinkingConfig: { thinkingBudget: 0 }, // Fast response
        temperature: 0.7
      }
    });

    return response.text || "Keine Antwort generiert.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Fehler bei der Analyse. Bitte versuche es später erneut.";
  }
};

export const generateSuccessMessage = async (name: string): Promise<string> => {
  if (!ai) return `Klasse ${name}, dein erster Schritt ist getan!`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generiere eine ultra-kurze, hoch-motivierende Bestätigungsnachricht (Du-Form) für ${name}, der sich gerade für ein Network Marketing Business eingetragen hat. Ziel: Er soll sich gut fühlen, eine Entscheidung getroffen zu haben. Max 15 Wörter.`,
    });
    return response.text || "Super Entscheidung! Wir melden uns in Kürze.";
  } catch (e) {
    return "Super Entscheidung! Wir melden uns in Kürze.";
  }
};