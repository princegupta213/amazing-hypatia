import { GoogleGenAI } from '@google/genai';

const apiKey = process.env.GEMINI_API_KEY;

// Initialize the official Google Gen AI SDK
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

/**
 * Low-level utility to call the Google Gemini API.
 * Future models or provider swaps should only require changing this file.
 */
export async function callGemini(prompt: string, systemInstruction: string): Promise<string> {
  if (!ai) {
    throw new Error('GEMINI_API_KEY is not defined. Please set it in your environment variables.');
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.3,
        responseMimeType: 'application/json'
      }
    });

    if (!response.text) {
      throw new Error('Empty response returned from Gemini API.');
    }

    return response.text;
  } catch (error) {
    console.error('Error invoking Gemini 2.5 Flash:', error);
    throw error;
  }
}
