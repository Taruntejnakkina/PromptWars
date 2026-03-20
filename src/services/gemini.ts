import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY || "");

export interface AnalysisResult {
  score: number; // 0 to 100 (0 fake, 100 real)
  verdict: 'Real' | 'Fake' | 'Uncertain';
  explanation: string;
  keyClaims: string[];
  logicalFallacies: string[];
  confidenceScore: number;
}

export const analyzeTextWithGemini = async (text: string): Promise<AnalysisResult> => {
  if (!API_KEY) {
    throw new Error("Gemini API Key is missing. Please add VITE_GEMINI_API_KEY to your .env file.");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-3.1-flash-lite-preview" });

  const prompt = `
    Analyze the following news article or review for its credibility. 
    Evaluate if it is likely to be "Real" or "Fake".
    Consider logical fallacies, emotional manipulation, source bias, and factual consistency.
    
    Output the result ONLY as a JSON object with the following structure:
    {
      "score": number,
      "verdict": "Real" | "Fake" | "Uncertain",
      "explanation": "string",
      "keyClaims": ["string"],
      "logicalFallacies": ["string"],
      "confidenceScore": number
    }

    Input Text:
    """
    ${text}
    """
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const textResult = response.text();
    
    // Attempt to extract JSON from response
    const jsonMatch = textResult.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("AI response did not contain valid JSON.");
    }

    return JSON.parse(jsonMatch[0]);
  } catch (error: any) {
    console.error("Gemini Error Context:", error);
    
    // Provide specific help for common Google API errors
    let userMessage = "Failed to analyze text.";
    if (error.message?.includes("API_KEY_INVALID")) {
      userMessage = "Invalid API Key. Please verify your Gemini API key in the .env file.";
    } else if (error.message?.includes("API key not found")) {
      userMessage = "API Key not found. Did you restart the server after creating the .env file?";
    } else if (error.message?.includes("User location is not supported")) {
      userMessage = "Gemini is not yet available in your region. Consider using a VPN or wait for regional rollout.";
    } else if (error.message?.includes("quota")) {
      userMessage = "API quota exceeded. Please wait a moment or check your Google Cloud billing.";
    } else {
      userMessage = `Gemini API Error: ${error.message || "Unknown error"}`;
    }
    
    throw new Error(userMessage);
  }
};
