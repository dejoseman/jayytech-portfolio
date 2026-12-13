/**
 * PROFILE CONTENT — about, skills, services and experience.
 * ---------------------------------------------------------------------------
 * Sources:
 *   - "projects": technologies that appear in the source code of the public
 *     repositories on github.com/dejoseman (reviewed 2026-12-12).
 *   - "training": technologies listed on Okechukwu's CV from formal study
 *     (Aptech Advanced Diploma in Software Engineering), with no public
 *     repository demonstrating them yet.
 *   - Experience and education entries are taken from Okechukwu's own CV.
 * Do not add proficiency percentages or claims without evidence.
 */

export const LOCATION = "Asaba, Delta State, Nigeria";

export const aboutStory = [
    "I'm Okechukwu Joseph, the engineer behind JayyTech. I've been building software independently since 2021, and I like owning a product end to end: the data model, the API, the interface and the deployment.",
    "You can see that in my projects: SmartInv, an inventory and point-of-sale system with role-based access and transactional sales on Django REST Framework; AgroInvest, an investment platform whose wallet accounting is protected by row-level locks and database constraints; and CineScout, an AI research pipeline in which the model can only cite sources the code actually retrieved.",
    "I also lead the academic center at Aptech Computer Education in Onitsha, where I teach web development and software engineering and review student projects. Teaching keeps my fundamentals sharp and my explanations clear.",
];

export const principles = [
    { title: "Correct before clever", text: "Transactions, constraints and validation wherever money or data is at stake." },
    { title: "Evidence over claims", text: "Tests, documentation and an honest status for every project." },
    { title: "Interfaces for everyone", text: "Keyboard access, readable contrast and fast loading, by default." },
];

export const atAGlance = [
    { label: "Based in", value: "Asaba, Delta State, Nigeria" },
    { label: "Focus", value: "Full-stack web apps, APIs, AI integration" },
    { label: "Education", value: "Advanced Diploma in Software Engineering, Aptech (2024)" },
    { label: "Currently", value: "Center Academic Head & Technical Instructor, Aptech Onitsha" },
    { label: "Building since", value: "2021" },
    { label: "Open to", value: "Remote roles and freelance projects" },
];

export const coreSkills = [
    "React", "JavaScript", "TypeScript", "Node.js", "Python", "Django", "PostgreSQL", "AI Integration",
];

export const aboutHighlights = [
    "Full-stack web applications",
    "REST API design & documentation",
    "Relational data modelling (PostgreSQL)",
    "Authentication & role-based access",
    "LLM & agent integration",
    "Technical mentoring & code review",
];

/** evidence: "projects" = used in public GitHub projects; "training" = formal training (CV) */
export const skillCategories = [
    {
        id: "frontend",
        title: "Frontend engineering",
        summary: "Responsive, accessible React interfaces with clear state management and fast builds.",
        items: [
            { name: "React", evidence: "projects" },
            { name: "JavaScript", evidence: "projects" },
            { name: "TypeScript", evidence: "projects" },
            { name: "Tailwind CSS", evidence: "projects" },
            { name: "Vite", evidence: "projects" },
            { name: "HTML5 & CSS3", evidence: "projects" },
            { name: "Zustand", evidence: "projects" },
            { name: "Next.js", evidence: "training" },
        ],
    },
    {
        id: "backend",
        title: "Backend & APIs",
        summary: "REST APIs with authentication, role-based permissions, validation and generated documentation.",
        items: [
            { name: "Node.js", evidence: "projects" },
            { name: "Express", evidence: "projects" },
            { name: "Python", evidence: "projects" },
            { name: "Django REST Framework", evidence: "projects" },
            { name: "FastAPI", evidence: "projects" },
            { name: "REST APIs", evidence: "projects" },
            { name: "JWT auth", evidence: "projects" },
            { name: "Socket.io", evidence: "projects" },
            { name: "Java", evidence: "training" },
            { name: "Spring Framework", evidence: "training" },
        ],
    },
    {
        id: "data",
        title: "Data & databases",
        summary: "Relational models, migrations and transactions that keep balances and stock consistent.",
        items: [
            { name: "PostgreSQL", evidence: "projects" },
            { name: "SQL", evidence: "projects" },
            { name: "MongoDB / Mongoose", evidence: "projects" },
            { name: "Prisma ORM", evidence: "projects" },
            { name: "Django ORM", evidence: "projects" },
        ],
    },
    {
        id: "ai",
        title: "AI & automation",
        summary: "LLM features and agent pipelines with structured output, validation and graceful fallbacks.",
        items: [
            { name: "Google Gemini", evidence: "projects" },
            { name: "Google ADK", evidence: "projects" },
            { name: "Qwen (DashScope)", evidence: "projects" },
            { name: "Structured LLM output", evidence: "projects" },
            { name: "Scheduled jobs", evidence: "projects" },
        ],
    },
    {
        id: "tools",
        title: "Delivery & tooling",
        summary: "Containerised builds, CI pipelines and deployments, with automated tests where they matter.",
        items: [
            { name: "Git & GitHub", evidence: "projects" },
            { name: "Docker & Compose", evidence: "projects" },
            { name: "GitHub Actions", evidence: "projects" },
            { name: "Vercel", evidence: "projects" },
            { name: "Render", evidence: "projects" },
            { name: "Nginx", evidence: "projects" },
            { name: "pytest", evidence: "projects" },
            { name: "Jest", evidence: "projects" },
        ],
    },
];

export const services = [
    {
        title: "Full-stack web applications",
        desc: "React front ends on Node.js/Express, Django or FastAPI back ends — from the data model to deployment.",
        proof: "SmartInv, AgroInvest",
    },
    {
        title: "APIs & business systems",
        desc: "REST APIs, dashboards and admin tools with authentication, role-based access and reliable data handling.",
        proof: "SmartInv, AgroInvest",
    },
    {
        title: "AI integration",
        desc: "LLM features and agent pipelines with Google Gemini/ADK or Qwen, with validation around model output.",
        proof: "CineScout, Eujay Flow",
    },
    {
        title: "Technical training",
        desc: "Curriculum delivery, code reviews and mentoring in web development and software engineering.",
        proof: "Aptech Computer Education",
    },
];

/** From Okechukwu's CV. `type`: "work" | "education". */
export const experience = [
    {
        period: "Present",
        role: "Center Academic Head & Technical Instructor",
        org: "Aptech Computer Education · Onitsha",
        type: "work",
        desc: "Leads the academic center: directs curriculum delivery, mentors students in web design, programming and software engineering practice, and reviews student projects against industry standards.",
    },
    {
        period: "2021 — Present",
        role: "Software Developer",
        org: "Self-employed (JayyTech)",
        type: "work",
        desc: "Designs, builds and deploys full-stack applications end to end — including AgroInvest and SmartInv — owning the database schema, backend, frontend and deployment.",
    },
    {
        period: "Early 2026",
        role: "Product Engineering Intern",
        org: "MSDAT Project",
        type: "work",
        desc: "Wrote product requirements documents and worked on product ideas that connect business requirements to technical capabilities.",
    },
    {
        period: "2024",
        role: "Advanced Diploma in Software Engineering",
        org: "Aptech Computer Education · Awka",
        type: "education",
        desc: "Three-year programme covering software engineering, Java and computer science. Graduated with Credit.",
    },
    {
        period: "2023 — 2024",
        role: "Part-time Academic Tutor",
        org: "St Paul University · Anambra",
        type: "work",
        desc: "Delivered tailored tutoring sessions, assessed progress through tests and assignments, and mentored students on study planning.",
    },
];
