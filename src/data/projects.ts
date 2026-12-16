import type { Project } from "@/types/project";

export const projects: Project[] = [
  // ---------------------------------------------------------------------
  // 0. AI Evaluation Engine (AIEE)
  // Evidence figures: aiee-product-website docs/specifications/
  // platform-administration/FINAL_REPORT.md §5 and ACCEPTANCE_MATRIX.md
  // (commit b998684), saas-foundation/SECURITY_ACCEPTANCE.md, and the metric
  // registry in docs/IMPLEMENTATION_STATUS.md (119 total, 99 implemented).
  // ---------------------------------------------------------------------
  {
    slug: "ai-evaluation-engine",
    title: "AI Evaluation Engine — AIEE",
    domain: "AI Infrastructure · AI Evaluation · Agentic AI · SaaS",
    domainFilter: "ai-infrastructure",
    oneLiner:
      "Evaluation infrastructure for reliable, measurable and governed AI systems — a domain-independent platform for evaluating LLMs, RAG systems and AI agents, from behaviour contracts to release decisions.",
    tags: [
      "LLM, RAG & Agent Evaluation",
      "Golden Behaviour Contracts",
      "AI Governance",
      "Model Routing",
      "Multi-tenant SaaS",
      "Failure Intelligence",
      "Human-in-the-loop",
    ],
    businessProblem:
      "Teams ship LLM, RAG and agent features without a repeatable way to define expected behaviour, prove it with evidence, and decide whether a release is safe.",
    outcome:
      "An independently built evaluation platform with a live public demo, plus a multi-tenant SaaS layer verified locally and moving toward commercial release.",
    accent: "ops",
    liveUrl: "https://aievaluationengine.duckdns.org",
    liveLabel: "Explore AIEE",
    logo: {
      src: "/projects/aiee/aiee-logo.svg",
      alt: "AIEE logo",
      width: 118,
      height: 40,
    },
    ogImage: "https://www.yashawantparab.com/projects/aiee/aiee-social.png",
    availabilityNote:
      "Public demo live. The SaaS identity, tenancy and platform administration layer is verified locally and not yet in production.",
    verifiedEvidence: {
      metrics: [
        { value: "4,390", label: "Passing backend tests" },
        { value: "216/216", label: "SaaS tests on SQLite and PostgreSQL" },
        { value: "131/131", label: "Platform administration browser checks" },
        { value: "13/13", label: "SaaS Foundation security gates" },
        { value: "14/14", label: "Platform administration acceptance gates" },
        { value: "99/99", label: "Customer journey checks" },
        { value: "282/282", label: "Marketing website checks" },
        { value: "99", label: "Implemented evaluation metrics (of 119 registered)" },
      ],
      note: "Automated software verification from the latest local runs — not a measure of AI evaluation accuracy. Security and acceptance gates are developer self-review; no third-party assessment.",
    },
    contribution: [
      "Product vision, strategy and commercialization direction",
      "Business requirements, product architecture and acceptance criteria",
      "AI evaluation framework design and Golden Behaviour Contracts",
      "Model benchmarking and evaluator qualification approach",
      "AI governance, release controls and security requirements",
      "Multi-tenant SaaS architecture, customer experience and product design",
      "Specification-driven, AI-assisted implementation: I wrote the specifications and acceptance gates, and directed and reviewed AI coding agents that produced much of the code",
    ],
    metaTitle: "AI Evaluation Engine (AIEE) | Evaluation Infrastructure for AI Systems",
    metaDescription:
      "AIEE is an independently developed AI evaluation platform for LLMs, RAG systems and AI agents: behaviour contracts, evidence-grounded validation, model routing, failure intelligence and release governance, with a locally verified multi-tenant SaaS foundation.",

    positioning:
      "Evaluation infrastructure for reliable, measurable and governed AI systems.",
    strategicContext:
      "Organizations are moving LLM features, RAG assistants and agents into customer-facing workflows faster than they can prove those systems behave correctly. AIEE is an independently developed AI infrastructure product, now being prepared for commercialization, that turns AI quality from ad hoc spot checks into a repeatable, evidence-backed process: define the behaviour you expect, generate and select the cases that test it, evaluate with validated metrics, and make a governed release decision.",
    productChallenge:
      "AI evaluation is hard to productize. Quality is domain-specific, automated judges can be wrong, test sets go stale, model behaviour drifts, and a single aggregate score hides the failures that matter. A credible platform has to stay domain-independent while still grounding every verdict in evidence, and it has to make the limits of its own measurements visible instead of hiding them.",
    targetUsers: [
      {
        role: "AI Product Manager",
        description:
          "Needs to define what good behaviour means for an AI feature and decide, with evidence, whether a release is ready.",
      },
      {
        role: "ML / AI Engineer",
        description:
          "Needs repeatable evaluation of models, prompts, retrieval and agents, with clear failure analysis instead of a single score.",
      },
      {
        role: "QA / Evaluation Lead",
        description:
          "Owns test datasets and human review, and needs coverage, case selection and disagreement between automated and human verdicts surfaced.",
      },
      {
        role: "AI Governance / Risk Owner",
        description:
          "Needs release controls, audit trails and documented limitations before an AI system is exposed to customers.",
      },
      {
        role: "Platform Owner / Administrator",
        description:
          "Operates the multi-tenant service: customer organizations, limits, feature controls, notifications and audit.",
      },
    ],
    productStrategy:
      "AIEE treats evaluation as infrastructure, not a dashboard. The product bet is that behaviour contracts, evidence-grounded validation and release governance, applied the same way across domains and model providers, are more valuable than any single metric. Every result carries its evidence and its limitations, and automated verdicts stay reviewable by humans.",
    workflow: [
      {
        title: "Knowledge and behaviour contracts",
        description:
          "Domain knowledge is ingested and expected behaviour is written as Golden Behaviour Contracts — explicit, testable statements of what the AI system must and must not do.",
      },
      {
        title: "Synthetic dataset generation",
        description:
          "Evaluation cases are generated from the contracts and knowledge base, so coverage follows the behaviour that matters rather than whatever examples were at hand.",
      },
      {
        title: "Intelligent case selection",
        description:
          "Cases are selected for coverage and risk, so each evaluation run spends effort where failures are most likely and most costly.",
      },
      {
        title: "Evaluation and independent validation",
        description:
          "LLM, RAG and agent outputs are scored with registered metrics, and verdicts are checked by an independent validation step and human review where confidence is low.",
      },
      {
        title: "Failure and knowledge intelligence",
        description:
          "Failures are classified and explained, and knowledge coverage gaps behind them are traced back to the source content or behaviour contract.",
      },
      {
        title: "Governed release decision",
        description:
          "Results feed release controls: a release proceeds, holds or is blocked on documented evidence, with the limitations of each measurement stated.",
      },
    ],
    aiSystem: [
      {
        title: "Evidence-grounded evaluation",
        description:
          "Model-based judgments must cite evidence from the case, the retrieved context or the contract; unsupported verdicts are not accepted at face value.",
      },
      {
        title: "Evaluator qualification",
        description:
          "Automated evaluators are themselves qualified against blind, attested human review, and stay limited in scope until enough independent reviewers have labelled.",
      },
      {
        title: "Intelligent model routing",
        description:
          "Generation and judging requests are routed across models and execution environments, with the backend recorded per attempt so results stay attributable.",
      },
      {
        title: "Model performance and drift monitoring",
        description:
          "Model behaviour is tracked over time so quality regressions and drift show up as signals rather than surprises.",
      },
      {
        title: "Human-in-the-loop review",
        description:
          "Low-confidence and disputed verdicts are routed to human reviewers, and disagreement between human and automated verdicts is tracked.",
      },
      {
        title: "Agent and MCP evaluation",
        description:
          "Agentic systems are evaluated on tool use and multi-step behaviour, including MCP-based tool interfaces.",
      },
    ],
    aiNotUsed:
      "AI does not make release decisions, approve its own verdicts or administer customers. Release controls, tenant isolation, authorization and platform administration are deterministic and audited, and evaluation metrics that cannot yet be validated are labelled planned or experimental rather than reported.",
    architectureFraming:
      "The architecture answers one question a release owner asks: can I trust this AI system's behaviour enough to ship it, and what is that judgment based on? Each stage adds evidence or a control, and the SaaS layer wraps the engine in tenant isolation and least-privilege administration without changing how evaluations are computed.",
    decisionPipeline: [
      "Domain knowledge, Golden Behaviour Contracts, model outputs, retrieval traces and agent tool calls",
      "Synthetic dataset generation, intelligent case selection and metric computation across registered evaluators",
      "Evidence-grounded model judging, independent evaluator validation and intelligent model routing",
      "Human review of low-confidence and disputed verdicts, with human–automated disagreement tracked",
      "Governed release decision: proceed, hold or block, with stated measurement limitations",
      "Failure, knowledge and business intelligence, plus model performance and drift over time",
    ],
    techStack: [
      {
        category: "Evaluation engine / API",
        tools: "Python, FastAPI, Pydantic",
        relevance: "Runs the evaluation lifecycle — contracts, datasets, selection, metrics and reports — behind a typed API and CLI.",
      },
      {
        category: "Product UI",
        tools: "Next.js, TypeScript",
        relevance: "Serves the evaluation console, the marketing site, the customer workspace and the platform administration portal.",
      },
      {
        category: "Data / tenancy",
        tools: "PostgreSQL with row-level security, SQLite",
        relevance: "Stores evaluation and SaaS records; PostgreSQL row-level security enforces organization isolation in the SaaS layer.",
      },
      {
        category: "AI / agents",
        tools: "LLM and RAG evaluation, AI agents, MCP",
        relevance: "Evaluates model, retrieval and agent behaviour, including tool use through MCP interfaces.",
      },
      {
        category: "Identity / security",
        tools: "Argon2id, session cookies with CSRF, role-based access control",
        relevance: "Customer authentication, deny-by-default authorization and separate least-privilege platform roles.",
      },
      {
        category: "Delivery",
        tools: "Docker, scripted quality and release gates",
        relevance: "Containerized hosting for the public demo, and local gate scripts that run the test suites before a change is accepted.",
      },
    ],
    decisions: [
      {
        decision: "Express expected AI behaviour as Golden Behaviour Contracts before writing any metric.",
        why: "Metrics without an agreed definition of correct behaviour produce numbers nobody can act on.",
        tradeoff: "Requires upfront work from domain owners before the first evaluation runs.",
        impact: "Every score traces back to a behaviour someone explicitly committed to.",
      },
      {
        decision: "Validate the evaluators, not just the AI system under test.",
        why: "An LLM judge can be confidently wrong; trusting it unchecked moves the risk instead of reducing it.",
        tradeoff: "Extra validation runs and human review add cost and time to each evaluation.",
        impact: "Automated verdicts carry a stated level of trust instead of implied certainty.",
      },
      {
        decision: "Label metrics as implemented, planned or experimental, and report only what is implemented.",
        why: "A platform that measures trust cannot overstate its own coverage.",
        tradeoff: "The headline metric count is lower than the full registry (99 of 119).",
        impact: "Customers can see exactly which measurements are production-grade.",
      },
      {
        decision: "Keep release decisions deterministic and governed, with AI as evidence rather than approver.",
        why: "A release gate has to be explainable and reproducible under audit.",
        tradeoff: "Less automation at the final step than a fully model-driven pipeline.",
        impact: "Release decisions are defensible to risk and governance owners.",
      },
      {
        decision: "Block production activation of platform administration until operator sign-in has a second factor.",
        why: "Operator access spans every customer organization; a single factor is not an acceptable control.",
        tradeoff: "The locally verified SaaS layer stays out of production for now.",
        impact: "Security requirements gate commercialization instead of being traded away for speed.",
      },
      {
        decision: "Build the SaaS layer around the engine rather than inside it.",
        why: "Tenancy and identity should not change how evaluations are computed or qualified.",
        tradeoff: "A separate identity and tenancy store to maintain alongside the engine.",
        impact: "Engine behaviour and evaluator qualification stay unchanged as the product becomes multi-tenant.",
      },
    ],
    mvpScope: {
      included: [
        "Public demo of the evaluation console: overview, analytics, business intelligence, governance, evaluation, AI and knowledge intelligence",
        "LLM, RAG and agent evaluation lifecycle with 99 implemented metrics",
        "Golden Behaviour Contracts, synthetic datasets and intelligent case selection",
        "Locally verified SaaS foundation: customer identity, organizations, workspaces, roles and audit",
        "Locally verified platform administration: limits, feature controls, suspension and notifications",
      ],
      excluded: [
        "Production activation of the SaaS layer (blocked until operator sign-in has a second factor)",
        "Third-party security assessment or certification",
        "Customer evaluation workloads in the SaaS layer",
        "Per-tenant cost, token and storage reporting",
      ],
    },
    measurementFocus: [
      {
        label: "Evaluator agreement",
        description: "How closely automated verdicts agree with human review on the same cases.",
      },
      {
        label: "Behaviour coverage",
        description: "Share of Golden Behaviour Contract clauses exercised by selected evaluation cases.",
      },
      {
        label: "Release decision traceability",
        description: "Whether every proceed, hold or block decision can be traced to its evidence and stated limitations.",
      },
      {
        label: "Failure detection before release",
        description: "How many behaviour failures are caught in evaluation rather than reported after release.",
      },
    ],
    riskDistribution: [],
    productModules: [
      {
        name: "Golden Behaviour Contracts",
        purpose: "Defines expected and forbidden AI behaviour as explicit, testable clauses.",
        primaryUser: "AI Product Manager",
        productValue: "Gives every evaluation an agreed definition of correct.",
        icon: "fileSearch",
        layer: "Decision Layer",
      },
      {
        name: "Synthetic Dataset Generation",
        purpose: "Generates evaluation cases from contracts and domain knowledge.",
        primaryUser: "QA / Evaluation Lead",
        productValue: "Coverage follows the behaviour that matters.",
        icon: "listTodo",
        layer: "Decision Layer",
      },
      {
        name: "Evaluation & Validation",
        purpose: "Scores LLM, RAG and agent outputs and validates the evaluators themselves.",
        primaryUser: "ML / AI Engineer",
        productValue: "Verdicts arrive with evidence and a stated level of trust.",
        icon: "shieldCheck",
        layer: "Review Layer",
      },
      {
        name: "Model Routing",
        purpose: "Routes generation and judging across models and execution environments.",
        primaryUser: "ML / AI Engineer",
        productValue: "Results stay attributable to the model and backend that produced them.",
        icon: "activity",
        layer: "Operator View",
      },
      {
        name: "Failure & Knowledge Intelligence",
        purpose: "Classifies failures and traces them to knowledge coverage gaps or contract clauses.",
        primaryUser: "QA / Evaluation Lead",
        productValue: "Turns failed cases into specific fixes.",
        icon: "lightbulb",
        layer: "Insights Layer",
      },
      {
        name: "Business Intelligence",
        purpose: "Reports AI usage, cost and value alongside quality for product and business owners.",
        primaryUser: "AI Product Manager",
        productValue: "Connects AI quality to cost and product decisions.",
        icon: "activity",
        layer: "Insights Layer",
      },
      {
        name: "Governance & Release Controls",
        purpose: "Applies release gates and records the evidence behind each decision.",
        primaryUser: "AI Governance / Risk Owner",
        productValue: "Makes AI releases defensible under review.",
        icon: "userCheck",
        layer: "Review Layer",
      },
      {
        name: "Customer Workspace & Platform Administration",
        purpose: "Multi-tenant identity, organizations, roles, limits and audit for the SaaS product.",
        primaryUser: "Platform Owner / Administrator",
        productValue: "The foundation for offering AIEE as a service.",
        icon: "scrollText",
        layer: "Operator View",
      },
    ],
    roadmap: [
      {
        version: "V1",
        title: "Evaluation engine and public demo",
        items: [
          "LLM, RAG and agent evaluation lifecycle",
          "Golden Behaviour Contracts and synthetic datasets",
          "Public demo of the evaluation console",
        ],
      },
      {
        version: "V2",
        title: "SaaS foundation (verified locally)",
        items: [
          "Customer identity, organizations and workspaces",
          "Role-based authorization and tenant isolation",
          "Platform administration portal",
        ],
      },
      {
        version: "V3",
        title: "Commercial release",
        items: [
          "Second factor for operator sign-in before production activation",
          "Independent security assessment and evaluator qualification",
          "Customer evaluation workloads on the SaaS layer",
        ],
      },
    ],
    productTakeaway: {
      judgment:
        "Framed AI evaluation as infrastructure with explicit behaviour contracts and validated evaluators, rather than another scoring dashboard.",
      tradeoff:
        "Chose to report only implemented metrics and to keep the SaaS layer out of production until operator sign-in has a second factor, accepting a slower path to market for claims that hold up.",
      businessRelevance:
        "Gives teams shipping LLM, RAG and agent features an evidence-backed way to decide whether a release is safe, and a governance record to show for it.",
      complexity:
        "Required one domain-independent evaluation model that works across LLMs, retrieval and agents, plus a multi-tenant SaaS layer that leaves engine behaviour unchanged.",
    },
  },

  // ---------------------------------------------------------------------
  // 1. SignalOps AI
  // ---------------------------------------------------------------------
  {
    slug: "signalops-ai",
    title: "SignalOps AI",
    domain: "AdTech · MCP Governance · AdOps Agents",
    domainFilter: "adtech-campaign-ops",
    oneLiner:
      "MCP governance control plane for AdOps agents, helping campaign operations teams manage delivery risk, VAST validation, approval workflows, governed tool access, and audit-ready decision trails.",
    tags: [
      "AdTech",
      "MCP",
      "AdOps Agents",
      "Approval Workflows",
      "VAST Validation",
      "Audit Trails",
    ],
    businessProblem:
      "AdOps teams manage campaign delivery risk, VAST validation, approval workflows, and audit requirements across fragmented, disconnected tooling.",
    outcome:
      "A prototype MCP-enabled governance control plane that structures campaign signals, governed tool access, and human-in-the-loop approvals into an audit-ready decision trail.",
    accent: "ops",
    githubUrl: "https://github.com/YashawantParab/adops-signal-mcp-governance",
    liveUrl: "https://adops-signal-mcp-governance.vercel.app",
    metaTitle: "SignalOps AI | MCP Governance Control Plane for AdOps Agents",
    metaDescription:
      "SignalOps AI is a Senior Product Manager portfolio project showing an MCP-enabled governance control plane for AdOps agents, covering campaign operations, governed tool access, delivery risk, VAST validation, approval workflows, and audit-ready decision trails.",

    positioning: "MCP Governance Control Plane for AdOps Agents",
    strategicContext:
      "SignalOps AI is a product concept and working prototype for AdTech operations teams exploring how MCP-style governed tool access can support safer campaign decisions. The platform acts as a governance control plane where campaign signals, tool calls, recommendations, approvals, and audit trails are structured inside a human-in-the-loop operating model.",
    productChallenge:
      "AdOps teams often manage campaign delivery, VAST errors, publisher quality, brand-safety checks, pacing risk, targeting constraints, and manual approvals across fragmented systems. This creates slow diagnosis, unclear ownership, inconsistent review, and limited auditability.",
    targetUsers: [
      {
        role: "Campaign Operations Manager",
        description:
          "Owns delivery and pacing health across the campaign book and needs a governed view of which campaigns carry delivery, VAST, or brand-safety risk today.",
      },
      {
        role: "AdOps Specialist",
        description:
          "Runs day-to-day campaign diagnosis and needs an explainable, evidence-backed recommendation before acting on a flagged campaign.",
      },
      {
        role: "Publisher Operations Lead",
        description:
          "Manages publisher-side delivery and creative quality and needs VAST validation and inventory findings surfaced alongside campaign risk.",
      },
      {
        role: "Revenue Operations / Yield Manager",
        description:
          "Tracks delivery-at-risk and makegood exposure across the portfolio and needs governed tool access without direct write control.",
      },
      {
        role: "Product / Compliance Reviewer",
        description:
          "Approves or rejects high-risk agent recommendations and needs a full audit trail of tool calls, evidence, and rationale before signing off.",
      },
    ],
    productStrategy:
      "SignalOps AI does not position AI as the product. The product is the control plane for campaign operations decisions. MCP and agents are used as controlled leverage inside the workflow: exposing approved tools, retrieving campaign signals, preparing recommendations, and routing high-risk actions to human reviewers.",
    workflow: [
      {
        title: "Campaign risk prioritization",
        description:
          "A delivery-risk queue ranks campaigns by pacing exposure, VAST errors, and brand-safety findings, so operators start from the highest-risk case.",
      },
      {
        title: "Governed evidence retrieval",
        description:
          "An MCP-enabled agent calls a bounded set of read-only tools — campaign health, pacing, VAST validation, brand-safety findings, and policy search — before any reasoning begins.",
      },
      {
        title: "Structured diagnosis",
        description:
          "Retrieved evidence and AdOps playbook context are synthesized into a ranked root-cause diagnosis with confidence and cited evidence.",
      },
      {
        title: "Deterministic risk scoring",
        description:
          "Every proposed action is scored by an additive risk function, not model judgment, to classify it as low, medium, high, or critical.",
      },
      {
        title: "Human-in-the-loop approval",
        description:
          "High-risk actions open an approval request; only authorized reviewer roles can approve or reject, and every decision requires a written rationale.",
      },
      {
        title: "Audit-ready decision trail",
        description:
          "Tool calls, evidence, risk scores, and reviewer decisions are logged so a governed run is fully reconstructable after the fact.",
      },
    ],
    aiSystem: [
      {
        title: "MCP-enabled governed tool access",
        description:
          "An agent calls a bounded, MCP-shaped set of read-only tools for campaign health, pacing, VAST validation, and brand-safety findings — never a raw database connection.",
      },
      {
        title: "RAG over AdOps playbooks",
        description:
          "Retrieved operating-playbook context grounds the diagnosis in documented practice rather than unsourced model output.",
      },
      {
        title: "Structured LLM reasoning",
        description:
          "The reasoning step returns a strict, schema-validated diagnosis; any cause that can't cite valid evidence is discarded.",
      },
      {
        title: "Deterministic risk scoring",
        description:
          "Risk classification is computed by a rule-based scoring function over pacing, creative rejection, VAST errors, and brand-safety severity — not left to model judgment.",
      },
      {
        title: "Grounded fallback for availability",
        description:
          "If the model provider is unavailable, the same evidence and tool-call pipeline still returns a clearly labeled deterministic diagnosis rather than failing silently.",
      },
      {
        title: "Human approval for high-risk actions",
        description:
          "Automation stops at the recommendation. Any action scored high-risk requires an authorized reviewer's approval before it proceeds.",
      },
    ],
    aiNotUsed:
      "AI does not receive database credentials, write access, or an action-execution tool, and it cannot approve or escalate its own output. Critical-risk actions are blocked outright rather than routed for approval, and every recommendation remains a proposal until a named reviewer signs off.",
    architectureFraming:
      "The architecture is built around one question a reviewer asks under time pressure: why is this campaign flagged, what evidence backs the recommendation, and who is accountable for the tool calls behind it? Each stage exists to answer that question through governed, inspectable steps — not to automate the decision itself.",
    decisionPipeline: [
      "Campaign delivery, pacing, VAST, and brand-safety signals for a flagged campaign",
      "Deterministic risk scoring plus retrieval against AdOps playbooks and the MCP tool registry",
      "Governed, read-only MCP tool calls feed a structured LLM diagnosis with cited evidence",
      "High-risk recommendations open an approval request requiring an authorized reviewer's written rationale",
      "Approve, reject, or — for critical-risk actions — block outright before anything reaches the campaign",
      "Audit-ready decision trail: every tool call, risk score, and reviewer decision reconstructable after the fact",
    ],
    techStack: [
      {
        category: "Frontend / Product UI",
        tools: "Next.js, TypeScript",
        relevance: "Serves the authenticated decision workspace: campaign health, risk queues, diagnosis, and approvals.",
      },
      {
        category: "Backend / API",
        tools: "FastAPI, JWT auth, RBAC",
        relevance: "Serves campaign, risk, VAST validation, and approval APIs behind role-gated access.",
      },
      {
        category: "Data / Storage",
        tools: "PostgreSQL, pgvector",
        relevance: "Stores campaign, governance, and audit records alongside the vector index used for playbook retrieval.",
      },
      {
        category: "AI / Retrieval",
        tools: "RAG over AdOps playbooks, structured LLM output, deterministic fallback",
        relevance: "Grounds diagnosis in retrieved playbook evidence, with a labeled fallback path when no model provider is available.",
      },
      {
        category: "MCP / Agent Layer",
        tools: "Standalone MCP server (FastMCP) with seven read-only tools; embedded MCP governance API",
        relevance: "Exposes governed, enumerable tool access instead of open agent permissions.",
      },
      {
        category: "Governance",
        tools: "Deterministic risk scoring, human approval queue, audit logging",
        relevance: "Keeps every high-risk recommendation reviewable and every governed run auditable.",
      },
      {
        category: "Deployment / Runtime",
        tools: "Docker, Docker Compose, Vercel, Render, GitHub Actions CI",
        relevance: "Matches how the frontend, backend, and MCP server actually run and ship.",
      },
    ],
    mcpArchitecture: [
      {
        title: "Decision workspace (frontend)",
        description:
          "The Next.js frontend is the decision workspace for AdOps users — campaign health, risk queues, diagnosis, approvals, and governance records in one governed surface.",
      },
      {
        title: "Governance APIs (backend)",
        description:
          "A FastAPI backend exposes campaign, risk, VAST validation, and approval APIs behind JWT authentication and role-based access control.",
      },
      {
        title: "MCP layer",
        description:
          "A standalone MCP server exposes a bounded set of read-only tools that an agent or MCP-compatible host can call — nothing beyond what's registered.",
      },
      {
        title: "Tool registry",
        description:
          "The tool registry defines each available tool's name, description, input schema, and output contract, so agent access stays enumerable and governable.",
      },
      {
        title: "Agent boundary",
        description:
          "The agent has no database credentials, no write access, and no action-execution tool — it proposes a diagnosis, it doesn't act on it.",
      },
      {
        title: "Human approval",
        description:
          "High-risk proposed actions open an approval request; only authorized reviewer roles can approve or reject, and every decision requires a written rationale.",
      },
      {
        title: "Audit-ready decision trail",
        description:
          "Every tool call, risk score, policy check, and reviewer decision is persisted, so a governed run is fully reconstructable after the fact.",
      },
    ],
    decisions: [
      {
        decision:
          "Expose agent tool access through an MCP-shaped, enumerable tool registry instead of ad hoc function calling.",
        why: "Ungoverned function-calling makes it impossible to answer what can this agent call, and what does each call return — MCP's standard shape (name, input schema, output contract) makes that answerable and reusable across future agents.",
        tradeoff: "More upfront investment in a registry and contract layer than wiring a single agent's tools directly.",
        impact: "Turns tool governance into infrastructure that scales across agents instead of bespoke code per agent.",
      },
      {
        decision: "Score risk with a deterministic, additive function instead of model judgment.",
        why: "A risk score that gates human approval has to be explainable and reproducible, not a probabilistic guess.",
        tradeoff: "The scoring model needs calibration against real pacing, creative, and brand-safety thresholds to stay accurate.",
        impact: "Makes the approval gate defensible to a reviewer and consistent across every run.",
      },
      {
        decision: "Block critical-risk actions outright instead of routing everything to human approval.",
        why: "Not every risk level deserves the same response; a single approval queue for all risk would bury genuinely urgent cases.",
        tradeoff: "Requires a well-calibrated critical threshold, since a false block delays a legitimate action.",
        impact: "Keeps the approval queue focused on the decisions that actually need a human judgment call.",
      },
      {
        decision: "Keep the agent's tool surface strictly read-only, with no database credentials or write access.",
        why: "An agent that can both diagnose and act removes the human checkpoint the governance model depends on.",
        tradeoff: "Every remediation still requires a separate, human-initiated action outside the agent's reach.",
        impact: "Makes the system safe to expose to a wider set of operators without expanding what could go wrong.",
      },
      {
        decision: "Ship a labeled deterministic fallback instead of failing when no model provider is available.",
        why: "A governance workflow that breaks whenever a provider is down isn't trustworthy enough to depend on.",
        tradeoff: "The fallback path needs to stay meaningfully useful, not just a placeholder, since it's a real operating mode.",
        impact: "Keeps the diagnosis and approval workflow usable regardless of model-provider availability.",
      },
      {
        decision: "Require a written rationale on every approval or rejection, with no override on a re-decided request.",
        why: "An audit trail without a stated reason, or one that can be silently overwritten, doesn't hold up to compliance review.",
        tradeoff: "Adds friction to the reviewer's workflow compared to a single-click approve/reject.",
        impact: "Produces a decision trail a compliance or revenue stakeholder can actually trust after the fact.",
      },
    ],
    mvpScope: {
      included: [
        "Governed, read-only MCP tool access to campaign health, pacing, VAST validation, and brand-safety signals",
        "RAG-grounded diagnosis with cited evidence and a labeled deterministic fallback",
        "Deterministic risk scoring with human approval for high-risk actions",
        "Full audit trail of tool calls, risk scores, and reviewer decisions",
      ],
      excluded: [
        "Autonomous execution of any campaign-changing action",
        "MCP resources and prompts (only tools are exposed today)",
        "Automated remediation without a human-initiated approval step",
      ],
    },
    measurementFocus: [
      {
        label: "Diagnosis speed",
        description: "How quickly a flagged campaign moves from risk signal to an evidence-backed diagnosis.",
      },
      {
        label: "High-risk approval coverage",
        description: "Share of high-risk recommendations that reach an authorized reviewer with full evidence before any action.",
      },
      {
        label: "Audit completeness",
        description: "Whether every tool call, risk score, and reviewer decision on a run is reconstructable after the fact.",
      },
      {
        label: "Governed tool adoption",
        description: "How much of agent tool access runs through the governed MCP registry rather than ad hoc integration.",
      },
    ],
    riskDistribution: [
      { name: "Delivery pacing", value: 32, color: "#818cf8" },
      { name: "VAST / creative quality", value: 26, color: "#f59e0b" },
      { name: "Brand safety", value: 24, color: "#ef4444" },
      { name: "Inventory / targeting", value: 18, color: "#10b981" },
    ],
    productModules: [
      {
        name: "Campaign Health Dashboard",
        purpose: "Surfaces portfolio-level delivery, pacing, and risk status across the campaign book.",
        primaryUser: "Campaign Operations Manager",
        productValue: "Starts investigation from portfolio risk instead of a blank workspace.",
        icon: "activity",
        layer: "Insights Layer",
      },
      {
        name: "MCP Tool Registry",
        purpose: "Enumerates the governed, read-only tools an agent is allowed to call, with input and output contracts.",
        primaryUser: "AdOps Specialist / Platform Owner",
        productValue: "Makes agent tool access inspectable and governable instead of implicit.",
        icon: "listTodo",
        layer: "Decision Layer",
      },
      {
        name: "Governed Tool Access",
        purpose: "Restricts agent tool calls to a bounded, read-only surface with no direct database or write access.",
        primaryUser: "AdOps Specialist",
        productValue: "Keeps agent leverage controlled while still useful for diagnosis.",
        icon: "shieldCheck",
        layer: "Review Layer",
      },
      {
        name: "AdOps Agent Interface",
        purpose: "Lets an operator trigger a governed diagnosis run against a flagged campaign.",
        primaryUser: "AdOps Specialist / Campaign Operations Manager",
        productValue: "Converts a manual, cross-system investigation into one governed workflow.",
        icon: "bot",
        layer: "Operator View",
      },
      {
        name: "Delivery Risk Review",
        purpose: "Reviews pacing, targeting, inventory, and delivery-gap evidence behind a flagged campaign.",
        primaryUser: "Publisher Operations Lead",
        productValue: "Separates delivery risk from creative or brand-safety risk for faster triage.",
        icon: "alertTriangle",
        layer: "Review Layer",
      },
      {
        name: "VAST Validation",
        purpose: "Checks creative runtime quality and VAST errors independently of creative approval state.",
        primaryUser: "Publisher Operations Lead",
        productValue: "Surfaces runtime creative issues an approval-status view alone would miss.",
        icon: "fileSearch",
        layer: "Review Layer",
      },
      {
        name: "Approval Queue",
        purpose: "Routes high-risk recommendations to an authorized reviewer and requires a written rationale on every decision.",
        primaryUser: "Product / Compliance Reviewer",
        productValue: "Keeps high-risk campaign actions accountable to a named human.",
        icon: "userCheck",
        layer: "Review Layer",
      },
      {
        name: "Policy / Brand-Safety Review",
        purpose: "Checks campaign and creative signals against brand-safety and policy findings.",
        primaryUser: "Product / Compliance Reviewer",
        productValue: "Makes policy-sensitive decisions consistent and evidence-backed.",
        icon: "shieldCheck",
        layer: "Review Layer",
      },
      {
        name: "Recommendation Explanation Layer",
        purpose: "Translates evidence and tool output into a client-safe, plain-language brief.",
        primaryUser: "Revenue Operations / Yield Manager",
        productValue: "Lets teams communicate a diagnosis without exposing internal auction mechanics.",
        icon: "lightbulb",
        layer: "Operator View",
      },
      {
        name: "Audit Logs",
        purpose: "Records every tool call, risk score, policy check, and reviewer decision tied to a run.",
        primaryUser: "Product / Compliance Reviewer",
        productValue: "Makes any governed run fully reconstructable after the fact.",
        icon: "scrollText",
        layer: "Review Layer",
      },
    ],
    roadmap: [
      {
        version: "V1",
        title: "MCP governance MVP",
        items: [
          "Read-only MCP tool registry and governed tool access",
          "RAG-grounded diagnosis with deterministic fallback",
          "Deterministic risk scoring and human approval queue",
        ],
      },
      {
        version: "V2",
        title: "Governance at scale",
        items: [
          "MCP resources and prompts, not just tools",
          "Cross-campaign risk correlation",
          "Reviewer performance and SLA analytics",
        ],
      },
      {
        version: "V3",
        title: "Guarded automation",
        items: [
          "Policy-gated automation for proven low-risk, reversible actions",
          "Predictive delivery-risk alerts ahead of SLA breach",
          "Client-facing transparency reporting",
        ],
      },
    ],
    productTakeaway: {
      judgment:
        "Recognized that agent tool access is only valuable if it's governable — enumerable, attributable, and auditable — and designed the tool registry and MCP layer around that requirement instead of wiring tools directly to the agent.",
      tradeoff:
        "Chose a strictly read-only agent boundary and human-gated high-risk approval over broader automation, accepting slower remediation in exchange for a defensible audit trail.",
      businessRelevance:
        "Directly addresses what AdTech compliance, revenue, and platform stakeholders ask for before trusting an agent near campaign delivery: enumerable tool access, deterministic risk scoring, and a reconstructable decision trail.",
      complexity:
        "Required designing one governance layer — tool registry, risk scoring, approval queue, audit log — that works the same way regardless of which agent or workflow calls it, rather than bespoke governance per feature.",
    },
  },

  // ---------------------------------------------------------------------
  // 2. Qcells HEMS, VPP & Smart Meter Gateway Platform
  // ---------------------------------------------------------------------
  {
    slug: "qcells-hems-vpp-smgw",
    title: "Qcells HEMS, VPP & Smart Meter Gateway Platform",
    domain: "Energy · HEMS · §14a · Smart Meter Gateway · VPP Readiness",
    domainFilter: "energy-hems",
    oneLiner:
      "Product ownership for a regulated home energy management platform across PV, battery, EV charging, heat pumps, §14a controllability, dynamic tariffs, Smart Meter Gateway rollout, and VPP readiness.",
    tags: [
      "HEMS",
      "§14a EnWG",
      "Smart Meter Gateway",
      "Dynamic Tariffs",
      "VPP Readiness",
      "Installer UX",
      "Vendor Selection",
      "Gen1 → Gen2 Roadmap",
    ],
    businessProblem:
      "German homeowners were adopting PV, battery, EV charging, and heat pumps faster than the software connecting them could keep up, while §14a controllability and Smart Meter Gateway rollout were turning home energy management from a convenience feature into a regulatory obligation.",
    outcome:
      "Product direction that turned a fragmented device ecosystem, installer field reality, and emerging grid-controllability rules into a scoped Gen1 platform and a Gen2 roadmap built for multi-vendor support and VPP readiness.",
    accent: "ai",
    metaTitle: "Qcells HEMS, VPP & Smart Meter Gateway Platform | Yashawant Parab",
    metaDescription:
      "Real product leadership case study covering HEMS product ownership in Germany across PV, battery, EV charging, heat pumps, dynamic tariffs, §14a controllability, Smart Meter Gateway rollout thinking, installer commissioning, vendor selection, and Gen1 to Gen2 roadmap execution.",

    positioning:
      "Product ownership for a regulated home energy management platform across PV, battery, EV charging, heat pumps, §14a controllability, dynamic tariffs, Smart Meter Gateway rollout, and VPP readiness.",
    strategicContext:
      "Germany's residential energy market is shifting from passive solar installation toward active home energy orchestration. A household with PV, a battery, an EV, and a heat pump isn't four separate purchases anymore — it's a system that has to coordinate self-consumption, charging behavior, comfort, and increasingly, grid obligations. This HEMS platform sat at the center of that shift: PV self-consumption optimization, battery charge/discharge logic, EV charging coordination, heat pump controllability, dynamic electricity tariffs, §14a EnWG controllable-load requirements, Smart Meter Gateway and CLS control-path readiness, installer commissioning quality, device compatibility across a fragmented firmware landscape, and future VPP and flexibility readiness all had to be reconciled inside one roadmap. The product wasn't just an app layered on top of hardware — it was the operating system for how a home's energy behaves, and it had to work inside constraints set by device OEMs, metering infrastructure, grid operators, and regulation, not just by what was technically elegant to build.",
    productChallenge:
      "A homeowner wants one system that just works. The actual product depends on a fragmented ecosystem the HEMS vendor does not fully control: an inverter from one manufacturer, a battery with its own firmware cadence, an EV wallbox with a separate app and protocol, a heat pump that may or may not be SG-Ready, a smart meter and Smart Meter Gateway path governed by a metering operator and grid operator, and an installer in the field who has to wire, configure, and commission all of it correctly the first time. The product risk was never only whether a feature worked in software. The risk was whether the complete chain worked in the field: device, wiring, protocol, gateway, installer setup, tariff signal, control logic, fallback behavior, and support diagnosis. Any one weak link — a firmware mismatch, a miscabled CT clamp, a gateway that isn't provisioned yet, a tariff signal the local controller can't interpret — turns into a homeowner who stops trusting an automated system to touch their most expensive household assets.",
    targetUsers: [
      {
        role: "Homeowner",
        description:
          "Wants PV, battery, EV, and heat pump to work together automatically and needs to trust that automated control of expensive household assets is safe and comprehensible.",
      },
      {
        role: "Installer / Field Technician",
        description:
          "Commissions the system in the field and needs clear compatibility rules, a repeatable setup flow, and fast diagnosis when something doesn't behave as wired up.",
      },
      {
        role: "Grid & Regulatory Stakeholder (internal stakeholder)",
        description:
          "Needs §14a controllability and Smart Meter Gateway readiness translated into concrete product scope and sequencing, not treated as a late compliance review.",
      },
      {
        role: "Service & Support Team (internal stakeholder)",
        description:
          "Diagnoses field issues across device, network, and gateway layers and needs product-level visibility into where the chain most commonly breaks.",
      },
      {
        role: "Energy Tariff / VPP Stakeholder (internal stakeholder)",
        description:
          "Is building toward dynamic tariffs and flexibility participation and needs the home-level control foundation to be reliable before any market-facing product is viable.",
      },
    ],
    productStrategy:
      "The product bet was that HEMS adoption in Germany would be won or lost on reliability and installer trust before it was won on feature breadth — so the roadmap prioritized a device abstraction layer, local-first fallback behavior, and installer commissioning quality ahead of speculative VPP or aggregation features, while still building the controllability and metering foundations that §14a and Smart Meter Gateway rollout would eventually require.",
    workflow: [
      {
        title: "Input signals",
        description:
          "PV generation, battery state, household load, EV and heat-pump demand, tariff and grid-controllability signals, device availability, user preference, installer configuration, and communication status feed the decision layer.",
      },
      {
        title: "Decision logic",
        description:
          "Logic optimizes self-consumption, preserves comfort and device safety, respects grid controllability constraints, supports tariff-aware behavior, and avoids over-automation whenever device or signal state is uncertain.",
      },
      {
        title: "Execution",
        description:
          "Local control handles behavior that must survive a network or cloud outage; cloud orchestration coordinates broader optimization; the SMGW/CLS path carries regulated control signals where the ecosystem requires it.",
      },
      {
        title: "Feedback loop",
        description:
          "Device responses, failed commands, commissioning issues, and service tickets feed back into compatibility rules and roadmap priorities instead of disappearing into a support queue.",
      },
    ],
    aiSystem: [
      {
        title: "Rule-based local optimization",
        description:
          "Self-consumption and charge/discharge sequencing run on deterministic logic tuned to device state and safety limits, not a black-box model.",
      },
      {
        title: "Tariff-aware decision boundaries",
        description:
          "Dynamic price signals are converted into bounded control actions, with comfort and device-safety constraints checked before any optimization step executes.",
      },
      {
        title: "Confidence-gated automation",
        description:
          "When device or communication state is uncertain, the system favors a conservative fallback over an automated action rather than guessing.",
      },
    ],
    aiNotUsed:
      "This platform's controllability and optimization logic is rule-based, not a machine-learned model. The product discipline here is about making deterministic control safe, explainable, and field-reliable across a fragmented device ecosystem — not about applying generative AI to home energy decisions.",
    architectureFraming:
      "The architecture had to answer one question before any device got trusted with automated control: what happens when a signal is missing, a device is offline, or the gateway path isn't available yet — and does the system still behave safely.",
    decisionPipeline: [
      "PV, battery, EV, heat-pump, tariff, and grid-controllability signals per household",
      "Local optimization logic plus cloud orchestration for tariff and fleet-level context",
      "Device abstraction across EEBUS/SPINE, Modbus/SunSpec, SG-Ready, and vendor APIs",
      "Installer commissioning validation and service diagnosis as a designed feedback loop",
      "Optimize, preserve comfort, respect controllability constraints, or fall back safely",
      "Commissioning success, compatibility coverage, controllability readiness, fallback reliability",
    ],
    techStack: [
      {
        category: "Home Devices",
        tools: "PV inverter, battery storage, EV wallbox, heat pump / SG-Ready",
        relevance: "The physical asset layer the HEMS product had to coordinate as one system, not five separate integrations.",
      },
      {
        category: "HEMS Controller",
        tools: "Local EMS / HEMS controller",
        relevance: "Owns local optimization and fallback behavior when cloud connectivity or a vendor API is unavailable.",
      },
      {
        category: "Device Abstraction",
        tools: "EEBUS/SPINE, Modbus/SunSpec, SG-Ready, vendor APIs",
        relevance: "Normalizes PV, battery, wallbox, and heat-pump communication into one abstraction the roadmap could plan against.",
      },
      {
        category: "EV Charging Context",
        tools: "ISO 15118 (context-aware)",
        relevance: "Relevant wherever EV charging coordination and future controllability scenarios were assessed.",
      },
      {
        category: "Smart Meter Integration",
        tools: "Metering data ingestion and format handling",
        relevance: "Feeds the consumption and generation data the decision layer needs for tariff- and grid-aware behavior.",
      },
      {
        category: "Smart Meter Gateway / CLS Readiness",
        tools: "SMGW / CLS channel, BSI TR-03109 constraints",
        relevance: "Defines the regulated control path for §14a and future grid-signal delivery.",
      },
      {
        category: "Grid Controllability (§14a)",
        tools: "§14a EnWG controllable-load framework, FNN Steuerbox context",
        relevance: "Shapes which load types need a defined fallback and override behavior.",
      },
      {
        category: "Dynamic Tariff Signals",
        tools: "Tariff ingestion, VNB control signals",
        relevance: "Feeds the decision layer's tariff-aware and grid-aware optimization boundaries.",
      },
      {
        category: "Installer Commissioning",
        tools: "Compatibility rules, setup flow, commissioning checks",
        relevance: "One of the highest-leverage product surfaces for real-world field reliability.",
      },
      {
        category: "Service & Support Diagnostics",
        tools: "Field issue diagnosis across device, network, and gateway layers",
        relevance: "Feeds compatibility learnings and roadmap priorities back from real installations.",
      },
      {
        category: "VPP Readiness Foundation",
        tools: "Telemetry reliability, controllability confidence",
        relevance: "The home-level foundation any future flexibility or aggregation layer would be built on.",
      },
    ],
    decisions: [
      {
        decision: "Local-first control with cloud orchestration",
        why: "Energy control cannot depend entirely on cloud availability. Basic behavior must survive internet, API, or cloud issues.",
        tradeoff: "Local control increases device integration and commissioning complexity, but improves reliability and trust.",
        impact: "The roadmap needed clear fallback behavior, local device communication assumptions, and service diagnostics.",
      },
      {
        decision: "Treat §14a controllability as a product requirement, not only a compliance topic",
        why: "§14a changes how controllable loads such as EV chargers and heat pumps are planned and operated.",
        tradeoff: "Roadmap complexity increases because grid controllability, homeowner comfort, and device behavior must be considered together.",
        impact: "The product needed to define controllability scenarios, fallback states, installer setup implications, and user communication.",
      },
      {
        decision: "Smart Meter Gateway and CLS readiness as a staged capability",
        why: "SMGW rollout, GWA/MSB dependencies, CLS channel readiness, and ecosystem timing are not fully controlled by the HEMS product team.",
        tradeoff: "A single 'launch everything' plan would be fragile. A staged readiness roadmap is more realistic.",
        impact: "The product had to separate near-term HEMS value from future gateway-based control path readiness.",
      },
      {
        decision: "Device abstraction layer over one-off integrations",
        why: "PV inverter, battery, wallbox, and heat pump vendors expose different protocols, firmware behavior, and data quality — spanning EEBUS/SPINE, Modbus/SunSpec, SG-Ready, vendor APIs, and ISO 15118 context.",
        tradeoff: "Abstraction requires upfront architecture and testing effort, but avoids a fragile collection of one-off integrations.",
        impact: "Compatibility, test coverage, and device onboarding became product-level roadmap topics, not only engineering tasks.",
      },
      {
        decision: "Installer commissioning as a first-class product surface",
        why: "Many field failures are caused by wiring, configuration, network setup, device compatibility, or handover gaps, not pure software defects.",
        tradeoff: "Investing in installer UX and documentation takes effort away from end-user visible features, but improves real-world product reliability.",
        impact: "Quick guides, compatibility rules, commissioning checks, service diagnosis, and installer enablement became part of the product scope.",
      },
      {
        decision: "Dynamic tariffs as a control input, not only a pricing feature",
        why: "Dynamic tariffs only create value when the HEMS can convert price signals into reliable device behavior.",
        tradeoff: "Tariff optimization has to be balanced against comfort, battery strategy, EV needs, heat pump behavior, and local fallback constraints.",
        impact: "The product needed a decision model for when to optimize, when to preserve comfort, and when to avoid risky automation.",
      },
      {
        decision: "VPP readiness without overloading the home product",
        why: "Future VPP and flexibility use cases require device visibility, controllability, reliable telemetry, and user trust.",
        tradeoff: "Building VPP too early can overload the HEMS roadmap and confuse the customer proposition.",
        impact: "The roadmap needed to prepare the device and control foundation while keeping the current product focused on home value, reliability, and regulatory readiness.",
      },
      {
        decision: "Vendor selection as a product strategy decision",
        why: "HEMS success depends heavily on external vendors, device ecosystems, certification readiness, support capability, roadmap alignment, and commercial fit.",
        tradeoff: "The best technical vendor is not always the best product partner if support, roadmap, interoperability, or market readiness are weak.",
        impact: "Vendor evaluation needed to include product-market fit, integration depth, operational support, compliance readiness, and Gen1 → Gen2 scalability.",
      },
      {
        decision: "Gen1 → Gen2 roadmap discipline",
        why: "The first generation needed to prove core value and market readiness. The second generation needed to improve scalability, multi-vendor support, regulatory readiness, and smarter energy orchestration.",
        tradeoff: "Trying to solve every future capability in Gen1 would slow launch and create complexity.",
        impact: "The roadmap had to separate launch-critical capabilities from platform foundations and future differentiated capabilities.",
      },
    ],
    mvpScope: {
      included: [
        "PV + battery coordination and installer commissioning flow",
        "Controllable-load scenarios for EV wallbox and SG-Ready heat pumps",
        "Device abstraction across core PV, battery, wallbox, and heat-pump protocols",
        "Service/support feedback loop tied to compatibility and commissioning data",
      ],
      excluded: [
        "Full Smart Meter Gateway / CLS control-path activation ahead of ecosystem readiness",
        "Live VPP / flexibility market participation",
        "Automated multi-vendor onboarding without a defined compatibility review",
      ],
    },
    measurementFocus: [
      {
        label: "Verified §14a controllability",
        description: "Whether controllable-load scenarios behave correctly under test, not just on paper.",
      },
      {
        label: "Commissioning success rate",
        description: "How often a field installation completes without a callback or rework.",
      },
      {
        label: "Device & compatibility coverage",
        description: "Share of PV, battery, wallbox, and heat-pump models the platform can reliably onboard.",
      },
      {
        label: "Local fallback reliability",
        description: "Whether core behavior holds up when cloud, network, or gateway connectivity drops.",
      },
      {
        label: "Smart Meter Gateway readiness",
        description: "Progress against defined SMGW/CLS milestones, not a single launch date.",
      },
      {
        label: "Tariff optimization availability",
        description: "Share of households where dynamic-tariff-aware control is actually usable.",
      },
      {
        label: "Service diagnosis quality",
        description: "How precisely a support ticket can be traced to device, wiring, or gateway root cause.",
      },
      {
        label: "VPP readiness as a foundation",
        description: "Telemetry quality and controllability confidence — not a claimed market-participation result.",
      },
    ],
    riskDistribution: [
      { name: "Device/firmware compatibility", value: 30, color: "#818cf8" },
      { name: "Installer commissioning", value: 26, color: "#f59e0b" },
      { name: "Gateway/metering readiness", value: 24, color: "#10b981" },
      { name: "Tariff & controllability logic", value: 20, color: "#ef4444" },
    ],
    productModules: [
      {
        name: "Home Energy Overview",
        purpose: "Gives the homeowner one view of PV, battery, EV, and heat-pump behavior.",
        primaryUser: "Homeowner",
        productValue: "Turns fragmented device data into one trusted picture.",
        icon: "activity",
        layer: "Insights Layer",
      },
      {
        name: "Device Abstraction Layer",
        purpose: "Normalizes PV, battery, wallbox, and heat-pump vendor protocols into one control model.",
        primaryUser: "Product & Engineering",
        productValue: "Keeps new device onboarding a configuration exercise, not a rebuild.",
        icon: "workflow",
        layer: "Decision Layer",
      },
      {
        name: "Installer Commissioning Flow",
        purpose: "Guides field setup, compatibility checks, and handover validation.",
        primaryUser: "Installer / Field Technician",
        productValue: "Reduces field failures that originate outside the software.",
        icon: "wrench",
        layer: "Operator View",
      },
      {
        name: "Controllability & §14a Scenario Engine",
        purpose: "Encodes controllable-load scenarios, fallback states, and override behavior.",
        primaryUser: "Grid & Regulatory Stakeholder",
        productValue: "Makes grid controllability a designed behavior, not a bolt-on.",
        icon: "shieldCheck",
        layer: "Decision Layer",
      },
      {
        name: "Service Diagnostics",
        purpose: "Surfaces where a device, network, or gateway chain broke.",
        primaryUser: "Service & Support Team",
        productValue: "Shortens the path from complaint to root cause.",
        icon: "stethoscope",
        layer: "Review Layer",
      },
    ],
    roadmap: [
      {
        version: "Phase 1",
        title: "Core HEMS foundation",
        items: [
          "PV + battery coordination",
          "Basic energy visualization",
          "Core device integration",
          "Installer setup flow",
          "First compatibility list",
          "Service/support feedback loop",
        ],
      },
      {
        version: "Phase 2",
        title: "Controllable load expansion",
        items: [
          "EV wallbox integration",
          "Heat pump / SG-Ready support",
          "Controllable-load scenarios",
          "User preference handling",
          "Fallback behavior",
          "Commissioning validation",
        ],
      },
      {
        version: "Phase 3",
        title: "Dynamic tariff readiness",
        items: [
          "Tariff signal ingestion",
          "Tariff-aware control logic",
          "Battery/EV/heat-pump optimization boundaries",
          "User communication",
          "Service diagnosis for tariff-driven behavior",
        ],
      },
      {
        version: "Phase 4",
        title: "§14a and SMGW readiness",
        items: [
          "Controllability scenarios",
          "Smart Meter Gateway / CLS path readiness",
          "VNB/GWA/MSB dependency mapping",
          "FNN Steuerbox context",
          "Compliance and certification planning",
          "Fallback and override logic",
        ],
      },
      {
        version: "Phase 5",
        title: "Gen2 platform direction",
        items: [
          "Stronger device abstraction",
          "Multi-vendor support",
          "Improved installer tooling",
          "Smarter diagnostics",
          "Regulatory readiness",
          "VPP/flexibility foundation without overpromising market participation",
        ],
      },
      {
        version: "Phase 6",
        title: "Future VPP readiness",
        items: [
          "Telemetry quality",
          "Controllability confidence",
          "User consent and transparency model",
          "Aggregator/EMT role context",
          "Fleet-level readiness assumptions",
          "Clear separation between home optimization and market participation",
        ],
      },
    ],
    productTakeaway: {
      judgment:
        "Recognized that HEMS product leverage sits at the boundaries — device abstraction, installer commissioning, and controllability sequencing — more than in any single visible feature.",
      tradeoff:
        "Prioritized local-first reliability and installer trust over faster feature breadth, accepting a slower path to a fully automated experience in exchange for a system homeowners could actually trust.",
      businessRelevance:
        "Directly shaped whether §14a controllability and Smart Meter Gateway readiness became roadmap-sequenced work instead of a late compliance scramble.",
      complexity:
        "Required reconciling homeowner comfort, installer reality, device OEM constraints, grid operator requirements, and regulatory timelines inside one coherent roadmap.",
    },
  },
  // ---------------------------------------------------------------------
  // 3. Regulatory Impact Agent
  // ---------------------------------------------------------------------
  {
    slug: "regulatory-impact-agent",
    title: "Regulatory Impact Agent",
    domain: "Energy / Regulation / AI Decisioning",
    domainFilter: "energy-regulation",
    oneLiner:
      "Maps regulatory changes to affected product capabilities, roadmap actions, risk levels, owners, and business deadlines.",
    tags: [
      "Regulatory intelligence",
      "RAG",
      "Impact mapping",
      "Risk scoring",
      "Product backlog",
      "Compliance workflows",
    ],
    businessProblem:
      "Energy product teams need to translate regulation into concrete product decisions without losing accountability.",
    outcome:
      "Converts regulatory documents into affected capabilities, owners, deadlines, risks, and recommended next actions.",
    accent: "risk",

    positioning: "Regulation-to-product impact system for energy teams.",
    strategicContext:
      "Energy markets change regulation constantly — tariff structures, grid codes, VPP participation rules, metering requirements. Product teams are expected to translate legal text into roadmap decisions, but the interpretation step is slow, inconsistent, and easy to get wrong in a way that creates real compliance exposure. Regulatory Impact Agent is a product strategy artifact that demonstrates how to design an AI system for this exact problem: extract structured impact from unstructured regulation, map it to owned product capabilities, and hand a compliance-sensitive decision to a human reviewer with full context rather than a black-box answer.",
    productChallenge:
      "Energy companies face frequent regulatory change across markets, tariffs, and grid participation rules. Product teams must understand what changed, which product capabilities are affected, what customer or market impact exists, and what needs to be built or changed — and they must do it under deadline pressure with legal exposure attached. Manual interpretation today means a regulatory affairs lead reads a document, writes a summary, and a product manager guesses at downstream impact separately. That handoff is slow, drops context, and creates execution risk: capabilities get missed, deadlines slip, and accountability for the interpretation itself is unclear.",
    targetUsers: [
      {
        role: "Energy Product Manager",
        description:
          "Needs to know exactly which product capabilities a new regulation touches, not just a summary of the legal text.",
      },
      {
        role: "Regulatory Affairs Lead (internal stakeholder)",
        description:
          "Owns interpretation accuracy and needs the AI output to be a starting point for review, not a final answer.",
      },
      {
        role: "Compliance Manager (internal stakeholder)",
        description: "Tracks deadlines and severity across many simultaneous regulatory changes and needs a portfolio view.",
      },
      {
        role: "VPP / BESS Product Owner",
        description: "Manages virtual power plant and battery storage participation rules that shift frequently across markets.",
      },
      {
        role: "Strategy Lead (internal stakeholder)",
        description: "Uses impact mapping to prioritize which regulatory changes require immediate roadmap response versus monitoring.",
      },
    ],
    productStrategy:
      "The product bet is that regulatory risk is a mapping problem, not a summarization problem: connecting obligations directly to owned product capabilities and deadlines turns a legal-reading exercise into a trackable, assignable action plan.",
    workflow: [
      {
        title: "Regulation / document upload",
        description: "A new regulatory publication, amendment, or grid code update is ingested as source text.",
      },
      {
        title: "Entity extraction",
        description: "The agent extracts obligations, effective dates, affected market segments, and referenced standards.",
      },
      {
        title: "Affected capability mapping",
        description: "Extracted entities are matched against a catalog of internal product capabilities via retrieval over capability documentation.",
      },
      {
        title: "Risk / deadline scoring",
        description: "Each affected capability is scored by severity and urgency based on deadline proximity and exposure.",
      },
      {
        title: "Product backlog recommendation",
        description: "The agent drafts backlog-ready items: capability, required change, suggested owner, and target date.",
      },
      {
        title: "Human review",
        description: "Regulatory affairs and product leads validate or correct the mapping before anything enters the roadmap.",
      },
      {
        title: "Action plan",
        description: "Approved items are published as a tracked action plan with owners and deadlines.",
      },
    ],
    aiSystem: [
      {
        title: "RAG over regulation and internal capability docs",
        description:
          "Used where explainability and traceability matter: regulatory text and internal capability documentation are both retrieved, so mapping is grounded in what the organization actually owns.",
      },
      {
        title: "Structured extraction",
        description: "Obligations, dates, and scope are extracted into a structured schema rather than left as free text summary.",
      },
      {
        title: "Risk scoring",
        description: "A transparent scoring model combines deadline proximity, exposure, and confidence to prioritize review order.",
      },
      {
        title: "Product capability mapping",
        description: "Regulatory obligations are linked to specific, named product capabilities and their owners.",
      },
      {
        title: "Human review for legal/regulatory sensitivity",
        description: "Compliance decisions are never auto-published. The agent proposes; regulatory affairs and product leads approve.",
      },
      {
        title: "Roadmap action generation",
        description: "Validated mappings are converted directly into backlog-ready items rather than a report that needs re-translation.",
      },
    ],
    aiNotUsed:
      "AI is not used to make the final compliance determination or to auto-publish a mapping. Legal and regulatory accountability stays with a named human reviewer; the model proposes a structured starting point, never a final answer.",
    architectureFraming:
      "The architecture treats regulation as an input to a mapping pipeline, not a document to file away. Every stage moves the system closer to a backlog-ready, owned, dated action — the actual unit of work a product or compliance team needs.",
    decisionPipeline: [
      "Regulatory documents, amendments, and grid code updates",
      "Entity extraction mapped to owned product capabilities",
      "RAG over regulation and the internal capability catalog",
      "Regulatory affairs and product lead validation before publishing",
      "Backlog-ready action items with owner and target date",
      "Time to impact assessment, action-plan completeness",
    ],
    techStack: [
      {
        category: "Document Processing",
        tools: "Regulation / document ingestion",
        relevance: "Turns unstructured regulatory text into a source the mapping pipeline can work from.",
      },
      {
        category: "AI / Retrieval",
        tools: "RAG, vector search",
        relevance: "Grounds capability mapping in the organization's actual capability catalog, not a generic taxonomy.",
      },
      {
        category: "Decision Logic",
        tools: "Entity extraction, capability mapping, deadline/risk scoring",
        relevance: "Converts legal text into a structured, prioritized set of affected capabilities.",
      },
      {
        category: "Workflow Output",
        tools: "Backlog/action generation, human review trail",
        relevance: "Makes the output backlog-ready rather than one more document needing a second interpretation pass.",
      },
    ],
    decisions: [
      {
        decision: "Focus the product on impact mapping, not summarization.",
        why: "Product and compliance teams already produce summaries; what's missing is a structured link from obligation to owned capability.",
        tradeoff: "Requires a maintained internal capability catalog to map against, which is its own ongoing cost.",
        impact: "Output is directly actionable instead of one more document that needs a second round of interpretation.",
      },
      {
        decision: "Separate the AI-generated mapping from the final compliance determination.",
        why: "Legal and regulatory accountability can't sit with a model, regardless of how strong its output looks.",
        tradeoff: "Every mapping requires a human review step before anything is published or actioned.",
        impact: "Keeps the system usable inside a regulated environment without diluting who is accountable for being wrong.",
      },
      {
        decision: "Score by deadline proximity and exposure, not by document chronology.",
        why: "Not all regulatory changes carry equal urgency; a north-star of 'documents processed' would hide the ones that actually matter.",
        tradeoff: "The scoring model needs regular calibration against real regulatory outcomes to stay trustworthy.",
        impact: "Review effort goes to the highest-exposure items first instead of whatever arrived most recently.",
      },
      {
        decision: "Make the output backlog-ready by default instead of a report.",
        why: "The gap between 'interpreted' and 'in the backlog' is where regulatory risk usually gets lost in practice.",
        tradeoff: "Requires tighter integration with existing roadmap and backlog tooling than a standalone report would.",
        impact: "Shortens the path from regulation to shipped compliance work, which is the metric that actually matters to leadership.",
      },
      {
        decision: "Build the capability-mapping layer rather than buy a generic regulatory-monitoring tool.",
        why: "Off-the-shelf regulatory trackers surface changes but don't know what a specific organization's product actually owns.",
        tradeoff: "Requires investment in and maintenance of an internal capability catalog that a bought tool wouldn't need.",
        impact: "The mapping is grounded in what the organization can actually act on, not a generic industry taxonomy.",
      },
      {
        decision: "Exclude automated ingestion from regulator feeds and cross-jurisdiction modeling from MVP scope.",
        why: "Proving the mapping and scoring logic on manually uploaded documents has to work before automating intake.",
        tradeoff: "Early users still upload documents manually rather than getting a fully passive feed.",
        impact: "Keeps the MVP scoped to the highest-uncertainty part of the system — will the mapping actually be trusted — before investing in intake automation.",
      },
    ],
    mvpScope: {
      included: [
        "Document upload and structured entity extraction",
        "Capability mapping via retrieval over an internal capability catalog",
        "Deadline/risk scoring and backlog-ready action drafting",
        "Regulatory and product reviewer approval workflow",
      ],
      excluded: [
        "Automated ingestion from regulator publication feeds",
        "Multi-jurisdiction capability catalogs",
        "Scenario modeling for draft/pending regulation",
      ],
    },
    measurementFocus: [
      {
        label: "Regulatory impact coverage",
        description: "Share of extracted obligations mapped to a specific, owned product capability.",
      },
      {
        label: "Deadline visibility",
        description: "Whether every obligation carries a tracked deadline instead of living in an inbox or a static document.",
      },
      {
        label: "Backlog readiness",
        description: "How close a generated action item is to backlog-ready without a second round of interpretation.",
      },
      {
        label: "Cross-team accountability",
        description: "Whether regulatory affairs and product both have a named owner on record for each mapped item.",
      },
    ],
    riskDistribution: [
      { name: "Tariff & pricing rules", value: 30, color: "#f59e0b" },
      { name: "Grid participation (VPP/BESS)", value: 28, color: "#818cf8" },
      { name: "Metering & data reporting", value: 24, color: "#10b981" },
      { name: "Consumer protection", value: 18, color: "#ef4444" },
    ],
    productModules: [
      {
        name: "Regulation Intake",
        purpose: "Ingests regulatory documents, consultation papers, or policy changes.",
        primaryUser: "Regulatory Affairs / Product Manager",
        productValue: "Creates a structured entry point for regulation-to-product analysis.",
        icon: "inbox",
        layer: "Operator View",
      },
      {
        name: "Obligation & Entity Extraction",
        purpose: "Extracts affected obligations, deadlines, market actors, assets, and control requirements.",
        primaryUser: "Compliance Lead / Product Owner",
        productValue: "Reduces ambiguity in regulatory interpretation.",
        icon: "fileSearch",
        layer: "Decision Layer",
      },
      {
        name: "Product Capability Mapping",
        purpose: "Maps regulatory changes to affected product features, integrations, devices, and workflows.",
        primaryUser: "Energy Product Manager",
        productValue: "Turns regulation into product scope.",
        icon: "workflow",
        layer: "Decision Layer",
      },
      {
        name: "Risk & Deadline Prioritization",
        purpose: "Scores urgency, compliance risk, customer impact, and roadmap pressure.",
        primaryUser: "Product Leadership / Strategy Lead",
        productValue: "Helps sequence the roadmap under regulatory pressure.",
        icon: "alertTriangle",
        layer: "Insights Layer",
      },
      {
        name: "Backlog Action Generator",
        purpose: "Converts impact findings into backlog-ready actions with owner, priority, and rationale.",
        primaryUser: "Product Owner / Delivery Lead",
        productValue: "Bridges regulatory analysis and execution.",
        icon: "listTodo",
        layer: "Operator View",
      },
    ],
    roadmap: [
      {
        version: "V1",
        title: "Structured impact mapping MVP",
        items: ["Document extraction and entity tagging", "Capability mapping via RAG", "Reviewer approval workflow"],
      },
      {
        version: "V2",
        title: "Portfolio compliance tracking",
        items: [
          "Cross-market deadline dashboard",
          "Historical accuracy tracking on prior mappings",
          "Multi-jurisdiction capability catalogs",
        ],
      },
      {
        version: "V3",
        title: "Proactive regulatory monitoring",
        items: [
          "Automated ingestion from regulator publication feeds",
          "Early-warning alerts on draft/pending regulation",
          "Scenario modeling for anticipated rule changes",
        ],
      },
    ],
    productTakeaway: {
      judgment:
        "Identified that the real product gap wasn't regulatory monitoring — teams already get alerted to changes — it was the translation step from legal text to an owned, dated action.",
      tradeoff:
        "Prioritized structured, backlog-ready mapping over faster free-text summarization, accepting the ongoing cost of maintaining a capability catalog in exchange for output that's directly actionable.",
      businessRelevance:
        "Directly shortens the path from regulatory change to compliant product behavior, which is the metric that actually protects the business from exposure and missed deadlines.",
      complexity:
        "Required reconciling regulatory affairs' need for interpretive accuracy with product's need for assignable, dated action items, while keeping legal accountability unambiguous throughout.",
    },
  },

  // ---------------------------------------------------------------------
  // 4. HomeNet Assurance MVP
  // ---------------------------------------------------------------------
  {
    slug: "homenet-assurance",
    title: "HomeNet Assurance MVP",
    domain: "Telecom / Home Connectivity",
    domainFilter: "telecom-connectivity",
    oneLiner:
      "Connects router, mesh, Wi-Fi, and device signals to root-cause diagnosis, remediation workflows, support guidance, and customer-impact visibility.",
    tags: [
      "Telemetry",
      "Diagnostics",
      "Customer experience",
      "Issue classification",
      "Remediation",
      "Support deflection",
    ],
    businessProblem:
      "Home connectivity teams struggle to connect technical network events with customer experience and support impact.",
    outcome:
      "Turns router, mesh, and device signals into root-cause diagnosis, remediation recommendations, and verification.",
    accent: "value",
    githubUrl: "https://github.com/YashawantParab/homenet-assurance",
    liveUrl: "https://homenet-assurance.vercel.app",

    positioning: "Closed-loop connectivity assurance product for telecom teams.",
    strategicContext:
      "Most telecom operators find out about a home connectivity problem when the customer calls in already frustrated. HomeNet Assurance is a concept-to-MVP case study that shows how to close that loop: telemetry from routers and mesh devices is classified into likely root causes, support agents get an explainable diagnosis instead of a raw alert, and every fix is verified rather than assumed. This case study shows product thinking that connects a technical signal all the way through to customer experience and support cost — the discipline telecom product organizations most need from a senior PM in this space.",
    productChallenge:
      "Home connectivity teams often learn about a customer's Wi-Fi or connectivity problem only after the customer complains, by which point the experience has already degraded and a support cost has already been incurred. Router, mesh, and device telemetry exists, but it typically sits in a network operations view disconnected from customer experience and support tooling. Product and support teams need earlier detection, a reliable root-cause diagnosis rather than a raw alert, and a way to guide remediation and confirm it actually worked — without turning every household into a truck roll.",
    targetUsers: [
      {
        role: "Home Connectivity Product Manager",
        description:
          "Owns the end-to-end experience from router telemetry to customer-facing resolution and needs to reduce repeat complaints.",
      },
      {
        role: "Network Operations Team (internal stakeholder)",
        description: "Monitors infrastructure health and needs household-level issues separated from broader network events.",
      },
      {
        role: "Customer Support Agent",
        description: "Handles the live call and needs an explainable diagnosis and a clear next step, not a raw telemetry dump.",
      },
      {
        role: "Field Service Team (internal stakeholder)",
        description: "Dispatched only when remote remediation fails, and needs confidence that a truck roll is actually necessary.",
      },
      {
        role: "Router / Mesh Platform Owner (internal stakeholder)",
        description: "Owns the CPE and firmware roadmap and needs aggregated issue data to prioritize platform fixes.",
      },
    ],
    productStrategy:
      "The product bet is that closing the loop between network telemetry and customer experience — diagnosis, remediation, and verification in one flow — reduces support cost and repeat complaints more than better monitoring alone.",
    workflow: [
      {
        title: "Telemetry ingestion",
        description: "Router, mesh node, and connected-device signals (signal strength, drop events, throughput, firmware state) are ingested continuously.",
      },
      {
        title: "Issue detection",
        description: "Anomalies are flagged against household-level baselines rather than fixed network-wide thresholds.",
      },
      {
        title: "Root-cause classification",
        description: "Rules plus a classification model narrow the likely cause: interference, coverage gap, firmware, congestion, or device-specific fault.",
      },
      {
        title: "Recommended remediation",
        description: "A specific fix is proposed — channel change, mesh node placement, firmware update, or device reset — with expected outcome.",
      },
      {
        title: "Customer / support action",
        description: "The remediation is either pushed remotely, guided through self-service, or handed to a support agent with full context.",
      },
      {
        title: "Verification",
        description: "Post-fix telemetry confirms whether the issue actually resolved rather than assuming success from the ticket close.",
      },
      {
        title: "CX impact tracking",
        description: "Resolved and unresolved cases roll up into support deflection, repeat-complaint, and quality-score metrics.",
      },
    ],
    aiSystem: [
      {
        title: "Signal classification",
        description: "Household telemetry patterns are classified into a defined set of likely root causes with a confidence score.",
      },
      {
        title: "Rule-based diagnostics",
        description: "Known deterministic fault patterns (firmware version conflicts, known interference bands) are matched with rules before invoking model reasoning.",
      },
      {
        title: "LLM explanation for support agents",
        description: "Classification output is translated into a plain-language diagnosis and a suggested script for the support agent.",
      },
      {
        title: "Confidence score",
        description: "Every diagnosis is shown with a confidence level so agents know when to trust it versus dig further.",
      },
      {
        title: "Closed-loop verification",
        description: "The system re-checks telemetry after a fix is applied instead of marking the case resolved on a support agent's say-so.",
      },
      {
        title: "Escalation logic",
        description: "Low-confidence or repeat-failure cases escalate to field service or network operations automatically.",
      },
    ],
    aiNotUsed:
      "AI is not used to auto-close a case or to skip verification — a diagnosis is only ever a recommendation, and resolution is confirmed by re-checked telemetry, not inferred from a support agent's note.",
    architectureFraming:
      "The architecture is designed around closing a loop that's normally open: most telemetry systems stop at detection. This one carries a household issue through diagnosis, remediation, and confirmed verification, because a closed ticket that didn't fix the problem is worse than an open one.",
    decisionPipeline: [
      "Router, mesh, and device telemetry signals",
      "Household-level anomaly detection against personal baselines",
      "Rules-plus-classification root-cause diagnosis with confidence score",
      "Agent-facing explanation panel supports support judgment",
      "Remote push, guided self-service, or agent-assisted remediation",
      "Verified resolution rate, support deflection, repeat-complaint reduction",
    ],
    techStack: [
      {
        category: "Data Model",
        tools: "Router / CPE / mesh / device telemetry",
        relevance: "Gives the diagnosis layer a household-level baseline instead of a network-wide average.",
      },
      {
        category: "Decision Logic",
        tools: "Issue classification, root-cause diagnosis",
        relevance: "Turns a raw anomaly into a specific, explainable cause an agent can act on.",
      },
      {
        category: "Workflow",
        tools: "Remediation recommendations, verification loop",
        relevance: "Closes the loop between a proposed fix and a confirmed outcome.",
      },
      {
        category: "Product Layer",
        tools: "Support-agent explanation, customer-experience impact view",
        relevance: "Translates telemetry into something a support agent and a product lead can both act on.",
      },
    ],
    decisions: [
      {
        decision: "Diagnose root cause instead of surfacing a raw anomaly alert.",
        why: "A raw alert pushes interpretation work onto an already time-constrained support agent.",
        tradeoff: "Requires a maintained classification taxonomy and more upfront modeling effort than simple alerting.",
        impact: "Agents get a decision, not a data point, which shortens calls and improves consistency across agents.",
      },
      {
        decision: "Use a rules-plus-classification hybrid, not a pure model, for root-cause classification.",
        why: "Known deterministic fault patterns (firmware conflicts, known interference bands) don't need probabilistic judgment.",
        tradeoff: "Two systems to maintain instead of one, and they need to agree on precedence.",
        impact: "Keeps common, well-understood faults fast and reliable while reserving model reasoning for ambiguous cases.",
      },
      {
        decision: "Choose verified resolution rate, not ticket-close rate, as the north-star metric.",
        why: "A closed ticket is not the same as a fixed household connection, and ticket-close rate can be gamed by agents under pressure.",
        tradeoff: "Adds latency before a case can be marked resolved, since post-fix telemetry has to confirm it.",
        impact: "Produces a trustworthy resolution number instead of an inflated one that hides repeat complaints.",
      },
      {
        decision: "Build explainability specifically for support agents, not for engineers.",
        why: "Agents need to trust and explain a diagnosis to a customer in real time, not read a technical log.",
        tradeoff: "Adds a translation layer between raw model output and the agent-facing UI.",
        impact: "Improves first-contact resolution because agents aren't guessing at what the system found.",
      },
      {
        decision: "Prioritize the highest-volume repeat fault patterns first, and accept weaker long-tail coverage in v1.",
        why: "A small number of fault types typically drive a disproportionate share of complaints and support cost.",
        tradeoff: "Rare, long-tail issues get comparatively less coverage and lower-confidence diagnoses initially.",
        impact: "Concentrates limited engineering and product effort where it reduces the most support volume fastest.",
      },
      {
        decision: "Exclude automatic field-service dispatch from MVP scope.",
        why: "Remote and self-service remediation needed to prove out before adding a costly, hard-to-reverse truck-roll trigger.",
        tradeoff: "Field service still gets a manual handoff rather than an automated one in v1.",
        impact: "Avoids the highest-cost failure mode — an unnecessary truck roll — while the diagnosis model is still being trusted.",
      },
    ],
    mvpScope: {
      included: [
        "Household-level anomaly detection against personal baselines",
        "Rules-plus-classification root-cause diagnosis with confidence scoring",
        "Agent-facing explanation panel and guided self-service remediation",
        "Post-fix telemetry verification loop",
      ],
      excluded: [
        "Automated field-service dispatch",
        "Firmware/platform-level aggregation for CPE roadmap input",
        "Proactive pre-degradation customer notifications",
      ],
    },
    measurementFocus: [
      {
        label: "Root-cause accuracy",
        description: "Whether the diagnosed cause matches what post-fix telemetry actually confirms.",
      },
      {
        label: "Resolution speed",
        description: "Time from anomaly detection to a confirmed, verified fix.",
      },
      {
        label: "Repeat issue reduction",
        description: "Fewer repeat contacts from the same household after a fix is marked resolved.",
      },
      {
        label: "Support efficiency",
        description: "How much of a case an agent can resolve with a pre-assembled diagnosis instead of raw telemetry.",
      },
    ],
    riskDistribution: [
      { name: "Coverage gap", value: 32, color: "#818cf8" },
      { name: "Interference", value: 26, color: "#f59e0b" },
      { name: "Firmware", value: 22, color: "#10b981" },
      { name: "Device-specific", value: 20, color: "#ef4444" },
    ],
    productModules: [
      {
        name: "Home Network Health View",
        purpose: "Shows router, mesh, Wi-Fi, device, and connectivity health in one place.",
        primaryUser: "Home Connectivity Product Manager / Support Lead",
        productValue: "Converts technical telemetry into customer experience visibility.",
        icon: "activity",
        layer: "Insights Layer",
      },
      {
        name: "Issue Detection Engine",
        purpose: "Detects repeated drops, weak Wi-Fi zones, mesh instability, device congestion, and CPE anomalies.",
        primaryUser: "Network Operations / Support Agent",
        productValue: "Finds issues before or during customer escalation.",
        icon: "radar",
        layer: "Decision Layer",
      },
      {
        name: "Root-Cause Diagnosis",
        purpose: "Classifies likely causes such as coverage, interference, device load, firmware, or WAN instability.",
        primaryUser: "Support Agent / Field Service",
        productValue: "Reduces guesswork and improves first-contact resolution.",
        icon: "stethoscope",
        layer: "Decision Layer",
      },
      {
        name: "Remediation Workflow",
        purpose: "Recommends actions such as channel change, mesh repositioning, firmware check, reboot, or escalation.",
        primaryUser: "Support Agent / Customer Operations",
        productValue: "Turns diagnosis into guided resolution.",
        icon: "wrench",
        layer: "Operator View",
      },
      {
        name: "Verification Loop",
        purpose: "Confirms whether the issue improved after remediation.",
        primaryUser: "Product Operations / Support Lead",
        productValue: "Creates a closed-loop assurance model instead of one-time troubleshooting.",
        icon: "refreshCcw",
        layer: "Review Layer",
      },
    ],
    roadmap: [
      {
        version: "V1",
        title: "Diagnosis and remediation MVP",
        items: [
          "Household-level anomaly detection",
          "Root-cause classification with confidence scoring",
          "Agent-facing explanation panel",
        ],
      },
      {
        version: "V2",
        title: "Closed-loop verification at scale",
        items: [
          "Automated post-fix telemetry verification",
          "Self-service remediation flows for common faults",
          "Field service dispatch integration",
        ],
      },
      {
        version: "V3",
        title: "Predictive assurance",
        items: [
          "Early-warning detection before customer-noticeable degradation",
          "Firmware/platform-level issue aggregation for CPE roadmap input",
          "Proactive customer notifications tied to confirmed fixes",
        ],
      },
    ],
    productTakeaway: {
      judgment:
        "Saw that the missing piece wasn't better telemetry — operators already had plenty — it was connecting technical signal to a verified customer outcome and a support-agent-usable explanation.",
      tradeoff:
        "Traded ticket-close speed for a verified resolution rate by adding a post-fix telemetry check, accepting extra latency in exchange for a number leadership could actually trust.",
      businessRelevance:
        "Connects network engineering work directly to support cost and repeat-complaint reduction, the two levers telecom operators care about most in the connectivity experience.",
      complexity:
        "Required bridging network operations, support, and field service — three functions that don't naturally share data models — into one household-level view of the problem.",
    },
  },

  // ---------------------------------------------------------------------
  // 5. StreamOS Control Plane
  // ---------------------------------------------------------------------
  {
    slug: "streamos-control-plane",
    title: "StreamOS Control Plane",
    domain: "OTT / SmartTV / Platform Product",
    domainFilter: "ott-platform",
    oneLiner:
      "Helps platform teams manage playback quality, rollout risk, device fragmentation, release readiness, and rollback decisions.",
    tags: ["OTT", "SmartTV", "Rollout control", "Device fragmentation", "KPI monitoring", "Release readiness"],
    businessProblem:
      "Streaming platform teams deal with fragmented devices, inconsistent playback quality, and risky app rollouts.",
    outcome: "Helps product and platform teams decide when to release, pause, roll back, or investigate based on impact.",
    accent: "danger",
    githubUrl: "https://github.com/YashawantParab/ott-control-plane",
    liveUrl: "https://platform-dt.vercel.app",

    positioning: "OTT/SmartTV platform control product for release and quality decisions.",
    strategicContext:
      "OTT and SmartTV platforms ship into an unusually fragmented device landscape — different OS versions, player SDKs, certification requirements, and network conditions — where a release that's clean on one platform can silently break playback on another. StreamOS Control Plane is a product operating model focused on the release-decision problem specifically: it scores rollout risk by device segment, flags certification blockers, and gives product and engineering leaders one view to decide whether to continue, pause, or roll back a release. It shows governance thinking applied to platform releases, not just KPI monitoring.",
    productChallenge:
      "OTT and SmartTV products run across fragmented devices, OS versions, app versions, player SDKs, network conditions, and certification constraints imposed by device manufacturers and platform stores. A release that works cleanly on one platform segment can break playback, cause crashes, or fail certification on another, and by the time aggregate KPIs show a problem, a large share of the affected audience has already had a bad experience. Product teams need rollout control and decision visibility that's segmented by device and platform, not just a single blended dashboard that hides where the real risk sits.",
    targetUsers: [
      {
        role: "OTT Product Manager",
        description: "Owns release strategy across platforms and needs a clear go/pause/rollback signal, not just raw telemetry.",
      },
      {
        role: "SmartTV Platform Product Owner",
        description: "Manages certification and platform-specific constraints for individual TV manufacturer ecosystems.",
      },
      {
        role: "QA / Certification Lead (internal stakeholder)",
        description: "Tracks certification blockers and needs visibility into which device segments are at risk before submission.",
      },
      {
        role: "Playback Engineering Lead (internal stakeholder)",
        description: "Diagnoses playback failures and crash patterns and needs them segmented by device/OS/SDK combination.",
      },
      {
        role: "Customer Experience Lead (internal stakeholder)",
        description: "Cares about customer-impacted sessions and needs rollout decisions tied to actual audience exposure.",
      },
    ],
    productStrategy:
      "The product bet is that release risk in a fragmented device landscape is a segmentation problem: surfacing risk by device/OS segment, not blended KPIs, is what lets a team decide to pause or roll back before a large audience is affected.",
    workflow: [
      {
        title: "Platform / device signal ingestion",
        description: "Playback events, crash reports, and certification status are ingested per device, OS version, and app build.",
      },
      {
        title: "Playback / KPI monitoring",
        description: "Buffering rate, failure rate, and crash rate are tracked segmented by platform, not blended into one number.",
      },
      {
        title: "Release risk scoring",
        description: "A rollout risk score is computed per device segment based on anomaly magnitude and audience exposure.",
      },
      {
        title: "Certification / readiness check",
        description: "Known certification blockers and platform-specific constraints are checked against the current release build.",
      },
      {
        title: "Rollout / pause / rollback decision",
        description: "The system recommends continue, pause, or rollback per segment, with the reasoning shown alongside the recommendation.",
      },
      {
        title: "Impact tracking",
        description: "Customer-impacted sessions and resolution time are tracked to close the loop on every release decision.",
      },
    ],
    aiSystem: [
      {
        title: "Risk scoring based on device/platform anomalies",
        description: "Playback and crash anomalies are scored relative to per-segment historical baselines rather than a single global threshold.",
      },
      {
        title: "LLM-generated release notes and incident summaries",
        description: "Raw metric deltas are turned into a plain-language incident summary for product and leadership review.",
      },
      {
        title: "Rules for rollout thresholds",
        description: "Hard rollback thresholds (crash rate, failure rate ceilings) are enforced deterministically, not left to model discretion.",
      },
      {
        title: "Human approval for rollback/release decisions",
        description: "The system recommends; a release owner confirms pause, rollback, or continued rollout.",
      },
      {
        title: "Audit trail for release governance",
        description: "Every release decision, the data behind it, and who approved it is retained for post-incident review.",
      },
    ],
    aiNotUsed:
      "AI is not used to make the rollback call itself, and it does not override hard crash/failure thresholds. It summarizes and scores; a release owner makes the continue/pause/rollback decision.",
    architectureFraming:
      "The architecture exists to prevent one failure mode: a release that looks healthy in blended KPIs while quietly breaking a specific device segment. Every stage keeps risk segmented until a human decision-maker chooses to act on it.",
    decisionPipeline: [
      "Device, OS, and app-version playback and crash signals",
      "Per-segment rollout risk scoring against certification readiness",
      "LLM incident summaries; hard thresholds enforced by rules",
      "Release owner confirms continue, pause, or rollback",
      "Staged rollout, pause, or rollback execution",
      "Time to rollback decision, customer-impacted sessions avoided",
    ],
    techStack: [
      {
        category: "Data Model",
        tools: "Device / OS / app-version / playback signals",
        relevance: "Keeps risk segmented by device and platform instead of blended into one topline number.",
      },
      {
        category: "Decision Logic",
        tools: "Release readiness, canary/staged rollout, rollback thresholds",
        relevance: "Turns raw telemetry into a clear continue/pause/rollback recommendation.",
      },
      {
        category: "Product Workflow",
        tools: "Incident log, platform decision board, customer-impact measurement",
        relevance: "Gives product and engineering one shared view to act on instead of separately-tracked data.",
      },
    ],
    decisions: [
      {
        decision: "Focus on rollout decisions, not generic observability.",
        why: "Dashboards already exist across most platform teams; what's missing is a clear go/pause/rollback recommendation tied to real risk.",
        tradeoff: "Narrower scope than a full observability platform, so it complements rather than replaces existing monitoring.",
        impact: "Makes the tool decision-oriented — something a release owner acts on — instead of another screen to passively watch.",
      },
      {
        decision: "Track risk by device and OS segment, explicitly, instead of a single blended KPI.",
        why: "Aggregate KPIs hide segment-specific failures until they've already affected a large share of the audience.",
        tradeoff: "More dimensions to model, visualize, and reason about than one topline number.",
        impact: "Surfaces platform-specific problems while the affected audience is still small enough to contain.",
      },
      {
        decision: "Enforce rollback thresholds as hard rules, not model-driven discretion.",
        why: "Crash and failure ceilings are known risk lines that shouldn't depend on a model's interpretation of the moment.",
        tradeoff: "Less adaptive than a fully learned scoring model that could weigh context.",
        impact: "Keeps rollback decisions predictable and defensible to engineering leadership under incident pressure.",
      },
      {
        decision: "Choose time-to-rollback-decision as a north-star metric alongside customer-impacted sessions avoided.",
        why: "Speed of the decision and size of the blast radius are the two variables that actually determine incident cost.",
        tradeoff: "Requires instrumenting decision timestamps, not just system metrics, which most teams don't track today.",
        impact: "Ties the tool's value directly to incident cost instead of an abstract quality score.",
      },
      {
        decision: "Put certification readiness and live playback telemetry in one shared view for product and engineering.",
        why: "Release decisions get delayed when product and engineering are working from different data sources under deadline pressure.",
        tradeoff: "Requires reconciling metrics the two functions have historically tracked and defined differently.",
        impact: "Shortens the time from anomaly detection to an aligned rollout decision instead of a cross-team data reconciliation exercise.",
      },
      {
        decision: "Exclude predictive, pre-rollout risk scoring from MVP scope.",
        why: "The segmented, real-time risk model needs to prove reliable on live data before extending it to predict issues that haven't happened yet.",
        tradeoff: "V1 catches problems as they emerge in canary/staged rollout rather than before rollout starts.",
        impact: "Avoids shipping a predictive model whose false-positive rate could erode trust in the whole system before it's earned.",
      },
    ],
    mvpScope: {
      included: [
        "Per-segment playback and crash monitoring",
        "Rule-based rollback thresholds",
        "Certification blocker checks against the current build",
        "Manual rollback approval workflow with a shared product/engineering view",
      ],
      excluded: [
        "Predictive, pre-rollout risk scoring from canary data",
        "Automated staged-rollout recommendations by device tier",
        "Historical incident similarity search",
      ],
    },
    measurementFocus: [
      {
        label: "Release readiness visibility",
        description: "Whether certification blockers and per-segment risk are visible in one place before a release ships.",
      },
      {
        label: "Rollback decision speed",
        description: "Time from an anomaly appearing to a confirmed continue/pause/rollback decision.",
      },
      {
        label: "Device risk coverage",
        description: "Share of device/OS segments with an active risk score, not just a blended platform-wide number.",
      },
      {
        label: "Playback quality stability",
        description: "Whether a release's playback and crash behavior stays within threshold across every device segment, not just in aggregate.",
      },
    ],
    riskDistribution: [
      { name: "Playback failure", value: 30, color: "#ef4444" },
      { name: "Crash rate", value: 27, color: "#f59e0b" },
      { name: "Certification blocker", value: 24, color: "#818cf8" },
      { name: "Network/CDN variance", value: 19, color: "#10b981" },
    ],
    productModules: [
      {
        name: "Device & OS Fragmentation View",
        purpose: "Tracks app quality across device families, OS versions, app versions, and player environments.",
        primaryUser: "OTT Product Manager / Platform Lead",
        productValue: "Makes fragmentation visible before release decisions.",
        icon: "monitorSmartphone",
        layer: "Insights Layer",
      },
      {
        name: "Playback Quality Monitor",
        purpose: "Tracks startup failure, buffering, crash rate, playback errors, and session impact.",
        primaryUser: "Playback Engineering / Product Operations",
        productValue: "Links technical quality to customer experience.",
        icon: "playCircle",
        layer: "Insights Layer",
      },
      {
        name: "Release Readiness Board",
        purpose: "Combines certification blockers, QA status, platform risk, and rollout readiness.",
        primaryUser: "Product Owner / QA Lead",
        productValue: "Improves go/no-go release decisions.",
        icon: "clipboardCheck",
        layer: "Decision Layer",
      },
      {
        name: "Rollout & Canary Control",
        purpose: "Supports staged rollout, hold, expand, pause, or rollback decisions.",
        primaryUser: "Platform Product Manager / Engineering Lead",
        productValue: "Reduces blast radius from platform-specific failures.",
        icon: "rocket",
        layer: "Operator View",
      },
      {
        name: "Incident & Decision Log",
        purpose: "Records release decisions, rollback triggers, affected devices, and business impact.",
        primaryUser: "Product Leadership / Engineering Manager",
        productValue: "Creates accountability across product and engineering.",
        icon: "history",
        layer: "Review Layer",
      },
    ],
    roadmap: [
      {
        version: "V1",
        title: "Segmented rollout risk MVP",
        items: [
          "Per-segment playback and crash monitoring",
          "Rule-based rollback thresholds",
          "Manual rollback approval workflow",
        ],
      },
      {
        version: "V2",
        title: "Certification-aware release governance",
        items: [
          "Certification blocker detection pre-submission",
          "Cross-platform release readiness scoring",
          "Incident summary generation for leadership review",
        ],
      },
      {
        version: "V3",
        title: "Predictive rollout intelligence",
        items: [
          "Predictive risk scoring before full rollout based on canary segments",
          "Automated staged rollout recommendations by device tier",
          "Historical incident similarity search for faster triage",
        ],
      },
    ],
    productTakeaway: {
      judgment:
        "Recognized that the failure mode worth designing against wasn't 'no monitoring,' it was monitoring that blends device segments together and hides risk until it's already widespread.",
      tradeoff:
        "Chose hard, deterministic rollback thresholds over a more adaptive model-driven score, trading some responsiveness for a decision that's predictable and defensible under incident pressure.",
      businessRelevance:
        "Reduces the audience exposed to a bad release and shortens the time to a rollback decision, the two variables that determine how expensive a platform incident actually gets.",
      complexity:
        "Required getting product, QA/certification, and playback engineering to work from one shared readiness view instead of three separately-tracked data sets, especially under release-deadline pressure.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const domainFilters: { value: Project["domainFilter"]; label: string }[] = [
  { value: "ai-infrastructure", label: "AI infrastructure / evaluation" },
  { value: "adtech-campaign-ops", label: "AdTech / campaign ops" },
  { value: "energy-hems", label: "Energy / HEMS" },
  { value: "energy-regulation", label: "Energy / regulation" },
  { value: "telecom-connectivity", label: "Telecom / connectivity" },
  { value: "ott-platform", label: "OTT / platform" },
];
