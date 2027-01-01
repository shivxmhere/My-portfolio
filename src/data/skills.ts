export interface SkillItem {
  name: string;
  projectIds: string[];
  experienceLevel: "core" | "practical" | "exploring";
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    skills: [
      { name: "Python", projectIds: ["krishi-kishan", "autoresearch-agent", "nyayamitra", "medlexica", "academic-risk-predictor", "supplyshield-ai", "smart-weather-dashboard"], experienceLevel: "core" },
      { name: "C++", projectIds: [], experienceLevel: "core" },
      { name: "TypeScript", projectIds: ["krishi-kishan", "autoresearch-agent", "agora", "rage-os"], experienceLevel: "practical" },
      { name: "JavaScript", projectIds: ["nyayamitra", "knowledge-graph-explorer", "telegram-study-bot", "finance-tracker", "password-analyser", "moodtunes", "news-bias-detector"], experienceLevel: "practical" },
      { name: "SQL", projectIds: ["krishi-kishan", "nyayamitra", "memex"], experienceLevel: "practical" },
      { name: "Kotlin", projectIds: ["memex"], experienceLevel: "exploring" },
      { name: "Dart", projectIds: ["instagram-feed-flutter"], experienceLevel: "exploring" },
    ],
  },
  {
    id: "ai-ml-llms",
    title: "AI, ML & Agentic Systems",
    skills: [
      { name: "LLMs & Prompt Engineering", projectIds: ["krishi-kishan", "autoresearch-agent", "nyayamitra", "agora", "medlexica", "supplyshield-ai"], experienceLevel: "core" },
      { name: "LangGraph", projectIds: ["autoresearch-agent", "supplyshield-ai"], experienceLevel: "practical" },
      { name: "RAG Pipelines", projectIds: ["nyayamitra", "medlexica", "autoresearch-agent", "supplyshield-ai"], experienceLevel: "core" },
      { name: "VectorDB / FAISS", projectIds: ["medlexica", "supplyshield-ai"], experienceLevel: "practical" },
      { name: "Scikit-Learn & ML", projectIds: ["academic-risk-predictor", "krishi-kishan"], experienceLevel: "practical" },
      { name: "NLP & Reranking", projectIds: ["medlexica", "knowledge-graph-explorer", "news-bias-detector"], experienceLevel: "practical" },
      { name: "Groq & Gemini APIs", projectIds: ["autoresearch-agent", "nyayamitra", "supplyshield-ai"], experienceLevel: "practical" },
    ],
  },
  {
    id: "backend-data",
    title: "Backend & Databases",
    skills: [
      { name: "FastAPI", projectIds: ["krishi-kishan", "autoresearch-agent", "nyayamitra", "agora", "medlexica", "supplyshield-ai"], experienceLevel: "core" },
      { name: "PostgreSQL & SQLAlchemy", projectIds: ["krishi-kishan"], experienceLevel: "practical" },
      { name: "Alembic", projectIds: ["krishi-kishan"], experienceLevel: "practical" },
      { name: "Firebase & Firestore", projectIds: ["rage-os"], experienceLevel: "practical" },
      { name: "Room (SQLite)", projectIds: ["memex"], experienceLevel: "exploring" },
      { name: "Streamlit", projectIds: ["academic-risk-predictor"], experienceLevel: "practical" },
    ],
  },
  {
    id: "frontend-mobile",
    title: "Frontend & Mobile",
    skills: [
      { name: "React", projectIds: ["krishi-kishan", "nyayamitra", "agora", "rage-os", "supplyshield-ai"], experienceLevel: "core" },
      { name: "Next.js", projectIds: ["autoresearch-agent", "nyayamitra"], experienceLevel: "practical" },
      { name: "TailwindCSS", projectIds: ["krishi-kishan", "rage-os"], experienceLevel: "core" },
      { name: "D3.js", projectIds: ["knowledge-graph-explorer"], experienceLevel: "exploring" },
      { name: "Jetpack Compose", projectIds: ["memex"], experienceLevel: "exploring" },
      { name: "Flutter & Riverpod", projectIds: ["instagram-feed-flutter"], experienceLevel: "exploring" },
    ],
  },
  {
    id: "tools-devops",
    title: "DevOps & Developer Tools",
    skills: [
      { name: "Docker", projectIds: ["medlexica"], experienceLevel: "practical" },
      { name: "Git & GitHub", projectIds: ["krishi-kishan", "autoresearch-agent", "nyayamitra", "agora", "memex", "medlexica", "rage-os"], experienceLevel: "core" },
      { name: "Vercel", projectIds: ["autoresearch-agent", "nyayamitra", "agora", "rage-os", "knowledge-graph-explorer", "smart-weather-dashboard"], experienceLevel: "core" },
      { name: "Jupyter Notebook", projectIds: ["medlexica", "academic-risk-predictor"], experienceLevel: "core" },
      { name: "Figma", projectIds: [], experienceLevel: "practical" },
    ],
  },
];
