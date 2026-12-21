import type { ProfileData } from "./schema";

export const SHOW_BEYOND_CODING = true;

export const profileData: ProfileData = {
  verified: true,
  source: "User specification & verified academic profile",
  name: "Saurabh Sen",
  initials: "SS",
  location: "Jabalpur, Madhya Pradesh, India",
  email: "saurabhsen937@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/saurabh-sen-a25768330/",
  githubUrl: "https://github.com/agenticanalyst",
  githubUsername: "agenticanalyst",
  headline: "DATA SCIENCE | SOFTWARE ENGINEERING",
  introduction:
    "I am an Artificial Intelligence and Data Science student interested in building data-driven solutions and practical software applications. I enjoy solving real-world problems through programming, analytics, machine learning and modern software development.",
  aboutParagraphs: [
    "I am pursuing a Bachelor of Technology in Artificial Intelligence and Data Science at Shri Ram Institute of Technology, Jabalpur (Rajiv Gandhi Proudyogiki Vishwavidyalaya, 2024–2028).",
    "My work is centered on two complementary disciplines: Data Science—spanning data auditing, SQL analytics, statistical modeling, PySpark pipelines, machine learning, and RAG/agentic workflows—and Software Engineering—building RESTful APIs, relational data layers, and responsive web applications.",
    "Across both tracks, I prioritize transparent methodology: auditing raw records before modeling, documenting assumptions and limitations clearly, and structuring software into modular, maintainable components.",
  ],
  education: [
    {
      id: "btech-ai-ds",
      verified: true,
      source: "User academic record",
      institution: "Shri Ram Institute of Technology, Jabalpur",
      degree: "Bachelor of Technology",
      field: "Artificial Intelligence and Data Science",
      university: "Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)",
      duration: "2024 - 2028",
      cgpa: "7.71/10",
      location: "Jabalpur, Madhya Pradesh, India",
    },
  ],
  resume: {
    path: "/resume/Saurabh_Sen_Resume.pdf",
    lastUpdated: "December 2026",
  },
  beyondCoding: {
    enabled: SHOW_BEYOND_CODING,
    tags: [
      "Singing",
      "Music (Lana Del Rey)",
      "Dancing",
      "Badminton",
      "Cricket",
      "Reading",
      "Bhagavad Gita",
      "Writing personal notes",
      "Exploring new technologies",
    ],
  },
};
