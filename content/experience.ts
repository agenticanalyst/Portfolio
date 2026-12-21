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
    summary:
      "Completed Batch 011 data analytics projects (FreshCart Data Analytics and QuickBite) involving data auditing, cleaning, Python analysis, SQL querying, Excel KPI reporting, and structured business insights.",
    tools: ["Python", "SQL", "Pandas", "SQLite", "Excel"],
    linkedProjects: [
      { title: "FreshCart Data Analytics", slug: "freshcart-analytics" },
      { title: "QuickBite Delivery Analytics", slug: "quickbite-delivery-analytics" },
    ],
  },
  {
    id: "yuva-intern-henry-harvin",
    verified: true,
    source: "User internship record",
    organization: "Yuva Intern by Henry Harvin",
    role: "Virtual R Data Analyst Intern",
    duration: "23 July 2026 - 20 August 2026",
    summary: "Completed a virtual internship project on Hospital Demand Forecasting using R, RStudio, and ggplot2.",
    tools: ["R", "RStudio", "ggplot2"],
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
