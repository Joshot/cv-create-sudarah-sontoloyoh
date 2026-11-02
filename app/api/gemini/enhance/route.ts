import { NextRequest, NextResponse } from 'next/server';
import { getGeminiClient } from '@/lib/gemini';

export async function POST(req: NextRequest) {
  try {
    const { action, text, sectionType, roleTitle } = await req.json();

    if (!text || typeof text !== 'string' || !text.trim()) {
      return NextResponse.json({ error: 'No text provided for enhancement.' }, { status: 400 });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are a world-class executive resume consultant and editor.
Your task is to refine and elevate resume and CV content.
Rules:
1. Automatically detect the language of the input.
   - If the input is in Indonesian, output highly polished, formal, and professional Indonesian resume phrasing (e.g., using strong verbs like Mengembangkan, Mengoptimalkan, Memimpin, Merancang, Mengelola).
   - If the input is in English, output crisp, compelling executive English with strong action verbs (e.g., Spearheaded, Orchestrated, Engineered, Streamlined, Delivered).
   - If the user provides a brief draft or notes in Indonesian and implies professional standard, you may also provide the elevated version in the same language.
2. Maintain strict factual integrity: NEVER fabricate metrics, company names, credentials, dates, or false claims.
3. Eliminate wordiness, passive voice, and conversational filler.
4. Return ONLY the polished plain text output. Do not add quotes, introductory remarks, markdown code blocks, or greetings.
5. Absolutely NEVER use any emojis or emoji characters.`;

    let userPrompt = '';

    if (action === 'enhance-line') {
      userPrompt = `Please enhance and polish this individual resume sentence/bullet point into a compelling, professional achievement statement:
Input:
${text}

Polished version:`;
    } else if (action === 'enhance-section') {
      userPrompt = `Please elevate and polish the following content for the "${sectionType || 'CV Section'}" section (context role: "${roleTitle || 'Professional'}"):
Input:
${text}

Polished version:`;
    } else {
      userPrompt = `Please polish this resume text for clarity, impact, and professionalism:
Input:
${text}

Polished version:`;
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
    console.error('Gemini enhance error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to enhance content with AI.' },
      { status: 500 }
    );
  }
}
