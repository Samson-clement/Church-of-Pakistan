import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

const apiKey = process.env.API_KEY || '';

// Initialize outside if key is constant, but inside to be safe with env vars in some setups
// However, per instructions, we assume process.env.API_KEY is available.

export const sendMessageToGemini = async (
  history: { role: 'user' | 'model'; text: string }[],
  newMessage: string
): Promise<string> => {
  if (!apiKey) {
    return "Error: API Key is missing.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    // Construct the chat history for the model
    // Note: The specific chat helper manages history statefuly, 
    // but here we can just use generateContent with the system instruction context if we want stateless 
    // or use the chat API. Let's use the chat API for better conversation flow.

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }],
      })),
    });

    const result: GenerateContentResponse = await chat.sendMessage({
      message: newMessage
    });

    return result.text || "I apologize, I could not generate a response.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I am currently unable to connect to the server. Please try again later.";
  }
};
