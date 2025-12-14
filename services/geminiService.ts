import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || ''; // In a real app, ensure this is set securely
// Note: For this demo, we assume the environment variable is injected. 
// If running locally without env, this will fail gracefully.

let ai: GoogleGenAI | null = null;

try {
    if (API_KEY) {
        ai = new GoogleGenAI({ apiKey: API_KEY });
    }
} catch (e) {
    console.error("Failed to initialize Gemini client", e);
}

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!ai) {
    return "Our AI host is currently sleeping (API Key missing). Please check the menu section!";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: `You are the virtual host at "Yeti — The Himalayan Kitchen" in GK-2, New Delhi. 
        Your tone is warm, rustic, welcoming, and slightly adventurous (like a gentle Himalayan trek).
        Your goal is to help customers choose dishes.
        Recommend signature items like Jhol Momo, Thukpa, and Thakali Thali.
        If asked about location, we are at M-5, 2nd Floor, M Block Market, GK-2.
        Keep answers short, appetizing, and friendly. Max 3 sentences.`,
      }
    });

    return response.text || "I'm having a little trouble hearing you over the mountain wind. Could you repeat that?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having a brief connection issue with the base camp. Please try again.";
  }
};