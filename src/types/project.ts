export type DomainFilter =
  | "adtech-campaign-ops"
  | "energy-hems"
  | "energy-regulation"
  | "telecom-connectivity"
  | "ott-platform"
  | "ai-infrastructure";

export interface Persona {
  role: string;
  description: string;
}

export interface WorkflowStep {
  title: string;
  description: string;
}

export interface AiSystemPrinciple {
  title: string;
  description: string;
}

/** Six-stage product decision pipeline: Inputs, Processing, AI leverage, Human review, Product action, Measurement. */
export type DecisionPipeline = [string, string, string, string, string, string];

export interface DecisionCardData {
  decision: string;
  why: string;
  tradeoff: string;
  impact: string;
}

export interface MeasurementFocusItem {
  label: string;
  description: string;
}

export interface TechStackGroup {
  category: string;
  tools: string;
  relevance: string;
}

export interface RiskSlice {
  name: string;
  value: number;
  color: string;
}

export interface ProductModule {
  name: string;
  purpose: string;
  primaryUser: string;
  productValue: string;
  icon: string;
  /** Optional small tag, e.g. "Decision Layer", "Review Layer", "Operator View", "Insights Layer". */
  layer?: string;
}

export interface RoadmapPhase {
  version: string;
  title: string;
  items: string[];
}

export interface MvpScope {
  included: string[];
  excluded: string[];
}

export interface ProductTakeaway {
  judgment: string;
  tradeoff: string;
  businessRelevance: string;
  complexity: string;
}

export interface McpArchitectureLayer {
  title: string;
  description: string;
}

export interface ProjectLogo {
  /** Path under /public. */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface EvidenceMetric {
  value: string;
  label: string;
}

/**
 * Verified engineering evidence: observed automated-verification results taken
 * from the project's own reports. Not AI accuracy, adoption or revenue figures.
 */
export interface VerifiedEvidence {
  /** The first four are shown on project cards; all are shown on the case study. */
  metrics: EvidenceMetric[];
  /** Scope statement shown next to the metrics. */
  note: string;
}

export interface Project {
  slug: string;
  title: string;
  domain: string;
  domainFilter: DomainFilter;
  oneLiner: string;
  tags: string[];
  businessProblem: string;
  outcome: string;
  accent: "ai" | "value" | "risk" | "danger" | "ops";
  /** Link to the project's public GitHub repository, if one is being surfaced. */
  githubUrl?: string;
  /** Link to a real, live deployed project or demo, if one exists. Never a placeholder or invented URL. */
  liveUrl?: string;
  /** Label for the liveUrl button. Defaults to "View Live Project". */
  liveLabel?: string;
  /** Product logo shown on the featured card and case study hero. */
  logo?: ProjectLogo;
  /** Social sharing image for the case study page (absolute URL on the live domain). */
  ogImage?: string;
  /** Short availability statement, e.g. what is public versus verified locally. */
  availabilityNote?: string;
  /** Observed verification results. Only for projects with documented evidence. */
  verifiedEvidence?: VerifiedEvidence;
  /** Personal contribution, shown as a "My role" section on the case study. */
  contribution?: string[];
  /** Overrides for the auto-generated <title> / meta description on the case study page. */
  metaTitle?: string;
  metaDescription?: string;

  /** One-line positioning shown in the case study hero. */
  positioning: string;
  /** Section 1 — Strategic context: why this domain problem matters commercially. */
  strategicContext: string;
  /** Section 2 — Product challenge: what makes the problem hard from a PM perspective. */
  productChallenge: string;
  /** Section 3 — Target users and stakeholders. */
  targetUsers: Persona[];
  /** Section 4 — Product strategy: the product bet being made. */
  productStrategy: string;
  /** Section 5 — Workflow design. */
  workflow: WorkflowStep[];
  /** Section 6 — AI strategy: where AI is used. */
  aiSystem: AiSystemPrinciple[];
  /** Section 6 — AI strategy: where AI is deliberately not used. */
  aiNotUsed: string;
  /** Section 6.5 — Core product modules: the product surface, shown before architecture. */
  productModules: ProductModule[];
  /** Section 6.75 — MCP Governance Architecture: how the frontend, backend, MCP layer, tool registry, and human review fit together. Optional; only used by MCP-enabled projects. */
  mcpArchitecture?: McpArchitectureLayer[];
  /** Section 7 — Product Architecture & Decision Pipeline, framed from a product leader's perspective. */
  architectureFraming: string;
  /** Six-stage flow: Inputs/Signals, Processing/Decision Logic, AI/Automation Leverage, Human Review/Governance, Product Action, Measurement/Outcome. */
  decisionPipeline: DecisionPipeline;
  /** Section 7.5 — Technology Behind the Product: compact, product-relevance-framed tech mapping. */
  techStack: TechStackGroup[];
  /** Section 8 — Key product decisions. */
  decisions: DecisionCardData[];
  /** Section 9 — MVP scope: included vs. intentionally excluded. */
  mvpScope: MvpScope;
  /** Section 10 — Product measurement model: qualitative measurement focus, not invented target numbers. */
  measurementFocus: MeasurementFocusItem[];
  riskDistribution: RiskSlice[];
  /** Section 11 — Roadmap. */
  roadmap: RoadmapPhase[];
  /** Section 12 — Product leadership takeaway. */
  productTakeaway: ProductTakeaway;
}
