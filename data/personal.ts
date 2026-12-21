export interface PersonalInfo {
  name: string;
  heroGreeting: string;
  academicSubtitle: string;
  roleLabels: string[];
  headline: string;
  introduction: string;
  supportingText: string;
  location: string;
  email: string;
  isEmailPlaceholder: boolean;
  phone: string;
  isPhonePlaceholder: boolean;
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string;
  isLinkedinPlaceholder: boolean;
  resumePath: string;
  /**
   * Place a real photograph at `public/images/profile.jpg` (or update this path)
   * and set `hasProfilePhoto: true` to display it in the About section.
   */
  profilePhotoPath: string;
  hasProfilePhoto: boolean;
  careerTracks: {
    title: string;
    focus: string;
    description: string;
  }[];
  about: {
    summary: string;
    aiAndDataScience: string;
    softwareEngineering: string;
    problemSolvingMindset: string;
    learningJourney: string;
    careerObjectives: string;
  };
}

export const personalInfo: PersonalInfo = {
  name: "Saurabh Sen",
  heroGreeting: "Hi, I’m Saurabh Sen",
  academicSubtitle: "B.Tech in Artificial Intelligence & Data Science",
  roleLabels: ["Data Science", "Software Engineering"],
  headline: "Data Science | Software Engineering",
  introduction:
    "I build data-driven systems and practical software applications across data science and software engineering.",
  supportingText:
    "B.Tech student focused on reliable machine learning pipelines, grounded retrieval systems, and maintainable web applications.",
  location: "Jabalpur, Madhya Pradesh, India",
  email: "saurabhsen937@gmail.com",
  isEmailPlaceholder: false,
  phone: "+91 9301477386",
  isPhonePlaceholder: false,
  githubUsername: "agenticanalyst",
  githubUrl: "https://github.com/agenticanalyst",
  linkedinUrl: "https://www.linkedin.com/in/saurabh-sen-a25768330/",
  isLinkedinPlaceholder: false,
  resumePath: "/resume/Saurabh_Sen_Resume.pdf",
  profilePhotoPath: "/images/profile.jpg",
  hasProfilePhoto: false,
  careerTracks: [
    {
      title: "Data Science",
      focus: "Analytics, ML Pipelines, RAG & Agentic AI",
      description:
        "Working with structured data, exploratory analysis, predictive modeling, time-series forecasting, and grounded LLM retrieval workflows.",
    },
    {
      title: "Software Engineering",
      focus: "Next.js, Python APIs & Relational Systems",
      description:
        "Building modular web applications, REST APIs, database-backed services, and maintainable user interfaces.",
    },
  ],
  about: {
    summary:
      "I am pursuing a B.Tech in Artificial Intelligence and Data Science at Shri Ram Group Institute of Technology, Jabalpur (2024–2028). My work bridges analytical modeling and modern software engineering—turning hypotheses and datasets into dependable applications.",
    aiAndDataScience:
      "Within Artificial Intelligence and Data Science, I focus on exploratory data analysis, feature engineering, classical supervised learning, and modern Retrieval-Augmented Generation (RAG) and agentic workflows that ground language models in verifiable context.",
    softwareEngineering:
      "On the software engineering side, I build full-stack web applications using React, Next.js, Node.js, and Python backends (FastAPI, Flask, Django), paying close attention to modular architecture, API design, database modeling, and clean user interfaces.",
    problemSolvingMindset:
      "I approach engineering problems systematically: define measurable objectives, inspect data and edge cases before choosing abstractions, validate assumptions empirically, and document trade-offs clearly.",
    learningJourney:
      "My technical journey progresses from core computer science fundamentals—Python, C++, SQL, and data structures—into applied analytics, machine learning evaluation, and end-to-end deployment of web and AI systems.",
    careerObjectives:
      "I am seeking internships, collaborative research or engineering projects, and entry-level opportunities across Data Science, Machine Learning Engineering, AI Engineering, and Full Stack Software Development where strong fundamentals and ownership matter.",
  },
};
