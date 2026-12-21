import type { ProjectCaseStudy } from "./types";

export const smartStudentSuccessPredictorProject: ProjectCaseStudy = {
  slug: "smart-student-success-predictor",
  title: "Smart Student Success Predictor",
  shortDescription:
    "Statistical analysis and supervised ML workflow predicting student academic outcomes from study habits, attendance, and preparation indicators.",
  category: "Machine Learning",
  secondaryCategories: ["Data Science"],
  discipline: "Data Science",
  status: "In Progress",
  featured: false,
  thumbnail: "/projects/smart-student-success-predictor.svg",
  techStack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Statistics"],
  githubUrl: "https://github.com/agenticanalyst",
  liveDemoUrl: null,
  overview:
    "Smart Student Success Predictor combines exploratory statistical analysis with interpretable regression and classification models to identify academic bottlenecks and early intervention signals.",
  problemStatement:
    "Raw mark sheets make it difficult to detect subject variance across cohorts or estimate which study and attendance patterns correlate most strongly with student performance.",
  motivation:
    "Provides a disciplined vehicle for practicing descriptive statistics, distribution diagnostics, baseline predictive modeling, and honest causal caveats.",
  objectives: [
    "Audit and clean academic mark records across subjects and study-habit attributes.",
    "Compare score distributions using boxplots, histograms, and summary quantiles.",
    "Train interpretable regression and risk-band classification models for early academic support.",
  ],
  proposedSolution:
    "Build a clean Python EDA and Scikit-learn modeling workflow calculating composite scores, subject variance, and interpretable feature weights.",
  keyFeatures: [
    "Subject-wise score distributions and outlier detection",
    "Composite average & pass-risk band prediction",
    "Correlation and regression analysis across study and preparation factors",
  ],
  systemArchitecture:
    "Structured Python & Jupyter pipeline converting raw mark sheets into validated features, baseline models, and visual diagnostic charts.",
  architectureDiagram: [
    {
      layer: "Data Audit",
      components: ["CSV Loader", "Range & Null Validator"],
      description: "Verifies 0–100 score bounds and consistent categorical labels.",
    },
    {
      layer: "Statistical Analysis",
      components: ["Quantile Summaries", "Group Comparisons", "Correlation Matrix"],
      description: "Computes central tendency, spread, and inter-subject relationships.",
    },
    {
      layer: "Predictive Modeling",
      components: ["Linear / Ridge Baseline", "Random Forest", "Diagnostic Plots"],
      description: "Predicts score bands while inspecting residuals and feature weights.",
    },
  ],
  dataFlowApplicable: true,
  dataFlowDiagram: [
    {
      step: "1. Raw Marks Table",
      input: "Student subject scores & study attributes",
      process: "Validate score bounds, standardize headers",
      output: "Cleaned academic DataFrame",
    },
    {
      step: "2. Feature & Model Pipeline",
      input: "Cleaned academic DataFrame",
      process: "Derive cross-subject variance and fit Scikit-learn baseline models",
      output: "Predicted performance bands & diagnostic charts",
    },
  ],
  datasetInfo: {
    statusNote: "Editable dataset metadata — link exact benchmark CSV once published.",
    source: "Student academic performance dataset",
    targetVariable: "Composite performance score / pass-risk tier",
    scope: "Subject marks, preparation indicators, attendance, and study-hour attributes",
  },
  dataCollection: "Tabular academic score records loaded via Pandas.",
  dataCleaning: "Checks missing entries, duplicate student rows, and out-of-range marks.",
  dataPreprocessing: "Creates normalized percentage averages and performance tier categories inside CV splits.",
  featureEngineering: "Computes cross-subject variance per student to distinguish balanced vs. skewed performance.",
  modelDevelopment: "Combines descriptive statistical analysis with Ridge Regression and Decision Tree / Random Forest baselines.",
  modelSelection: "Emphasizes interpretable feature coefficients and subgroup fairness over black-box complexity.",
  modelEvaluation: "Checks RMSE/MAE, residual assumptions, and avoids interpreting correlation as causation.",
  resultsAndMetrics: {
    verified: false,
    summary: "Summary statistics and model evaluation outputs will be published when the repository is finalized.",
    items: [
      { label: "Status", value: "In Progress", note: "Pending finalized visual & statistical summary" },
    ],
  },
  databaseSchema: {
    applicable: false,
    summary: "Analytical CSV/notebook workflow; no transactional database.",
    tables: [],
  },
  apiDocumentation: {
    applicable: false,
    summary: "Static analytical & ML notebook; REST endpoint planned as future scope.",
    endpoints: [],
  },
  implementationDetails: {
    summary: "Clean Python/Jupyter analytical study emphasizing visual clarity, leak-free splitting, and sound statistical caveats.",
    highlights: [
      "Explicit distinction between correlation and causal claims.",
      "Readable annotations on distribution and residual charts.",
    ],
  },
  screenshots: [],
  challengesFaced: [
    "Avoiding misleading conclusions from small subgroup sample sizes.",
  ],
  solutionsImplemented: [
    "Reported subgroup sample counts alongside every mean/median comparison.",
  ],
  keyLearnings: [
    "Visualizing full distributions (box/violin plots) reveals variance hidden by simple averages.",
  ],
  futureScope: [
    "Expose an interactive FastAPI + Next.js academic risk estimator.",
  ],
};
