export type ProjectTier = "flagship" | "archive";

export type ProjectCategory = "AI/ML" | "Agents" | "Web" | "Mobile" | "Data";

export type ProjectStatus =
  | "completed"
  | "working-prototype"
  | "research-implementation"
  | "hackathon-prototype"
  | "learning-experiment";

export type AttributionType = "solo" | "team";

export interface ProjectRecord {
  id: string;
  tier: ProjectTier;
  name: string;
  tagline: string;
  canonicalRepo: string;
  repoUrl: string;
  liveDemoUrl?: string;
  category: ProjectCategory;
  status: ProjectStatus;
  attribution: AttributionType;
  teamName?: string;
  role: string;
  technologies: string[];
  problemStatement: string;
  implementedFunctionality: string[];
  architectureSummary: string;
  engineeringDecisions: string[];
  challenges: string[];
  outcomes: string[];
  milestone?: string;
  limitations?: string[];
  disclaimer?: string;
  image?: string;
}

export const FLAGSHIP_PROJECTS: ProjectRecord[] = [
  {
    id: "krishi-kishan",
    tier: "flagship",
    name: "Krishi-Kishan",
    tagline: "Your Smart Farming Companion",
    canonicalRepo: "shivxmhere/Krishi-Kishan",
    repoUrl: "https://github.com/shivxmhere/Krishi-Kishan",
    category: "AI/ML",
    status: "working-prototype",
    attribution: "solo",
    role: "Founder / Developer",
    technologies: [
      "React",
      "TypeScript",
      "TailwindCSS",
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "PyJWT",
    ],
    problemStatement:
      "Indian farmers face fragmented access to crop disease diagnostics, localized weather advisories, market intelligence, and peer/marketplace support across disconnected tools.",
    implementedFunctionality: [
      "Farmer dashboard with crop overview, weather summary, and quick actions",
      "AI Crop Doctor image upload and analysis workflow",
      "Krishi AI assistant and Bavanya farming companion widget/context",
      "Farmer marketplace listings, detail modals, and farmer profile management",
      "FastAPI backend with SQLAlchemy models, Alembic migrations, and Argon2/JWT auth",
    ],
    architectureSummary:
      "React + TypeScript SPA communicating with a modular FastAPI REST backend, backed by SQLAlchemy ORM and Alembic schema migrations.",
    engineeringDecisions: [
      "Structured backend into domain endpoints (auth, farmers, farms, ai, market, marketplace) with Alembic versioned migrations",
      "Separated frontend into modular feature domains (bavanya, crop-doctor, dashboard, krishi-ai, marketplace, weather)",
    ],
    challenges: [
      "Designing a unified, accessible UX for diverse agricultural workflows while keeping API contracts clean",
      "Evolving the earlier Krishi-Net prototype into a full-stack database-backed architecture",
    ],
    outcomes: [
      "Consolidated agricultural intelligence, marketplace, and companion workflows into a single repository",
    ],
    milestone: "Evolved successor to Krishi-Net 1.0 (INNOVATHON 1.0 National Hackathon)",
    limitations: [
      "Production deployment URL not yet linked in the Krishi-Kishan repository; earlier Krishi-Net 1.0 demo was hosted separately",
    ],
  },
  {
    id: "autoresearch-agent",
    tier: "flagship",
    name: "AutoResearch Agent",
    tagline: "Multi-Agent Research & Adversarial Fact-Checking Pipeline",
    canonicalRepo: "shivxmhere/-AutoResearch-Agent",
    repoUrl: "https://github.com/shivxmhere/-AutoResearch-Agent",
    liveDemoUrl: "https://auto-research-agent.vercel.app",
    category: "Agents",
    status: "working-prototype",
    attribution: "solo",
    role: "Solo Developer",
    technologies: [
      "LangGraph",
      "Groq",
      "Tavily",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "SSE Streaming",
      "BeautifulSoup4",
    ],
    problemStatement:
      "Standard LLM search wrappers summarize top snippets without cross-checking conflicting claims across primary sources.",
    implementedFunctionality: [
      "5-stage LangGraph pipeline: Searcher -> Reader -> Analyst -> Fact Checker -> Reporter",
      "Live web search via Tavily and HTML content extraction via BeautifulSoup4",
      "Adversarial Fact Checker node designed to surface contradictions between sources",
      "Server-Sent Events (SSE) streaming to a Next.js frontend",
    ],
    architectureSummary:
      "LangGraph stateful orchestration running on FastAPI with SSE streaming to a Next.js TypeScript UI, powered by Groq inference and Tavily search.",
    engineeringDecisions: [
      "Used explicit multi-node LangGraph state transitions instead of a single monolithic prompt",
      "Streamed intermediate agent stages over SSE for transparent execution",
    ],
    challenges: [
      "Handling noisy scraped HTML and keeping multi-step context within fast inference budgets",
    ],
    outcomes: [
      "Showcased as a solo engineering build at Protex: Hack-2-Win 2026 (Microsoft KP Towers, Noida)",
    ],
    milestone: "Presented at Protex: Hack-2-Win 2026, Microsoft KP Towers, Noida",
    limitations: [
      "Repository README currently carries AgentVerse branding from an earlier iteration while the backend implements the AutoResearch pipeline",
    ],
  },
  {
    id: "nyayamitra",
    tier: "flagship",
    name: "NyayaMitra",
    tagline: "AI Legal Co-Pilot for Undertrial Prisoners",
    canonicalRepo: "shivxmhere/NyayaMitra",
    repoUrl: "https://github.com/shivxmhere/NyayaMitra",
    liveDemoUrl: "https://iitp-nyayamitra-ai.vercel.app",
    category: "AI/ML",
    status: "hackathon-prototype",
    attribution: "team",
    teamName: "Team TechLions",
    role: "Team Member / Builder (Team TechLions)",
    technologies: [
      "FastAPI",
      "Gemini API",
      "Python",
      "JavaScript",
      "React",
      "SQLAlchemy / SQLite",
    ],
    problemStatement:
      "Families of India's undertrial prisoners struggle to understand legal procedures, bail eligibility, hearing timelines, and free legal aid options in accessible Hindi/Hinglish.",
    implementedFunctionality: [
      "Case summarization and simplified legal-rights explanations",
      "Bail application drafting workflow and scoring engine",
      "Free lawyer discovery and hearing timeline tracking APIs",
      "Gemini-backed conversational legal assistance and IPC classifier tests",
    ],
    architectureSummary:
      "FastAPI backend with modular legal services (bail_generator, case_summarizer, gemini_service, lawyer_finder, scoring_engine) paired with a React/JS frontend.",
    engineeringDecisions: [
      "Separated deterministic scoring/lawyer lookup from LLM-assisted summarization and drafting",
    ],
    challenges: [
      "Structuring legal information clearly in Hindi/Hinglish within hackathon time constraints",
    ],
    outcomes: [
      "1st Prize — TRAE Re{Vibe} Hackathon (March 2026, Team TechLions)",
    ],
    milestone: "1st Prize — TRAE Re{Vibe} Hackathon (March 2026)",
    disclaimer:
      "Provides legal information and drafting assistance only; not a substitute for qualified legal counsel.",
  },
  {
    id: "agora",
    tier: "flagship",
    name: "AGORA",
    tagline: "The Open AI Agent Marketplace",
    canonicalRepo: "shivxmhere/Agora",
    repoUrl: "https://github.com/shivxmhere/Agora",
    liveDemoUrl: "https://agora-frontend-sigma.vercel.app",
    category: "Agents",
    status: "hackathon-prototype",
    attribution: "team",
    teamName: "Team TechLions",
    role: "Team Leader — Team TechLions",
    technologies: [
      "TypeScript",
      "React",
      "FastAPI",
      "Python",
      "Multi-Agent Registry",
    ],
    problemStatement:
      "Developers build isolated autonomous agents with no unified registry to discover, compare, or chain specialized agents into multi-step workflows.",
    implementedFunctionality: [
      "Agent registry and discovery across specialized agent modules (code review, cybersec, data analyst, devops, legaltech, marketspy, uxresearcher, content/copywriter)",
      "Backend routers for agent execution and live activity tracking",
      "Frontend marketplace interface for browsing and running agents",
    ],
    architectureSummary:
      "Decoupled frontend marketplace and FastAPI backend (`agora-backend`) with a central agent registry, database models, and modular agent packages.",
    engineeringDecisions: [
      "Enforced a shared base agent interface (`agents/base.py`) so heterogeneous agents plug into one registry",
    ],
    challenges: [
      "Coordinating multiple specialized agent implementations across a team in a single cohesive platform",
    ],
    outcomes: [
      "Built and deployed live marketplace frontend with Team TechLions",
    ],
    milestone: "Led Team TechLions in designing and shipping the multi-agent marketplace",
  },
  {
    id: "memex",
    tier: "flagship",
    name: "MEMEX",
    tagline: "A Private AI Second Brain (Android)",
    canonicalRepo: "shivxmhere/kotlin-starter-example",
    repoUrl: "https://github.com/shivxmhere/kotlin-starter-example",
    category: "Mobile",
    status: "working-prototype",
    attribution: "solo",
    role: "Developer",
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Room (SQLite)",
      "Hilt DI",
      "RunAnywhere SDK",
      "Android",
    ],
    problemStatement:
      "Personal notes, voice memos, and visual captures are scattered across cloud apps with limited privacy control.",
    implementedFunctionality: [
      "Jetpack Compose UI with memory cards, pipeline indicators, and model loader widgets",
      "Local Room database (`MemexDatabase`, `MemoryDao`, `MemoryEntity`) for storing captured memories",
      "Keyword-ranked local SQLite retrieval in `RAGService.kt` for context preparation",
      "Voice (STT/TTS), Vision (VLM), and RunAnywhere integration services",
    ],
    architectureSummary:
      "Clean Android architecture using Jetpack Compose, Hilt dependency injection, Room persistence, and modular AI service wrappers.",
    engineeringDecisions: [
      "Used Room SQLite keyword-ranked retrieval instead of introducing an external semantic vector database",
    ],
    challenges: [
      "Coordinating multimodal capture pipelines (voice, vision, text) cleanly within Android lifecycle constraints",
    ],
    outcomes: [
      "Functional Android prototype demonstrating on-device memory capture and keyword-based local context retrieval",
    ],
    limitations: [
      "Uses keyword-ranked SQLite retrieval rather than semantic vector embeddings; repository is hosted under `kotlin-starter-example`",
    ],
  },
  {
    id: "medlexica",
    tier: "flagship",
    name: "MedLexica",
    tagline: "Clinical AI & Hybrid Retrieval Research",
    canonicalRepo: "shivxmhere/Medlexica",
    repoUrl: "https://github.com/shivxmhere/Medlexica",
    category: "AI/ML",
    status: "research-implementation",
    attribution: "team",
    role: "AI / Retrieval Systems Developer",
    technologies: [
      "Python",
      "FAISS",
      "BM25",
      "Cross-Encoder Reranking",
      "FastAPI",
      "Docker",
      "VectorDB",
    ],
    problemStatement:
      "Clinical question answering requires grounding LLM outputs in medical literature using both lexical and semantic retrieval rather than relying on parametric memory alone.",
    implementedFunctionality: [
      "Hybrid retrieval pipeline combining FAISS dense vector search and BM25 sparse retrieval",
      "Cross-encoder reranking module (`rag/reranker.py`) and indexer (`rag/indexer.py`)",
      "FastAPI inference serving (`api/main.py`, `api/inference.py`) with Docker & Docker Compose setup",
      "Training notebook (`MedLexica_Training_Colab.ipynb`) and evaluation harness (`eval/run_eval.py`)",
    ],
    architectureSummary:
      "Dockerized FastAPI clinical retrieval service pairing hybrid FAISS + BM25 search with cross-encoder reranking and an offline evaluation harness.",
    engineeringDecisions: [
      "Combined BM25 lexical matching with FAISS dense retrieval to preserve exact medical terminology alongside semantic similarity",
    ],
    challenges: [
      "Benchmarking retrieval quality rigorously before making clinical accuracy claims",
    ],
    outcomes: [
      "Complete retrieval, serving, and evaluation codebase; Top 29 / 1000+ Teams recognition",
    ],
    limitations: [
      "Evaluation scorecard (`eval/scorecard.json`) is currently a placeholder; quantitative accuracy and latency benchmarks are not yet populated",
    ],
    disclaimer:
      "Research implementation only. Not a substitute for licensed medical professionals or clinical diagnosis.",
  },
  {
    id: "rage-os",
    tier: "flagship",
    name: "RAGE OS",
    tagline: "Student Productivity Operating System",
    canonicalRepo: "shivxmhere/Rage-v2",
    repoUrl: "https://github.com/shivxmhere/Rage-v2",
    liveDemoUrl: "https://rage-os.vercel.app",
    category: "Web",
    status: "working-prototype",
    attribution: "solo",
    role: "Creator & Developer",
    technologies: [
      "React",
      "TypeScript",
      "TailwindCSS",
      "Firebase Auth",
      "Cloud Firestore",
    ],
    problemStatement:
      "Students juggle separate apps for timetables, goal tracking, study logs, accountability, and AI tutoring.",
    implementedFunctionality: [
      "Authenticated student workspace with onboarding, goals, and timetable modules",
      "Study tracking, progress reports, social feed, and AI chat modules",
      "Firestore security rules and protected client routes",
    ],
    architectureSummary:
      "React + TypeScript SPA backed by Firebase Authentication and Cloud Firestore with modular dashboard pages.",
    engineeringDecisions: [
      "Consolidated earlier RAGE iterations into `Rage-v2` with strict Firestore rules and typed auth context",
    ],
    challenges: [
      "Balancing feature breadth (goals, timetable, reports, social, AI) without overwhelming daily student workflows",
    ],
    outcomes: [
      "Canonical v2 release deployed on Vercel",
    ],
  },
  {
    id: "academic-risk-predictor",
    tier: "flagship",
    name: "Academic Risk Predictor",
    tagline: "IIT Patna CSDA Group 174 Capstone",
    canonicalRepo: "shivxmhere/Academic-Risk-Predictor",
    repoUrl: "https://github.com/shivxmhere/Academic-Risk-Predictor",
    category: "Data",
    status: "completed",
    attribution: "team",
    teamName: "IIT Patna CSDA Group 174",
    role: "Team Member (CSDA Capstone)",
    technologies: [
      "Python",
      "Scikit-Learn",
      "Random Forest",
      "Pandas",
      "NumPy",
      "Streamlit",
    ],
    problemStatement:
      "Early identification of students at academic risk using attendance, assignment, internal score, and study-hour signals.",
    implementedFunctionality: [
      "End-to-end EDA, preprocessing, and Random Forest training notebooks",
      "Serialized `random_forest_final.pkl` and `scaler.pkl` artifacts",
      "Multi-page Streamlit app (`predict.py`, `analytics.py`, `export.py`) with visual diagnostics",
    ],
    architectureSummary:
      "Data science pipeline (synthetic dataset generator -> EDA/preprocessing notebooks -> Random Forest model) served via a multi-page Streamlit dashboard.",
    engineeringDecisions: [
      "Used a synthetic 850-student dataset (`generate_dataset.py`, seed 42) to protect student privacy",
    ],
    challenges: [
      "Ensuring class-balance visibility and interpretable feature distributions without exposing real student data",
    ],
    outcomes: [
      "Delivered complete CSDA Group 174 capstone with reproducible notebooks and interactive Streamlit UI",
    ],
    milestone: "IIT Patna CSDA Group 174 Capstone Project",
    limitations: [
      "Trained on synthetically generated student data (`generate_dataset.py`) for privacy; not benchmarked on live institutional records",
    ],
  },
  {
    id: "supplyshield-ai",
    tier: "flagship",
    name: "SupplyShield AI",
    tagline: "Supply Chain Disruption Intelligence",
    canonicalRepo: "shivxmhere/Supplyshield-ai",
    repoUrl: "https://github.com/shivxmhere/Supplyshield-ai",
    category: "Agents",
    status: "hackathon-prototype",
    attribution: "team",
    teamName: "Team TechLions",
    role: "Team Member (Team TechLions)",
    technologies: [
      "LangGraph",
      "Groq",
      "Tavily",
      "FastAPI",
      "FAISS",
      "Sentence-Transformers",
      "React",
    ],
    problemStatement:
      "Automotive OEMs face sudden geopolitical, weather, and logistics shocks that require proactive disruption detection and alternate supplier sourcing.",
    implementedFunctionality: [
      "Multi-agent orchestration (`disruption_agent`, `risk_scorer_agent`, `sourcing_agent`, `fact_checker_agent`)",
      "Deterministic risk calculator utility and FAISS/sentence-transformers retrieval",
      "React dashboard (`DisruptionFeed`, `SupplierRiskCard`, `AlternateSourcingPanel`) + FastAPI backend",
    ],
    architectureSummary:
      "LangGraph multi-agent backend with FastAPI and FAISS retrieval paired with a React monitoring dashboard.",
    engineeringDecisions: [
      "Combined Tavily live disruption feeds with structured supplier/commodity JSON datasets and a risk-scoring utility",
    ],
    challenges: [
      "Grounding alternate supplier recommendations against factual geopolitical and commodity constraints",
    ],
    outcomes: [
      "Built with Team TechLions for ET AutoTech Hackathon 2026",
    ],
    milestone: "ET AutoTech Hackathon 2026 — Team TechLions",
    limitations: [
      "Hackathon prototype using curated supplier/commodity JSON datasets; not connected to live ERP systems",
    ],
  },
];

export const ARCHIVE_PROJECTS: ProjectRecord[] = [
  {
    id: "knowledge-graph-explorer",
    tier: "archive",
    name: "Knowledge Graph Explorer",
    tagline: "Interactive Wikipedia Force-Directed Graph & NLP Extractor",
    canonicalRepo: "shivxmhere/knowledge-graph-explorer",
    repoUrl: "https://github.com/shivxmhere/knowledge-graph-explorer",
    liveDemoUrl: "https://knowledgegraph-day4-iitpatna.vercel.app",
    category: "Data",
    status: "completed",
    attribution: "solo",
    role: "Solo Developer",
    technologies: ["JavaScript", "D3.js", "NLP", "Vercel"],
    problemStatement: "Visualizing conceptual relationships across Wikipedia topics interactively.",
    implementedFunctionality: ["D3.js force simulation", "Custom NLP entity/link extraction"],
    architectureSummary: "Client-side D3.js graph renderer with NLP extraction.",
    engineeringDecisions: ["Used force-directed layout for organic topic clustering"],
    challenges: ["Preventing graph clutter on dense topic nodes"],
    outcomes: ["Day 4/35 #35DaysOfProjects build"],
  },
  {
    id: "instagram-feed-flutter",
    tier: "archive",
    name: "Instagram Feed Flutter",
    tagline: "Flutter + Riverpod Social Feed UI",
    canonicalRepo: "shivxmhere/Instagram-feed-flutter",
    repoUrl: "https://github.com/shivxmhere/Instagram-feed-flutter",
    liveDemoUrl: "https://instagram-feed-flutter-shivxm.web.app",
    category: "Mobile",
    status: "learning-experiment",
    attribution: "solo",
    role: "Solo Developer",
    technologies: ["Flutter", "Dart", "Riverpod"],
    problemStatement: "Exploring smooth mobile feed interactions, image carousels, and pinch-to-zoom gestures.",
    implementedFunctionality: ["Stories tray", "Image carousel", "Pinch-to-zoom", "Shimmer loading & caching"],
    architectureSummary: "Flutter app with Riverpod state management backed by mock post data.",
    engineeringDecisions: ["Used Riverpod for predictable feed state"],
    challenges: ["Smooth gesture handling inside scrollable carousels"],
    outcomes: ["Deployed Flutter Web preview"],
    limitations: ["Uses mock post data with documented UI scope"],
  },
  {
    id: "telegram-study-bot",
    tier: "archive",
    name: "Telegram Study Bot",
    tagline: "Topic Summaries, Quiz Generation & Web Dashboard",
    canonicalRepo: "shivxmhere/telegram-study-bot",
    repoUrl: "https://github.com/shivxmhere/telegram-study-bot",
    liveDemoUrl: "https://studybot-day5-iitpatna.vercel.app",
    category: "Web",
    status: "completed",
    attribution: "solo",
    role: "Solo Developer",
    technologies: ["JavaScript", "Telegram Bot API", "Vercel"],
    problemStatement: "Quickly reviewing study topics and quizzing directly inside Telegram.",
    implementedFunctionality: ["Topic summaries", "Quiz generation", "Score tracking", "Web dashboard"],
    architectureSummary: "Telegram bot paired with a web dashboard.",
    engineeringDecisions: ["Synced quiz scores to a lightweight web dashboard"],
    challenges: ["Formatting interactive quizzes cleanly in chat"],
    outcomes: ["Day 5/35 #35DaysOfProjects build"],
  },
  {
    id: "smart-weather-dashboard",
    tier: "archive",
    name: "Smart Weather Dashboard",
    tagline: "Comfort-Score Hourly Planner & CSV Logger",
    canonicalRepo: "shivxmhere/Smart-weather-dashboard",
    repoUrl: "https://github.com/shivxmhere/Smart-weather-dashboard",
    liveDemoUrl: "https://smartweather-day1-iitpatna.vercel.app",
    category: "Data",
    status: "completed",
    attribution: "solo",
    role: "Solo Developer",
    technologies: ["Python", "JavaScript", "OpenWeatherMap API", "Vercel"],
    problemStatement: "Turning raw hourly weather metrics into actionable 3-hour study/outdoor windows.",
    implementedFunctionality: ["Hourly Comfort Score calculation", "Best 3-hour window recommender", "CSV weather logging"],
    architectureSummary: "Python serverless API fetching OpenWeatherMap data for a vanilla JS dashboard.",
    engineeringDecisions: ["Computed composite comfort score from temp, humidity, and wind"],
    challenges: ["Handling API key configuration cleanly in serverless deployment"],
    outcomes: ["Day 1/35 #35DaysOfProjects build"],
  },
  {
    id: "finance-tracker",
    tier: "archive",
    name: "Finance Tracker",
    tagline: "Local-First Personal Expense & Anomaly Tracker",
    canonicalRepo: "shivxmhere/finance-tracker",
    repoUrl: "https://github.com/shivxmhere/finance-tracker",
    liveDemoUrl: "https://financetracker-day2-iitpatna.vercel.app",
    category: "Web",
    status: "completed",
    attribution: "solo",
    role: "Solo Developer",
    technologies: ["JavaScript", "HTML/CSS", "LocalStorage", "Vercel"],
    problemStatement: "Lightweight personal expense tracking without mandatory cloud accounts.",
    implementedFunctionality: ["Spending visualization", "Anomaly flags", "CSV export"],
    architectureSummary: "Local-first client-side web application.",
    engineeringDecisions: ["Kept all financial records in browser storage with CSV export"],
    challenges: ["Designing clear anomaly thresholds for variable daily expenses"],
    outcomes: ["Day 2/35 #35DaysOfProjects build"],
  },
  {
    id: "password-analyser",
    tier: "archive",
    name: "Password Analyser",
    tagline: "Entropy Analysis & Web Crypto Password Generator",
    canonicalRepo: "shivxmhere/password-analyser",
    repoUrl: "https://github.com/shivxmhere/password-analyser",
    liveDemoUrl: "https://passwordanalyser-day3-iitpatna.vercel.app",
    category: "Web",
    status: "completed",
    attribution: "solo",
    role: "Solo Developer",
    technologies: ["JavaScript", "Web Crypto API", "Vercel"],
    problemStatement: "Educating users on password entropy and weak pattern detection.",
    implementedFunctionality: ["Entropy calculation", "Pattern checks", "Web Crypto secure generator"],
    architectureSummary: "Client-side security utility using `window.crypto.getRandomValues`.",
    engineeringDecisions: ["Used Web Crypto API instead of `Math.random()` for generation"],
    challenges: ["Explaining entropy bits intuitively"],
    outcomes: ["Day 3/35 #35DaysOfProjects build"],
    limitations: ["Client-side utility; local storage is not a hardened enterprise password vault"],
  },
  {
    id: "moodtunes",
    tier: "archive",
    name: "MoodTunes",
    tagline: "Lexicon-Based Sentiment Music Recommender",
    canonicalRepo: "shivxmhere/mood-music-recommender",
    repoUrl: "https://github.com/shivxmhere/mood-music-recommender",
    liveDemoUrl: "https://moodmusic-day6-iitpatna.vercel.app",
    category: "Web",
    status: "completed",
    attribution: "solo",
    role: "Solo Developer",
    technologies: ["JavaScript", "Sentiment Lexicon", "Music API", "Vercel"],
    problemStatement: "Mapping natural-language mood inputs to curated music recommendations.",
    implementedFunctionality: ["Lexicon-based sentiment engine", "Music API integration"],
    architectureSummary: "Client-side lexicon scorer connected to music search APIs.",
    engineeringDecisions: ["Used a deterministic lexicon engine for instant zero-latency mood scoring"],
    challenges: ["Handling mixed-sentiment text inputs"],
    outcomes: ["Day 6/35 #35DaysOfProjects build"],
  },
  {
    id: "news-bias-detector",
    tier: "archive",
    name: "News Bias Detector",
    tagline: "Heuristic Bias Analysis & Article Summarizer",
    canonicalRepo: "shivxmhere/news-bias-detector",
    repoUrl: "https://github.com/shivxmhere/news-bias-detector",
    liveDemoUrl: "https://newsbias-day7-iitpatna.vercel.app",
    category: "Web",
    status: "completed",
    attribution: "solo",
    role: "Solo Developer",
    technologies: ["JavaScript", "Heuristic NLP", "Vercel"],
    problemStatement: "Helping readers spot loaded framing and sensational language in news text.",
    implementedFunctionality: ["Article summarization", "Heuristic framing & bias indicators"],
    architectureSummary: "Rule- and lexicon-based heuristic analyzer in JavaScript.",
    engineeringDecisions: ["Transparently surfaced heuristic indicators rather than opaque scores"],
    challenges: ["Avoiding false certainty on nuanced editorial language"],
    outcomes: ["Day 7/35 #35DaysOfProjects build"],
    limitations: ["Uses heuristic analysis, not a trained ML classifier"],
  },
];

export const ALL_PROJECTS: ProjectRecord[] = [...FLAGSHIP_PROJECTS, ...ARCHIVE_PROJECTS];
