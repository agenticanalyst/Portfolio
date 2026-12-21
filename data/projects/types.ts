export type ProjectCategory =
  | "Data Science"
  | "Machine Learning"
  | "Artificial Intelligence"
  | "Generative AI"
  | "RAG Applications"
  | "Agentic AI"
  | "Software Engineering"
  | "Full Stack Development";

export type ProjectStatus = "Completed" | "In Progress" | "Planned";

export type ProjectDiscipline = "Data Science" | "Software Engineering" | "AI";

export interface ArchitectureLayer {
  layer: string;
  components: string[];
  description: string;
}

export interface DataFlowStep {
  step: string;
  input: string;
  process: string;
  output: string;
}

export interface ApiEndpointDoc {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  purpose: string;
  requestNote: string;
  responseNote: string;
}

export interface DatabaseTableDoc {
  tableName: string;
  columns: string[];
  purpose: string;
}

export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectMetricItem {
  label: string;
  value: string;
  note?: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  shortDescription: string;
  category: ProjectCategory;
  secondaryCategories?: ProjectCategory[];
  discipline: ProjectDiscipline;
  status: ProjectStatus;
  featured?: boolean;
  thumbnail: string;
  techStack: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;

  // 1-6: Framing & Product Definition
  overview: string;
  problemStatement: string;
  motivation: string;
  objectives: string[];
  proposedSolution: string;
  keyFeatures: string[];

  // 7-10: Architecture & Flow
  systemArchitecture: string;
  architectureDiagram: ArchitectureLayer[];
  dataFlowApplicable: boolean;
  dataFlowDiagram: DataFlowStep[];

  // 11-19: Data Science & ML Pipeline
  datasetInfo: {
    statusNote: string;
    source: string;
    targetVariable?: string;
    scope: string;
  };
  dataCollection: string;
  dataCleaning: string;
  dataPreprocessing: string;
  featureEngineering: string;
  modelDevelopment: string;
  modelSelection: string;
  modelEvaluation: string;
  resultsAndMetrics: {
    verified: boolean;
    summary: string;
    items: ProjectMetricItem[];
  };

  // 20-23: Software Engineering & Implementation Artifacts
  databaseSchema: {
    applicable: boolean;
    summary: string;
    tables: DatabaseTableDoc[];
  };
  apiDocumentation: {
    applicable: boolean;
    summary: string;
    endpoints: ApiEndpointDoc[];
  };
  implementationDetails: {
    summary: string;
    highlights: string[];
    securityAndTesting?: string[];
  };
  screenshots: ProjectScreenshot[];

  // 24-27: Engineering Reflection
  challengesFaced: string[];
  solutionsImplemented: string[];
  keyLearnings: string[];
  futureScope: string[];
}
