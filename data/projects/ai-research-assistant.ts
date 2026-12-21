import type { ProjectCaseStudy } from "./types";

export const aiResearchAssistantProject: ProjectCaseStudy = {
  slug: "ai-research-assistant",
  title: "AI Research Assistant",
  shortDescription:
    "Grounded Retrieval-Augmented Generation (RAG) and agentic research workflow for indexing technical papers, retrieving cited evidence, and executing structured tool calls.",
  category: "RAG Applications",
  secondaryCategories: ["Generative AI", "Agentic AI", "Artificial Intelligence"],
  discipline: "AI",
  status: "Planned",
  featured: true,
  thumbnail: "/projects/ai-research-assistant.svg",
  techStack: [
    "Python",
    "FastAPI",
    "LangChain",
    "LangGraph",
    "OpenAI APIs",
    "Ollama",
    "ChromaDB",
    "FAISS",
  ],
  githubUrl: "https://github.com/agenticanalyst",
  liveDemoUrl: null,
  overview:
    "AI Research Assistant is a structured Generative AI engineering project focused on grounded document Q&A, citation-preserving retrieval pipelines, and deterministic tool-calling agent workflows.",
  problemStatement:
    "Standalone LLM calls frequently hallucinate technical citations and lack verifiable grounding or reliable multi-step execution against private PDFs and research corpora.",
  motivation:
    "Moving beyond basic prompt wrappers into evaluated retrieval pipelines, vector indexing, structured tool calling, and guardrailed agent graphs.",
  objectives: [
    "Implement clean document ingestion, semantic text chunking, and vector indexing in ChromaDB / FAISS.",
    "Build grounded RAG retrieval with source citations and explicit 'insufficient context' fallbacks.",
    "Design LangGraph / function-calling agent workflows with bounded tool execution and trace logging.",
    "Evaluate retrieval Recall@k and answer faithfulness systematically before release.",
  ],
  proposedSolution:
    "Develop modular Python/FastAPI AI services combining hybrid/vector retrieval, structured prompt templates, and deterministic tool-calling state machines.",
  keyFeatures: [
    "Document parsing, metadata-aware chunking, and embedding pipeline",
    "Vector similarity retrieval with ChromaDB / FAISS and inline citation tracking",
    "Tool-calling & function-calling workflows with strict JSON schema validation",
    "Support for both hosted APIs (OpenAI) and local inference (Ollama)",
  ],
  systemArchitecture:
    "Modular AI architecture separating offline document indexing, online retrieval + prompt synthesis, and bounded agent tool execution behind a FastAPI layer.",
  architectureDiagram: [
    {
      layer: "Document Ingestion & Indexing",
      components: ["PDF/Markdown Loader", "Text Chunker", "Embedding Model", "ChromaDB / FAISS"],
      description: "Splits documents with overlap and section metadata, storing dense embeddings.",
    },
    {
      layer: "Retrieval & Grounding Layer",
      components: ["Query Rewriter", "Top-K Vector Search", "Context Reranker"],
      description: "Retrieves relevant chunks and enforces citation attribution.",
    },
    {
      layer: "Agentic Orchestration",
      components: ["LLM Router", "Tool Calling / LangGraph", "Output Guardrails"],
      description: "Executes bounded tool calls and verifies structured outputs.",
    },
    {
      layer: "API & Client Surface",
      components: ["FastAPI Streaming", "Citation UI", "Evaluation Harness"],
      description: "Streams grounded answers with expandable source snippets.",
    },
  ],
  dataFlowApplicable: true,
  dataFlowDiagram: [
    {
      step: "1. Offline Indexing",
      input: "Research documents (PDF, Markdown, Notes)",
      process: "Chunking -> Embedding generation -> Vector store upsert",
      output: "Indexed vector collection with source metadata",
    },
    {
      step: "2. Retrieval & Synthesis",
      input: "Research question",
      process: "Embed query -> Retrieve top-k chunks -> Grounded LLM prompt",
      output: "Cited response or explicit fallback if context is missing",
    },
    {
      step: "3. Agent Tool Execution",
      input: "Multi-step synthesis or comparison request",
      process: "Schema-validated tool call -> Tool result -> Final synthesis",
      output: "Traceable multi-step research brief",
    },
  ],
  datasetInfo: {
    statusNote: "Planned evaluation set — curated technical papers and synthetic Q&A pairs for retrieval benchmarking.",
    source: "Custom research evaluation corpus (planned)",
    scope: "Technical documentation chunks, ground-truth Q&A pairs, and tool-use test cases",
  },
  dataCollection: "Curates clean text/Markdown/PDF sources with section metadata to preserve citation traceability.",
  dataCleaning: "Strips boilerplate headers/footers, normalizes whitespace, and deduplicates overlapping passages.",
  dataPreprocessing: "Applies recursive character/semantic chunking with configurable chunk size and overlap.",
  featureEngineering: "Enriches chunks with document title, section path, and page metadata for hybrid filtering.",
  modelDevelopment: "Combines embedding models with hosted or local (Ollama) instruction-tuned LLMs.",
  modelSelection: "Will benchmark chunk sizes, top-k values, and prompt grounding strategies against retrieval hit-rate.",
  modelEvaluation: "Planned evaluation on retrieval Recall@k, groundedness/faithfulness, and end-to-end latency.",
  resultsAndMetrics: {
    verified: false,
    summary: "Active Planned R&D build; evaluation metrics will be published upon benchmark completion.",
    items: [
      { label: "Track Status", value: "Planned", note: "Architecture & evaluation criteria defined" },
      { label: "Planned Metrics", value: "Recall@k & Faithfulness", note: "No unverified numbers claimed" },
    ],
  },
  databaseSchema: {
    applicable: true,
    summary: "Vector collection paired with lightweight metadata & trace logging.",
    tables: [
      {
        tableName: "document_chunks (Vector Store)",
        columns: ["chunk_id", "embedding_vector", "text_content", "source_doc", "page_or_section"],
        purpose: "Enables semantic similarity lookup with citation metadata.",
      },
      {
        tableName: "agent_runs",
        columns: ["run_id", "query", "retrieved_chunk_ids", "tool_calls_json", "latency_ms"],
        purpose: "Supports debugging and retrieval evaluation.",
      },
    ],
  },
  apiDocumentation: {
    applicable: true,
    summary: "Planned FastAPI endpoints for RAG query & document ingestion.",
    endpoints: [
      {
        method: "POST",
        path: "/api/v1/rag/query",
        purpose: "Retrieve grounded chunks and synthesize a cited response.",
        requestNote: "{ query: string, topK?: number }",
        responseNote: "{ answer: string, citations: [{ source, snippet, score }] }",
      },
    ],
  },
  implementationDetails: {
    summary: "Designed around modularity, explicit prompt grounding, and measurable retrieval evaluation.",
    highlights: [
      "Separates retrieval quality checks from LLM generation quality.",
      "Supports swapping OpenAI APIs and local Ollama models via unified provider interfaces.",
    ],
    securityAndTesting: [
      "Prompt-injection awareness by isolating retrieved untrusted text from system instructions.",
      "API keys isolated strictly in server environment variables.",
    ],
  },
  screenshots: [],
  challengesFaced: [
    "Chunking boundaries splitting tables or multi-paragraph technical explanations.",
    "Preventing hallucinated claims when retrieved context is sparse.",
  ],
  solutionsImplemented: [
    "Designed metadata-preserving chunking and explicit 'not found in context' prompt constraints.",
  ],
  keyLearnings: [
    "RAG quality is primarily a data engineering and retrieval problem before it is a prompt problem.",
  ],
  futureScope: [
    "Add cross-encoder reranking and interactive citation inspection UI.",
  ],
};
