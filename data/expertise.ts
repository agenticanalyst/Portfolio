export interface ExpertiseArea {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  tools: string[];
}

export interface ResearchTrack {
  id: "ai-generative-ai" | "llm-rag-agentic-ai" | "software-engineering";
  index: string;
  title: string;
  tagline: string;
  summary: string;
  focusPoints: {
    title: string;
    detail: string;
  }[];
  stack: string[];
}

export const expertiseAreas: ExpertiseArea[] = [
  {
    id: "software-engineering",
    index: "01",
    title: "Software Engineering",
    subtitle: "Modular Systems & Backend Architecture",
    description:
      "Designing clean, maintainable software architectures with explicit API contracts, input validation, relational data modeling, and predictable state management.",
    capabilities: [
      "RESTful API design with FastAPI, Flask, and Node/Express",
      "Relational & document schema modeling (PostgreSQL, MySQL, MongoDB)",
      "Server-side validation, rate limiting, and error handling",
      "Algorithmic problem solving in Python, C++, and TypeScript",
    ],
    tools: ["TypeScript", "Python", "C++", "FastAPI", "PostgreSQL", "Git"],
  },
  {
    id: "data-science",
    index: "02",
    title: "Data Science & Analytics",
    subtitle: "Statistical Analysis & Decision Intelligence",
    description:
      "Auditing messy datasets, running rigorous exploratory data analysis, and translating complex transactional or behavioral signals into clear stakeholder insights.",
    capabilities: [
      "Exploratory data analysis, outlier detection & hypothesis checks",
      "SQL cohort querying, KPI reconciliation & star-schema views",
      "Statistical visualization with Matplotlib, Seaborn, Power BI & Tableau",
      "Cohort, retention, and financial ratio analysis without data leakage",
    ],
    tools: ["Python", "Pandas", "NumPy", "SQL", "Power BI", "Tableau"],
  },
  {
    id: "ai-ml",
    index: "03",
    title: "AI & Machine Learning",
    subtitle: "Predictive Modeling & Grounded LLM Workflows",
    description:
      "Building reproducible Scikit-learn pipelines and modern Retrieval-Augmented Generation (RAG) workflows evaluated on recall, calibration, and faithfulness.",
    capabilities: [
      "Supervised classification & regression with leak-free ColumnTransformers",
      "Imbalanced classification evaluation (ROC-AUC, PR-AUC, F1, threshold tuning)",
      "Text chunking, dense embeddings & semantic search via ChromaDB/FAISS",
      "Grounded prompt engineering and tool-calling workflow prototypes",
    ],
    tools: ["Scikit-learn", "OpenAI APIs", "LangChain", "ChromaDB", "Ollama"],
  },
  {
    id: "full-stack",
    index: "04",
    title: "Full Stack Development",
    subtitle: "End-to-End Web Applications",
    description:
      "Shipping responsive, accessible web applications from database layer to polished user interface using React, Next.js App Router, and modern CSS.",
    capabilities: [
      "Next.js App Router server/client architecture & dynamic case studies",
      "Responsive interfaces across desktop, laptop, tablet, and mobile",
      "Full-stack CRUD workflows, authentication guards & form state",
      "SEO metadata, structured JSON-LD, and production build verification",
    ],
    tools: ["Next.js", "React.js", "Node.js", "Express.js", "Tailwind CSS", "Vercel"],
  },
];

export const researchLearningTracks: ResearchTrack[] = [
  {
    id: "ai-generative-ai",
    index: "Track A",
    title: "AI & Generative AI",
    tagline: "Foundations of Neural Architectures, Prompting & Inference",
    summary:
      "Studying how foundational neural models, transformers, and instruction-tuned Large Language Models behave under real-world constraints—latency, cost, determinism, and domain specificity.",
    focusPoints: [
      {
        title: "Deep Learning & Transformer Fundamentals",
        detail:
          "Exploring artificial neural networks, sequence models (RNN/LSTM), and attention mechanisms to understand model representations beneath high-level APIs.",
      },
      {
        title: "Structured Prompt Engineering",
        detail:
          "Designing deterministic system instructions, schema-constrained JSON outputs, and explicit uncertainty fallbacks rather than ad-hoc prompts.",
      },
      {
        title: "Hosted & Local Model Inference",
        detail:
          "Prototyping across both OpenAI APIs and local inference engines like Ollama and Hugging Face models to balance privacy, cost, and capability.",
      },
    ],
    stack: ["Python", "Transformers", "OpenAI APIs", "Ollama", "Hugging Face", "Prompt Engineering"],
  },
  {
    id: "llm-rag-agentic-ai",
    index: "Track B",
    title: "LLM, RAG & Agentic AI",
    tagline: "Grounded Retrieval Pipelines & Tool-Calling Workflows",
    summary:
      "Moving beyond standalone chat wrappers into Retrieval-Augmented Generation (RAG) and bounded agentic state machines that retrieve verifiable context and invoke external tools safely.",
    focusPoints: [
      {
        title: "Chunking, Embeddings & Vector Search",
        detail:
          "Experimenting with metadata-preserving text chunking, dense embeddings, and vector similarity search in ChromaDB and FAISS.",
      },
      {
        title: "Citation-Grounded Synthesis",
        detail:
          "Enforcing source attribution and 'insufficient context' guards so generated responses remain traceable to retrieved passages.",
      },
      {
        title: "Tool Calling & Agent Orchestration",
        detail:
          "Building multi-step tool-calling and LangGraph workflow prototypes with strict JSON parameter validation and retrieval evaluation.",
      },
    ],
    stack: ["RAG", "ChromaDB", "FAISS", "LangChain", "LangGraph", "Tool Calling"],
  },
  {
    id: "software-engineering",
    index: "Track C",
    title: "Software Engineering",
    tagline: "Production Web Systems, APIs & Data Persistence",
    summary:
      "Treating AI and analytics as components inside reliable software systems—backed by clean service boundaries, typed data contracts, and defensive security checks.",
    focusPoints: [
      {
        title: "Frontend & Full-Stack Architecture",
        detail:
          "Building responsive React and Next.js applications with clear separation between server rendering, client interactivity, and typed data modules.",
      },
      {
        title: "API Design & Input Validation",
        detail:
          "Developing FastAPI and Node/Express routes with schema validation, sliding-window rate limiting, HTML escaping, and clear HTTP status semantics.",
      },
      {
        title: "Database Modeling & Tooling",
        detail:
          "Structuring normalized SQL schemas (PostgreSQL, MySQL, SQLite) and MongoDB collections alongside Git version control and Docker fundamentals.",
      },
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "Node.js", "PostgreSQL", "Docker"],
  },
];
