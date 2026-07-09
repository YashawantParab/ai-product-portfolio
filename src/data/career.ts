export interface CareerRole {
  title: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export const ROLES: CareerRole[] = [
  {
    title: "Senior Product Manager",
    company: "Hanwha Qcells GmbH",
    location: "Berlin, Germany",
    period: "Jun 2023 – Sep 2025",
    bullets: [
      "Scaled HEMS product direction toward a 30,000+ device base.",
      "Delivered €450K in annual savings through renegotiated supplier and partner terms.",
      "Improved a key partner service level to 99.1%.",
      "Sole product owner of a Home Energy Management System (HEMS) across DACH and wider European markets.",
      "Owned product scope across solar, battery storage, EV charging, heat pumps, dynamic tariffs, VPP readiness, smart metering/control topics, grid interaction, and regulated energy workflows.",
      "Led roadmap, product strategy, GTM, stakeholder alignment, vendor/partner coordination, installer/service enablement, and launch-readiness work.",
      "Worked within the regulated German energy context, including §14a EnWG, §9 EEG, smart metering, dynamic tariffs, VPP, and Direktvermarktung.",
    ],
  },
  {
    title: "Product Manager",
    company: "BMW Group",
    location: "Munich, Germany",
    period: "Jul 2021 – Mar 2023",
    bullets: [
      "Platform processed 10M+ daily events across 20+ integrated systems.",
      "Reduced breakages by 18%, cut latency by 35%, and enabled 3x growth in platform usage.",
      "Owned an API-driven Big Data platform built on Palantir Foundry and AWS.",
      "Treated the platform itself as a product, with its own roadmap and adoption metrics.",
      "Drove the canonical data model, standardized schemas, technical decisions, stakeholder alignment, and scaled-agile execution.",
      "Translated technical architecture and data topics into product decisions and senior stakeholder recommendations.",
    ],
  },
  {
    title: "Product Lead / Software Engineer",
    company: "IBM India",
    location: "Mumbai, India",
    period: "Jun 2016 – Oct 2018",
    bullets: [
      "Owned 7 regulated insurance products end to end.",
      "Awarded IBM Star Performer.",
      "Started as a Software Engineer working with SQL, Python, and backend services, then promoted to Product Lead.",
      "Worked on product structure, pricing logic, business model, REST API integrations, and marketplace distribution.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Product Strategy",
    skills: [
      "Roadmap ownership",
      "Multi-vendor & platform strategy",
      "Regulatory-to-product translation",
      "MVP scoping & sequencing",
      "GTM & launch readiness",
      "Cross-functional stakeholder alignment",
    ],
  },
  {
    title: "AI / Product Systems",
    skills: [
      "AI-enabled workflow design",
      "RAG & decision-support system design",
      "Human-in-the-loop governance patterns",
      "ML/NLP background",
      "Data-informed product decisions",
    ],
  },
  {
    title: "Technical Product Execution",
    skills: [
      "Python & SQL",
      "APIs & system integration",
      "Cloud & data platforms (AWS, Palantir Foundry)",
      "Technical requirements authoring",
      "Canonical data modeling",
      "Architecture-literate PM execution",
    ],
  },
  {
    title: "Domain Expertise",
    skills: [
      "HEMS / VPP / BESS readiness",
      "Dynamic tariffs & smart metering",
      "Grid interaction & §14a EnWG / §9 EEG compliance",
      "Big data platforms & canonical data models",
      "Regulated insurance products",
      "Installer / service enablement",
    ],
  },
];

export interface TechToolGroup {
  title: string;
  tools: string[];
}

export const TECH_TOOL_GROUPS: TechToolGroup[] = [
  {
    title: "Product & Delivery",
    tools: ["Jira", "Confluence", "SAFe", "Scrum", "Roadmap planning", "PRDs"],
  },
  {
    title: "Data & Platforms",
    tools: ["SQL", "Python", "AWS", "Azure", "Palantir Foundry"],
  },
  {
    title: "AI & Automation",
    tools: ["RAG", "LLM workflows", "Claude", "Cursor", "Agentic automation"],
  },
  {
    title: "Web / API Prototyping",
    tools: ["Next.js", "TypeScript", "FastAPI", "REST APIs", "Docker"],
  },
  {
    title: "Storage / Retrieval",
    tools: ["PostgreSQL", "pgvector", "Qdrant (where used)"],
  },
];

export const CAREER_DOMAINS = [
  "Energy / HEMS / VPP / BESS",
  "AdTech / campaign operations (case study domain)",
  "AI governance / agent operations (case study domain)",
  "Telecom / home connectivity (case study domain)",
  "OTT / SmartTV platforms (case study domain)",
];
