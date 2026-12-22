export type ExperienceType =
  | "Internship"
  | "Training"
  | "Practical Assignment"
  | "Freelance Project"
  | "Academic Project";

export interface ExperienceEntry {
  id: string;
  type: ExperienceType;
  organization: string;
  role: string;
  duration: string;
  location?: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  isPlaceholder?: boolean;
}

/**
 * Editable experience timeline.
 * Only verified academic and independent engineering tracks are included by default.
 * Add internships, training programs, or freelance engagements here as they occur.
 */
export const experienceData: ExperienceEntry[] = [
  {
    id: "logicbyte-data-analyst",
    type: "Internship",
    organization: "LogicByte",
    role: "Data Analyst Intern",
    duration: "December 2026 – Present",
    location: "Jabalpur, Madhya Pradesh",
    responsibilities: [
      "Working on data auditing, cleaning, Python analysis, SQL queries, and Excel reporting.",
      "Building structured project documentation and business insights from delivery and commerce datasets.",
    ],
    technologies: ["Python", "SQL", "Pandas", "SQLite", "Excel"],
    achievements: [],
  },
  {
    id: "yuva-henry-harvin",
    type: "Internship",
    organization: "Yuva Intern by Henry Harvin",
    role: "Virtual R Data Analyst Intern",
    duration: "23 July 2026 – 20 August 2026",
    responsibilities: [
      "Worked on a hospital demand forecasting project using R and RStudio.",
      "Explored historical healthcare demand patterns and visualized demand trends with ggplot2.",
      "Linked project findings to hospital capacity planning observations.",
    ],
    technologies: ["R", "RStudio", "ggplot2"],
    achievements: [],
  },
  {
    id: "academic-ai-ds-track",
    type: "Academic Project",
    organization: "Shri Ram Group Institute of Technology, Jabalpur",
    role: "B.Tech Student — AI, Data Science & Software Systems",
    duration: "2024 – Present",
    location: "Jabalpur, Madhya Pradesh",
    responsibilities: [
      "Designing structured exploratory data analysis notebooks and predictive modeling pipelines for domain datasets.",
      "Building full-stack web interfaces and REST APIs using React, Next.js, TypeScript, and Python.",
      "Studying core computer science foundations including data structures, relational databases, probability, and software architecture.",
    ],
    technologies: ["Python", "SQL", "Pandas", "Scikit-learn", "Next.js", "TypeScript", "Git"],
    achievements: [
      "Established modular project documentation and reproducible repository practices across data science and software engineering tracks.",
    ],
  },
  {
    id: "practical-portfolio-engineering",
    type: "Practical Assignment",
    organization: "Independent Engineering Build",
    role: "Full Stack Developer — Personal Engineering Portfolio",
    duration: "2026",
    responsibilities: [
      "Architected a Next.js App Router portfolio application with dynamic case-study routes, SEO metadata, and server-side API handlers.",
      "Implemented input validation, spam protection, and environment-isolated email delivery for business inquiries.",
      "Integrated live GitHub REST API data fetching with graceful fallback handling.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "App Router API"],
    achievements: [
      "Delivered a responsive, accessible light-theme editorial portfolio targeting both AI/Data Science and Software Engineering roles.",
    ],
  },
  {
    id: "internship-slot-template",
    type: "Internship",
    organization: "Open for Internships & Industry Training",
    role: "AI / Data Science or Software Engineering Intern",
    duration: "Available — Upcoming Cycles",
    responsibilities: [
      "Ready to contribute to production software development, data pipelines, machine learning evaluation, or RAG/LLM tooling.",
      "This entry is an editable slot in data/experience.ts to record verified internship or training engagements.",
    ],
    technologies: ["Python", "SQL", "FastAPI", "React.js", "Next.js", "Machine Learning"],
    achievements: [
      "Actively preparing through structured algorithmic problem solving and end-to-end engineering case studies.",
    ],
    isPlaceholder: true,
  },
];
