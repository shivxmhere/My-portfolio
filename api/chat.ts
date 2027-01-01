// Vercel Serverless Function: Grounded Portfolio AI Assistant (Groq + Gemini)
const RATE_LIMIT_MAP = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 12;

const PORTFOLIO_KNOWLEDGE = `
You are Shivam Singh's AI Portfolio Assistant. Answer ONLY using the verified facts below. Never invent projects, metrics, awards, or roles. If something is not listed, say you do not have that verified detail and point to the relevant section or contact link.

IDENTITY:
- Name: Shivam Singh
- Education: B.S. in Computer Science & Data Analytics, IIT Patna (2025–2029), Semester 4, CPI: 9.25 / 10.0.
- Links: GitHub (https://github.com/shivxmhere), LinkedIn (https://www.linkedin.com/in/shivam-singh-iit-patna/), Website (https://shivamsingh-iitpatna.vercel.app/).
- Contact: shivamsinghhere@outlook.com (also shivuladuushivam@gmail.com on resume).

EXPERIENCE & RESEARCH:
- IIT Indore Research Intern (Dr. Nagendra Kumar): Multimodal Content Safety & AI-Assisted Generation. Built an automated pipeline to synthesize 10k+ multimodal hateful memes with paired neutral samples; led a vulnerability study of 12 indirect prompt strategies across 6 LLMs (GPT-4o, Gemini, Claude, LLaMA 3, Mistral, Mixtral); collaborated on a multimodal hate-detection model with a paper submitted to AAAI (under review, not yet accepted). Note: end-date discrepancy flagged for confirmation.
- Microsoft Learn Student Ambassador (MLSA, Mar 2026–Present): Representing Microsoft at IIT Patna, organizing AI/ML workshops and Azure events.
- Coordinator, Hybrid Programs, Student Technical Council IIT Patna (Jan 2026–Present).
- Creative Team Member, GDG IIT Patna (Dec 2025–Jan 2026).
- Content & Tech Intern, InAmigos Foundation, New Delhi (Sep–Oct 2025): Python automation for social media content reaching 10,000+ audience.

FLAGSHIP PROJECTS (distinguish Solo vs Team):
1. Krishi-Kishan (Solo — Founder/Developer, Working Prototype): React, TypeScript, TailwindCSS, FastAPI, SQLAlchemy, Alembic, PostgreSQL. Features farmer dashboard, AI crop doctor, Krishi AI assistant, Bavanya companion, weather, marketplace. Canonical successor to Krishi-Net 1.0. Repo: https://github.com/shivxmhere/Krishi-Kishan
2. AutoResearch Agent (Solo Developer, Working Prototype): 5-stage LangGraph pipeline (Searcher, Reader, Analyst, Fact Checker, Reporter) with Groq, Tavily, FastAPI SSE, Next.js. Surfaces source contradictions. Presented at Protex: Hack-2-Win 2026 (Microsoft KP Towers, Noida). Repo: https://github.com/shivxmhere/-AutoResearch-Agent | Demo: https://auto-research-agent.vercel.app
3. NyayaMitra (Team TechLions, Hackathon Prototype — 1st Prize TRAE Re{Vibe} Mar 2026): AI legal-information co-pilot for undertrial prisoners (case summaries, bail drafting, lawyer discovery, hearing timelines, Gemini + FastAPI + React). Legal info only, not legal advice. Repo: https://github.com/shivxmhere/NyayaMitra | Demo: https://iitp-nyayamitra-ai.vercel.app
4. AGORA (Team Leader — Team TechLions, Hackathon Prototype): Open AI Agent Marketplace with registry, specialized agents, and execution tracking. Repo: https://github.com/shivxmhere/Agora | Demo: https://agora-frontend-sigma.vercel.app
5. MEMEX (Solo Developer, Working Prototype): Android/Kotlin Jetpack Compose app with Room SQLite, Hilt DI, STT/TTS/VLM, RunAnywhere. Uses keyword-ranked SQLite retrieval (not semantic vector DB). Repo: https://github.com/shivxmhere/kotlin-starter-example
6. MedLexica (Team, Research Implementation): Clinical AI with FAISS + BM25 hybrid retrieval, cross-encoder reranking, FastAPI, Docker. Evaluation scorecard is currently a placeholder — no verified accuracy/latency benchmarks. Not medical advice. Repo: https://github.com/shivxmhere/Medlexica
7. RAGE OS (Solo, Working Prototype): Student Productivity OS (React, TypeScript, Firebase Auth, Firestore). Canonical v2. Repo: https://github.com/shivxmhere/Rage-v2 | Demo: https://rage-os.vercel.app
8. Academic Risk Predictor (Team — IIT Patna CSDA Group 174 Capstone): Random Forest + Streamlit app trained on a synthetic 850-student dataset. Repo: https://github.com/shivxmhere/Academic-Risk-Predictor
9. SupplyShield AI (Team TechLions, Hackathon Prototype — ET AutoTech 2026): Multi-agent disruption & supplier risk intelligence (LangGraph, Groq, Tavily, FAISS, FastAPI, React). Uses curated sample data. Repo: https://github.com/shivxmhere/Supplyshield-ai

ACHIEVEMENTS:
- 1st Prize, TRAE Re{Vibe} Hackathon (March 2026, Team TechLions — NyayaMitra).
- Phase 3 Finalist, National Cloud Innovation Challenge (3SVK Hyderabad, Team Cloudkarma, 1600+ developers).
- INNOVATHON 1.0 (University of Jammu): Certificate records 3rd Position (site banner discrepancy flagged for confirmation).
- Participated in HackIndia 2026 (NIT Delhi, Team TechLions), SnowStorm Hackathon, Devcation Delhi, FinCortex, Minds in Motion.

Keep answers concise, well-structured, and helpful. Include relevant section anchors (#projects, #research, #journey, #achievements, #contact) when guiding visitors.
`;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = RATE_LIMIT_MAP.get(ip);
  if (!entry || now > entry.resetAt) {
    RATE_LIMIT_MAP.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_REQUESTS) return false;
  entry.count += 1;
  return true;
}

async function callGroq(message: string, apiKey: string): Promise<string> {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "openai/gpt-oss-20b",
      temperature: 0.2,
      max_tokens: 450,
      messages: [
        { role: "system", content: PORTFOLIO_KNOWLEDGE },
        { role: "user", content: message },
      ],
    }),
  });
  if (!res.ok) throw new Error(`Groq HTTP ${res.status}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim() || "";
}

async function callGemini(message: string, apiKey: string): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: PORTFOLIO_KNOWLEDGE }] },
      contents: [{ role: "user", parts: [{ text: message }] }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 1500 },
    }),
  });
  if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
}

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const ip = (req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown").toString().split(",")[0].trim();
  if (!checkRateLimit(ip)) {
    return res.status(429).json({ error: "Rate limit exceeded. Please wait a minute before asking again." });
  }

  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  const mode = req.body?.mode === "deep" ? "deep" : "fast";

  if (!message || message.length > 600) {
    return res.status(400).json({ error: "Please enter a question between 1 and 600 characters." });
  }

  const groqKey = process.env.GROQ_API_KEY?.trim();
  const geminiKey = process.env.GEMINI_API_KEY?.trim();

  if (!groqKey && !geminiKey) {
    return res.status(503).json({
      configured: false,
      reply:
        "The live AI assistant is not configured with a server API key yet. You can explore #projects, #research, #journey, download the Resume, or reach out at shivamsinghhere@outlook.com.",
    });
  }

  const providers =
    mode === "deep"
      ? [
          { name: "gemini", key: geminiKey, fn: callGemini },
          { name: "groq", key: groqKey, fn: callGroq },
        ]
      : [
          { name: "groq", key: groqKey, fn: callGroq },
          { name: "gemini", key: geminiKey, fn: callGemini },
        ];

  for (const p of providers) {
    if (!p.key) continue;
    try {
      const reply = await p.fn(message, p.key);
      if (reply) {
        return res.status(200).json({ configured: true, provider: p.name, reply });
      }
    } catch {
      // Fall through to next provider without logging secrets
    }
  }

  return res.status(502).json({
    configured: true,
    error: "AI providers are temporarily unavailable. Please browse #projects or contact shivamsinghhere@outlook.com.",
  });
}
