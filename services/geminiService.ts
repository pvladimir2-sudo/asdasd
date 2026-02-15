
import { GoogleGenAI, Type } from "@google/genai";
import { RoventService, RoventEvent } from "../types";

// Always use the recommended initialization with the API key from environment variables
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const identifyPestDiagnostic = async (userDescription: string) => {
  const prompt = `
    You are an expert entomologist and DDD (Dezinsectie, Deratizare, Dezinfectie) consultant for Rovent Romania.
    The user describes a pest problem: "${userDescription}"
    
    Identify the most likely pest, estimate confidence, recommend a treatment type (Dezinsectie, Deratizare, or Dezinfectie), and suggest urgency.
    Respond only in JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            pestName: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            recommendedService: { type: Type.STRING },
            urgency: { type: Type.STRING },
            explanation: { type: Type.STRING }
          },
          required: ['pestName', 'confidence', 'recommendedService', 'urgency', 'explanation']
        }
      }
    });
    // Access the .text property directly and trim it as per Gemini API guidelines
    const text = response.text?.trim();
    return text ? JSON.parse(text) : null;
  } catch (error) {
    console.error("Diagnostic Error:", error);
    return null;
  }
};

// Added missing getEventSummary function to provide AI-generated insights for events
export const getEventSummary = async (event: RoventEvent) => {
  const prompt = `Analyze this service event: ${event.title}. 
  Description: ${event.description}. 
  Provide a professional summary and exactly 3 key highlights for the client. 
  Respond in JSON format with "summary" (string) and "highlights" (array of strings).`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            highlights: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ['summary', 'highlights']
        }
      }
    });
    // Use .trim() on the response text before parsing JSON
    const text = response.text?.trim();
    return text ? JSON.parse(text) : {
      summary: "Intervenție profesională certificată pentru asigurarea unui mediu sigur și sănătos.",
      highlights: ["Expertiză DDD autorizată", "Tehnologie de nebulizare avansată", "Rezultate cu garanție extinsă"]
    };
  } catch (error) {
    console.error("Event Summary Error:", error);
    return {
      summary: "Intervenție profesională certificată pentru asigurarea unui mediu sigur și sănătos.",
      highlights: ["Expertiză DDD autorizată", "Tehnologie de nebulizare avansată", "Rezultate cu garanție extinsă"]
    };
  }
};
