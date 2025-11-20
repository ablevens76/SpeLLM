import { GoogleGenAI } from "@google/genai";

const getAIClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key is missing");
    throw new Error("API Key is missing");
  }
  return new GoogleGenAI({ apiKey });
};

export const streamGeminiResponse = async (
  prompt: string,
  onChunk: (text: string) => void,
  onComplete: () => void
) => {
  try {
    const ai = getAIClient();
    const responseStream = await ai.models.generateContentStream({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    for await (const chunk of responseStream) {
      if (chunk.text) {
        onChunk(chunk.text);
      }
    }
    onComplete();
  } catch (error) {
    console.error("Error streaming from Gemini:", error);
    onChunk("\n\n[System: The spell fizzled. Connection to the arcane (API) failed.]");
    onComplete();
  }
};