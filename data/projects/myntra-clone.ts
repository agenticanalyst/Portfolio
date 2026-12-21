import type { ProjectCaseStudy } from "./types";

export const myntraCloneProject: ProjectCaseStudy = {
  slug: "myntra-clone",
  title: "Myntra Clone",
  shortDescription:
    "Responsive fashion retail frontend & application engineering study replicating multi-level catalog navigation, facet filtering, wishlist, and bag workflows.",
  category: "Full Stack Development",
  secondaryCategories: ["Software Engineering"],
  discipline: "Software Engineering",
  status: "In Progress",
  featured: false,
  thumbnail: "/projects/myntra-clone.svg",
  techStack: ["React.js", "JavaScript", "HTML/CSS", "Tailwind CSS", "Node.js"],
  githubUrl: "https://github.com/agenticanalyst",
  liveDemoUrl: null,
  overview:
    "A UI engineering and state-management study inspired by large-scale fashion e-commerce platforms, focusing on faceted filtering, responsive product grids, and shopping bag interactions.",
  problemStatement:
    "Fashion storefronts handle dense product attributes—brands, sizes, price bands, discounts, and multi-category navigation—that easily degrade into slow or cluttered mobile UIs.",
  motivation:
    "Recreating an intricate retail storefront sharpens component composition, multi-filter state management, and responsive grid discipline.",
  objectives: [
    "Build reusable product card, mega-menu navigation, and facet-filter components.",
    "Manage synchronized wishlist and shopping bag state with subtotal and discount breakdown.",
    "Ensure clean mobile-to-desktop responsiveness across catalog grids.",
  ],
  proposedSolution:
    "Structure modular React components backed by clean client/API state hooks for multi-facet filtering and bag management.",
  keyFeatures: [
    "Multi-facet sidebar filters (category, brand, price range, discount)",
    "Responsive product grid with quick-view and size selection",
    "Wishlist toggle and persistent bag calculation (MRP, discount, final payable)",
  ],
  systemArchitecture:
    "Component-driven React frontend with centralized catalog/bag state management and planned REST backend persistence.",
  architectureDiagram: [
    {
      layer: "Navigation & Discovery",
      components: ["Header Mega-Menu", "Search Bar", "Breadcrumb"],
      description: "Handles category routing and responsive mobile filter drawers.",
    },
    {
      layer: "Catalog & State Engine",
      components: ["Filter Reducer", "Product Grid", "Wishlist Store"],
      description: "Applies composable filter predicates cleanly without redundant re-renders.",
    },
    {
      layer: "Bag & Checkout UI",
      components: ["Bag Items", "Price Breakdown", "Size Selector"],
      description: "Computes item-level discounts and quantity updates reliably.",
    },
  ],
  dataFlowApplicable: true,
  dataFlowDiagram: [
    {
      step: "1. Facet Selection",
      input: "Active brand, price, and category filters",
      process: "Pure filter + sort pipeline over product catalog",
      output: "Filtered product grid + active filter chips",
    },
    {
      step: "2. Bag Update",
      input: "Selected product + size + quantity",
      process: "Update bag state and recalculate MRP/savings",
      output: "Synchronized bag badge and summary panel",
    },
  ],
  datasetInfo: {
    statusNote: "Uses structured mock fashion catalog JSON; not an ML dataset.",
    source: "Curated local catalog JSON / API seed",
    scope: "Apparel items, brands, sizes, pricing, and discount metadata",
  },
  dataCollection: "Structured product catalog records organized by department and category.",
  dataCleaning: "Normalizes size arrays and pricing integers (in paise/rupees) to avoid floating-point drift.",
  dataPreprocessing: "Pre-indexes filter facets from catalog metadata.",
  featureEngineering: "Not applicable.",
  modelDevelopment: "Not applicable.",
  modelSelection: "Not applicable.",
  modelEvaluation: "Verified responsive breakpoints and filter combinations across mobile, tablet, and desktop viewports.",
  resultsAndMetrics: {
    verified: false,
    summary: "Screenshots and deployment links will be added upon completion of the responsive QA pass.",
    items: [
      { label: "Status", value: "In Progress", note: "Pending finalized screenshots & hosted demo" },
    ],
  },
  databaseSchema: {
    applicable: false,
    summary: "Currently driven by structured catalog modules with optional backend persistence planned.",
    tables: [],
  },
  apiDocumentation: {
    applicable: false,
    summary: "Frontend-first state architecture with optional Express catalog/bag routes planned.",
    endpoints: [],
  },
  implementationDetails: {
    summary: "Emphasizes reusable React components, pure filter functions, and responsive CSS grids.",
    highlights: [
      "Composable filter logic supports combining brand, price, and category filters seamlessly.",
      "Integer-based price math prevents rounding glitches in bag totals.",
    ],
  },
  screenshots: [],
  challengesFaced: [
    "Keeping mobile filter drawers ergonomic when multiple facets are active simultaneously.",
  ],
  solutionsImplemented: [
    "Added dismissible active-filter chips and a dedicated mobile filter drawer.",
  ],
  keyLearnings: [
    "Pure, derived selector functions keep complex multi-filter UIs predictable and easy to test.",
  ],
  futureScope: [
    "Connect to a persistent Node/MongoDB backend with user authentication.",
  ],
};
