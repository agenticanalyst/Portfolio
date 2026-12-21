export type ProficiencyLevel = "Proficient" | "Intermediate" | "Currently Learning";

export interface SkillItem {
  name: string;
  level: ProficiencyLevel;
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  track: "AI & Data Science" | "Software Engineering" | "Core & Tooling";
  skills: SkillItem[];
}

export const proficiencyDescriptions: Record<ProficiencyLevel, string> = {
  Proficient: "Applied comfortably across projects and daily workflows.",
  Intermediate: "Solid working knowledge; actively deepening through builds.",
  "Currently Learning": "Studying core concepts and prototyping guided implementations.",
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    code: "A",
    title: "Programming",
    track: "Core & Tooling",
    skills: [
      { name: "Python", level: "Proficient" },
      { name: "C++", level: "Intermediate" },
      { name: "JavaScript", level: "Intermediate" },
      { name: "SQL", level: "Proficient" },
      { name: "Java", level: "Currently Learning" },
    ],
  },
  {
    id: "data-science",
    code: "B",
    title: "Data Science",
    track: "AI & Data Science",
    skills: [
      { name: "NumPy", level: "Proficient" },
      { name: "Pandas", level: "Proficient" },
      { name: "Matplotlib", level: "Intermediate" },
      { name: "Seaborn", level: "Intermediate" },
      { name: "Exploratory Data Analysis", level: "Proficient" },
      { name: "Data Cleaning", level: "Proficient" },
      { name: "Feature Engineering", level: "Intermediate" },
      { name: "Statistics", level: "Intermediate" },
      { name: "Probability", level: "Intermediate" },
    ],
  },
  {
    id: "machine-learning",
    code: "C",
    title: "Machine Learning",
    track: "AI & Data Science",
    skills: [
      { name: "Scikit-learn", level: "Intermediate" },
      { name: "Regression", level: "Intermediate" },
      { name: "Classification", level: "Intermediate" },
      { name: "Clustering", level: "Intermediate" },
      { name: "Random Forest", level: "Intermediate" },
      { name: "Decision Trees", level: "Intermediate" },
      { name: "Model Evaluation", level: "Intermediate" },
      { name: "Predictive Analytics", level: "Intermediate" },
    ],
  },
  {
    id: "deep-learning",
    code: "D",
    title: "Deep Learning",
    track: "AI & Data Science",
    skills: [
      { name: "Artificial Neural Networks", level: "Currently Learning" },
      { name: "CNN", level: "Currently Learning" },
      { name: "RNN", level: "Currently Learning" },
      { name: "LSTM", level: "Currently Learning" },
      { name: "Transformers", level: "Currently Learning" },
    ],
  },
  {
    id: "generative-ai",
    code: "E",
    title: "Generative AI",
    track: "AI & Data Science",
    skills: [
      { name: "Large Language Models", level: "Intermediate" },
      { name: "Prompt Engineering", level: "Intermediate" },
      { name: "Hugging Face", level: "Currently Learning" },
      { name: "OpenAI APIs", level: "Intermediate" },
      { name: "Ollama", level: "Currently Learning" },
    ],
  },
  {
    id: "rag",
    code: "F",
    title: "RAG",
    track: "AI & Data Science",
    skills: [
      { name: "Retrieval-Augmented Generation", level: "Intermediate" },
      { name: "Text Chunking", level: "Intermediate" },
      { name: "Embeddings", level: "Intermediate" },
      { name: "Semantic Search", level: "Intermediate" },
      { name: "Vector Databases", level: "Intermediate" },
      { name: "Document Retrieval", level: "Intermediate" },
      { name: "RAG Pipelines", level: "Currently Learning" },
    ],
  },
  {
    id: "agentic-ai",
    code: "G",
    title: "Agentic AI",
    track: "AI & Data Science",
    skills: [
      { name: "AI Agents", level: "Currently Learning" },
      { name: "Agentic Workflows", level: "Currently Learning" },
      { name: "Tool Calling", level: "Intermediate" },
      { name: "Function Calling", level: "Intermediate" },
      { name: "Multi-Agent Systems", level: "Currently Learning" },
      { name: "LangGraph", level: "Currently Learning" },
    ],
  },
  {
    id: "frameworks",
    code: "H",
    title: "Frameworks",
    track: "Software Engineering",
    skills: [
      { name: "LangChain", level: "Currently Learning" },
      { name: "LlamaIndex", level: "Currently Learning" },
      { name: "FastAPI", level: "Intermediate" },
      { name: "Flask", level: "Intermediate" },
      { name: "Django", level: "Currently Learning" },
      { name: "React.js", level: "Intermediate" },
      { name: "Next.js", level: "Intermediate" },
      { name: "Node.js", level: "Intermediate" },
      { name: "Express.js", level: "Intermediate" },
    ],
  },
  {
    id: "data-engineering",
    code: "I",
    title: "Data Engineering",
    track: "AI & Data Science",
    skills: [
      { name: "Apache Spark", level: "Currently Learning" },
      { name: "PySpark", level: "Currently Learning" },
      { name: "ETL", level: "Intermediate" },
      { name: "Data Pipelines", level: "Intermediate" },
      { name: "Data Processing", level: "Proficient" },
    ],
  },
  {
    id: "databases",
    code: "J",
    title: "Databases",
    track: "Software Engineering",
    skills: [
      { name: "MySQL", level: "Proficient" },
      { name: "PostgreSQL", level: "Intermediate" },
      { name: "MongoDB", level: "Intermediate" },
      { name: "SQLite", level: "Proficient" },
      { name: "ChromaDB", level: "Intermediate" },
      { name: "FAISS", level: "Currently Learning" },
    ],
  },
  {
    id: "visualization",
    code: "K",
    title: "Visualization",
    track: "AI & Data Science",
    skills: [
      { name: "Tableau", level: "Intermediate" },
      { name: "Power BI", level: "Intermediate" },
      { name: "Excel", level: "Proficient" },
    ],
  },
  {
    id: "developer-tools",
    code: "L",
    title: "Developer Tools",
    track: "Core & Tooling",
    skills: [
      { name: "Git", level: "Proficient" },
      { name: "GitHub", level: "Proficient" },
      { name: "VS Code", level: "Proficient" },
      { name: "Jupyter Notebook", level: "Proficient" },
      { name: "Docker", level: "Currently Learning" },
      { name: "AWS", level: "Currently Learning" },
      { name: "Vercel", level: "Intermediate" },
      { name: "Netlify", level: "Intermediate" },
    ],
  },
];
