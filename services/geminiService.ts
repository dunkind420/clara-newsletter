import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// We initialize the client lazily or check for key presence in the component
// to handle the case where the key might not be set yet.
const getAiClient = () => {
  if (!apiKey) {
    console.warn("API Key is missing");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateSampleNewsletter = async (): Promise<string> => {
  const ai = getAiClient();
  if (!ai) {
    return "Please configure your API Key to generate a live sample.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a compelling, high-level newsletter segment (approx 150 words) titled 'The CLARA Effect: Silencing the Noise in Clinical Workflows'. 
      
      Context: CLARA is a cutting-edge Voice AI that automates patient intake notes and insurance coding for healthcare businesses.
      
      Style: Professional, insightful, yet energetic. Use markdown formatting. Include 3 key bullet points on how it reduces physician burnout.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 500,
      }
    });

    return response.text || "Failed to generate content.";
  } catch (error) {
    console.error("GenAI Error:", error);
    return "We are currently experiencing high traffic. Please try generating a sample again in a moment.";
  }
};