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

export const CURRENT_ROLE: CareerRole = {
  title: "Senior Product Manager / Product Owner — HEMS & VPP",
  company: "Hanwha Qcells GmbH",
  location: "Berlin, Germany",
  period: "Current",
  bullets: [
    "Own the product roadmap and product ownership for Home Energy Management System (HEMS) and Virtual Power Plant (VPP)-related workstreams.",
    "Work across product, software, service, R&D, HQ, vendor, installer, and regulatory/compliance stakeholders to align execution.",
    "Manage multi-vendor integration and interoperability across HEMS, smart meter gateway/control-box, inverter, battery, EV charger, heat pump, and smart device ecosystems.",
    "Direct Gen1-to-Gen2 HEMS product direction, multi-vendor strategy, dynamic tariff support, VPP readiness, grid interaction, and installer/service enablement.",
    "Create and coordinate installer and product enablement material — quick guides, warranty/FAQ content, training support, compatibility clarification, and launch-readiness documentation.",
    "Translate §14a EnWG and related regulatory/operational complexity into product decisions, roadmap priorities, technical requirements, and stakeholder-aligned execution.",
  ],
};

export const EARLIER_ROLES: CareerRole[] = [
  {
    title: "Software Engineer",
    company: "",
    location: "",
    period: "Earlier",
    bullets: [
      "Built production software with Python, SQL, APIs, and cloud/data tooling before moving into product leadership.",
    ],
  },
  {
    title: "Data Science Intern",
    company: "",
    location: "",
    period: "Earlier",
    bullets: ["Applied ML/NLP and dashboarding work to real data and reporting problems."],
  },
  {
    title: "Student / Research Assistant",
    company: "",
    location: "",
    period: "Earlier",
    bullets: ["Early technical and research foundation in data and analytical methods."],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Product Strategy",
    skills: [
      "Roadmap ownership",
      "Multi-vendor & platform strategy",
      "Gen1 → Gen2 product direction",
      "Regulatory-to-product translation",
      "MVP scoping & sequencing",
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
      "Cloud & data tooling",
      "Technical requirements authoring",
      "Dashboards & reporting",
      "Architecture-literate PM execution",
    ],
  },
  {
    title: "Domain Expertise",
    skills: [
      "HEMS",
      "VPP / BESS readiness",
      "Dynamic tariffs",
      "Smart meter gateway / control-box integration",
      "Inverter, battery, EV charger, heat pump interoperability",
      "Grid interaction",
      "§14a EnWG compliance",
      "Installer / service enablement",
    ],
  },
];

export const CAREER_DOMAINS = [
  "Energy / HEMS / VPP / BESS",
  "AdTech / AI governance (case study domain)",
  "Telecom / home connectivity (case study domain)",
  "OTT / SmartTV platforms (case study domain)",
];
