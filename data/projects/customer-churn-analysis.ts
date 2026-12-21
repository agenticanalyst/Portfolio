import type { ProjectCaseStudy } from "./types";

export const customerChurnAnalysisProject: ProjectCaseStudy = {
  slug: "customer-churn-analysis",
  title: "Customer Churn Analysis",
  shortDescription:
    "Retention analytics and churn prediction workflow identifying subscription attrition drivers, tenure cohorts, and actionable retention segments.",
  category: "Machine Learning",
  secondaryCategories: ["Data Science"],
  discipline: "Data Science",
  status: "In Progress",
  featured: true,
  thumbnail: "/projects/customer-churn-analysis.svg",
  techStack: [
    "Python",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Seaborn",
    "Matplotlib",
    "SQL",
  ],
  githubUrl: "https://github.com/agenticanalyst",
  liveDemoUrl: null,
  overview:
    "An analytical and predictive study examining why subscription customers leave, segmenting high-risk cohorts across contract type, billing patterns, and service usage.",
  problemStatement:
    "Acquiring new subscription customers costs significantly more than retaining existing ones, yet product teams often lack early visibility into which behavioral and billing signals precede cancellation.",
  motivation:
    "Bridging exploratory cohort analysis with supervised churn modeling demonstrates how data science directly informs retention strategy.",
  objectives: [
    "Quantify churn rates across tenure buckets, contract types, and payment methods.",
    "Clean inconsistent billing totals and encode categorical service features cleanly.",
    "Compare classification models on recall and F1 for identifying at-risk subscribers.",
    "Translate feature importance findings into clear business retention recommendations.",
  ],
  proposedSolution:
    "Combine visual EDA (cohort retention curves, correlation heatmaps) with a supervised Scikit-learn classification pipeline tuned for high recall on churned accounts.",
  keyFeatures: [
    "Cohort-based churn breakdown by tenure and contract commitment",
    "Automated handling of coerced numeric billing columns and categorical encoding",
    "Baseline Logistic Regression vs. Decision Tree / Random Forest comparison",
    "Actionable retention insights segmented by customer risk profile",
  ],
  systemArchitecture:
    "Notebook-driven analytical workflow organized into ingestion/cleaning, exploratory visualization, feature pipeline construction, and model evaluation reporting.",
  architectureDiagram: [
    {
      layer: "Data Ingestion & Audit",
      components: ["Subscription CSV/SQL", "Type Audit", "Missing-Value Handler"],
      description: "Standardizes numeric tenure, monthly charges, and total spend fields.",
    },
    {
      layer: "Exploratory Analytics",
      components: ["Cohort Segmentation", "Seaborn Distributions", "Hypothesis Checks"],
      description: "Surfaces contract, pricing, and support-ticket drivers of attrition.",
    },
    {
      layer: "Predictive Pipeline",
      components: ["OneHotEncoder", "StandardScaler", "Classification Models"],
      description: "Generates churn risk probabilities with cross-validated evaluation.",
    },
  ],
  dataFlowApplicable: true,
  dataFlowDiagram: [
    {
      step: "1. Subscription Records",
      input: "Customer demographics, tenure, contract, billing history",
      process: "Coerce total charges, handle zero-tenure edge cases",
      output: "Clean analytical dataset",
    },
    {
      step: "2. Feature Engineering",
      input: "Clean customer attributes",
      process: "Create tenure bands, average monthly spend delta, service count",
      output: "Encoded feature matrix",
    },
    {
      step: "3. Churn Classification",
      input: "Encoded feature matrix",
      process: "Train & evaluate classifiers with stratified splits",
      output: "Churn probability + top attrition drivers",
    },
  ],
  datasetInfo: {
    statusNote: "Dataset documentation structured; attach exact sample size and source link when repository is finalized.",
    source: "Subscription / Telecom customer churn dataset (configurable)",
    targetVariable: "Churn (Yes / No)",
    scope: "Customer tenure, contract duration, monthly charges, payment method, and subscribed add-on services",
  },
  dataCollection:
    "Loaded from structured tabular subscription records using Pandas and SQL queries for initial cohort slicing.",
  dataCleaning:
    "Identifies blank strings in cumulative charge columns for new customers, trims whitespace, and validates binary target consistency.",
  dataPreprocessing:
    "Applies one-hot encoding for nominal service plans and standard scaling for continuous billing features inside a unified pipeline.",
  featureEngineering:
    "Constructs tenure cohorts (0–6m, 6–12m, 1–2y, 2y+), total subscribed service counts, and monthly-to-total spend ratios.",
  modelDevelopment:
    "Trains Logistic Regression, Decision Tree, and Random Forest models using balanced class weights to address churn skew.",
  modelSelection:
    "Prioritizes Recall and F1-score on the churn class alongside ROC-AUC so retention campaigns do not miss high-risk customers.",
  modelEvaluation:
    "Assessed via precision-recall trade-off curves, confusion matrices, and feature importance inspection.",
  resultsAndMetrics: {
    verified: false,
    summary:
      "Model evaluation metrics are pending final notebook verification and will be added once the repository is published.",
    items: [
      { label: "Status", value: "In Progress", note: "Pending finalized evaluation report" },
      { label: "Target Metrics", value: "Recall, F1, ROC-AUC", note: "Focused on minority churn class" },
    ],
  },
  databaseSchema: {
    applicable: false,
    summary: "Analytical pipeline operates directly on structured CSV/SQL extracts without a dedicated transactional database.",
    tables: [],
  },
  apiDocumentation: {
    applicable: false,
    summary: "Batch analytical workflow; REST scoring endpoints are planned for a future extension.",
    endpoints: [],
  },
  implementationDetails: {
    summary:
      "Structured Python/Jupyter analytical workflow emphasizing clean visualization standards and leak-free Scikit-learn pipelines.",
    highlights: [
      "Separates EDA insights from modeling transformations.",
      "Visualizes churn rates across contract types and tenure intervals.",
    ],
  },
  screenshots: [],
  challengesFaced: [
    "Imbalanced churn class distribution reducing effectiveness of unweighted accuracy.",
    "Multicollinearity between tenure, monthly charges, and cumulative total charges.",
  ],
  solutionsImplemented: [
    "Used class-weighted loss functions and stratified cross-validation.",
    "Tested variance inflation and engineered normalized tenure-band features.",
  ],
  keyLearnings: [
    "Contract structure and early-tenure onboarding experience strongly dominate attrition patterns.",
    "Clear business framing of false positives vs. false negatives drives better threshold choices.",
  ],
  futureScope: [
    "Build a lightweight Streamlit or Next.js dashboard for interactive cohort simulation.",
    "Add survival analysis curves to estimate time-to-churn.",
  ],
};
