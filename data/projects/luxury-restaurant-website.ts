import type { ProjectCaseStudy } from "./types";

export const luxuryRestaurantWebsiteProject: ProjectCaseStudy = {
  slug: "luxury-restaurant-website",
  title: "Luxury Restaurant Website",
  shortDescription:
    "Editorial full-stack hospitality & table reservation web application featuring seasonal menu curation, time-slot availability validation, and responsive dining UX.",
  category: "Full Stack Development",
  secondaryCategories: ["Software Engineering"],
  discipline: "Software Engineering",
  status: "In Progress",
  featured: false,
  thumbnail: "/projects/luxury-restaurant-website.svg",
  techStack: [
    "Next.js",
    "React.js",
    "TypeScript",
    "Tailwind CSS",
    "PostgreSQL",
    "REST API",
  ],
  githubUrl: "https://github.com/agenticanalyst",
  liveDemoUrl: null,
  overview:
    "Luxury Restaurant Website is a full-stack hospitality web platform pairing refined editorial typography and menu storytelling with server-validated table reservations and private dining inquiry workflows.",
  problemStatement:
    "Fine-dining websites often sacrifice usability and booking reliability for heavy animations, leaving mobile guests unable to inspect dietary menus or confirm real table availability cleanly.",
  motivation:
    "Practicing restrained editorial visual hierarchy alongside transactional reservation slot validation, database constraints, and accessible form design.",
  objectives: [
    "Craft a calm, typographically driven multi-page hospitality experience responsive across all devices.",
    "Build filterable tasting and à la carte menu views with dietary and allergen markers.",
    "Implement server-validated table reservation and private event inquiry APIs preventing double-bookings.",
  ],
  proposedSolution:
    "Build a Next.js App Router frontend backed by typed API Route Handlers and a relational reservation schema enforcing capacity and time-slot integrity.",
  keyFeatures: [
    "Editorial menu browser with course & dietary filters (Vegetarian, Gluten-Free, Tasting)",
    "Interactive table reservation flow with party size and time-slot availability checks",
    "Private dining & chef's table inquiry submission with confirmation receipts",
    "Accessible, keyboard-friendly navigation and mobile-first layout",
  ],
  systemArchitecture:
    "Full-stack Next.js architecture combining statically rendered editorial/menu pages with dynamic reservation availability APIs and relational storage.",
  architectureDiagram: [
    {
      layer: "Editorial Presentation Layer",
      components: ["Hero & Story", "Menu Explorer", "Reservation Flow"],
      description: "High-readability responsive views tailored for desktop, tablet, and mobile guests.",
    },
    {
      layer: "Reservation Service Layer",
      components: ["Slot Availability Check", "Input Validator", "Booking Controller"],
      description: "Validates seating capacity, operating hours, and guest contact details server-side.",
    },
    {
      layer: "Database Layer",
      components: ["MenuItems", "DiningTables", "Reservations"],
      description: "Maintains seating inventory and reservation records with conflict prevention.",
    },
  ],
  dataFlowApplicable: true,
  dataFlowDiagram: [
    {
      step: "1. Availability Query",
      input: "Selected date, dining period, party size",
      process: "Query remaining table capacity per seating slot",
      output: "Available reservation times",
    },
    {
      step: "2. Booking Confirmation",
      input: "Chosen time slot + guest details",
      process: "Atomic slot verification + persist booking record",
      output: "Confirmed reservation reference code",
    },
  ],
  datasetInfo: {
    statusNote: "Uses structured hospitality menu and seating configuration data; not an ML dataset.",
    source: "Application menu & reservation schema",
    scope: "Courses, menu items, dietary tags, table capacities, and booking slots",
  },
  dataCollection: "Captures validated guest reservation requests and private dining inquiries.",
  dataCleaning: "Normalizes phone numbers, trims guest names, and validates future booking timestamps.",
  dataPreprocessing: "Groups menu items by course and indexes dietary tags for instant filtering.",
  featureEngineering: "Not applicable — full-stack software engineering project.",
  modelDevelopment: "Not applicable.",
  modelSelection: "Not applicable.",
  modelEvaluation: "Tested across mobile/tablet/desktop viewports and boundary reservation inputs (past dates, oversized parties).",
  resultsAndMetrics: {
    verified: false,
    summary: "Screenshots and live deployment links will be attached once final QA is completed.",
    items: [
      { label: "Status", value: "In Progress", note: "Menu & reservation architecture documented" },
    ],
  },
  databaseSchema: {
    applicable: true,
    summary: "Relational schema separating dining tables, reservations, and seasonal menu items.",
    tables: [
      {
        tableName: "menu_items",
        columns: ["id (PK)", "course", "name", "description", "price_cents", "dietary_tags"],
        purpose: "Stores curated seasonal dishes and dietary metadata.",
      },
      {
        tableName: "reservations",
        columns: ["id (PK)", "guest_name", "guest_email", "party_size", "slot_timestamp", "status"],
        purpose: "Persists confirmed table bookings with timestamp indexing.",
      },
    ],
  },
  apiDocumentation: {
    applicable: true,
    summary: "REST endpoints for menu lookup, slot availability, and booking creation.",
    endpoints: [
      {
        method: "GET",
        path: "/api/availability",
        purpose: "Return open seating slots for a requested date and party size.",
        requestNote: "Query params: date, guests",
        responseNote: "Array of available time slots.",
      },
      {
        method: "POST",
        path: "/api/reservations",
        purpose: "Validate and create a table reservation.",
        requestNote: "{ guestName, email, phone, guests, date, timeSlot }",
        responseNote: "201 Created with reservation reference ID.",
      },
    ],
  },
  implementationDetails: {
    summary: "Combines restrained editorial styling with transactional server-side booking validation.",
    highlights: [
      "Server-side slot capacity check prevents race-condition overbooking.",
      "Accessible form labels, focus rings, and zero heavy blocking assets.",
    ],
    securityAndTesting: [
      "Input sanitization and rate limiting on reservation & inquiry endpoints.",
      "Validated responsive layout across mobile, tablet, and desktop breakpoints.",
    ],
  },
  screenshots: [],
  challengesFaced: [
    "Balancing luxury editorial typography and generous whitespace with fast mobile reservation completion.",
  ],
  solutionsImplemented: [
    "Kept the reservation widget compact and directly accessible from the primary header and hero.",
  ],
  keyLearnings: [
    "Restrained typography and clear spacing communicate premium quality far better than heavy visual effects.",
  ],
  futureScope: [
    "Add automated calendar (.ics) confirmation downloads for guests.",
  ],
};
