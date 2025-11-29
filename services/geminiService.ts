import { GoogleGenAI } from "@google/genai";
import { JobProfile, GeneratedContent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateJobAssets = async (profile: JobProfile): Promise<GeneratedContent> => {
  const model = "gemini-2.5-flash";
  
  const prompt = `
    You are an expert career coach and automation specialist. 
    Based on the following profile, generate two things:
    1. A professional, engaging cover letter.
    2. A 30-second video resume script tailored for a platform like HeyGen.
    
    Profile:
    - Target Role: ${profile.role}
    - Target Company: ${profile.company}
    - Key Skills: ${profile.skills}
    - Experience Highlight: ${profile.experience}

    Output specifically in JSON format with keys: "coverLetter", "videoScript", "resumeSummary".
    The resumeSummary should be a 2-sentence punchy professional summary.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as GeneratedContent;
  } catch (error) {
    console.error("Error generating job assets:", error);
    throw error;
  }
};

export const explainConcept = async (topic: string): Promise<string> => {
  const model = "gemini-2.5-flash";
  const prompt = `Explain the concept of "${topic}" in the context of workflow automation and n8n. Keep it concise (under 100 words) and easy to understand for a beginner. Use markdown for formatting.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text || "Could not generate explanation.";
  } catch (error) {
    console.error("Error explaining concept:", error);
    return "Error connecting to AI service.";
  }
};