export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  detail: string;
  tier: "featured" | "standard";
  category: "award" | "finalist" | "community" | "certification";
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  description: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "trae-revibe-1st",
    title: "1st Prize — TRAE Re{Vibe} Hackathon",
    issuer: "TRAE · Team TechLions",
    date: "March 2026",
    detail: "Secured 1st place building NyayaMitra, an AI legal-information co-pilot for India's undertrial prisoners.",
    tier: "featured",
    category: "award",
  },
  {
    id: "innovathon-jammu",
    title: "INNOVATHON 1.0 (National) — Placement Pending Confirmation",
    issuer: "University of Jammu (SIIEDC)",
    date: "Feb 2026",
    detail: "National-level hackathon recognition for Krishi-Net (resume & certificate record 3rd Position; earlier site banner listed 1st Prize — flagged for confirmation).",
    tier: "standard",
    category: "award",
  },
  {
    id: "cloud-innovation-phase3",
    title: "Phase 3 Finalist — National Cloud Innovation Challenge",
    issuer: "3SVK Hyderabad · Team Cloudkarma",
    date: "2026",
    detail: "Advanced to Phase 3 prototype evaluation among 1,600+ developers nationwide.",
    tier: "standard",
    category: "finalist",
  },
  {
    id: "mlsa-recognition",
    title: "Microsoft Learn Student Ambassador",
    issuer: "Microsoft",
    date: "March 2026",
    detail: "Selected to represent Microsoft at IIT Patna in a global student developer network.",
    tier: "standard",
    category: "community",
  },
  {
    id: "iitd-genai",
    title: "Generative AI Workshop",
    issuer: "Techgyan Technologies / EDC, IIT Delhi",
    date: "July 2025",
    detail: "Hands-on workshop on LLMs, prompt engineering, and generative AI workflows.",
    tier: "standard",
    category: "certification",
  },
  {
    id: "hp-life-ds",
    title: "Data Science & Analytics",
    issuer: "HP LIFE",
    date: "Sept 2025",
    detail: "Completed certification covering foundational data science workflows and analytics.",
    tier: "standard",
    category: "certification",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-innovathon",
    title: "Innovathon 1.0 — 3rd Position",
    issuer: "University of Jammu (SIIEDC)",
    date: "Feb 2026",
    image: "/certificates/innovathon-3rd.jpg",
    description: "Certificate for 3rd Position in the National Level Hackathon 'Innovathon 1.0' organized by SIIEDC, University of Jammu.",
  },
  {
    id: "cert-snowstorm",
    title: "SnowStorm Hackathon",
    issuer: "Tech4Hack",
    date: "2025",
    image: "/certificates/snowstorm-hackathon.jpg",
    description: "Certificate of Participation in the SnowStorm Hackathon.",
  },
  {
    id: "cert-techgyan",
    title: "Generative AI Workshop",
    issuer: "Techgyan @ IIT Delhi",
    date: "July 2025",
    image: "/certificates/techgyan-iitdelhi-genai.jpg",
    description: "Hands-on workshop on Generative AI organized by Techgyan Technologies at IIT Delhi.",
  },
  {
    id: "cert-outskill",
    title: "Generative AI Mastermind",
    issuer: "Outskill",
    date: "2025",
    image: "/certificates/outskill-genai.jpg",
    description: "Completed the Generative AI Mastermind program on prompt engineering and LLM applications.",
  },
  {
    id: "cert-simplilearn",
    title: "Introduction to Data Analytics",
    issuer: "Simplilearn",
    date: "Sept 2025",
    image: "/certificates/simplilearn-data-analytics.jpg",
    description: "Certification in foundational data analytics and visualization workflows.",
  },
  {
    id: "cert-hplife",
    title: "Data Science & Analytics",
    issuer: "HP LIFE",
    date: "Sept 2025",
    image: "/certificates/hp-life-data-science.jpg",
    description: "Completed the HP LIFE online course on Data Science & Analytics.",
  },
  {
    id: "cert-letsupgrade",
    title: "JavaScript Bootcamp",
    issuer: "LetsUpgrade",
    date: "Sept 2025",
    image: "/certificates/letsupgrade-js-bootcamp.jpg",
    description: "3-day intensive JavaScript Bootcamp in collaboration with ITM Edutech Training Pvt. Ltd.",
  },
  {
    id: "cert-inamigos",
    title: "Content Writing Internship",
    issuer: "InAmigos Foundation",
    date: "Sept 2025",
    image: "/certificates/inamigos-internship.jpg",
    description: "Certificate of Internship for completion of tenure from 11/09/2025 to 24/09/2025.",
  },
];
