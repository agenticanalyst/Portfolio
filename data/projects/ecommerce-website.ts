import type { ProjectCaseStudy } from "./types";

export const ecommerceWebsiteProject: ProjectCaseStudy = {
  slug: "ecommerce-website",
  title: "E-commerce Website",
  shortDescription:
    "Full-stack online storefront and order workflow featuring product catalog browsing, cart state management, checkout validation, and backend APIs.",
  category: "Full Stack Development",
  secondaryCategories: ["Software Engineering"],
  discipline: "Software Engineering",
  status: "In Progress",
  featured: false,
  thumbnail: "/projects/ecommerce-website.svg",
  techStack: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "JavaScript"],
  githubUrl: "https://github.com/agenticanalyst",
  liveDemoUrl: null,
  overview:
    "A modular full-stack e-commerce web application supporting product discovery, category filtering, persistent shopping cart management, and structured order creation.",
  problemStatement:
    "Small retail storefronts need fast product browsing and reliable cart-to-order state consistency without fragile client-only price calculations.",
  motivation:
    "E-commerce systems test real-world engineering skills: relational/document modeling, idempotent order creation, inventory checks, and responsive checkout flows.",
  objectives: [
    "Build a responsive storefront with category filtering, search, and product detail views.",
    "Implement reliable cart management synced with server-verified pricing and stock checks.",
    "Design clean order history and authentication flows.",
  ],
  proposedSolution:
    "Pair a React/Next.js storefront UI with a Node/Express REST API that validates cart items against authoritative database prices during checkout.",
  keyFeatures: [
    "Catalog search, category filters, and sort controls",
    "Product detail view with variant/quantity selection",
    "Persistent shopping cart and server-verified order totals",
    "User registration, login, and order tracking view",
  ],
  systemArchitecture:
    "Decoupled client storefront communicating over JSON REST endpoints with Express controllers, authentication middleware, and MongoDB/SQL persistence.",
  architectureDiagram: [
    {
      layer: "Storefront UI",
      components: ["Catalog Grid", "Product Detail", "Cart Drawer", "Checkout"],
      description: "Responsive frontend with optimistic UI updates and validation feedback.",
    },
    {
      layer: "Application API",
      components: ["Auth Service", "Catalog Routes", "Order Controller"],
      description: "Recomputes order totals server-side and verifies stock before confirming orders.",
    },
    {
      layer: "Database",
      components: ["Products", "Users", "Orders"],
      description: "Stores catalog items, hashed user credentials, and immutable order snapshots.",
    },
  ],
  dataFlowApplicable: true,
  dataFlowDiagram: [
    {
      step: "1. Browse & Cart",
      input: "Product ID & quantity",
      process: "Add to cart state + sync item details",
      output: "Updated cart summary",
    },
    {
      step: "2. Server Checkout",
      input: "Cart line items + shipping address",
      process: "Fetch authoritative product prices, validate stock, persist order",
      output: "Confirmed order ID & receipt",
    },
  ],
  datasetInfo: {
    statusNote: "Uses structured product catalog seed data; not an analytical ML dataset.",
    source: "Application product & order schema",
    scope: "Products, categories, inventory counts, users, and order line items",
  },
  dataCollection: "Catalog items managed via seed/admin workflows; orders captured via validated checkout forms.",
  dataCleaning: "Enforces positive integer quantities and sanitized shipping inputs.",
  dataPreprocessing: "Normalizes SKU/category slugs for clean URL routing.",
  featureEngineering: "Not applicable.",
  modelDevelopment: "Not applicable.",
  modelSelection: "Not applicable.",
  modelEvaluation: "Tested across cart edge cases (out-of-stock quantities, invalid payloads, empty checkouts).",
  resultsAndMetrics: {
    verified: false,
    summary: "Screenshots and live deployment links will be attached once finalized.",
    items: [
      { label: "Status", value: "In Progress", note: "Core catalog & order architecture documented" },
    ],
  },
  databaseSchema: {
    applicable: true,
    summary: "Document/relational structure capturing immutable price snapshots inside orders.",
    tables: [
      {
        tableName: "products",
        columns: ["id", "title", "slug", "category", "price_cents", "stock_qty"],
        purpose: "Authoritative product catalog and inventory.",
      },
      {
        tableName: "orders",
        columns: ["id", "user_id", "items_snapshot", "total_cents", "status", "created_at"],
        purpose: "Preserves historical order prices independent of future catalog edits.",
      },
    ],
  },
  apiDocumentation: {
    applicable: true,
    summary: "Core storefront & order REST API design.",
    endpoints: [
      {
        method: "GET",
        path: "/api/products",
        purpose: "List and filter catalog products.",
        requestNote: "Query params: category, search, sort",
        responseNote: "Array of product summaries.",
      },
      {
        method: "POST",
        path: "/api/orders",
        purpose: "Validate cart items and create an order.",
        requestNote: "{ items: [{ productId, qty }], shippingAddress }",
        responseNote: "201 Created with server-computed total and order ID.",
      },
    ],
  },
  implementationDetails: {
    summary: "Implements server-authoritative pricing and clean state management for cart and checkout.",
    highlights: [
      "Server recomputes line totals rather than trusting client-submitted prices.",
      "Order documents snapshot item title and unit price at purchase time.",
    ],
    securityAndTesting: [
      "Protected order routes require authenticated user context.",
      "Input schema validation prevents negative quantities or malformed payloads.",
    ],
  },
  screenshots: [],
  challengesFaced: [
    "Handling price/stock changes between adding an item to cart and submitting checkout.",
  ],
  solutionsImplemented: [
    "Validated live catalog prices and inventory server-side during order creation.",
  ],
  keyLearnings: [
    "Never trust client-side price totals; always snapshot order line items at checkout.",
  ],
  futureScope: [
    "Integrate Stripe/Razorpay test webhook verification.",
    "Add admin inventory management dashboard.",
  ],
};
