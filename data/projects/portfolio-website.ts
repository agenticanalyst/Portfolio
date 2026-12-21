import type { ProjectCaseStudy } from "./types";

export const portfolioWebsiteProject: ProjectCaseStudy = {
  slug: "portfolio-website",
  title: "Portfolio Website",
  shortDescription:
    "Editorial full-stack engineering portfolio built with Next.js App Router, dynamic project case studies, live GitHub integration, and validated inquiry delivery.",
  category: "Full Stack Development",
  secondaryCategories: ["Software Engineering"],
  discipline: "Software Engineering",
  status: "Completed",
  featured: true,
  thumbnail: "/projects/portfolio-website.svg",
  techStack: [
    "Next.js",
    "React.js",
    "TypeScript",
    "Tailwind CSS",
    "App Router API",
    "SEO Metadata",
  ],
  githubUrl: "https://github.com/agenticanalyst",
  liveDemoUrl: "/",
  overview:
    "A multi-route engineering portfolio and technical case-study platform designed to communicate dual competence in Software Engineering / Full Stack Development and Artificial Intelligence / Data Science.",
  problemStatement:
    "Generic single-page templates compress complex engineering and data science work into superficial cards without exposing architecture decisions, data methodology, API contracts, or honest project maturity.",
  motivation:
    "Recruiters and engineering leads evaluating dual-track candidates need clear evidence of system design, code modularity, technical communication, and disciplined documentation.",
  objectives: [
    "Establish a restrained, light-mode editorial design system using Geist typography and structured whitespace.",
    "Support dynamic, statically prerendered case-study pages under /projects/[slug] driven by separate TypeScript data modules.",
    "Integrate server-side API routes for contact form delivery and live GitHub/LeetCode profile retrieval without leaking secrets to the client.",
    "Implement complete technical SEO including metadata, Open Graph tags, sitemap.xml, robots.txt, and JSON-LD structured data.",
  ],
  proposedSolution:
    "Built a Next.js App Router application utilizing Cache Components, modular data configuration files under data/, responsive client/server component boundaries, and dedicated Route Handlers under app/api/.",
  keyFeatures: [
    "Sticky responsive navigation with mobile drawer and direct section navigation",
    "Filterable Technical Skills matrix organized across 12 domains and 3 proficiency levels",
    "Filterable Projects showcase with Completed, In Progress, and Planned status badges",
    "29-section structured engineering case-study pages for every project",
    "Server-side Contact Inquiry API with validation, honeypot spam protection, and rate limiting",
    "Live GitHub API integration with graceful fallback to configured metadata",
  ],
  systemArchitecture:
    "The application separates static/prerendered UI shells (Next.js App Router Server Components) from interactive client views (filtering, mobile drawer, contact form) and server-only Route Handlers (/api/contact, /api/coding-profiles, /api/resume-status).",
  architectureDiagram: [
    {
      layer: "Presentation & UI Layer",
      components: ["App Router Pages", "Modular Section Components", "CaseStudyView"],
      description: "Responsive light-theme editorial layout styled with Tailwind CSS and Geist fonts.",
    },
    {
      layer: "Domain Data Layer",
      components: ["data/personal.ts", "data/skills.ts", "data/projects/*.ts"],
      description: "Strongly typed TypeScript configuration files enabling decoupled content updates.",
    },
    {
      layer: "Server API Layer",
      components: ["/api/contact", "/api/coding-profiles", "/api/resume-status"],
      description: "Server-side validation, spam filtering, Resend email dispatch, and external profile proxies.",
    },
    {
      layer: "External Integrations",
      components: ["GitHub REST API", "LeetCode GraphQL", "Resend Email API"],
      description: "Authenticated or public external endpoints accessed strictly from server routes.",
    },
  ],
  dataFlowApplicable: true,
  dataFlowDiagram: [
    {
      step: "1. Client Inquiry Submission",
      input: "Full name, email, phone, category, subject, message, honeypot",
      process: "Client-side validation + POST /api/contact",
      output: "JSON payload to Next.js Route Handler",
    },
    {
      step: "2. Server Guard & Validation",
      input: "Incoming HTTP POST request",
      process: "Honeypot check, per-IP rate limit, field & email format validation",
      output: "Sanitized inquiry object or 4xx error response",
    },
    {
      step: "3. Email Dispatch",
      input: "Sanitized inquiry + server environment variables",
      process: "HTTPS POST to Resend API using server-only RESEND_API_KEY",
      output: "200 confirmation or explicit configuration notice",
    },
  ],
  datasetInfo: {
    statusNote: "Not applicable — this is a software engineering web application rather than a statistical dataset project.",
    source: "Structured TypeScript data modules and GitHub REST API",
    scope: "Portfolio domain entities (projects, skills, education, experience, achievements)",
  },
  dataCollection:
    "Static portfolio content is authored in typed TypeScript modules; live developer statistics are retrieved on demand from GitHub public endpoints.",
  dataCleaning:
    "Contact form inputs undergo whitespace trimming, length constraints, and HTML character escaping before email rendering.",
  dataPreprocessing:
    "Project entries are indexed by slug for O(1) route resolution and pre-generated at build time via generateStaticParams.",
  featureEngineering:
    "Not applicable (no ML feature matrix); skill proficiency tiers and project category filters serve as structured taxonomy attributes.",
  modelDevelopment: "Not applicable — deterministic web application without trained ML models.",
  modelSelection: "Not applicable.",
  modelEvaluation: "Verified through TypeScript static checking, ESLint, production Next.js build, and route-level smoke testing.",
  resultsAndMetrics: {
    verified: true,
    summary: "All routes, static project case studies, API endpoints, and SEO metadata verified locally in Next.js 16.",
    items: [
      { label: "Build Status", value: "Verified", note: "Compiled with Next.js Turbopack and TypeScript strict mode" },
      { label: "Dynamic Project Routes", value: "10 Case Studies", note: "Prerendered via generateStaticParams" },
      { label: "API Endpoints", value: "3 Route Handlers", note: "/api/contact, /api/coding-profiles, /api/resume-status" },
    ],
  },
  databaseSchema: {
    applicable: false,
    summary:
      "Uses version-controlled TypeScript data files instead of a runtime database so portfolio content deploys fast with zero database cold starts.",
    tables: [],
  },
  apiDocumentation: {
    applicable: true,
    summary: "Server-side Next.js Route Handlers operating over JSON.",
    endpoints: [
      {
        method: "POST",
        path: "/api/contact",
        purpose: "Validate and dispatch business/recruiter contact inquiries via Resend.",
        requestNote: "{ name, email, phone, category, subject, message, website (honeypot), elapsedMs }",
        responseNote: "200 OK on delivery, 400/429 on validation/rate limit, 503 if email env vars are unset.",
      },
      {
        method: "GET",
        path: "/api/coding-profiles",
        purpose: "Fetch live GitHub (agenticanalyst) and configured LeetCode statistics.",
        requestNote: "No query parameters required.",
        responseNote: "JSON payload containing GitHub profile, top repositories, language summary, and LeetCode status.",
      },
      {
        method: "GET",
        path: "/api/resume-status",
        purpose: "Check whether /public/resume/Saurabh_Sen_Resume.pdf exists on disk.",
        requestNote: "No parameters.",
        responseNote: "{ available: boolean, path: string }",
      },
    ],
  },
  implementationDetails: {
    summary:
      "Built on Next.js 16 App Router with Cache Components enabled, Tailwind CSS v4, strict TypeScript interfaces, and clean separation between data, components, and API routes.",
    highlights: [
      "Light-theme editorial design tokens (#FAFAF8 background, #252525 ink, #456B91 slate-blue accent, #E8E8E5 borders).",
      "Component-based architecture mirroring requested section boundaries (Navbar, Hero, About, Education, Skills, Projects, ProjectDetails, Experience, Achievements, CodingProfiles, Resume, Contact, Footer).",
      "HTML escaping and header injection prevention in the contact email template.",
    ],
    securityAndTesting: [
      "API keys stored strictly in environment variables (.env.local) and never bundled into client components.",
      "Honeypot input field, minimum interaction delay check, and IP sliding-window rate limiter against automated spam.",
      "Validated via next typegen / tsc, eslint, and next build.",
    ],
  },
  screenshots: [],
  challengesFaced: [
    "Designing a portfolio that presents both AI/Data Science depth and Software Engineering rigor without visual clutter.",
    "Ensuring Next.js 16 Cache Components compatibility across dynamic routes, external API fetches, and build-time prerendering.",
  ],
  solutionsImplemented: [
    "Used an editorial two-column typography layout with structured category filters and dedicated /projects/[slug] documentation routes.",
    "Isolated dynamic external fetches into server Route Handlers with timeouts and safe fallbacks.",
  ],
  keyLearnings: [
    "Next.js 16 Cache Components require explicit async boundaries and careful handling of runtime APIs.",
    "Separating portfolio content into typed modules simplifies maintenance and enforces consistent documentation across projects.",
  ],
  futureScope: [
    "Attach verified screenshots and dataset/model benchmark reports as remaining projects reach completion.",
    "Add MDX or interactive notebook embed support for completed Data Science case studies.",
  ],
};
