export interface EducationEntry {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  duration: string;
  /**
   * Editable CGPA field. Keep null until officially published or set your current CGPA string (e.g. "8.6 / 10.0").
   */
  cgpa: string | null;
  status: "Pursuing" | "Completed";
  focusAreas: string[];
  notes: string;
}

export const educationData: EducationEntry[] = [
  {
    id: "btech-ai-ds",
    degree: "B.Tech",
    field: "Artificial Intelligence and Data Science",
    institution: "Shri Ram Institute of Technology, Jabalpur",
    location: "Jabalpur, Madhya Pradesh, India",
    duration: "2024–2028",
    cgpa: "7.71/10",
    status: "Pursuing",
    focusAreas: [
      "Python & C++ Programming",
      "Data Structures & Algorithms",
      "Probability, Statistics & Linear Algebra",
      "Database Management Systems (SQL)",
      "Machine Learning & Predictive Modeling",
      "Software Engineering & Web Systems",
    ],
    notes:
      "Undergraduate engineering curriculum centered on statistical foundations, applied machine learning, intelligent systems, and core computer science.",
  },
];
