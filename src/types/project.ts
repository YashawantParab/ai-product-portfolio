export type DomainFilter =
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
  title: string;
  description: string;
}

export interface RoadmapPhase {
  version: "V1" | "V2" | "V3";
  title: string;
  items: string[];
}

export interface TalkingPoints {
  problem: string;
  decision: string;
  impact: string;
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
  accent: "ai" | "value" | "risk" | "danger";
  liveDemoUrl: string;
  githubUrl: string;

  positioning: string;
  executiveSummary: string;
  problemLong: string;
  targetUsers: Persona[];
  workflow: WorkflowStep[];
  aiSystem: AiSystemPrinciple[];
  architecture: ArchitectureLayer[];
  decisions: DecisionCardData[];
  metrics: MetricData[];
  riskDistribution: RiskSlice[];
  modules: ProductModule[];
  roadmap: RoadmapPhase[];
  talkingPoints: TalkingPoints;
}
