import type { ProjectCaseStudy } from "./types";

export const bankingCreditRiskProject: ProjectCaseStudy = {
  slug: "banking-credit-risk",
  title: "Banking Credit Risk Intelligence System",
  shortDescription:
    "End-to-end credit risk scoring and borrower default prediction pipeline combining statistical feature engineering, interpretable ML classifiers, and risk-tier decision support.",
  category: "Machine Learning",
  secondaryCategories: ["Data Science"],
  discipline: "Data Science",
  status: "In Progress",
  featured: true,
  thumbnail: "/projects/banking-credit-risk.svg",
  techStack: [
    "Python",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Matplotlib",
    "Seaborn",
    "FastAPI",
    "SQL",
  ],
  githubUrl: "https://github.com/agenticanalyst",
  liveDemoUrl: null,
  overview:
    "A credit risk modeling and intelligence system designed to evaluate borrower default probability, quantify key financial risk drivers, and surface interpretable probability scores for loan underwriting review.",
  problemStatement:
    "Lending institutions face significant financial exposure from loan defaults, while overly rigid rule-based screening rejects creditworthy applicants. Risk analysts need calibrated probability estimates paired with transparent feature explanations.",
  motivation:
    "Credit risk modeling sits at the core of quantitative fintech—combining imbalanced classification, domain-driven financial ratios, threshold tuning, and regulatory interpretability.",
  objectives: [
    "Conduct thorough exploratory analysis on borrower demographic, income, credit utilization, and repayment history signals.",
    "Engineer financial risk indicators such as debt-to-income ratio, utilization bands, and delinquency flags without target leakage.",
    "Benchmark interpretable linear baselines against tree-based ensemble models under class imbalance.",
    "Expose prediction scoring and factor summaries through a clean API and analytical summary layer.",
  ],
  proposedSolution:
    "Construct a reproducible Scikit-learn preprocessing and modeling pipeline with stratified cross-validation, probability calibration, cost-sensitive threshold selection, and a FastAPI inference service.",
  keyFeatures: [
    "Automated data validation, missing-value imputation, and outlier handling pipeline",
    "Financial ratio feature engineering (DTI, credit utilization, payment-to-income)",
    "Stratified evaluation accounting for default class imbalance (ROC-AUC, PR-AUC, F1, KS statistic)",
    "Risk-tier stratification (Low, Moderate, Elevated) for decision support",
    "Planned REST scoring endpoint via FastAPI with schema validation",
  ],
  systemArchitecture:
    "Structured in three decoupled stages: (1) Offline EDA & preprocessing notebooks, (2) Reproducible Scikit-learn training & serialization pipeline, and (3) FastAPI scoring layer returning risk probabilities and tier labels.",
  architectureDiagram: [
    {
      layer: "Data & Ingestion Layer",
      components: ["Raw Loan Records", "Schema Validator", "SQL / CSV Loader"],
      description: "Validates borrower attributes, credit history columns, and target labels.",
    },
    {
      layer: "Feature & Preprocessing Pipeline",
      components: ["Imputer", "Financial Ratio Transformer", "ColumnTransformer"],
      description: "Prevents leakage by fitting scalers and encoders strictly inside CV folds.",
    },
    {
      layer: "Modeling & Evaluation Engine",
      components: ["Logistic Regression", "Random Forest", "Threshold Optimizer"],
      description: "Compares baseline linear models against tree ensembles on recall and precision trade-offs.",
    },
    {
      layer: "Serving & Reporting Layer",
      components: ["FastAPI Endpoint", "Risk Tier Classifier", "Analyst Summary"],
      description: "Delivers structured risk scores and feature drivers for underwriting review.",
    },
  ],
  dataFlowApplicable: true,
  dataFlowDiagram: [
    {
      step: "1. Raw Borrower Ingestion",
      input: "Applicant financial & credit bureau attributes",
      process: "Type coercion, null checks, range validation",
      output: "Validated tabular DataFrame",
    },
    {
      step: "2. Feature Transformation",
      input: "Validated borrower fields",
      process: "Debt-to-income computation, categorical encoding, scaling",
      output: "Model-ready feature vector",
    },
    {
      step: "3. Risk Scoring",
      input: "Feature vector",
      process: "Trained classifier predicts P(default)",
      output: "Probability score + Risk Tier classification",
    },
  ],
  datasetInfo: {
    statusNote: "Editable placeholder — attach exact dataset name, row/column counts, and license once finalized.",
    source: "Credit risk benchmark dataset (to be linked in data/projects/banking-credit-risk.ts)",
    targetVariable: "Binary loan default / credit risk status",
    scope: "Borrower income, loan amount, interest rate, credit history length, and delinquency indicators",
  },
  dataCollection:
    "Ingests tabular credit application records from structured CSV/SQL sources with documented column dictionaries.",
  dataCleaning:
    "Handles missing employment/income entries via median/indicator imputation, removes duplicate loan IDs, and verifies non-negative financial constraints.",
  dataPreprocessing:
    "Applies stratified train-test splits prior to scaling numeric fields and one-hot/ordinal encoding categorical loan grades inside Scikit-learn ColumnTransformer.",
  featureEngineering:
    "Derives loan-to-income ratio, installment burden, credit history tenure ratios, and interaction terms to capture repayment capacity.",
  modelDevelopment:
    "Trains Logistic Regression as an interpretable baseline alongside Decision Tree and Random Forest classifiers with class-weight balancing.",
  modelSelection:
    "Evaluates candidates across stratified k-fold cross-validation prioritizing Recall on high-risk defaults, PR-AUC, and calibration stability rather than raw accuracy.",
  modelEvaluation:
    "Evaluated using Confusion Matrix, ROC-AUC, Precision-Recall curves, and cost-weighted threshold analysis.",
  resultsAndMetrics: {
    verified: false,
    summary:
      "Final benchmark metrics will be published here once cross-validation runs and holdout evaluation are finalized (no metrics fabricated).",
    items: [
      { label: "Status", value: "In Progress", note: "Awaiting final holdout evaluation sign-off" },
      { label: "Primary Evaluation Focus", value: "ROC-AUC & PR-AUC", note: "Chosen for imbalanced default detection" },
    ],
  },
  databaseSchema: {
    applicable: true,
    summary: "Planned PostgreSQL/SQLite persistence schema for scored applications and model audit logs.",
    tables: [
      {
        tableName: "loan_applications",
        columns: ["application_id (PK)", "annual_income", "loan_amount", "term_months", "created_at"],
        purpose: "Stores validated applicant input features.",
      },
      {
        tableName: "risk_predictions",
        columns: ["prediction_id (PK)", "application_id (FK)", "default_probability", "risk_tier", "model_version"],
        purpose: "Maintains traceable risk scores for auditability.",
      },
    ],
  },
  apiDocumentation: {
    applicable: true,
    summary: "Planned FastAPI scoring endpoints (pending final deployment).",
    endpoints: [
      {
        method: "POST",
        path: "/api/v1/score",
        purpose: "Compute borrower default probability and risk tier from applicant payload.",
        requestNote: "JSON object containing validated income, loan amount, and credit attributes.",
        responseNote: "Returns default_probability, risk_tier, and top contributing features.",
      },
    ],
  },
  implementationDetails: {
    summary:
      "Modular Python package separating data preprocessing transformers from model training scripts and FastAPI inference schemas.",
    highlights: [
      "Pydantic schemas validate numeric bounds before scoring.",
      "Pipeline artifacts bundled together to prevent train-serving skew.",
    ],
    securityAndTesting: [
      "Planned unit tests for feature transformers and schema validation.",
      "No PII stored in serialized model artifacts.",
    ],
  },
  screenshots: [],
  challengesFaced: [
    "Class imbalance between performing loans and default cases skewing naive accuracy metrics.",
    "Preventing data leakage when computing aggregate ratios and imputing missing financial attributes.",
  ],
  solutionsImplemented: [
    "Adopted stratified splitting and ColumnTransformer pipelines fitted strictly on training folds.",
    "Shifted primary evaluation toward Precision-Recall curves and threshold tuning.",
  ],
  keyLearnings: [
    "Accuracy is misleading in credit risk; calibrated probabilities and false-negative cost matter far more.",
    "Reproducible preprocessing pipelines are essential before moving any ML prototype to an API.",
  ],
  futureScope: [
    "Add SHAP-based local explainability breakdowns per applicant.",
    "Deploy interactive FastAPI + React scoring demo with model monitoring.",
  ],
};
