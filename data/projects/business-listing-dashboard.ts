import type { ProjectCaseStudy } from "./types";

export const businessListingDashboardProject: ProjectCaseStudy = {
  slug: "business-listing-dashboard",
  title: "Business Listing Dashboard",
  shortDescription:
    "Full-stack business directory and management dashboard featuring role-based CRUD workflows, structured search filtering, and database-backed listing analytics.",
  category: "Full Stack Development",
  secondaryCategories: ["Software Engineering"],
  discipline: "Software Engineering",
  status: "In Progress",
  featured: true,
  thumbnail: "/projects/business-listing-dashboard.svg",
  techStack: [
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "MongoDB",
    "REST API",
  ],
  githubUrl: "https://github.com/agenticanalyst",
  liveDemoUrl: null,
  overview:
    "A full-stack web application enabling business owners and administrators to create, verify, search, categorize, and manage local or regional business listings from an operational dashboard.",
  problemStatement:
    "Local business directories often suffer from stale contact data, unstructured categories, slow client-side filtering, and weak administrative moderation workflows.",
  motivation:
    "Building a listing management dashboard exercises core software engineering fundamentals: relational/document data modeling, paginated APIs, authentication, and clean CRUD UX.",
  objectives: [
    "Design a clean, responsive listing management interface with search, category, and status filters.",
    "Implement authenticated REST API endpoints for creating, updating, archiving, and verifying business entries.",
    "Enforce server-side input validation, authorization checks, and indexed database queries.",
  ],
  proposedSolution:
    "Separate a React/Next.js dashboard frontend from an Express/Node.js REST API backed by indexed PostgreSQL or MongoDB collections and token-based session protection.",
  keyFeatures: [
    "Multi-criteria listing search (category, city, verification status)",
    "Create, edit, and moderation workflows with form validation",
    "Operational summary counters (active, pending review, archived)",
    "Role-separated access for listing owners and directory moderators",
  ],
  systemArchitecture:
    "Three-tier web architecture separating the React UI layer, Express/Node REST controller and validation middleware, and persistent database storage.",
  architectureDiagram: [
    {
      layer: "Frontend Client",
      components: ["Dashboard UI", "Filterable Directory Table", "Listing Form"],
      description: "Responsive React/Next.js views managing state, validation feedback, and pagination.",
    },
    {
      layer: "API & Auth Middleware",
      components: ["Express Router", "Auth Guard", "Schema Validator"],
      description: "Validates payloads, checks user ownership/roles, and handles structured errors.",
    },
    {
      layer: "Persistence Layer",
      components: ["Businesses Table", "Categories", "Users & Roles"],
      description: "Indexed relational/document storage supporting fast filtered queries.",
    },
  ],
  dataFlowApplicable: true,
  dataFlowDiagram: [
    {
      step: "1. Dashboard Request",
      input: "Search query, category filter, pagination params",
      process: "Authenticated GET /api/listings",
      output: "Paginated listing records + counts",
    },
    {
      step: "2. Listing Mutation",
      input: "Validated business form payload",
      process: "POST/PATCH with auth check + DB write",
      output: "Updated record confirmation",
    },
  ],
  datasetInfo: {
    statusNote: "Application manages user-submitted and seeded directory records rather than an ML training dataset.",
    source: "Structured directory schema (seeded test businesses)",
    scope: "Business profile metadata, categories, location, hours, and verification flags",
  },
  dataCollection: "Structured form submissions validated on both client and server prior to persistence.",
  dataCleaning: "Normalizes phone formats, trims whitespace, validates URLs, and prevents duplicate slug collisions.",
  dataPreprocessing: "Generates URL-safe unique slugs and indexed lowercase search fields.",
  featureEngineering: "Not applicable — transactional software application.",
  modelDevelopment: "Not applicable.",
  modelSelection: "Not applicable.",
  modelEvaluation: "API endpoint behavior verified via integration requests and edge-case validation checks.",
  resultsAndMetrics: {
    verified: false,
    summary: "Deployment benchmarks and screenshots will be linked once the final repository release is tagged.",
    items: [
      { label: "Status", value: "In Progress", note: "Awaiting final UI screenshots & deployment link" },
    ],
  },
  databaseSchema: {
    applicable: true,
    summary: "Core relational schema linking users, categories, and business listings.",
    tables: [
      {
        tableName: "users",
        columns: ["id (PK)", "name", "email (UNIQUE)", "password_hash", "role", "created_at"],
        purpose: "Stores authenticated owners and moderators.",
      },
      {
        tableName: "businesses",
        columns: ["id (PK)", "owner_id (FK)", "name", "slug (UNIQUE)", "category", "city", "status", "updated_at"],
        purpose: "Stores directory entries with moderation status.",
      },
    ],
  },
  apiDocumentation: {
    applicable: true,
    summary: "RESTful endpoints planned/implemented for directory operations.",
    endpoints: [
      {
        method: "GET",
        path: "/api/businesses",
        purpose: "Retrieve paginated and filtered business listings.",
        requestNote: "Query params: q, category, city, status, page, limit",
        responseNote: "Returns { items, total, page, totalPages }",
      },
      {
        method: "POST",
        path: "/api/businesses",
        purpose: "Create a new business listing (authenticated).",
        requestNote: "JSON payload with business metadata.",
        responseNote: "201 Created with created listing resource.",
      },
      {
        method: "PATCH",
        path: "/api/businesses/:id",
        purpose: "Update listing details or moderation status.",
        requestNote: "Partial fields validated against schema.",
        responseNote: "200 OK with updated listing.",
      },
    ],
  },
  implementationDetails: {
    summary:
      "Built with clean separation between route handlers, business validation services, and database queries.",
    highlights: [
      "Server-side pagination and indexed filtering avoid sending large arrays to the browser.",
      "Reusable form and table components with loading, empty, and error states.",
    ],
    securityAndTesting: [
      "Password hashing, HTTP-only session tokens / JWT verification, and role-based route guards.",
      "Strict input sanitization to prevent injection and malformed payloads.",
    ],
  },
  screenshots: [],
  challengesFaced: [
    "Keeping filter state synchronized with URL parameters and pagination resets.",
    "Preventing unauthorized edits across multi-owner business records.",
  ],
  solutionsImplemented: [
    "Reset page index to 1 whenever filter parameters change.",
    "Enforced ownership verification middleware on every PATCH/DELETE route.",
  ],
  keyLearnings: [
    "Designing clean REST contracts and database indexes early simplifies frontend state management.",
  ],
  futureScope: [
    "Add map coordinates & geospatial radius filtering.",
    "Integrate audit logs for moderation actions.",
  ],
};
