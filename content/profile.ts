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
  headline: "Data Analyst | Machine Learning | Generative AI",
  introduction:
    "Data Analyst Intern at LogicByte, with work on cleaning FreshCart from 2,657 to 2,577 records and analyzing 14,673 QuickBite orders. I also build Machine Learning and Generative AI projects, including BankRisk AI on clearly labelled synthetic data. Software Engineering supports my work through practical web and API development.",
  aboutParagraphs: [
    "I am pursuing a B.Tech in Artificial Intelligence and Data Science at Shri Ram Institute of Technology, Jabalpur (RGPV, 2024–2028).",
    "My work combines data analysis, SQL, Python, machine learning, and practical software development.",
    "I use a transparent methodology: audit the data, document assumptions, test the work, and state limitations clearly.",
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
