import type { ProjectCaseStudy } from "./types";

export const musicStreamingHabitsProject: ProjectCaseStudy = {
  slug: "music-streaming-habits",
  title: "Music Streaming Habits Analysis",
  shortDescription:
    "Behavioral data science study examining listening duration, genre preferences, skip patterns, and time-of-day engagement trends.",
  category: "Data Science",
  discipline: "Data Science",
  status: "In Progress",
  featured: false,
  thumbnail: "/projects/music-streaming-habits.svg",
  techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Exploratory Data Analysis"],
  githubUrl: "https://github.com/agenticanalyst",
  liveDemoUrl: null,
  overview:
    "An exploratory data science project analyzing user music streaming behavior to understand session length, genre diversity, skip rates, and time-of-day engagement habits.",
  problemStatement:
    "Raw streaming event logs contain noisy timestamps, partial plays, and skewed play counts, making it difficult to separate genuine listener engagement from passive background skips.",
  motivation:
    "Audio and media consumption datasets provide rich behavioral signals for practicing time-series aggregation, distribution analysis, and user clustering.",
  objectives: [
    "Clean timestamp and duration fields across streaming session logs.",
    "Analyze listening intensity by hour of day, weekday vs. weekend, and primary genres.",
    "Investigate relationships between skip behavior, session duration, and repeat plays.",
  ],
  proposedSolution:
    "Build a structured Python EDA notebook pipeline with clear statistical summaries, behavioral cohort comparisons, and clean Matplotlib/Seaborn visualizations.",
  keyFeatures: [
    "Temporal listening heatmaps (hour-of-day and day-of-week patterns)",
    "Genre share and session completion / skip-rate distributions",
    "Listener engagement segmentation (casual vs. heavy daily listeners)",
  ],
  systemArchitecture:
    "Modular Jupyter analytical pipeline transforming raw streaming logs into cleaned session summaries and publication-grade charts.",
  architectureDiagram: [
    {
      layer: "Log Ingestion",
      components: ["Streaming Events CSV", "Timestamp Parser"],
      description: "Parses event timestamps and validates play duration bounds.",
    },
    {
      layer: "Behavioral Metrics",
      components: ["Session Grouper", "Skip Ratio Calculator"],
      description: "Aggregates play counts, completion ratios, and genre entropy.",
    },
    {
      layer: "Visual Storytelling",
      components: ["Seaborn Heatmaps", "Distribution Plots"],
      description: "Summarizes behavioral patterns clearly without visual noise.",
    },
  ],
  dataFlowApplicable: true,
  dataFlowDiagram: [
    {
      step: "1. Event Log Audit",
      input: "Raw track-play events",
      process: "Drop corrupted timestamps, normalize duration units",
      output: "Clean play events",
    },
    {
      step: "2. Session Aggregation",
      input: "Clean play events",
      process: "Compute daily minutes, skip rate, top genres",
      output: "Listener-level behavioral table",
    },
  ],
  datasetInfo: {
    statusNote: "Dataset dimensions and source notes will be populated once finalized.",
    source: "Music streaming habits / listening behavior dataset",
    scope: "Listener age/plan, listening hours, genre, device/platform, and skip behavior",
  },
  dataCollection: "Structured tabular streaming survey/log dataset loaded via Pandas.",
  dataCleaning: "Normalizes genre strings, removes negative or impossible session durations, and checks duplicate entries.",
  dataPreprocessing: "Extracts time-of-day buckets and log-transforms skewed listening durations for distribution checks.",
  featureEngineering: "Creates genre diversity score, weekend-to-weekday ratio, and completion rate indicators.",
  modelDevelopment: "Exploratory statistical analysis with optional K-Means behavioral clustering.",
  modelSelection: "Prioritizes clear descriptive statistics and interpretable behavioral clusters.",
  modelEvaluation: "Validates cluster separation using silhouette intuition and domain interpretability.",
  resultsAndMetrics: {
    verified: false,
    summary: "Charts and key numerical insights will be added once notebook outputs are exported.",
    items: [
      { label: "Status", value: "In Progress", note: "Pending finalized visual exports" },
    ],
  },
  databaseSchema: {
    applicable: false,
    summary: "Notebook-based exploratory analysis without a runtime database.",
    tables: [],
  },
  apiDocumentation: {
    applicable: false,
    summary: "Exploratory data analysis project; no REST endpoints.",
    endpoints: [],
  },
  implementationDetails: {
    summary: "Reproducible Python notebook workflow using Pandas, NumPy, Matplotlib, and Seaborn.",
    highlights: [
      "Consistent typography and color-blind-safe palettes across charts.",
      "Clear separation between raw observations and derived listener metrics.",
    ],
  },
  screenshots: [],
  challengesFaced: [
    "Right-skewed listening durations distorting arithmetic averages.",
  ],
  solutionsImplemented: [
    "Reported medians, interquartile ranges, and percentile bands alongside means.",
  ],
  keyLearnings: [
    "Median-based summaries prevent heavy outliers from misrepresenting typical listener behavior.",
  ],
  futureScope: [
    "Add content-based track recommendation prototype using audio feature similarity.",
  ],
};
