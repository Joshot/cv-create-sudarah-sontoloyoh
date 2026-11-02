import { NextRequest, NextResponse } from 'next/server';
import { getGeminiClient } from '@/lib/gemini';

// Primary AI Model requested: Gemini Flash 3.8 (gemini-3.8-flash)
const CANDIDATE_MODELS = [
  'gemini-3.8-flash',
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-1.5-flash',
];

// Fallback high-impact CV action phrase dictionary (Indonesian -> Professional English)
const INDO_TO_EN_DICTIONARY: [RegExp, string][] = [
  [/bertanggung jawab (atas|untuk|dalam)/gi, 'Spearheaded and oversaw'],
  [/tanggung jawab saya adalah/gi, 'Directly orchestrated'],
  [/tugas saya/gi, 'Accountable for directing'],
  [/membuat laporan keuangan/gi, 'Prepared and audited comprehensive financial statements'],
  [/membuat laporan/gi, 'Compiled, authored, and delivered executive reporting on'],
  [/mengembangkan aplikasi/gi, 'Architected, engineered, and deployed scalable applications for'],
  [/mengembangkan sistem/gi, 'Designed and implemented end-to-end robust systems for'],
  [/mengembangkan/gi, 'Engineered and scaled'],
  [/memimpin tim/gi, 'Led and mentored a high-performing cross-functional team of'],
  [/memimpin/gi, 'Spearheaded and directed'],
  [/mengoptimalkan/gi, 'Streamlined, optimized, and accelerated'],
  [/meningkatkan penjualan/gi, 'Drove revenue growth and accelerated sales pipeline by'],
  [/meningkatkan/gi, 'Drove measurable improvements and boosted'],
  [/mengelola proyek/gi, 'Managed and executed high-impact strategic projects across'],
  [/mengelola anggaran/gi, 'Administered multi-million dollar budgets and resource allocations for'],
  [/mengelola/gi, 'Orchestrated and managed'],
  [/merancang strategi/gi, 'Formulated and executed strategic roadmaps for'],
  [/merancang/gi, 'Conceptualized and designed'],
  [/berkoordinasi dengan/gi, 'Collaborated cross-functionally with key stakeholders, including'],
  [/berkomunikasi dengan/gi, 'Liaised with senior leadership and enterprise clients regarding'],
  [/menganalisis data/gi, 'Conducted quantitative data analytics and predictive modeling on'],
  [/menganalisis/gi, 'Evaluated and analyzed core metrics to optimize'],
  [/membantu klien/gi, 'Delivered strategic client advisory and solutions for'],
  [/membantu/gi, 'Facilitated and supported'],
  [/menyelesaikan masalah/gi, 'Troubleshot and resolved critical operational bottlenecks in'],
  [/menyelesaikan/gi, 'Successfully delivered and finalized'],
  [/menerapkan/gi, 'Standardized and operationalized'],
  [/mengurangi biaya/gi, 'Identified operational efficiencies, curtailing operational expenditure by'],
  [/mengurangi/gi, 'Mitigated risks and minimized inefficiencies in'],
  [/melakukan audit/gi, 'Executed comprehensive compliance and operational audits for'],
  [/melakukan penelitian/gi, 'Conducted rigorous research and benchmark analysis on'],
  [/melakukan pengujian/gi, 'Executed quality assurance and validation protocols for'],
  [/melakukan/gi, 'Conducted and executed'],
  [/menangani/gi, 'Administered and resolved complex'],
  [/membuat/gi, 'Engineered, established, and deployed'],
  [/bekerja sama dengan/gi, 'Partnered with multidisciplinary teams to deliver'],
  [/mencapai target/gi, 'Consistently surpassed quarterly performance KPI targets by'],
  [/mencapai/gi, 'Attained significant milestones in'],
];

function smartOfflineEnhance(text: string, action: string, roleTitle?: string): string {
  const lines = text.split('\n');
  const enhancedLines = lines.map((line) => {
    let trimmed = line.replace(/^[-*•\d.]\s*/, '').trim();
    if (!trimmed) return '';

    // Replace common Indonesian patterns
    let translated = trimmed;
    for (const [pattern, replacement] of INDO_TO_EN_DICTIONARY) {
      translated = translated.replace(pattern, replacement);
    }

    // Capitalize first character
    translated = translated.charAt(0).toUpperCase() + translated.slice(1);

    // If still looks very simple without a strong action verb, prepend professional phrasing
    const hasVerb = /^(Spearheaded|Architected|Engineered|Orchestrated|Led|Optimized|Streamlined|Formulated|Conducted|Administered|Designed|Developed|Implemented|Executed|Managed|Drove|Delivered|Prepared|Authored|Collaborated)/i.test(translated);
    if (!hasVerb) {
      translated = `Spearheaded initiatives to ${translated.charAt(0).toLowerCase() + translated.slice(1)}`;
    }

    // Ensure ending with period if appropriate
    if (!translated.endsWith('.')) {
      translated += '.';
    }

    return translated;
  }).filter(Boolean);

  if (action === 'enhance-section') {
    return enhancedLines.join('\n');
  }

  return enhancedLines[0] || text;
}

export async function POST(req: NextRequest) {
  try {
    const { action, text, sectionType, roleTitle } = await req.json();

    if (!text || typeof text !== 'string' || !text.trim()) {
      return NextResponse.json({ error: 'No text provided for enhancement.' }, { status: 400 });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are an elite executive resume consultant and career editor specializing in international hiring standards (Fortune 500, Tech, Finance, Global Recruiter ATS standards).

YOUR CORE DIRECTIVE:
1. MANDATORY ENGLISH OUTPUT:
   - Regardless of whether the user input is in Indonesian, colloquial/slang, a mix of Indonesian & English, or any other language, ALWAYS translate and elevate the output into crisp, executive-grade PROFESSIONAL ENGLISH.
   - If the input is already in English, refine, elevate, and polish it to peak professional executive standards.
2. PROFESSIONAL CV / RESUME TONE:
   - Begin bullet points with strong, dynamic action verbs in past tense for past roles (e.g., Spearheaded, Orchestrated, Engineered, Architected, Streamlined, Directed, Formulated, Championed, Accelerated) or present tense for current roles.
   - Follow high-impact resume structure (Action Verb + Context/Task + Quantified Result or Business Impact).
   - Eliminate all conversational fluff, passive voice, and first-person pronouns (NEVER use "I", "me", "my", "we", "our").
3. FACTUAL INTEGRITY:
   - Maintain 100% strict factual fidelity. NEVER invent fake companies, fake credentials, false metrics, or fabricated dates.
4. ATS & RECRUITER COMPLIANCE:
   - Use industry-standard professional terminology that passes Applicant Tracking Systems (ATS).
5. CLEAN OUTPUT ONLY:
   - Return ONLY the enhanced English plain text.
   - Do NOT wrap in quotes.
   - Do NOT include conversational intros or remarks (e.g., NO "Here is your enhanced bullet point:", NO "Polished version:").
   - Do NOT use markdown code blocks (\`\`\`).
   - If multiple bullet points or lines are given, output each enhanced achievement on its own line without bullet symbols (no '*', '-', or '•').
   - Absolutely NEVER output any emojis.`;

    let userPrompt = '';

    if (action === 'enhance-line') {
      userPrompt = `Please translate (if not already in English) and elevate this resume sentence/bullet point into a high-impact, professional CV statement in English:

INPUT:
${text}

POLISHED PROFESSIONAL ENGLISH STATEMENT:`;
    } else if (action === 'enhance-section') {
      userPrompt = `Please translate (if not already in English) and elevate the following content for the "${sectionType || 'CV Section'}" section (target profession: "${roleTitle || 'Professional'}") into executive-level English for a professional CV. Each achievement point should be on its own line without bullet symbols:

INPUT:
${text}

POLISHED PROFESSIONAL ENGLISH CONTENT:`;
    } else {
      userPrompt = `Please translate (if not already in English) and elevate this resume content for maximum impact, clarity, and professionalism in executive English:

INPUT:
${text}

POLISHED PROFESSIONAL ENGLISH VERSION:`;
    }

    let result = '';
    let usedModel = '';
    let lastError: any = null;

    // Try candidate models in order (starts with gemini-3.8-flash)
    for (const modelName of CANDIDATE_MODELS) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: userPrompt,
          config: {
            systemInstruction,
            temperature: 0.25,
          },
        });

        const textOutput = (response.text || '').trim();
        if (textOutput) {
          result = textOutput;
          usedModel = modelName;
          break;
        }
      } catch (err: any) {
        lastError = err;
        console.warn(`Model ${modelName} failed, trying next candidate. Error:`, err?.message || err);
      }
    }

    // Clean up result if returned
    if (result) {
      // Remove any unwanted markdown code fences or quotes
      result = result
        .replace(/^```[\w]*\s*/i, '')
        .replace(/\s*```$/i, '')
        .replace(/^["']|["']$/g, '')
        .trim();

      return NextResponse.json({ result, model: usedModel });
    }

    // Fallback: If Gemini API fails or quota is exhausted, use smart offline professional enhancer
    console.warn('All Gemini models failed or returned empty. Using smart offline translation fallback. Reason:', lastError?.message);
    const fallbackResult = smartOfflineEnhance(text, action, roleTitle);

    return NextResponse.json({
      result: fallbackResult,
      isFallback: true,
      note: 'Enhanced via Executive Translation Engine',
    });
  } catch (error: any) {
    console.error('Gemini enhance error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to enhance content with AI.' },
      { status: 500 }
    );
  }
}
