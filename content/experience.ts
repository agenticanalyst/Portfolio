import type { ExperienceEntry } from "./schema";

export const experienceData: ExperienceEntry[] = [
  {
    id: "logicbyte-internship",
    verified: true,
    source: "User record + FreshCart-Data-Analytics & QuickBite-Data-Analytics repos",
    organization: "LogicByte",
    role: "Data Analyst Intern",
    duration: "December 2026 - Present",
    location: "Jabalpur, Madhya Pradesh",
    summary: "Worked on retail data auditing and analytics projects for LogicByte.",
    bullets: [
      "Cleaned a retail dataset from 2,657 raw records to 2,577 validated records using Python, Pandas, and SQL.",
      "Analyzed delivered revenue, profit, and margin KPIs for the FreshCart analytics project using Excel and SQL.",
    ],
    tools: ["Python", "SQL", "Pandas", "SQLite", "Excel"],
    linkedProjects: [
      { title: "FreshCart Data Analytics", slug: "freshcart-analytics" },
      { title: "QuickBite Delivery Analytics", slug: "quickbite-delivery-analytics" },
    ],
  },
  {
    id: "yuva-intern-henry-harvin",
    verified: true,
    source: "User internship record + Resume",
    organization: "Yuva Intern by Henry Harvin",
    role: "Virtual R Data Analyst Intern",
    duration: "Jul 2026 - Aug 2026",
    summary: "Completed a virtual internship project on Hospital Demand Forecasting.",
    bullets: [
      "Explored healthcare demand data and historical patterns using R, RStudio, and ggplot2.",
      "Created visualizations to present demand trends and support hospital-planning observations.",
    ],
    tools: ["R", "RStudio", "ggplot2"],
    linkedProjects: [
      { title: "Hospital Demand Forecasting", slug: "healthcare-demand-forecasting" },
    ],
  },
  {
    id: "cisco-virtual-internship",
    verified: false,
    source: "Excluded per verification rules: role and duration unverified",
    organization: "Cisco Virtual Internship",
    role: "Unverified",
    duration: "Unverified",
    summary: "Excluded until role and dates are verified.",
    tools: [],
  },
];
