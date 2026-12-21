import type { ProjectCaseStudy } from "./types";

export const customerShoppingBehaviorProject: ProjectCaseStudy = {
  slug: "customer-shopping-behavior",
  title: "Customer Shopping Behavior Analysis Dashboard",
  shortDescription:
    "Exploratory data analysis and interactive retail dashboard uncovering purchasing patterns, seasonal demand, category revenue, and customer segmentation.",
  category: "Data Science",
  secondaryCategories: ["Visualization" as never].filter(() => false),
  discipline: "Data Science",
  status: "In Progress",
  featured: true,
  thumbnail: "/projects/customer-shopping-behavior.svg",
  techStack: ["Python", "Pandas", "SQL", "Power BI", "Tableau", "Matplotlib", "Seaborn"],
  githubUrl: "https://github.com/agenticanalyst",
  liveDemoUrl: null,
  overview:
    "An analytical and BI dashboard project investigating retail transaction behavior across age groups, product categories, discount usage, and repeat purchase frequency.",
  problemStatement:
    "Retail teams accumulate transaction logs across channels but struggle to translate raw sales rows into clear answers about which customer segments drive repeat margin versus one-off discounted volume.",
  motivation:
    "Combining SQL aggregation, Python EDA, and executive BI dashboards reflects real-world business intelligence and product analytics workflows.",
  objectives: [
    "Clean and standardize retail transaction data including dates, discounts, and demographic bands.",
    "Write analytical SQL queries to measure cohort spend, category contribution, and discount elasticity.",
    "Design clear, non-cluttered dashboards in Power BI / Tableau for stakeholder exploration.",
  ],
  proposedSolution:
    "Use Python and SQL for data cleaning and RFM/segment calculation, feeding curated analytical tables into an interactive dashboard view.",
  keyFeatures: [
    "Demographic and age-band purchasing comparison",
    "Category and seasonal revenue breakdown",
    "Discount & promo-code sensitivity analysis",
    "Customer segmentation via Recency, Frequency, and Monetary (RFM) framing",
  ],
  systemArchitecture:
    "Two-stage analytics pipeline: Python/SQL data preparation generating clean fact/dimension views, connected to Power BI/Tableau visual layers.",
  architectureDiagram: [
    {
      layer: "Source & Cleaning",
      components: ["Transaction Logs", "Pandas Cleaning", "SQL Views"],
      description: "Normalizes timestamps, currencies, and categorical product labels.",
    },
    {
      layer: "Analytical Aggregation",
      components: ["Cohort Metrics", "RFM Scoring", "Discount Analysis"],
      description: "Computes repeatable KPIs across customer and category dimensions.",
    },
    {
      layer: "BI Visualization",
      components: ["Power BI / Tableau", "Interactive Filters", "Executive Summary"],
      description: "Enables slice-and-dice exploration by region, season, and segment.",
    },
  ],
  dataFlowApplicable: true,
  dataFlowDiagram: [
    {
      step: "1. Transaction Ingestion",
      input: "Raw retail purchase records",
      process: "Null audit, duplicate removal, date parsing",
      output: "Cleaned transaction table",
    },
    {
      step: "2. SQL & Python Aggregation",
      input: "Cleaned transaction table",
      process: "Group by customer, category, season, and discount flag",
      output: "Curated KPI summary tables",
    },
    {
      step: "3. Dashboard Rendering",
      input: "Curated KPI summary tables",
      process: "Bind visual cards, trend charts, and slicers",
      output: "Interactive BI dashboard",
    },
  ],
  datasetInfo: {
    statusNote: "Editable dataset metadata — insert exact transaction count and source once published.",
    source: "Retail customer shopping transactions dataset",
    scope: "Customer demographics, purchase amount, product category, season, payment type, and subscription/discount status",
  },
  dataCollection:
    "Structured retail sales records imported into Python and relational SQL tables for multi-angle slicing.",
  dataCleaning:
    "Standardizes category spelling, verifies positive purchase amounts, and resolves inconsistent payment method labels.",
  dataPreprocessing:
    "Bins continuous customer ages into interpretable demographic tiers and extracts seasonal/monthly calendar attributes.",
  featureEngineering:
    "Computes average order value (AOV), discount reliance ratio, and frequency segments.",
  modelDevelopment:
    "Focuses on descriptive statistics, hypothesis testing, and rule/quantile-based RFM segmentation rather than black-box prediction.",
  modelSelection: "Selected interpretable RFM segmentation and statistical group comparisons for stakeholder clarity.",
  modelEvaluation: "Cross-checked SQL aggregation totals against Python summary frames to guarantee metric parity.",
  resultsAndMetrics: {
    verified: false,
    summary: "Dashboard screenshots and verified summary findings will be attached upon final BI export.",
    items: [
      { label: "Status", value: "In Progress", note: "Awaiting final dashboard export & screenshots" },
      { label: "Analytical Focus", value: "RFM & Category Spend", note: "SQL + Python + BI parity verified during build" },
    ],
  },
  databaseSchema: {
    applicable: true,
    summary: "Star-style analytical SQL schema separating customer dimension, product dimension, and purchase facts.",
    tables: [
      {
        tableName: "fact_purchases",
        columns: ["purchase_id", "customer_id", "category", "purchase_amount", "discount_applied", "purchase_date"],
        purpose: "Captures transaction-level retail events.",
      },
      {
        tableName: "dim_customers",
        columns: ["customer_id", "age_group", "location", "subscription_status"],
        purpose: "Supports demographic segmentation.",
      },
    ],
  },
  apiDocumentation: {
    applicable: false,
    summary: "BI & analytical reporting project; no public REST API required.",
    endpoints: [],
  },
  implementationDetails: {
    summary: "Combines reproducible SQL queries and Python notebooks with clean Power BI / Tableau dashboard layouts.",
    highlights: [
      "Consistent color hierarchy and minimal chart clutter across dashboard views.",
      "Reconciled KPI definitions documented directly alongside SQL queries.",
    ],
  },
  screenshots: [],
  challengesFaced: [
    "Maintaining consistent KPI numbers across Python notebooks, SQL queries, and BI calculated measures.",
  ],
  solutionsImplemented: [
    "Centralized metric definitions in SQL views before connecting visualization layers.",
  ],
  keyLearnings: [
    "Good dashboards answer specific decision questions rather than displaying every possible chart.",
  ],
  futureScope: [
    "Add basket affinity / market-basket association rules for cross-sell insights.",
  ],
};
