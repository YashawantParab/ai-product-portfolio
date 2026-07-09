export type DomainFilter =
  | "adtech-campaign-ops"
  | "ai-governance"
  | "energy-regulation"
  | "telecom-connectivity"
  | "ott-platform";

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

export interface ArchitectureLayer {
  layer: string;
  items: string[];
}

export interface DecisionCardData {
  decision: string;
  why: string;
  tradeoff: string;
  impact: string;
}

export interface MetricData {
  label: string;
  value: number;
  unit: string;
  description: string;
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
  version: "V1" | "V2" | "V3";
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
  /** Section 7 — System architecture, framed from a product leader's perspective. */
  architectureFraming: string;
  architecture: ArchitectureLayer[];
  /** Section 8 — Key product decisions. */
  decisions: DecisionCardData[];
  /** Section 9 — MVP scope: included vs. intentionally excluded. */
  mvpScope: MvpScope;
  /** Section 10 — Product measurement model. */
  metricsFramingLabel: string;
  metrics: MetricData[];
  riskDistribution: RiskSlice[];
  /** Section 11 — Roadmap. */
  roadmap: RoadmapPhase[];
  /** Section 12 — Product leadership takeaway. */
  productTakeaway: ProductTakeaway;
}
