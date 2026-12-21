import { aiResearchAssistantProject } from "./ai-research-assistant";
import { aiSaasDashboardProject } from "./ai-saas-dashboard";
import { bankRiskAiProject } from "./bankrisk-ai";
import { businessListingDashboardProject } from "./business-listing-dashboard";
import { customerChurnAnalysisProject } from "./customer-churn-analysis";
import { ecommerceWebsiteProject } from "./ecommerce-website";
import { freshCartDataAnalyticsProject } from "./freshcart-data-analytics";
import { luxuryRestaurantWebsiteProject } from "./luxury-restaurant-website";
import { musicStoreAnalysisProject } from "./music-store-analysis";
import { smartStudentSuccessPredictorProject } from "./smart-student-success-predictor";
import { bankingCreditRiskProject } from "./banking-credit-risk";
import { customerShoppingBehaviorProject } from "./customer-shopping-behavior";
import { aiPoweredApplicationsProject } from "./ai-powered-applications";
import { studentMarksAnalysisProject } from "./student-marks-analysis";
import { musicStreamingHabitsProject } from "./music-streaming-habits";
import { myntraCloneProject } from "./myntra-clone";
import { portfolioWebsiteProject } from "./portfolio-website";
import type { ProjectCaseStudy, ProjectCategory } from "./types";

export type {
  ProjectCaseStudy,
  ProjectCategory,
  ProjectDiscipline,
  ProjectStatus,
} from "./types";

export const projectCategories: ProjectCategory[] = [
  "Data Science",
  "Machine Learning",
  "Artificial Intelligence",
  "Generative AI",
  "RAG Applications",
  "Agentic AI",
  "Software Engineering",
  "Full Stack Development",
];

/**
 * Ordered list of all 10 portfolio projects.
 * Edit individual files in `data/projects/*.ts` to update status, metrics, links, or documentation.
 */
export const projectsData: ProjectCaseStudy[] = [
  bankRiskAiProject,
  freshCartDataAnalyticsProject,
  aiResearchAssistantProject,
  aiSaasDashboardProject,
  smartStudentSuccessPredictorProject,
  customerChurnAnalysisProject,
  musicStoreAnalysisProject,
  ecommerceWebsiteProject,
  businessListingDashboardProject,
  luxuryRestaurantWebsiteProject,
];

const legacyProjectsBySlug: Record<string, ProjectCaseStudy> = {
  "banking-credit-risk": bankRiskAiProject,
  "customer-shopping-behavior": freshCartDataAnalyticsProject,
  "ai-powered-applications": aiResearchAssistantProject,
  "student-marks-analysis": smartStudentSuccessPredictorProject,
  "music-streaming-habits": musicStoreAnalysisProject,
  "portfolio-website": portfolioWebsiteProject,
  "myntra-clone": myntraCloneProject,
  "banking-credit-risk-legacy": bankingCreditRiskProject,
  "customer-shopping-behavior-legacy": customerShoppingBehaviorProject,
  "ai-powered-applications-legacy": aiPoweredApplicationsProject,
  "student-marks-analysis-legacy": studentMarksAnalysisProject,
  "music-streaming-habits-legacy": musicStreamingHabitsProject,
};

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return (
    projectsData.find((project) => project.slug === slug) ??
    legacyProjectsBySlug[slug]
  );
}

export function getAllProjectSlugs(): string[] {
  return projectsData.map((project) => project.slug);
}
