/**
 * PROJECT REGISTRY — the single source of truth for the Projects section.
 * ---------------------------------------------------------------------------
 * Every entry here was written from the repository's actual source code and
 * README on github.com/dejoseman (reviewed 2026-12-12), not from marketing copy.
 *
 * Rules for editing (see docs/MAINTAINING.md for the full workflow):
 *  - Only describe features that exist in the code. Planned work goes in `roadmap`.
 *  - Never invent metrics, user counts, revenue or test results.
 *  - `liveUrl` must be a deployment you have checked. Leave it null otherwise.
 *  - `repo` must match the GitHub repository name; scripts/sync-github.mjs uses it
 *    to attach "last updated", language and licence data at build time.
 *  - New repositories are NOT published automatically: the sync script lists them
 *    for review, and they appear here only once you add an entry.
 *  - `architecture` lists the layers of the system as found in the code; it is drawn
 *    as a simple diagram in the case study.
 *  - `preview` images are real, unedited screenshots of the live deployment
 *    (1280×720 viewport, stored in public/projects/ as 800px + 480px WebP).
 *    Without one, the card falls back to a branded cover built from `cover`.
 */

export const PROJECT_CATEGORIES = [
    { id: "fullstack", label: "Full-Stack Applications" },
    { id: "ai", label: "AI & Automation" },
    { id: "frontend", label: "Frontend Development" },
];

/** Repositories reviewed and deliberately kept off the site, with the reason. */
export const EXCLUDED_REPOS = {
    "stake-tether":
        "Client deployment for a third-party brand (GeneratingPro), originally built under another company's trademark. Kept off the portfolio pending the owner's decision.",
};

export const projects = [
    {
        slug: "smartinv",
        repo: "smart-inventory-system",
        title: "SmartInv",
        subtitle: "Inventory & Sales Management System",
        category: "fullstack",
        featured: true,
        featuredReason:
            "The broadest system in the portfolio: a layered Django REST API with six domain apps, role-based access, atomic sales processing and multi-format reporting, plus Docker and CI configuration.",
        status: "Live frontend demo",
        summary:
            "A point-of-sale and stock-control system for small businesses: products, stock levels, sales, customers, staff and reports in one role-aware dashboard.",
        problem:
            "Small retailers often track stock, sales and customers in separate notebooks or spreadsheets, so stock counts drift, low-stock items are noticed too late and owners have no reliable sales picture.",
        solution:
            "A Django REST Framework API split into domain apps (accounts, products, inventory, sales, customers, reports) behind JWT authentication, consumed by a React dashboard with separate views for administrators and sales staff.",
        features: [
            "JWT authentication with Admin and Sales Staff roles enforced by custom DRF permission classes",
            "Product and category management with a per-product low-stock threshold and a filtered low-stock view",
            "Point-of-sale checkout that creates the sale and deducts stock inside one database transaction",
            "Restock and stock-adjustment endpoints for keeping counts accurate",
            "Sales, inventory and staff reports, exportable as PDF (ReportLab), Excel (openpyxl) and CSV",
            "Interactive OpenAPI documentation generated with drf-spectacular (Swagger UI and ReDoc)",
        ],
        highlights: [
            "Business logic kept in service modules (sales, inventory, reports) instead of views",
            "Docker Compose setup with an Nginx-served frontend and a GitHub Actions pipeline",
            "Cloudinary-backed media storage and environment-based settings for development and production",
        ],
        architecture: [
            { layer: "Interface", items: ["React SPA (Vite)", "Admin and staff dashboards", "Recharts reports", "Auth & cart context"] },
            { layer: "API", items: ["Django REST Framework", "JWT auth (SimpleJWT)", "Role permissions", "OpenAPI / Swagger docs"] },
            { layer: "Domain", items: ["Products", "Inventory", "Sales (atomic)", "Customers", "Reports", "Accounts"] },
            { layer: "Data & delivery", items: ["PostgreSQL", "Cloudinary media", "Docker Compose + Nginx", "GitHub Actions"] },
        ],
        stack: ["React", "Vite", "Tailwind CSS", "Recharts", "Django", "Django REST Framework", "PostgreSQL", "JWT", "Docker", "GitHub Actions"],
        role: "Sole developer — designed and built the API, data model and dashboard.",
        liveUrl: "https://smart-inventory-system-eosin.vercel.app",
        liveNote: "The Vercel deployment hosts the React frontend; the Django API is deployed separately.",
        demoVideoUrl: null,
        cover: { icon: "inventory", hue: 218 },
        preview: { src: "/projects/smartinv.webp", small: "/projects/smartinv-480.webp", page: "Landing page", captured: "2026-12-12" },
    },
    {
        slug: "cinescout",
        repo: "cinescout",
        title: "CineScout",
        subtitle: "Evidence-Backed Production Intelligence",
        category: "ai",
        featured: true,
        featuredReason:
            "The most technically ambitious project: an eight-stage agent pipeline that mixes LLM reasoning with deterministic code, enforces citation provenance in code and ships with a substantial automated test suite.",
        status: "Hackathon project · Live demo",
        summary:
            "Turns a filmmaker's production brief into a feasibility report in which every claim is tied to a live web source, conflicts are surfaced and the readiness score is calculated without the model.",
        problem:
            "Before a shoot, independent producers must research permits, regulation, locations, weather, crew and security across dozens of scattered and often outdated sources, and usually find the blocker after money is committed.",
        solution:
            "A FastAPI service orchestrates an eight-stage pipeline with Google's Agent Development Kit: Gemini plans and reasons, the Parallel Search API retrieves the live web, and plain Python handles retrieval fan-out, citation validation and scoring.",
        features: [
            "Eight-stage pipeline: brief planning, live research, evidence extraction, verification, risk, scoring, recommendations and report",
            "Citations restricted to source IDs the retrieval layer actually created; anything else is discarded in code",
            "Claims labelled Verified, Supported, Conflicting or Unconfirmed, with conflicts shown rather than smoothed over",
            "Deterministic, explainable readiness score that no model call can influence",
            "Live progress streamed to the React + TypeScript interface while the pipeline runs",
            "Request pacing and model failover to work within Gemini rate limits",
        ],
        highlights: [
            "pytest suite including an end-to-end pipeline run against a fake model and fake search client",
            "Dependency-check script that fails if a prohibited AI provider SDK is present",
            "Single-container build: Node compiles the SPA and Python serves it alongside the API",
        ],
        architecture: [
            { layer: "Interface", items: ["React + TypeScript SPA", "Live progress stream", "Evidence explorer", "Risk centre"] },
            { layer: "API", items: ["FastAPI", "Pydantic schemas", "Run orchestration"] },
            { layer: "Agent pipeline", items: ["Google ADK SequentialAgent", "Gemini reasoning stages", "Citation validators (code)", "Deterministic scorer (code)"] },
            { layer: "External & delivery", items: ["Parallel Search API (live web)", "Single Docker container", "Render (live demo)"] },
        ],
        stack: ["Python", "FastAPI", "Google ADK", "Gemini", "Parallel Search API", "Pydantic", "React", "TypeScript", "Docker", "pytest"],
        role: "Sole developer — architecture, agents, backend, frontend and documentation.",
        liveUrl: "https://cinescout-s97m.onrender.com/",
        liveNote: "Hosted on a free tier, so the first load can take up to a minute while the server wakes.",
        demoVideoUrl: "https://youtu.be/sXap5aZjbl4",
        cover: { icon: "film", hue: 262 },
        preview: { src: "/projects/cinescout.webp", small: "/projects/cinescout-480.webp", page: "New production brief form", captured: "2026-12-12" },
    },
    {
        slug: "agroinvest",
        repo: "agroinvest-platform",
        title: "AgroInvest",
        subtitle: "Livestock Investment Platform",
        category: "fullstack",
        featured: true,
        featuredReason:
            "A production financial workflow where correctness matters: wallet accounting with row-level locking, database constraints, an idempotent payout job and layered API security.",
        status: "Live",
        summary:
            "A platform where users fund a wallet, buy units in livestock projects and receive returns at maturity, with administrators approving deposits and withdrawals.",
        problem:
            "An investment product has to move money between users, projects and payouts without double-spending, lost balances or duplicate payments, even when requests arrive concurrently.",
        solution:
            "An Express 5 API over PostgreSQL that tracks spendable and locked balances separately and performs every money movement inside a transaction that locks the affected wallet row.",
        features: [
            "Wallets with separate spendable and locked balances, guarded by a database CHECK constraint",
            "Deposits, investments, withdrawals and approvals run in transactions with SELECT … FOR UPDATE",
            "Admin dashboard to approve or reject deposits and withdrawals, manage projects and broadcast messages",
            "Idempotent maturity job that pays out returns and cannot pay the same investment twice",
            "Password reset with single-use, 15-minute tokens and transactional email via Resend",
            "Livestock project gallery and investor dashboard",
        ],
        highlights: [
            "bcrypt password hashing, Helmet headers, per-route rate limits and fully parameterised SQL",
            "Auth middleware re-reads the user on every request, so locking or demoting an account takes effect immediately",
            "Versioned SQL schema with incremental migrations; route-level code splitting and WebP images on the frontend",
        ],
        architecture: [
            { layer: "Interface", items: ["React 19 SPA (Vite)", "Investor dashboard", "Admin dashboard", "Route code-splitting"] },
            { layer: "API", items: ["Express 5", "JWT auth middleware", "Helmet + rate limits", "Input validation"] },
            { layer: "Data", items: ["PostgreSQL", "Wallets: balance + locked", "Row locks (FOR UPDATE)", "SQL migrations"] },
            { layer: "Jobs & services", items: ["Daily maturity job (idempotent)", "Resend email", "BTC deposit flow"] },
        ],
        stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "JWT", "Resend"],
        role: "Sole developer — database schema, API, frontend and deployment.",
        liveUrl: "https://www.mecadoganadero.com/",
        liveNote: "Production deployment.",
        demoVideoUrl: null,
        cover: { icon: "sprout", hue: 152 },
        preview: { src: "/projects/agroinvest.webp", small: "/projects/agroinvest-480.webp", page: "Landing page", captured: "2026-12-12" },
    },
    {
        slug: "eujay-flow",
        repo: "eujay-flow",
        title: "Eujay Flow",
        subtitle: "Edge AI Network Dashboard (Prototype)",
        category: "ai",
        featured: false,
        status: "Hackathon prototype",
        summary:
            "A hackathon prototype of an edge-network dashboard in which an AI agent decides whether to route, throttle or block network traffic, with live telemetry streamed to the browser.",
        problem:
            "Centralised gateways struggle to apply privacy and bandwidth rules close to where traffic originates.",
        solution:
            "An Express and Socket.io backend sends traffic samples to Alibaba Cloud's Qwen model for a route / throttle / block decision and streams the results to a React dashboard; node and transaction data are modelled with Prisma on PostgreSQL.",
        features: [
            "Qwen (DashScope) integration returning structured route, throttle or block decisions",
            "Real-time telemetry over WebSockets (Socket.io) into a security-centre view",
            "Multi-page operator dashboard: nodes, bandwidth, earnings, transactions and devices",
            "Wallet connection and on-chain balance lookup with ethers.js v6",
            "Graceful fallback policy when the AI service is unreachable",
        ],
        highlights: [
            "Built for the Qwen Cloud Global AI Hackathon (Track 5: EdgeAgent)",
            "Network traffic is simulated for the demo, and parts of the dashboard use demo data",
        ],
        architecture: [
            { layer: "Interface", items: ["React 19 (Vite)", "Zustand state", "Recharts dashboards", "ethers.js wallet"] },
            { layer: "Realtime API", items: ["Express", "Socket.io telemetry", "REST endpoints"] },
            { layer: "Data & AI", items: ["PostgreSQL via Prisma", "Qwen (DashScope) decisions", "Fallback policy"] },
        ],
        stack: ["React", "Vite", "Tailwind CSS", "Zustand", "Recharts", "Node.js", "Express", "Socket.io", "Prisma", "PostgreSQL", "Qwen", "ethers.js"],
        role: "Sole developer.",
        liveUrl: "https://eujay-flow.vercel.app",
        liveNote: "The live site is the frontend demo.",
        demoVideoUrl: "https://youtu.be/V7hCQmemopA",
        cover: { icon: "network", hue: 190 },
        preview: { src: "/projects/eujay-flow.webp", small: "/projects/eujay-flow-480.webp", page: "Landing page", captured: "2026-12-12" },
    },
    {
        slug: "jayytech-portfolio",
        repo: "jayytech-portfolio",
        title: "JayyTech Portfolio",
        subtitle: "This website",
        category: "frontend",
        featured: false,
        status: "Live",
        summary:
            "The site you are on: a single-page React portfolio with a persistent light/dark theme, accessible navigation and a data-driven projects and credentials registry.",
        problem:
            "A portfolio has to be fast, accessible and easy to keep accurate as new projects and credentials arrive.",
        solution:
            "A React 19 + Vite single-page site whose projects and certifications come from small curated data files, enriched at build time with GitHub metadata so nothing breaks when GitHub is unavailable.",
        features: [
            "Dark-by-default theme with no flash on load and a saved preference",
            "Keyboard-accessible mobile navigation, dialogs and project filters with visible focus states",
            "Curated project registry with build-time GitHub metadata and a review step for new repositories",
            "Contact form via EmailJS, plus WhatsApp and email links",
        ],
        highlights: [
            "Respects reduced-motion preferences",
            "Responsive WebP portrait images with reserved dimensions to avoid layout shift",
        ],
        architecture: [
            { layer: "Interface", items: ["React 19 (Vite)", "Design tokens, light + dark", "Accessible dialogs"] },
            { layer: "Content", items: ["Curated project registry", "Credential registry", "Build-time GitHub metadata"] },
            { layer: "Delivery", items: ["Vercel", "Weekly repo-review workflow", "EmailJS + WhatsApp contact"] },
        ],
        stack: ["React", "Vite", "Tailwind CSS", "Framer Motion", "EmailJS"],
        role: "Designer and developer.",
        liveUrl: "https://jayytech-portfolio7.vercel.app/",
        liveNote: null,
        demoVideoUrl: null,
        cover: { icon: "layout", hue: 232 },
        preview: { src: "/projects/jayytech-portfolio.webp", small: "/projects/jayytech-portfolio-480.webp", page: "Home page", captured: "2026-12-12" },
    },
];
