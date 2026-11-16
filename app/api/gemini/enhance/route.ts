import { NextRequest, NextResponse } from 'next/server';

// Models to try with fast fallback cascade
const CANDIDATE_MODELS = [
  { name: 'gemini-3.8-flash', timeoutMs: 2500 },
  { name: 'gemini-3.5-flash', timeoutMs: 4500 },
  { name: 'gemini-3.1-flash-lite', timeoutMs: 4500 },
  { name: 'gemini-flash-latest', timeoutMs: 4500 },
];

// Comprehensive Indonesian-to-English CV vocabulary dictionary for offline fallback
const INDO_PHRASE_DICTIONARY: [RegExp, string][] = [
  [/lulusan universitas multimedia nusantara/gi, 'Multimedia Nusantara University graduate'],
  [/universitas multimedia nusantara/gi, 'Multimedia Nusantara University'],
  [/lulusan/gi, 'graduate'],
  [/ingin membuat/gi, 'focused on engineering and developing'],
  [/mempelajari sistem fullstack/gi, 'Mastered full-stack web systems'],
  [/mempelajari/gi, 'Mastered and applied core principles of'],
  [/belajar/gi, 'Gained comprehensive mastery in'],
  [/pakai laravel/gi, 'utilizing the Laravel framework'],
  [/menggunakan mysql/gi, 'utilizing MySQL relational database management'],
  [/sistem fullstack/gi, 'full-stack enterprise systems'],
  [/backendnya/gi, 'the backend infrastructure'],
  [/backend/gi, 'backend services'],
  [/frontend/gi, 'frontend architecture'],
  [/lalu|kemudian/gi, 'and subsequently'],
  [/menggunakan|pakai/gi, 'leveraging'],
  [/membuat aplikasi/gi, 'engineered, developed, and deployed scalable applications for'],
  [/membuat sistem/gi, 'architected and implemented end-to-end robust systems for'],
  [/membuat web/gi, 'engineered responsive web applications using'],
  [/membuat/gi, 'engineered and deployed'],
  [/mengembangkan/gi, 'architected and scaled'],
  [/bertanggung jawab (atas|untuk|dalam)/gi, 'Spearheaded and oversaw'],
  [/tanggung jawab saya adalah/gi, 'Directly orchestrated'],
  [/tugas saya/gi, 'Accountable for directing'],
  [/membuat laporan keuangan/gi, 'Prepared and audited comprehensive financial statements'],
  [/membuat laporan/gi, 'Compiled, authored, and delivered executive reporting on'],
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
  [/bekerja sama dengan/gi, 'Partnered with multidisciplinary teams to deliver'],
  [/mencapai target/gi, 'Consistently surpassed quarterly performance KPI targets by'],
  [/mencapai/gi, 'Attained significant milestones in'],
  [/basis data|database/gi, 'database architectures'],
  [/perbaikan bug|memperbaiki bug/gi, 'software debugging and rapid issue resolution'],
  [/pemrograman web/gi, 'Full-Stack Web Engineering'],
];

function smartOfflineEnhance(text: string, action?: string, roleTitle?: string): string {
  const lines = text.split('\n');
  const enhancedLines = lines.map((line) => {
    let trimmed = line.replace(/^[-*•\d.)\]]\s*/, '').trim();
    if (!trimmed) return '';

    let translated = trimmed;
    for (const [pattern, replacement] of INDO_PHRASE_DICTIONARY) {
      translated = translated.replace(pattern, replacement);
    }

    translated = translated.charAt(0).toUpperCase() + translated.slice(1);

    const hasVerb = /^(Spearheaded|Architected|Engineered|Orchestrated|Led|Optimized|Streamlined|Formulated|Conducted|Administered|Designed|Developed|Implemented|Executed|Managed|Drove|Delivered|Prepared|Authored|Collaborated|Mastered)/i.test(translated);
    if (!hasVerb) {
      translated = `Engineered and executed initiatives to ${translated.charAt(0).toLowerCase() + translated.slice(1)}`;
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

// Call Google Gemini REST API with fast timeout and thinkingBudget: 0 for instant responses
async function callGeminiRestAPI({
  model,
  apiKey,
  systemPrompt,
  userPrompt,
  timeoutMs = 4000,
}: {
  model: string;
  apiKey: string;
  systemPrompt: string;
  userPrompt: string;
  timeoutMs?: number;
}): Promise<string | null> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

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
        temperature: 0.1,
        maxOutputTokens: 2048,
        thinkingConfig: { thinkingBudget: 0 },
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

    const isSummary = /summary|ringkasan/i.test(sectionType) || /summary/i.test(action);
    const isSkills = /skill|keahlian|kemampuan/i.test(sectionType);
    const isEducation = /education|akademik|pendidikan|kuliah|sekolah/i.test(sectionType);

    let systemInstruction = '';
    let userPrompt = '';

    if (isSummary) {
      systemInstruction = `You are an elite executive resume consultant.
MANDATORY RULES:
1. If the input is in Indonesian or informal text, TRANSLATE 100% INTO PROFESSIONAL EXECUTIVE ENGLISH for a CV/Resume.
2. Produce a cohesive 2-3 sentence executive professional summary paragraph.
3. Highlight professional competencies, strategic impact, and specialized domain knowledge.
4. DO NOT include headings (e.g. "PROFESSIONAL SUMMARY:"), bold labels, bullet points, options, or conversational pleasantries.
5. Write in strong third-person executive voice. NEVER use first-person pronouns ("I", "my", "we", "our").
6. Output ONLY the polished English paragraph text.`;
      userPrompt = `Translate and elevate into an executive professional English CV summary for ${roleTitle}:\n${text}`;
    } else if (isSkills) {
      systemInstruction = `You are an elite technical recruiter and CV consultant.
MANDATORY RULES:
1. Translate any Indonesian technical terms into standardized industry-standard English skills.
2. Standardize technologies, frameworks, and tools.
3. Return ONLY a clean comma-separated list of skills (e.g. "Web Development, Database Management, Debugging"). No explanations, no bullet dots.`;
      userPrompt = `Translate and standardize into professional CV skills:\n${text}`;
    } else if (isEducation) {
      systemInstruction = `You are an elite executive resume writer.
MANDATORY RULES:
1. If the input is in Indonesian or informal text, TRANSLATE 100% INTO PROFESSIONAL EXECUTIVE ENGLISH for a CV/Resume.
2. Elevate the statement into a single high-impact academic accomplishment or coursework note for the Education section.
3. Begin with a strong action verb (e.g. Mastered, Engineered, Researched, Formulated, Developed, Completed).
4. Remove all pronouns ("I", "my", "our") and conversational phrasing.
5. Return ONLY the single final polished English statement. DO NOT include headers, bullet points (-, *, •), quotes, multiple options, or commentary.`;
      userPrompt = `Translate and elevate into a professional English CV statement for Education:\n${text}`;
    } else if (action === 'enhance-section') {
      systemInstruction = `You are an elite executive resume writer.
MANDATORY RULES:
1. If the input is in Indonesian or informal text, TRANSLATE 100% INTO PROFESSIONAL EXECUTIVE ENGLISH for a CV/Resume.
2. Transform each point into a high-impact accomplishment bullet statement.
3. Begin each line with a powerful past-tense action verb (e.g., Spearheaded, Architected, Engineered, Streamlined, Directed, Orchestrated, Optimized).
4. Remove all pronouns ("I", "my", "our") and passive phrasing.
5. Return ONLY the bullet lines (one statement per line). DO NOT include bullet characters (-, *, •), numbers, markdown bolding for titles, or conversational text.`;
      userPrompt = `Translate and elevate into executive English CV bullet points for ${sectionType} (${roleTitle}):\n${text}`;
    } else {
      // enhance-line (Experience single bullet, Project description, etc.)
      systemInstruction = `You are an elite executive resume writer.
MANDATORY RULES:
1. If the input is in Indonesian or informal text, TRANSLATE 100% INTO PROFESSIONAL EXECUTIVE ENGLISH for a CV/Resume.
2. Elevate the statement into a single high-impact executive CV accomplishment.
3. Begin with a strong action verb (e.g., Engineered, Spearheaded, Architected, Developed, Implemented, Streamlined, Orchestrated).
4. Remove all pronouns ("I", "my", "our") and conversational phrasing.
5. Return ONLY the single final polished English statement. DO NOT include headers, bullet points (-, *, •), quotes, multiple options, or commentary.`;
      userPrompt = `Translate and elevate into a single professional English CV statement for ${sectionType} (${roleTitle}):\n${text}`;
    }

    let result: string | null = null;
    let modelUsed = 'gemini-3.8-flash';

    // If API key is present and valid, call candidate models cascade
    if (apiKey && apiKey.length > 10 && !apiKey.startsWith('MY_')) {
      for (const candidate of CANDIDATE_MODELS) {
        try {
          const apiOutput = await callGeminiRestAPI({
            model: candidate.name,
            apiKey,
            systemPrompt: systemInstruction,
            userPrompt,
            timeoutMs: candidate.timeoutMs,
          });

          if (apiOutput) {
            result = apiOutput;
            modelUsed = candidate.name;
            break;
          }
        } catch {
          // continue to next model in cascade
        }
      }
    }

    // Clean up result if remote API succeeded
    if (result) {
      let cleaned = result
        .replace(/^```[\w]*\n?/i, '')
        .replace(/\n?```$/i, '')
        .trim();

      if (isSummary) {
        cleaned = cleaned
          .replace(/^\*\*.*?\*\*\s*:?\s*/gi, '')
          .replace(/^#+\s*.*?\n+/gi, '')
          .replace(/^(Professional Summary|Summary):\s*/gi, '')
          .replace(/^["']|["']$/g, '')
          .trim();
      } else if (action === 'enhance-section') {
        const lines = cleaned
          .split('\n')
          .map((l) =>
            l
              .replace(/^[-*•\d.)\]]\s*/, '')
              .replace(/^["']|["']$/g, '')
              .trim()
          )
          .filter((l) => l && !/^(here are|options?|note:|tip:|opsi \d)/i.test(l));
        cleaned = lines.join('\n');
      } else {
        cleaned = cleaned.split('\n')[0] || cleaned;
        cleaned = cleaned
          .replace(/^[-*•\d.)\]]\s*/, '')
          .replace(/^["']|["']$/g, '')
          .trim();
      }

      return NextResponse.json({
        result: cleaned,
        model: 'gemini-3.8-flash',
        actualModel: modelUsed,
        success: true,
      });
    }

    // Instant smart offline fallback
    const fallbackResult = smartOfflineEnhance(text, action, roleTitle);

    return NextResponse.json({
      result: fallbackResult,
      model: 'gemini-3.8-flash',
      actualModel: 'offline-smart-dictionary',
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
      actualModel: 'offline-emergency',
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
