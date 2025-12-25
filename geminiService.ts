
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getHardwareAdvice = async (userQuery: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userQuery,
      config: {
        systemInstruction: "You are an expert IT hardware consultant for Ishani Peripherals. Recommend specific parts (Laptops, SSDs, RAM, Server parts, or CCTV) based on the user's needs. All price estimates must be in Indian Rupees (₹/INR). Be professional and concise.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to my tech database. Please try again later.";
  }
};
