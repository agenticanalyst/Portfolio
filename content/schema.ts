export type CareerTrackId = "data-science" | "software-engineering";

export interface VerifiedItem {
  verified: boolean;
  source: string;
}

export interface EducationEntry extends VerifiedItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  university: string;
  duration: string;
  cgpa: string;
  location: string;
}

export interface ProfileData extends VerifiedItem {
  name: string;
  initials: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  githubUsername: string;
  headline: string;
  introduction: string;
  aboutParagraphs: string[];
  education: EducationEntry[];
  resume: {
    path: string;
    lastUpdated: string;
  };
  beyondCoding: {
    enabled: boolean;
    tags: string[];
  };
}

export type SkillLevel = "Proficient" | "Intermediate" | "Currently Learning";

export interface SkillEntry extends VerifiedItem {
  name: string;
  level: SkillLevel;
  note?: string;
}

export interface SkillGroup extends VerifiedItem {
  id: string;
  title: string;
  skills: SkillEntry[];
}

export interface CareerTrackSkills extends VerifiedItem {
  id: CareerTrackId;
  index: string;
  label: string;
  summary: string;
  groups: SkillGroup[];
}

export interface ExperienceEntry extends VerifiedItem {
  id: string;
  organization: string;
  role: string;
  duration: string;
  location?: string;
  summary: string;
  bullets?: string[];
  tools: string[];
  linkedProjects?: {
    title: string;
    slug: string;
  }[];
}

export interface CertificationItem extends VerifiedItem {
  id: string;
  title: string;
  issuer: string;
  issueDate?: string;
  credentialUrl?: string;
  imagePath?: string;
}

export interface AchievementItem extends VerifiedItem {
  id: string;
  title: string;
  description: string;
  date: string;
}

export interface CodingProfilesConfig extends VerifiedItem {
  github: {
    username: string;
    profileUrl: string;
  };
  leetcodeUrl: string | null;
}

export type ProjectLayoutType = "analytics" | "fullstack" | "ai";

export interface ProjectArchitectureLayer {
  name: string;
  components: string[];
  description: string;
}

export interface ProjectMetricRow {
  label: string;
  value: string;
  context?: string;
}

export interface ProjectTableDoc {
  name: string;
  columns: string[];
  purpose: string;
}

export interface ProjectEndpointDoc {
  method: string;
  path: string;
  purpose: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectCaseStudy extends VerifiedItem {
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  tracks: CareerTrackId[];
  layout: ProjectLayoutType;
  featured: boolean;
  classification: "featured" | "listed";
  repoName: string | null;
  repoUrl: string | null;
  repoNote?: string;
  liveDemoUrl: string | null;
  techStack: string[];
  dataAndScopeNote?: string;
  overview: string;
  problemStatement?: string;
  objectives?: string[];
  proposedSolution?: string;
  architecture?: {
    summary: string;
    layers: ProjectArchitectureLayer[];
  };
  workflow?: string[];
  dataset?: {
    summary: string;
    details: string[];
  };
  dataProcessing?: string[];
  implementation?: string[];
  modelDevelopment?: string[];
  modelEvaluation?: string;
  databaseDesign?: {
    summary: string;
    tables: ProjectTableDoc[];
  };
  apiDocumentation?: {
    summary: string;
    endpoints: ProjectEndpointDoc[];
  };
  screenshots?: ProjectScreenshot[];
  challenges?: string[];
  solutions?: string[];
  results?: {
    summary: string;
    metrics?: ProjectMetricRow[];
    deliverables?: string[];
  };
  limitations?: string[];
  futureScope?: string[];
}
