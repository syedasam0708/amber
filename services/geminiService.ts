import { GoogleGenAI, Type } from "@google/genai";
import { AIRecommendation } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIColorRecommendation = async (userPrompt: string): Promise<AIRecommendation | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Suggest a trendy color palette and a painting tool for this request: "${userPrompt}". 
      Focus on interior design trends. 
      The tool should be either an 'Amber Precision Brush' (for detail/trim) or 'Amber Pro Roller' (for walls/large areas).`,
      config: {
        systemInstruction: "You are a professional interior design consultant for Amber Paint Tools.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mood: { type: Type.STRING, description: "A short catchy title for this mood/vibe" },
            suggestedColors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  hex: { type: Type.STRING, description: "Hex color code e.g. #FF5733" },
                  name: { type: Type.STRING, description: "Creative color name" },
                  description: { type: Type.STRING, description: "Why this color fits" },
                },
                required: ["hex", "name", "description"]
              }
            },
            recommendedTool: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Name of the tool" },
                type: { type: Type.STRING, description: "Brush or Roller" },
                reason: { type: Type.STRING, description: "Why this tool is best for the job" },
              },
              required: ["name", "type", "reason"]
            }
          },
          required: ["mood", "suggestedColors", "recommendedTool"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AIRecommendation;
    }
    return null;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};
