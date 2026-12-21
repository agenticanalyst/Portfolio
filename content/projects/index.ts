import aiResearchAssistant from "./ai-research-assistant.json";
import aiSaasDashboard from "./ai-saas-dashboard.json";
import bankingCreditRisk from "./banking-credit-risk.json";
import businessListingDashboard from "./business-listing-dashboard.json";
import customerChurnAnalysis from "./customer-churn-analysis.json";
import customerShoppingBehavior from "./customer-shopping-behavior.json";
import freshcartAnalytics from "./freshcart-analytics.json";
import healthcareDemandForecasting from "./healthcare-demand-forecasting.json";
import quickbiteDeliveryAnalytics from "./quickbite-delivery-analytics.json";
import smartStudentSuccessPredictor from "./smart-student-success-predictor.json";
import resolveAI from "./resolve-ai.json";
import portfolioWebsite from "./portfolio-website.json";
import type { CareerTrackId, ProjectCaseStudy } from "../schema";

const rawProjects: ProjectCaseStudy[] = [
  freshcartAnalytics as ProjectCaseStudy,
  quickbiteDeliveryAnalytics as ProjectCaseStudy,
  bankingCreditRisk as ProjectCaseStudy,
  healthcareDemandForecasting as ProjectCaseStudy,
  aiSaasDashboard as ProjectCaseStudy,
  aiResearchAssistant as ProjectCaseStudy,
  smartStudentSuccessPredictor as ProjectCaseStudy,
  customerChurnAnalysis as ProjectCaseStudy,
  businessListingDashboard as ProjectCaseStudy,
  customerShoppingBehavior as ProjectCaseStudy,
  resolveAI as ProjectCaseStudy,
  portfolioWebsite as ProjectCaseStudy,
];

function validateProject(project: ProjectCaseStudy): boolean {
  return (
    project.verified === true &&
    Boolean(project.slug) &&
    Boolean(project.title) &&
    Boolean(project.source) &&
    Array.isArray(project.tracks) &&
    project.tracks.length > 0 &&
    Boolean(project.overview)
  );
}

export const allProjects: ProjectCaseStudy[] = rawProjects.filter(validateProject);

export const featuredProjects: ProjectCaseStudy[] = allProjects.filter(
  (project) => project.featured
);

const slugAliases: Record<string, string> = {
  "bankrisk-ai": "banking-credit-risk",
  "freshcart-data-analytics": "freshcart-analytics",
};

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  const canonical = slugAliases[slug] ?? slug;
  return allProjects.find((project) => project.slug === canonical);
}

export function getAllProjectSlugs(): string[] {
  return allProjects.map((project) => project.slug);
}

export function getAdjacentProjects(slug: string): {
  previous: ProjectCaseStudy | null;
  next: ProjectCaseStudy | null;
} {
  const idx = allProjects.findIndex((p) => p.slug === slug);
  if (idx === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: idx > 0 ? allProjects[idx - 1] : null,
    next: idx < allProjects.length - 1 ? allProjects[idx + 1] : null,
  };
}

export function filterProjectsByTrack(
  track: "all" | CareerTrackId
): ProjectCaseStudy[] {
  if (track === "all") return allProjects;
  return allProjects.filter((project) => project.tracks.includes(track));
}
