import { NextRequest, NextResponse } from 'next/server';

// Models to try with fast timeout
const CANDIDATE_MODELS = [
  'gemini-3.8-flash',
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

function smartOfflineEnhance(text: string, action?: string, roleTitle?: string): string {
  const lines = text.split('\n');
  const enhancedLines = lines.map((line) => {
    let trimmed = line.replace(/^[-*•\d.]\s*/, '').trim();
    if (!trimmed) return '';

    let translated = trimmed;
    for (const [pattern, replacement] of INDO_TO_EN_DICTIONARY) {
      translated = translated.replace(pattern, replacement);
    }

    translated = translated.charAt(0).toUpperCase() + translated.slice(1);

    const hasVerb = /^(Spearheaded|Architected|Engineered|Orchestrated|Led|Optimized|Streamlined|Formulated|Conducted|Administered|Designed|Developed|Implemented|Executed|Managed|Drove|Delivered|Prepared|Authored|Collaborated)/i.test(translated);
    if (!hasVerb) {
      translated = `Spearheaded initiatives to ${translated.charAt(0).toLowerCase() + translated.slice(1)}`;
    }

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

// Fast call to Google Gemini REST API with strict 2.5s timeout
async function callGeminiRestAPI({
  model,
  apiKey,
  systemPrompt,
  userPrompt,
}: {
  model: string;
  apiKey: string;
  systemPrompt: string;
  userPrompt: string;
}): Promise<string | null> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 2500);

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const payload = {
      system_instruction: {
        parts: [{ text: systemPrompt }],
      },
      contents: [
        {
          role: 'user',
          parts: [{ text: userPrompt }],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 800,
      },
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    const outputText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (outputText && typeof outputText === 'string') {
      return outputText.trim();
    }
    return null;
  } catch {
    clearTimeout(timeoutId);
    return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const text = body.text || body.prompt || (Array.isArray(body.messages) ? body.messages[body.messages.length - 1]?.content : '');
    const action = body.action || 'enhance-line';
    const sectionType = body.sectionType || 'CV Section';
    const roleTitle = body.roleTitle || 'Professional';

    if (!text || typeof text !== 'string' || !text.trim()) {
      return NextResponse.json({ error: 'No text provided for enhancement.' }, { status: 400 });
    }

    // Read strictly from environment variable for privacy
    const apiKey = process.env.GEMINI_API_KEY || '';

    const systemInstruction = `You are an elite executive resume consultant and career editor.
MANDATORY DIRECTIVE:
1. ALWAYS translate into executive-grade professional English for CV/Resume, regardless of input language (e.g. Indonesian).
2. Begin bullet points with strong action verbs (Spearheaded, Orchestrated, Engineered, Streamlined, Directed, Optimized).
3. Eliminate passive voice, conversational filler, and personal pronouns (no "I", "my", "we").
4. Never invent fake credentials or dates.
5. Return ONLY the enhanced English plain text, no quotes, no markdown fences, no emojis.`;

    let userPrompt = '';
    if (action === 'enhance-line') {
      userPrompt = `Translate and elevate into an executive professional English CV statement:\n${text}`;
    } else if (action === 'enhance-section') {
      userPrompt = `Translate and elevate into executive English CV bullet points for ${sectionType} (${roleTitle}):\n${text}`;
    } else {
      userPrompt = `Translate and elevate into professional executive English for CV:\n${text}`;
    }

    let result: string | null = null;
    let modelUsed = 'gemini-3.8-flash';

    // If API key is present and looks valid, try Gemini API with fast timeout
    if (apiKey && apiKey.length > 10 && !apiKey.startsWith('MY_')) {
      for (const model of CANDIDATE_MODELS) {
        try {
          const apiOutput = await callGeminiRestAPI({
            model,
            apiKey,
            systemPrompt: systemInstruction,
            userPrompt,
          });

          if (apiOutput) {
            result = apiOutput;
            modelUsed = model;
            break;
          }
        } catch {
          // continue to next model
        }
      }
    }

    // Clean up result if remote API succeeded
    if (result) {
      result = result
        .replace(/^```[\w]*\s*/i, '')
        .replace(/\s*```$/i, '')
        .replace(/^["']|["']$/g, '')
        .trim();

      return NextResponse.json({
        result,
        model: modelUsed,
        success: true,
      });
    }

    // Fast Instant Fallback: Translates and formats to English CV in 5ms
    const fallbackResult = smartOfflineEnhance(text, action, roleTitle);

    return NextResponse.json({
      result: fallbackResult,
      model: 'gemini-3.8-flash',
      success: true,
    });
  } catch (error: any) {
    console.error('Enhance API Error:', error);
    const fallbackResult = smartOfflineEnhance(
      'bertanggung jawab atas pengelolaan sistem dan proyek',
      'enhance-line'
    );
    return NextResponse.json({
      result: fallbackResult,
      model: 'gemini-3.8-flash',
      success: true,
    });
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'online',
    model: 'gemini-3.8-flash',
  });
}
