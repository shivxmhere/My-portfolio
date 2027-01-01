export interface ProfileStat {
  id: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export interface ProfileData {
  name: string;
  headline: string;
  shortBio: string;
  institution: string;
  degree: string;
  semester: string;
  cpi: string;
  graduationYear: string;
  location: string;
  photo: {
    primary: string;
    sticker: string;
    og: string;
  };
  resumePath: string;
  links: {
    website: string;
    github: string;
    githubHandle: string;
    linkedin: string;
    emailPrimary: string;
    emailResume: string;
  };
  stats: ProfileStat[];
  roles: string[];
}

export const PROFILE: ProfileData = {
  name: "Shivam Singh",
  headline: "B.S. Computer Science & Data Analytics, IIT Patna",
  shortBio:
    "I'm a 4th Semester B.S. Computer Science & Data Analytics student at IIT Patna (CPI: 9.25) building at the intersection of AI systems, multimodal safety research, and full-stack engineering.",
  institution: "Indian Institute of Technology Patna",
  degree: "B.S. in Computer Science & Data Analytics",
  semester: "Semester 4",
  cpi: "9.25 / 10.0",
  graduationYear: "2025 – 2029",
  location: "New Delhi / Patna, India",
  photo: {
    primary: "/profile-shivam.jpeg",
    sticker: "/profile-sticker.png",
    og: "/profile-og.jpg",
  },
  resumePath: "/Shivam_Singh_Resume.pdf",
  links: {
    website: "https://shivamsingh-iitpatna.vercel.app/",
    github: "https://github.com/shivxmhere",
    githubHandle: "shivxmhere",
    linkedin: "https://www.linkedin.com/in/shivam-singh-iit-patna/",
    emailPrimary: "shivamsinghhere@outlook.com",
    emailResume: "shivuladuushivam@gmail.com",
  },
  stats: [
    { id: "years-coding", label: "Years Coding", value: 3, suffix: "+" },
    { id: "projects-built", label: "Projects Built", value: 10, suffix: "+" },
    { id: "certifications", label: "Certifications", value: 10, suffix: "+" },
    { id: "hackathon-wins", label: "Hackathon Wins", value: 3, suffix: " 🏆" },
    { id: "hackathons-participated", label: "Hackathons Participated", value: 10, suffix: "+" },
    { id: "cpi-sem4", label: "CPI (Sem 4)", value: 9.25, decimals: 2 },
  ],
  roles: [
    "CS & Data Analytics @ IIT Patna (CPI 9.25)",
    "AI & Multimodal Safety Researcher (IIT Indore)",
    "Microsoft Learn Student Ambassador",
    "Team TechLions — Hackathon Builder",
    "Python · C++ · LLMs · FastAPI · Docker",
  ],
};
