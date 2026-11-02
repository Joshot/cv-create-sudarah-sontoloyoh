import { NextRequest, NextResponse } from 'next/server';
import { getGeminiClient } from '@/lib/gemini';

export async function POST(req: NextRequest) {
  try {
    const { action, text, jobTitle, context, language } = await req.json();

    const ai = getGeminiClient();

    const systemInstruction = `You are a professional resume writer and career consultant.
Your role is to enhance resume text to make it professional, impactful, and ATS-optimized.
Rules:
1. Detect whether the user input is in Indonesian or English, and respond in the EXACT same language (Indonesian for Indonesian, English for English).
2. Use strong, professional action verbs (e.g. in Indonesian: Mengembangkan, Mengoptimalkan, Merancang, Mengimplementasikan, Memimpin; in English: Developed, Engineered, Optimized, Architected).
3. Keep the tone formal, confident, concise, and professional. Avoid slang and fluff.
4. Return ONLY the polished text. Do not add conversational remarks, greetings, quotes, or markdown backticks.
5. Strictly DO NOT use any emojis anywhere in the response.`;

    let userPrompt = '';

    if (action === 'improve-summary') {
      userPrompt = `Please enhance and polish this professional resume summary for the role "${jobTitle || 'Professional'}". Keep the language natural to the input:
Input text:
${text}

Enhanced summary:`;
    } else if (action === 'suggest-bullets') {
      userPrompt = `Please generate 3 to 4 professional, strong resume bullet points for the position "${jobTitle || 'Professional'}"${
        context ? ` at ${context}` : ''
      }.
Each bullet should start with an action verb. Return each bullet starting with "- ". Match the language of the prompt or role title (Indonesian or English).`;
    } else if (action === 'improve-text') {
      userPrompt = `Please rephrase and polish this resume description or bullet point to make it sound highly professional and impactful. Keep the same language as the input:
Input:
${text}

Polished output:`;
    } else {
      userPrompt = `Please polish this resume text professionally in its original language:
${text}`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
      },
    });

    const result = (response.text || '').trim();
    return NextResponse.json({ result });
  } catch (error: any) {
    console.error('Enhance API error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to enhance text with AI.' },
      { status: 500 }
    );
  }
}
