import type { ProjectCaseStudy } from "./types";

export const musicStoreAnalysisProject: ProjectCaseStudy = {
  slug: "music-store-analysis",
  title: "Music Store Analysis",
  shortDescription:
    "SQL and Python behavioral analytics study examining digital music store revenue, genre performance, customer purchase frequency, and artist engagement trends.",
  category: "Data Science",
  discipline: "Data Science",
  status: "In Progress",
  featured: false,
  thumbnail: "/projects/music-store-analysis.svg",
  techStack: ["SQL", "Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Exploratory Data Analysis"],
  githubUrl: "https://github.com/agenticanalyst",
  liveDemoUrl: null,
  overview:
    "Music Store Analysis is a relational SQL and Python exploratory data science project investigating catalog sales, top-performing genres by region, repeat customer spend, and listening engagement patterns.",
  problemStatement:
    "Raw digital music store invoice tables and track catalogs spread across normalized tables make it hard to answer which genres, countries, and pricing tiers drive sustained catalog revenue.",
  motivation:
    "Practicing multi-table SQL joins, window functions, and Python distribution analysis on an authentic relational music store schema mirrors day-to-day data analyst responsibilities.",
  objectives: [
    "Query multi-table relational invoice, track, album, artist, and customer tables using SQL CTEs and window functions.",
    "Analyze revenue concentration across genres, countries, and top-spending listener cohorts.",
    "Visualize distribution skew and engagement trends cleanly in Matplotlib and Seaborn.",
  ],
  proposedSolution:
    "Combine structured SQL analytical scripts with a Python EDA notebook pipeline generating verified KPI summaries and publication-grade charts.",
  keyFeatures: [
    "Multi-table SQL CTEs and window-function ranking queries",
    "Country-wise top genre and top customer revenue analysis",
    "Track duration, playlist popularity, and spend distribution checks",
  ],
  systemArchitecture:
    "Relational SQL query layer paired with a Jupyter Python analytical pipeline for statistical inspection and visual reporting.",
  architectureDiagram: [
    {
      layer: "Relational Store Schema",
      components: ["Customers", "Invoices & Lines", "Tracks & Genres"],
      description: "Normalized relational tables capturing catalog metadata and purchases.",
    },
    {
      layer: "SQL Analytical Layer",
      components: ["CTEs", "Window Rankings", "Cohort Aggregations"],
      description: "Computes country-level top genres, customer LTV, and artist sales.",
    },
    {
      layer: "Visual Reporting",
      components: ["Seaborn Charts", "Distribution Plots"],
      description: "Summarizes behavioral and revenue patterns without visual noise.",
    },
  ],
  dataFlowApplicable: true,
  dataFlowDiagram: [
    {
      step: "1. Relational Extraction",
      input: "Normalized music store SQL tables",
      process: "Multi-table joins, null verification, invoice total validation",
      output: "Clean analytical views",
    },
    {
      step: "2. Cohort & Genre Aggregation",
      input: "Clean analytical views",
      process: "Rank genres per country and compute customer spend percentiles",
      output: "Summary KPI tables & visual reports",
    },
  ],
  datasetInfo: {
    statusNote: "Dataset dimensions and exact schema notes will be populated once finalized.",
    source: "Relational digital music store database (Chinook-style schema)",
    scope: "Artists, albums, tracks, genres, media types, customers, and invoice lines",
  },
  dataCollection: "Structured relational SQL database queried directly into Pandas.",
  dataCleaning: "Verifies referential integrity across invoice lines, normalizes genre labels, and checks duplicate customer records.",
  dataPreprocessing: "Extracts billing country tiers, invoice calendar months, and log-scaled spend distributions.",
  featureEngineering: "Creates customer lifetime spend, genre diversity index, and average tracks per invoice.",
  modelDevelopment: "Exploratory SQL & statistical analysis with optional K-Means customer segmentation.",
  modelSelection: "Prioritizes transparent SQL window rankings and interpretable descriptive statistics.",
  modelEvaluation: "Cross-checks aggregated invoice line sums against invoice header totals.",
  resultsAndMetrics: {
    verified: false,
    summary: "SQL query outputs and exported charts will be added once notebook outputs are finalized.",
    items: [
      { label: "Status", value: "In Progress", note: "Pending finalized visual & SQL report" },
    ],
  },
  databaseSchema: {
    applicable: true,
    summary: "Normalized music store relational schema.",
    tables: [
      {
        tableName: "invoice_line",
        columns: ["invoice_line_id (PK)", "invoice_id (FK)", "track_id (FK)", "unit_price", "quantity"],
        purpose: "Links individual purchased tracks to billing invoices.",
      },
      {
        tableName: "track",
        columns: ["track_id (PK)", "name", "album_id (FK)", "genre_id (FK)", "milliseconds", "unit_price"],
        purpose: "Stores catalog track attributes and genre mappings.",
      },
    ],
  },
  apiDocumentation: {
    applicable: false,
    summary: "SQL and Python exploratory data analysis project; no REST endpoints.",
    endpoints: [],
  },
  implementationDetails: {
    summary: "Reproducible SQL scripts and Python notebook workflow using Pandas, Matplotlib, and Seaborn.",
    highlights: [
      "Consistent typography and color-blind-safe palettes across charts.",
      "Every SQL insight verified against raw invoice totals.",
    ],
  },
  screenshots: [],
  challengesFaced: [
    "Right-skewed customer purchase totals distorting arithmetic averages.",
  ],
  solutionsImplemented: [
    "Reported medians, interquartile ranges, and percentile bands alongside means.",
  ],
  keyLearnings: [
    "Window functions (ROW_NUMBER / DENSE_RANK) keep per-country top-N queries concise and auditable.",
  ],
  futureScope: [
    "Add track recommendation similarity matrix based on genre and co-purchase history.",
  ],
};
