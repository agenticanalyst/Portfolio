import type { ProjectCaseStudy } from "./types";

export const studentMarksAnalysisProject: ProjectCaseStudy = {
  slug: "student-marks-analysis",
  title: "Student Marks Analysis",
  shortDescription:
    "Statistical and exploratory analysis of academic performance examining study factors, attendance correlations, and subject-level score distributions.",
  category: "Data Science",
  discipline: "Data Science",
  status: "In Progress",
  featured: false,
  thumbnail: "/projects/student-marks-analysis.svg",
  techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Statistics"],
  githubUrl: "https://github.com/agenticanalyst",
  liveDemoUrl: null,
  overview:
    "A foundational data science and statistical analysis project investigating academic score distributions and how study habits, preparation, and attendance relate to exam outcomes.",
  problemStatement:
    "Raw score sheets make it hard to spot subject bottlenecks, variance across cohorts, or which measurable factors genuinely correlate with student improvement.",
  motivation:
    "Provides a disciplined vehicle for practicing descriptive statistics, distribution diagnostics, hypothesis checks, and clear analytical writing.",
  objectives: [
    "Audit and clean academic mark records across subjects and demographic attributes.",
    "Compare score distributions using boxplots, histograms, and summary quantiles.",
    "Measure correlations and group differences without overclaiming causation.",
  ],
  proposedSolution:
    "Build a clean Python EDA workflow calculating composite scores, subject percentiles, and statistical visualizations.",
  keyFeatures: [
    "Subject-wise score distributions and outlier detection",
    "Composite average & pass-threshold breakdown",
    "Correlation analysis across study and preparation factors",
  ],
  systemArchitecture:
    "Single-repo Jupyter & Python analytical workflow converting raw CSV mark sheets into validated summaries and charts.",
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
      layer: "Visual Reporting",
      components: ["Seaborn Boxplots", "Histograms", "Pairwise Views"],
      description: "Communicates cohort variance clearly.",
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
      step: "2. Aggregation & Stats",
      input: "Cleaned academic DataFrame",
      process: "Derive total/average score and performance bands",
      output: "Statistical findings & charts",
    },
  ],
  datasetInfo: {
    statusNote: "Editable dataset metadata — link exact benchmark CSV once published.",
    source: "Student academic performance dataset",
    scope: "Subject marks, preparation indicators, and demographic/study attributes",
  },
  dataCollection: "Tabular academic score records loaded via Pandas.",
  dataCleaning: "Checks missing entries, duplicate student rows, and out-of-range marks.",
  dataPreprocessing: "Creates normalized percentage averages and performance tier categories.",
  featureEngineering: "Computes cross-subject variance per student to distinguish balanced vs. skewed performance.",
  modelDevelopment: "Descriptive statistical analysis and linear regression baseline exploration.",
  modelSelection: "Emphasizes interpretable group statistics over complex models.",
  modelEvaluation: "Checks residual assumptions and avoids interpreting correlation as causation.",
  resultsAndMetrics: {
    verified: false,
    summary: "Summary statistics and exported charts will be published when the notebook repository is finalized.",
    items: [
      { label: "Status", value: "In Progress", note: "Pending finalized visual & statistical summary" },
    ],
  },
  databaseSchema: {
    applicable: false,
    summary: "Analytical CSV workflow; no transactional database.",
    tables: [],
  },
  apiDocumentation: {
    applicable: false,
    summary: "Static analytical notebook; no API endpoints.",
    endpoints: [],
  },
  implementationDetails: {
    summary: "Clean Python/Jupyter analytical study emphasizing visual clarity and sound statistical caveats.",
    highlights: [
      "Explicit distinction between correlation and causal claims.",
      "Readable annotations on distribution charts.",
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
    "Create an interactive web report for exploring subject-level distributions.",
  ],
};
