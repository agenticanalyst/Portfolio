export type AchievementCategory =
  | "Technical Certification"
  | "Internship Certificate"
  | "Course Completion"
  | "Hackathon"
  | "Technical Competition"
  | "Academic Achievement"
  | "Coding Milestone";

export interface AchievementItem {
  id: string;
  title: string;
  category: AchievementCategory;
  organization: string;
  date: string;
  description: string;
  /**
   * Place certificate image files inside `public/certificates/` and reference as `/certificates/filename.png`
   */
  certificateImage?: string | null;
  credentialUrl?: string | null;
  verified: boolean;
}

/**
 * Editable certifications & achievements configuration.
 * Add verified certificates, hackathon placements, and coding milestones here.
 * Items marked `verified: false` render transparently as upcoming/configurable slots rather than claimed credentials.
 */
export const achievementsData: AchievementItem[] = [
  {
    id: "btech-admission-ai-ds",
    title: "B.Tech in Artificial Intelligence & Data Science",
    category: "Academic Achievement",
    organization: "Shri Ram Group Institute of Technology, Jabalpur",
    date: "2024 – 2028",
    description:
      "Enrolled in the four-year undergraduate engineering program specializing in Artificial Intelligence, Machine Learning, and Data Science.",
    certificateImage: null,
    credentialUrl: null,
    verified: true,
  },
  {
    id: "certification-slot-1",
    title: "Technical Certification Slot (Editable)",
    category: "Technical Certification",
    organization: "Configure Issuing Organization in data/achievements.ts",
    date: "Pending Upload",
    description:
      "Prepared card structure for verified technical, internship, or course completion certificates with credential links and certificate image previews in public/certificates/.",
    certificateImage: null,
    credentialUrl: null,
    verified: false,
  },
  {
    id: "hackathon-slot-1",
    title: "Hackathon / Competition Record (Editable)",
    category: "Hackathon",
    organization: "Configure Event / Organizer in data/achievements.ts",
    date: "Pending Entry",
    description:
      "Prepared entry for hackathon participation, technical competition rankings, and verified coding milestones.",
    certificateImage: null,
    credentialUrl: null,
    verified: false,
  },
];
