import { GoogleGenAI } from '@google/genai';

let aiClient: GoogleGenAI | null = null;

export function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey =
      process.env.GEMINI_API_KEY ||
      'AQ.Ab8RN6IPaZEAmtDHANOoWdnS1wYsY9tDu7aIYwyM87VmhaSZ0w';
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}
