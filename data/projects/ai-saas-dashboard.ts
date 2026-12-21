import type { ProjectCaseStudy } from "./types";

export const aiSaasDashboardProject: ProjectCaseStudy = {
  slug: "ai-saas-dashboard",
  title: "AI SaaS Dashboard",
  shortDescription:
    "Full-stack AI workspace and telemetry dashboard integrating prompt workflow management, token usage tracking, API key isolation, and role-based team controls.",
  category: "Full Stack Development",
  secondaryCategories: ["Generative AI", "Software Engineering"],
  discipline: "Software Engineering",
  status: "In Progress",
  featured: true,
  thumbnail: "/projects/ai-saas-dashboard.svg",
  techStack: [
    "Next.js",
    "React.js",
    "TypeScript",
    "FastAPI",
    "PostgreSQL",
    "OpenAI APIs",
    "Tailwind CSS",
  ],
  githubUrl: "https://github.com/agenticanalyst",
  liveDemoUrl: null,
  overview:
    "AI SaaS Dashboard is a full-stack web application designed for managing AI workflows, inspecting prompt execution latency and token consumption, and governing workspace access cleanly.",
  problemStatement:
    "Teams prototyping LLM features lack a centralized operational surface to track request costs, compare prompt templates, enforce rate limits, and isolate server-side API credentials.",
  motivation:
    "Combines production full-stack engineering (Next.js, auth guards, relational schemas, streaming responses) with practical AI platform observability.",
  objectives: [
    "Design a calm, high-readability workspace dashboard without visual clutter.",
    "Implement server-side proxy endpoints for LLM calls with per-workspace quota tracking.",
    "Persist prompt templates, run logs, and token usage metrics in PostgreSQL.",
    "Provide clear loading, streaming, error, and rate-limit states across the client UI.",
  ],
  proposedSolution:
    "Build a Next.js App Router + TypeScript frontend connected to structured API route handlers and PostgreSQL tables tracking workspaces, prompt versions, and execution logs.",
  keyFeatures: [
    "Versioned prompt template library with variable testing",
    "Server-isolated LLM gateway preventing client key exposure",
    "Token, latency, and error-rate ledger per workspace",
    "Role-scoped workspace settings and usage limits",
  ],
  systemArchitecture:
    "Full-stack Next.js and FastAPI architecture separating UI state, server-side AI gateway routes, rate-limiting middleware, and PostgreSQL persistence.",
  architectureDiagram: [
    {
      layer: "Workspace Client UI",
      components: ["Prompt Workbench", "Usage Ledger", "Template Manager"],
      description: "Responsive Next.js dashboard for running and inspecting AI workflows.",
    },
    {
      layer: "Server Gateway & Guardrails",
      components: ["Auth Guard", "Quota Limiter", "Provider Adapter"],
      description: "Validates payloads, checks workspace credits, and streams provider output.",
    },
    {
      layer: "Relational Data Store",
      components: ["Workspaces", "PromptVersions", "ExecutionLogs"],
      description: "Stores auditable prompt runs, token counts, and latency metrics.",
    },
  ],
  dataFlowApplicable: true,
  dataFlowDiagram: [
    {
      step: "1. Prompt Execution",
      input: "Template ID + runtime variables",
      process: "Validate schema, verify workspace quota, invoke server AI gateway",
      output: "Generated output + token metadata",
    },
    {
      step: "2. Telemetry Logging",
      input: "Model response + usage object",
      process: "Persist latency, prompt/completion tokens, and status",
      output: "Updated workspace usage ledger",
    },
  ],
  datasetInfo: {
    statusNote: "Operational telemetry application managing prompt runs and workspace entities rather than an ML training dataset.",
    source: "Application execution logs & PostgreSQL schema",
    scope: "Prompt templates, execution timestamps, token counts, and workspace quotas",
  },
  dataCollection: "Captures structured API execution metadata on every server-side model invocation.",
  dataCleaning: "Sanitizes prompt variable inputs and enforces max payload lengths.",
  dataPreprocessing: "Aggregates daily token consumption and median latency per prompt template.",
  featureEngineering: "Not applicable — full-stack software system.",
  modelDevelopment: "Not applicable — integrates external/local LLM providers via server adapters.",
  modelSelection: "Supports routing between fast and high-reasoning model tiers per template.",
  modelEvaluation: "Verified API contract validation, quota enforcement, and clean error fallbacks.",
  resultsAndMetrics: {
    verified: false,
    summary: "Deployment benchmarks and verified UI captures will be linked upon release.",
    items: [
      { label: "Status", value: "In Progress", note: "Architecture & API contracts defined" },
    ],
  },
  databaseSchema: {
    applicable: true,
    summary: "Normalized PostgreSQL schema tracking workspaces, templates, and AI run logs.",
    tables: [
      {
        tableName: "prompt_templates",
        columns: ["id (PK)", "workspace_id (FK)", "name", "system_prompt", "version", "updated_at"],
        purpose: "Versions reusable prompt configurations.",
      },
      {
        tableName: "execution_logs",
        columns: ["id (PK)", "template_id (FK)", "model", "prompt_tokens", "completion_tokens", "latency_ms", "status"],
        purpose: "Provides auditable cost and reliability telemetry.",
      },
    ],
  },
  apiDocumentation: {
    applicable: true,
    summary: "Server-side endpoints for prompt execution and usage aggregation.",
    endpoints: [
      {
        method: "POST",
        path: "/api/v1/runs",
        purpose: "Execute a versioned prompt template with runtime variables.",
        requestNote: "{ templateId: string, variables: Record<string, string> }",
        responseNote: "{ output: string, tokens: { prompt, completion }, latencyMs: number }",
      },
      {
        method: "GET",
        path: "/api/v1/usage",
        purpose: "Retrieve daily token consumption and run status counts.",
        requestNote: "Query params: workspaceId, range",
        responseNote: "Aggregated usage summary array.",
      },
    ],
  },
  implementationDetails: {
    summary: "Built around strict server-side secret isolation, typed request schemas, and clean editorial UI hierarchy.",
    highlights: [
      "Zero LLM provider keys exposed to browser bundles.",
      "Explicit rate limiting and payload size caps on execution endpoints.",
    ],
    securityAndTesting: [
      "Role checks before mutating workspace templates or viewing billing logs.",
      "Automated validation for malformed template variables.",
    ],
  },
  screenshots: [],
  challengesFaced: [
    "Preventing unbounded token spend from repeated client retries.",
  ],
  solutionsImplemented: [
    "Added per-workspace sliding-window rate limits and deterministic max-token caps.",
  ],
  keyLearnings: [
    "Operational AI apps depend as much on quota guards and telemetry as on prompt wording.",
  ],
  futureScope: [
    "Add side-by-side prompt evaluation runs against golden test cases.",
  ],
};
