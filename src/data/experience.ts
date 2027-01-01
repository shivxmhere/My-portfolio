export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  status: "completed" | "ongoing" | "needs-confirmation";
  type: "research" | "leadership" | "internship" | "education";
  summary: string;
  bullets: string[];
  tags: string[];
  icon: string;
  evidenceUrl?: string;
}

export interface ResearchTrack {
  id: string;
  title: string;
  status: "completed" | "active-exploration" | "future-interest";
  summary: string;
  details: string[];
  tags: string[];
}

export interface BuildMilestone {
  id: string;
  title: string;
  context: string;
  date: string;
  summary: string;
  linkUrl: string;
  linkLabel: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "iit-indore-intern",
    role: "Research Intern — Multimodal Content Safety & AI-Assisted Generation",
    organization: "Indian Institute of Technology Indore",
    period: "May 2026 – Aug 2026 (Date discrepancy flagged for confirmation)",
    status: "needs-confirmation",
    type: "research",
    summary: "Guided by Dr. Nagendra Kumar, IIT Indore. Multimodal AI safety, dataset engineering, and LLM red-teaming.",
    bullets: [
      "Built an automated pipeline to synthesize multimodal hateful memes using diffusion-generated backgrounds and indirect LLM prompting for AI-safety research.",
      "Curated a novel dataset of 10k+ synthetic memes across six hate categories with paired neutral samples and automated annotations.",
      "Led a vulnerability study of 12 indirect prompt strategies on 6 LLMs (GPT-4o, Gemini, Claude, LLaMA 3, Mistral, Mixtral) to expose safety-filter weaknesses.",
      "Collaborated with a PhD scholar to integrate the dataset into a multimodal hate-detection model; research paper submitted to AAAI (under review).",
    ],
    tags: ["Multimodal AI Safety", "Dataset Engineering", "LLM Red-Teaming", "Diffusion", "LoRA"],
    icon: "🔬",
    evidenceUrl: "https://www.linkedin.com/in/shivam-singh-iit-patna/",
  },
  {
    id: "mlsa-microsoft",
    role: "Microsoft Learn Student Ambassador (MLSA)",
    organization: "Microsoft",
    period: "Mar 2026 – Present",
    status: "ongoing",
    type: "leadership",
    summary: "Representing Microsoft at IIT Patna in a global network of 10,000+ ambassadors; organizing AI/ML workshops and Azure-powered tech events.",
    bullets: [
      "Organize hands-on AI/ML workshops and Azure-powered technical sessions for the IIT Patna student community.",
      "Collaborate across the global Microsoft Learn Student Ambassadors network.",
    ],
    tags: ["Azure AI", "Community Leadership", "Workshops", "GitHub"],
    icon: "🌟",
    evidenceUrl: "https://www.linkedin.com/in/shivam-singh-iit-patna/",
  },
  {
    id: "stc-iitp",
    role: "Coordinator, Hybrid Programs",
    organization: "Student Technical Council, IIT Patna",
    period: "Jan 2026 – Present",
    status: "ongoing",
    type: "leadership",
    summary: "Managing hybrid event infrastructure and digital content delivery for 500+ students at IIT Patna.",
    bullets: [
      "Coordinate hybrid technical event infrastructure and digital content workflows for 500+ students.",
      "Improve technical outreach and session engagement across campus programs.",
    ],
    tags: ["Technical Operations", "Event Systems", "Community"],
    icon: "⚙️",
  },
  {
    id: "gdg-iitp",
    role: "Creative Team Member",
    organization: "Google Developer Group, IIT Patna",
    period: "Dec 2025 – Jan 2026",
    status: "completed",
    type: "leadership",
    summary: "Contributed to creative and technical community initiatives for GDG IIT Patna events.",
    bullets: [
      "Supported visual design and event outreach for campus developer sessions.",
    ],
    tags: ["GDG", "Design", "Developer Community"],
    icon: "🎨",
  },
  {
    id: "inamigos-intern",
    role: "Content & Tech Intern",
    organization: "InAmigos Foundation, New Delhi",
    period: "Sep 2025 – Oct 2025",
    status: "completed",
    type: "internship",
    summary: "Built Python automation workflows for social media content generation, reaching a 10,000+ audience.",
    bullets: [
      "Built Python automation for social media content generation reaching a 10,000+ audience.",
      "Supported cross-functional digital workflows between content and technical teams.",
    ],
    tags: ["Python", "Automation", "Content Workflows"],
    icon: "💼",
  },
  {
    id: "iit-patna-bs",
    role: "B.S. in Computer Science & Data Analytics",
    organization: "Indian Institute of Technology Patna",
    period: "2025 – 2029",
    status: "ongoing",
    type: "education",
    summary: "Semester 4 | Current CPI: 9.25 / 10.0. Coursework in Data Structures, Algorithms, Machine Learning, and Statistical Analysis.",
    bullets: [
      "Current Academic Standing: Semester 4, CPI 9.25 / 10.0.",
      "Active builder across hackathons, AI research, and campus technical councils.",
    ],
    tags: ["DSA", "Machine Learning", "Data Analytics", "CPI 9.25"],
    icon: "🎓",
  },
];

export const RESEARCH_TRACKS: ResearchTrack[] = [
  {
    id: "multimodal-safety",
    title: "Multimodal Content Safety & Red-Teaming (IIT Indore)",
    status: "completed",
    summary: "Synthetic meme generation pipeline and 12-strategy indirect prompt vulnerability audit across 6 LLMs.",
    details: [
      "Synthesized 10k+ multimodal memes across 6 hate categories with paired neutral samples.",
      "Evaluated GPT-4o, Gemini, Claude, LLaMA 3, Mistral, and Mixtral against 12 indirect prompting strategies.",
      "Research paper submitted to AAAI (under review; no acceptance or unpublished metrics claimed).",
    ],
    tags: ["Multimodal Safety", "Red-Teaming", "Dataset Engineering"],
  },
  {
    id: "hybrid-clinical-rag",
    title: "Hybrid Clinical Retrieval & Reranking (MedLexica)",
    status: "active-exploration",
    summary: "Combining BM25 lexical matching, FAISS dense embeddings, and cross-encoder reranking for clinical QA.",
    details: [
      "Designed modular indexing, retrieval, and reranking pipeline in Python + FastAPI + Docker.",
      "Evaluation harness built (`eval/run_eval.py`); quantitative scorecard benchmarks remain to be completed.",
    ],
    tags: ["FAISS", "BM25", "Cross-Encoder", "RAG"],
  },
  {
    id: "agentic-verification",
    title: "Adversarial Multi-Agent Fact-Checking & Self-Evolving Agents",
    status: "active-exploration",
    summary: "Exploring multi-node LangGraph verification (AutoResearch Agent) and local capability acquisition.",
    details: [
      "Investigating how dedicated Fact Checker nodes surface contradictions across retrieved web sources.",
      "Exploring structured agent registries and real-time execution streaming.",
    ],
    tags: ["LangGraph", "Multi-Agent Systems", "Verification"],
  },
  {
    id: "on-device-ai",
    title: "Privacy-First On-Device Memory Systems",
    status: "future-interest",
    summary: "Bringing semantic retrieval and lightweight local inference to mobile devices without cloud dependency.",
    details: [
      "Extending MEMEX from keyword-ranked Room SQLite retrieval toward lightweight on-device embeddings.",
    ],
    tags: ["On-Device AI", "Kotlin", "Privacy"],
  },
];

export const BUILD_MILESTONES: BuildMilestone[] = [
  {
    id: "protex-hack2win",
    title: "Protex: Hack-2-Win 2026 — AutoResearch Agent",
    context: "Microsoft KP Towers, Noida",
    date: "2026",
    summary: "Presented the solo-built 5-agent LangGraph research & contradiction-detection pipeline.",
    linkUrl: "https://www.linkedin.com/in/shivam-singh-iit-patna/",
    linkLabel: "LinkedIn Profile",
  },
  {
    id: "trae-revibe",
    title: "TRAE Re{Vibe} Hackathon — 1st Prize",
    context: "Team TechLions · NyayaMitra",
    date: "Mar 2026",
    summary: "Won 1st Prize building NyayaMitra, an AI legal-information co-pilot for undertrial prisoners.",
    linkUrl: "https://github.com/shivxmhere/NyayaMitra",
    linkLabel: "View Repo",
  },
  {
    id: "hackindia-2026",
    title: "HackIndia 2026 — Team TechLions",
    context: "NIT Delhi · Participation",
    date: "2026",
    summary: "Led Team TechLions in building and pitching agentic AI systems at NIT Delhi.",
    linkUrl: "https://www.linkedin.com/in/shivam-singh-iit-patna/",
    linkLabel: "LinkedIn Profile",
  },
  {
    id: "cloud-challenge",
    title: "National Cloud Innovation Challenge — Phase 3 Finalist",
    context: "3SVK Hyderabad · Team Cloudkarma (1600+ Developers)",
    date: "2026",
    summary: "Advanced to Phase 3 prototype evaluation among 1,600+ developers nationwide.",
    linkUrl: "https://www.linkedin.com/in/shivam-singh-iit-patna/",
    linkLabel: "LinkedIn Profile",
  },
];
