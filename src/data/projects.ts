import type { Project } from "@/types/project";

export const projects: Project[] = [
  // ---------------------------------------------------------------------
  // 1. AdOps Signal
  // ---------------------------------------------------------------------
  {
    slug: "adops-signal",
    title: "AdOps Signal",
    domain: "AdTech / AI Governance",
    domainFilter: "ai-governance",
    oneLiner:
      "AI control layer for campaign risk, policy checks, delivery anomalies, and human-in-the-loop AdOps approvals.",
    tags: [
      "RAG",
      "pgvector",
      "Policy reasoning",
      "Audit logs",
      "Approval workflows",
      "FastAPI",
      "Next.js",
      "Postgres",
    ],
    businessProblem:
      "Campaign teams face underdelivery, brand-safety risk, policy ambiguity, and manual approval bottlenecks.",
    outcome:
      "Transforms campaign signals into explainable risk decisions, recommended actions, and auditable approvals.",
    accent: "ai",
    liveDemoUrl: "#",
    githubUrl: "#",
    positioning:
      "AI governance and decisioning layer for AdOps teams managing campaign delivery risk, brand safety, policy ambiguity, and approval workflows.",
    executiveSummary:
      "AdOps teams sit at the intersection of revenue, brand safety, and policy compliance, but they typically make high-stakes calls from scattered dashboards and tribal knowledge. AdOps Signal is a production-style MVP that shows how a Head of Product can reduce decision latency without removing accountability: campaign signals are triaged automatically, policy is checked against a governed knowledge base, and every recommendation carries a confidence score and an audit trail. Nothing ships without a human approval on high-risk calls. This case study demonstrates product judgment on where AI should assist versus decide, and how to design for enterprise trust from day one.",
    problemLong:
      "AdOps teams operate with scattered signals: campaign delivery gap, spend variance, publisher policy, brand safety, targeting setup, and creative or VAST tag issues. When these signals aren't connected, small problems compound into revenue loss, policy violations, client dissatisfaction, and manual escalation overload. Reviewing a single flagged campaign today means pulling data from a delivery dashboard, a policy wiki, a spend report, and a ticket queue, then applying judgment that varies by reviewer. The risk isn't just operational delay — it's inconsistent decisions on the exact area where AdOps organizations answer directly to legal, finance, and client trust teams.",
    targetUsers: [
      {
        role: "AdOps Manager",
        description:
          "Owns day-to-day campaign health and needs a single, trustworthy view of which campaigns require attention today.",
      },
      {
        role: "Campaign Manager",
        description:
          "Responsible for delivery and pacing on individual accounts, needs fast, explainable answers on why a campaign is flagged.",
      },
      {
        role: "Product Manager for AdTech Platform",
        description:
          "Owns the roadmap for internal tooling and needs to justify where automation reduces cost without increasing risk.",
      },
      {
        role: "Trust & Safety / Policy Reviewer",
        description:
          "Approves or rejects high-risk decisions and needs evidence, not just a verdict, to stay accountable to policy.",
      },
      {
        role: "Revenue Operations Lead",
        description:
          "Cares about revenue at risk and SLA exposure across the full campaign portfolio, not a single flagged case.",
      },
    ],
    workflow: [
      {
        title: "Campaign signal ingestion",
        description:
          "Delivery pacing, spend variance, targeting configuration, and creative metadata are normalized into a single campaign signal record.",
      },
      {
        title: "Policy / RAG check",
        description:
          "Signals are checked against a retrieval-augmented index of publisher policy, brand-safety guidelines, and internal SLA documentation.",
      },
      {
        title: "Risk classification",
        description:
          "Deterministic rules and LLM reasoning combine to classify the issue by type and severity, with a confidence score attached.",
      },
      {
        title: "Recommended action",
        description:
          "The system proposes a specific next action — pause, adjust pacing, escalate to policy, or no action — with a plain-language rationale.",
      },
      {
        title: "Human approval",
        description:
          "Medium- and high-risk recommendations route to the right reviewer before any change is applied.",
      },
      {
        title: "Audit log",
        description:
          "Every signal, recommendation, reviewer decision, and outcome is recorded for governance and post-hoc review.",
      },
      {
        title: "Impact tracking",
        description:
          "Resolved cases feed back into a portfolio-level view of revenue protected, SLA exposure, and reviewer throughput.",
      },
    ],
    aiSystem: [
      {
        title: "RAG over campaign and policy documents",
        description:
          "Publisher policy, brand-safety rules, and SLA terms are embedded and retrieved with pgvector so recommendations cite the specific clause behind a decision.",
      },
      {
        title: "Rules for deterministic checks",
        description:
          "Hard thresholds (pacing bands, spend variance, SLA deadlines) are enforced with rules, not left to model judgment.",
      },
      {
        title: "LLM for explanation and recommendation",
        description:
          "The LLM synthesizes rule output and retrieved policy into a reviewer-readable explanation and a recommended next action.",
      },
      {
        title: "Confidence scoring",
        description:
          "Each recommendation carries a confidence score derived from signal completeness and policy-match strength, shown directly to the reviewer.",
      },
      {
        title: "Human approval for high-risk decisions",
        description:
          "Automation stops at the recommendation. Anything touching spend, brand safety, or client-facing delivery requires sign-off.",
      },
      {
        title: "Audit trail for governance",
        description:
          "Full decision provenance — inputs, retrieved policy, model output, reviewer action — is stored for compliance review.",
      },
    ],
    architecture: [
      {
        layer: "Frontend",
        items: ["Next.js App Router", "Reviewer approval queue", "Campaign risk dashboard"],
      },
      {
        layer: "Backend / API",
        items: ["FastAPI service layer", "Rules engine", "LLM orchestration"],
      },
      {
        layer: "Database",
        items: ["Postgres for campaigns, decisions, and audit records"],
      },
      {
        layer: "Vector store",
        items: ["pgvector index over policy and SLA documents"],
      },
      {
        layer: "LLM provider abstraction",
        items: ["Model-agnostic reasoning layer with fallback provider support"],
      },
      {
        layer: "Auth / RBAC",
        items: ["Role-based access for AdOps, Policy Reviewer, and Revenue Ops"],
      },
      {
        layer: "Audit log",
        items: ["Immutable decision and approval history"],
      },
      {
        layer: "Integrations",
        items: ["Delivery/pacing feed", "Spend reporting", "Publisher policy documents"],
      },
    ],
    decisions: [
      {
        decision: "Do not fully automate campaign approvals.",
        why: "High revenue and brand-safety risk means an incorrect automated action is more costly than a slower reviewed one.",
        tradeoff: "Slower than full automation, and requires reviewer capacity.",
        impact: "Builds trust with operations and policy teams, which is a precondition for adoption.",
      },
      {
        decision: "Combine deterministic rules with LLM reasoning.",
        why: "Policy and SLA thresholds need to be enforced exactly; the LLM's role is explanation and judgment, not arithmetic.",
        tradeoff: "More implementation complexity than a single-model approach.",
        impact: "More reliable and defensible than a pure-LLM system.",
      },
      {
        decision: "Use audit logs from day one, not as a later add-on.",
        why: "AI-influenced decisions in a revenue and compliance context must be reviewable after the fact.",
        tradeoff: "More upfront data modeling effort.",
        impact: "Improves trust and enterprise readiness before the first real deployment.",
      },
      {
        decision: "Show business impact, not just a risk label.",
        why: "AdOps and revenue leaders act on dollars, SLA exposure, and delivery — not an abstract severity score.",
        tradeoff: "Requires explicit impact assumptions that must be labeled as estimates.",
        impact: "Connects AI output directly to the decisions leadership already cares about.",
      },
      {
        decision: "Route all medium- and high-risk cases through human-in-the-loop approval.",
        why: "Campaign decisions affect customers and revenue in ways that are hard to reverse.",
        tradeoff: "The system is an assistant to the reviewer, not an autonomous owner of the decision.",
        impact: "Adoption is realistic inside an organization that is accountable for outcomes.",
      },
    ],
    metrics: [
      {
        label: "Campaign review time",
        value: 62,
        unit: "% faster",
        description: "Simulated reduction in time to triage a flagged campaign versus manual review.",
      },
      {
        label: "High-risk decision coverage",
        value: 94,
        unit: "%",
        description: "Share of high-risk signals surfaced automatically before manual escalation.",
      },
      {
        label: "Approval throughput",
        value: 3.1,
        unit: "x",
        description: "Simulated increase in reviewer throughput with a pre-triaged approval queue.",
      },
      {
        label: "Manual escalation reduction",
        value: 41,
        unit: "%",
        description: "Modeled drop in tickets escalated without a clear next action attached.",
      },
    ],
    riskDistribution: [
      { name: "Delivery pacing", value: 34, color: "#22d3ee" },
      { name: "Brand safety", value: 26, color: "#ef4444" },
      { name: "Policy ambiguity", value: 22, color: "#f59e0b" },
      { name: "Spend variance", value: 18, color: "#10b981" },
    ],
    modules: [
      {
        title: "Risk queue",
        description: "Prioritized list of flagged campaigns with severity, confidence, and recommended action.",
      },
      {
        title: "Decision detail view",
        description: "Retrieved policy citations, rule outputs, and LLM rationale behind a single recommendation.",
      },
      {
        title: "Approval workspace",
        description: "Reviewer interface for approving, rejecting, or requesting more evidence on a recommendation.",
      },
      {
        title: "Portfolio impact view",
        description: "Revenue at risk, SLA exposure, and reviewer throughput across the full campaign book.",
      },
    ],
    roadmap: [
      {
        version: "V1",
        title: "Governed triage MVP",
        items: [
          "Rule-based signal classification",
          "RAG-backed policy explanation",
          "Manual approval queue",
        ],
      },
      {
        version: "V2",
        title: "Portfolio-level decisioning",
        items: [
          "Cross-campaign risk correlation",
          "Reviewer performance and SLA analytics",
          "Configurable escalation policies per client",
        ],
      },
      {
        version: "V3",
        title: "Adaptive governance",
        items: [
          "Feedback loop from reviewer overrides into rule tuning",
          "Predictive delivery-risk alerts before pacing breaks SLA",
          "Client-facing transparency reporting",
        ],
      },
    ],
    talkingPoints: {
      problem:
        "AdOps teams were making high-stakes brand-safety and revenue calls from disconnected tools with inconsistent judgment.",
      decision:
        "I combined deterministic policy rules with LLM-generated explanations and kept a human approval gate on every high-risk decision, instead of chasing full automation.",
      impact:
        "The design is built to cut triage time and raise consistency while keeping an auditable, reviewable trail — the thing enterprise buyers and compliance teams actually ask for.",
    },
  },

  // ---------------------------------------------------------------------
  // 2. Regulatory Impact Agent
  // ---------------------------------------------------------------------
  {
    slug: "regulatory-impact-agent",
    title: "Regulatory Impact Agent",
    domain: "Energy / Regulation / AI Decisioning",
    domainFilter: "energy-regulation",
    oneLiner:
      "AI agent that maps regulatory changes to affected products, risks, roadmap actions, and business impact.",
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
    liveDemoUrl: "#",
    githubUrl: "#",
    positioning:
      "AI agent that translates regulatory changes into product impact, affected capabilities, risk level, owners, backlog actions, and roadmap implications.",
    executiveSummary:
      "Energy markets change regulation constantly — tariff structures, grid codes, VPP participation rules, metering requirements. Product teams are expected to translate legal text into roadmap decisions, but the interpretation step is slow, inconsistent, and easy to get wrong in a way that creates real compliance exposure. Regulatory Impact Agent is a portfolio build that demonstrates how to design an AI system for this exact problem: extract structured impact from unstructured regulation, map it to owned product capabilities, and hand a compliance-sensitive decision to a human reviewer with full context rather than a black-box answer.",
    problemLong:
      "Energy companies face frequent regulatory change across markets, tariffs, and grid participation rules. Product teams must understand what changed, which product capabilities are affected, what customer or market impact exists, and what needs to be built or changed — and they must do it under deadline pressure with legal exposure attached. Manual interpretation today means a regulatory affairs lead reads a document, writes a summary, and a product manager guesses at downstream impact separately. That handoff is slow, drops context, and creates execution risk: capabilities get missed, deadlines slip, and accountability for the interpretation itself is unclear.",
    targetUsers: [
      {
        role: "Energy Product Manager",
        description:
          "Needs to know exactly which product capabilities a new regulation touches, not just a summary of the legal text.",
      },
      {
        role: "Regulatory Affairs Lead",
        description:
          "Owns interpretation accuracy and needs the AI output to be a starting point for review, not a final answer.",
      },
      {
        role: "Compliance Manager",
        description:
          "Tracks deadlines and severity across many simultaneous regulatory changes and needs a portfolio view.",
      },
      {
        role: "VPP / BESS Product Owner",
        description:
          "Manages virtual power plant and battery storage participation rules that shift frequently across markets.",
      },
      {
        role: "Strategy Lead",
        description:
          "Uses impact mapping to prioritize which regulatory changes require immediate roadmap response versus monitoring.",
      },
    ],
    workflow: [
      {
        title: "Regulation / document upload",
        description:
          "A new regulatory publication, amendment, or grid code update is ingested as source text.",
      },
      {
        title: "Entity extraction",
        description:
          "The agent extracts obligations, effective dates, affected market segments, and referenced standards.",
      },
      {
        title: "Affected capability mapping",
        description:
          "Extracted entities are matched against a catalog of internal product capabilities via retrieval over capability documentation.",
      },
      {
        title: "Risk / deadline scoring",
        description:
          "Each affected capability is scored by severity and urgency based on deadline proximity and exposure.",
      },
      {
        title: "Product backlog recommendation",
        description:
          "The agent drafts backlog-ready items: capability, required change, suggested owner, and target date.",
      },
      {
        title: "Human review",
        description:
          "Regulatory affairs and product leads validate or correct the mapping before anything enters the roadmap.",
      },
      {
        title: "Action plan",
        description:
          "Approved items are published as a tracked action plan with owners and deadlines.",
      },
    ],
    aiSystem: [
      {
        title: "RAG over regulation and internal capability docs",
        description:
          "Regulatory text and internal product documentation are both embedded, so mapping is grounded in what the organization actually owns.",
      },
      {
        title: "Structured extraction",
        description:
          "Obligations, dates, and scope are extracted into a structured schema rather than left as free text summary.",
      },
      {
        title: "Risk scoring",
        description:
          "A transparent scoring model combines deadline proximity, exposure, and confidence to prioritize review order.",
      },
      {
        title: "Product capability mapping",
        description:
          "Regulatory obligations are linked to specific, named product capabilities and their owners.",
      },
      {
        title: "Human review for legal/regulatory sensitivity",
        description:
          "Compliance decisions are never auto-published. The agent proposes; regulatory affairs and product leads approve.",
      },
      {
        title: "Roadmap action generation",
        description:
          "Validated mappings are converted directly into backlog-ready items rather than a report that needs re-translation.",
      },
    ],
    architecture: [
      {
        layer: "Frontend",
        items: ["Next.js App Router", "Impact review workspace", "Compliance portfolio dashboard"],
      },
      {
        layer: "Backend / API",
        items: ["FastAPI service layer", "Extraction pipeline", "Risk scoring engine"],
      },
      {
        layer: "Database",
        items: ["Postgres for regulations, capabilities, and action plans"],
      },
      {
        layer: "Vector store",
        items: ["pgvector index over regulatory text and capability documentation"],
      },
      {
        layer: "LLM provider abstraction",
        items: ["Model-agnostic extraction and reasoning layer"],
      },
      {
        layer: "Auth / RBAC",
        items: ["Role-based access for Product, Regulatory Affairs, and Compliance"],
      },
      {
        layer: "Audit log",
        items: ["Full history of extraction, scoring, and reviewer decisions"],
      },
      {
        layer: "Integrations",
        items: ["Regulatory publication feeds", "Internal capability catalog"],
      },
    ],
    decisions: [
      {
        decision: "Focus on impact mapping, not summarization.",
        why: "Product and compliance teams already have summaries; what they lack is a structured link to what to actually do.",
        tradeoff: "Requires a maintained internal capability catalog to map against.",
        impact: "Output is directly actionable instead of another document to interpret.",
      },
      {
        decision: "Separate AI recommendation from final compliance decision.",
        why: "Legal and regulatory accountability cannot sit with a model.",
        tradeoff: "Every mapping requires a human review step before publication.",
        impact: "Keeps the system usable in a regulated environment without diluting accountability.",
      },
      {
        decision: "Link regulation directly to product capabilities and named owners.",
        why: "Impact without an owner and a deadline does not change behavior.",
        tradeoff: "Requires product capability data to be reasonably well maintained.",
        impact: "Turns interpretation into an assignable, trackable action.",
      },
      {
        decision: "Use deadlines and severity to prioritize, not just chronology.",
        why: "Not all regulatory changes carry equal urgency or exposure.",
        tradeoff: "Scoring model needs regular calibration against real outcomes.",
        impact: "Review effort goes to the highest-exposure items first.",
      },
      {
        decision: "Make output backlog-ready by default.",
        why: "A gap between 'interpreted' and 'in the backlog' is where regulatory risk usually gets lost.",
        tradeoff: "Requires tighter integration with roadmap/backlog structures.",
        impact: "Shortens the path from regulation to shipped compliance work.",
      },
    ],
    metrics: [
      {
        label: "Time to impact assessment",
        value: 74,
        unit: "% faster",
        description: "Simulated reduction in time from document intake to a reviewed impact map.",
      },
      {
        label: "Affected capabilities detected",
        value: 4.6,
        unit: "avg / doc",
        description: "Average number of product capabilities identified per regulatory document in test runs.",
      },
      {
        label: "Action-plan completeness",
        value: 88,
        unit: "%",
        description: "Share of generated backlog items accepted without material rework in review.",
      },
      {
        label: "Deadline risk visibility",
        value: 100,
        unit: "% tracked",
        description: "All extracted obligations carry a tracked deadline, versus ad hoc tracking today.",
      },
    ],
    riskDistribution: [
      { name: "Tariff & pricing rules", value: 30, color: "#f59e0b" },
      { name: "Grid participation (VPP/BESS)", value: 28, color: "#22d3ee" },
      { name: "Metering & data reporting", value: 24, color: "#10b981" },
      { name: "Consumer protection", value: 18, color: "#ef4444" },
    ],
    modules: [
      {
        title: "Document intake",
        description: "Upload and parsing view for incoming regulatory publications and amendments.",
      },
      {
        title: "Impact map",
        description: "Visual mapping of a regulation to affected capabilities, owners, and severity.",
      },
      {
        title: "Review workspace",
        description: "Side-by-side source text and extracted obligations for regulatory affairs sign-off.",
      },
      {
        title: "Compliance portfolio view",
        description: "Cross-regulation dashboard of deadlines, open actions, and exposure by market.",
      },
    ],
    roadmap: [
      {
        version: "V1",
        title: "Structured impact mapping MVP",
        items: [
          "Document extraction and entity tagging",
          "Capability mapping via RAG",
          "Reviewer approval workflow",
        ],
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
    talkingPoints: {
      problem:
        "Energy product teams had to manually translate dense regulatory text into product decisions, and that handoff was slow and inconsistent.",
      decision:
        "I built the system to output structured, capability-level impact mappings rather than summaries, and kept every compliance-sensitive decision behind human review.",
      impact:
        "The model is designed to cut assessment time significantly while making regulatory exposure trackable at the portfolio level, not buried in a document.",
    },
  },

  // ---------------------------------------------------------------------
  // 3. HomeNet Assurance MVP
  // ---------------------------------------------------------------------
  {
    slug: "homenet-assurance",
    title: "HomeNet Assurance MVP",
    domain: "Telecom / Home Connectivity",
    domainFilter: "telecom-connectivity",
    oneLiner:
      "Closed-loop assurance MVP for detecting, diagnosing, and resolving home Wi-Fi and connectivity issues.",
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
    liveDemoUrl: "#",
    githubUrl: "#",
    positioning:
      "Closed-loop home connectivity assurance system that converts router, mesh, Wi-Fi, and device signals into issue detection, diagnosis, remediation, and verification.",
    executiveSummary:
      "Most telecom operators find out about a home connectivity problem when the customer calls in already frustrated. HomeNet Assurance is a production-style MVP that shows how to close that loop: telemetry from routers and mesh devices is classified into likely root causes, support agents get an explainable diagnosis instead of a raw alert, and every fix is verified rather than assumed. This case study is aimed at showing product thinking that connects a technical signal all the way through to customer experience and support cost — the skill telecom product organizations most need from a senior PM in this space.",
    problemLong:
      "Home connectivity teams often learn about a customer's Wi-Fi or connectivity problem only after the customer complains, by which point the experience has already degraded and a support cost has already been incurred. Router, mesh, and device telemetry exists, but it typically sits in a network operations view disconnected from customer experience and support tooling. Product and support teams need earlier detection, a reliable root-cause diagnosis rather than a raw alert, and a way to guide remediation and confirm it actually worked — without turning every household into a truck roll.",
    targetUsers: [
      {
        role: "Home Connectivity Product Manager",
        description:
          "Owns the end-to-end experience from router telemetry to customer-facing resolution and needs to reduce repeat complaints.",
      },
      {
        role: "Network Operations Team",
        description:
          "Monitors infrastructure health and needs household-level issues separated from broader network events.",
      },
      {
        role: "Customer Support Agent",
        description:
          "Handles the live call and needs an explainable diagnosis and a clear next step, not a raw telemetry dump.",
      },
      {
        role: "Field Service Team",
        description:
          "Dispatched only when remote remediation fails, and needs confidence that a truck roll is actually necessary.",
      },
      {
        role: "Router / Mesh Platform Owner",
        description:
          "Owns the CPE and firmware roadmap and needs aggregated issue data to prioritize platform fixes.",
      },
    ],
    workflow: [
      {
        title: "Telemetry ingestion",
        description:
          "Router, mesh node, and connected-device signals (signal strength, drop events, throughput, firmware state) are ingested continuously.",
      },
      {
        title: "Issue detection",
        description:
          "Anomalies are flagged against household-level baselines rather than fixed network-wide thresholds.",
      },
      {
        title: "Root-cause classification",
        description:
          "Rules plus a classification model narrow the likely cause: interference, coverage gap, firmware, congestion, or device-specific fault.",
      },
      {
        title: "Recommended remediation",
        description:
          "A specific fix is proposed — channel change, mesh node placement, firmware update, or device reset — with expected outcome.",
      },
      {
        title: "Customer / support action",
        description:
          "The remediation is either pushed remotely, guided through self-service, or handed to a support agent with full context.",
      },
      {
        title: "Verification",
        description:
          "Post-fix telemetry confirms whether the issue actually resolved rather than assuming success from the ticket close.",
      },
      {
        title: "CX impact tracking",
        description:
          "Resolved and unresolved cases roll up into support deflection, repeat-complaint, and quality-score metrics.",
      },
    ],
    aiSystem: [
      {
        title: "Signal classification",
        description:
          "Household telemetry patterns are classified into a defined set of likely root causes with a confidence score.",
      },
      {
        title: "Rule-based diagnostics",
        description:
          "Known deterministic fault patterns (firmware version conflicts, known interference bands) are matched with rules before invoking model reasoning.",
      },
      {
        title: "LLM explanation for support agents",
        description:
          "Classification output is translated into a plain-language diagnosis and a suggested script for the support agent.",
      },
      {
        title: "Confidence score",
        description:
          "Every diagnosis is shown with a confidence level so agents know when to trust it versus dig further.",
      },
      {
        title: "Closed-loop verification",
        description:
          "The system re-checks telemetry after a fix is applied instead of marking the case resolved on a support agent's say-so.",
      },
      {
        title: "Escalation logic",
        description:
          "Low-confidence or repeat-failure cases escalate to field service or network operations automatically.",
      },
    ],
    architecture: [
      {
        layer: "Frontend",
        items: ["Next.js App Router", "Support agent diagnosis panel", "Household health dashboard"],
      },
      {
        layer: "Backend / API",
        items: ["FastAPI service layer", "Classification pipeline", "Remediation orchestration"],
      },
      {
        layer: "Database",
        items: ["Postgres for telemetry summaries, cases, and verification history"],
      },
      {
        layer: "Vector store",
        items: ["pgvector index over known fault patterns and remediation guides"],
      },
      {
        layer: "LLM provider abstraction",
        items: ["Model-agnostic explanation layer for agent-facing diagnosis"],
      },
      {
        layer: "Auth / RBAC",
        items: ["Role-based access for Support, Field Service, and Network Ops"],
      },
      {
        layer: "Audit log",
        items: ["Diagnosis, remediation, and verification history per household"],
      },
      {
        layer: "Integrations",
        items: ["Router/mesh telemetry feed", "CPE firmware inventory", "Support ticketing system"],
      },
    ],
    decisions: [
      {
        decision: "Diagnose root cause, not just show an alert.",
        why: "A raw anomaly alert pushes interpretation work onto an already time-constrained support agent.",
        tradeoff: "Requires a maintained classification taxonomy and more upfront modeling effort.",
        impact: "Support agents get a decision, not a data point, which shortens calls and improves consistency.",
      },
      {
        decision: "Tie technical signals directly to customer experience.",
        why: "Network operations and CX are usually tracked in separate systems, which hides the real cost of connectivity issues.",
        tradeoff: "Requires bridging data models that weren't designed to talk to each other.",
        impact: "Makes it possible to prioritize fixes by customer impact, not just technical severity.",
      },
      {
        decision: "Build explainability specifically for support agents, not just engineers.",
        why: "Agents need to trust and explain a diagnosis to a customer in real time.",
        tradeoff: "Adds a translation layer between the model output and the UI.",
        impact: "Improves first-contact resolution because agents aren't guessing at what the system found.",
      },
      {
        decision: "Verify resolution after every remediation action.",
        why: "A closed ticket is not the same as a fixed household connection.",
        tradeoff: "Adds latency before a case is marked resolved.",
        impact: "Produces a trustworthy resolution rate instead of an inflated one.",
      },
      {
        decision: "Prioritize high-volume repeat issue patterns first.",
        why: "A small number of fault types typically drive a disproportionate share of complaints.",
        tradeoff: "Long-tail, rare issues get comparatively less initial coverage.",
        impact: "Concentrates engineering and product effort where it reduces the most support volume.",
      },
    ],
    metrics: [
      {
        label: "Mean time to diagnosis",
        value: 68,
        unit: "% faster",
        description: "Simulated reduction in time from anomaly detection to a confirmed root cause.",
      },
      {
        label: "Support call deflection",
        value: 37,
        unit: "%",
        description: "Modeled share of cases resolved via self-service remediation before reaching an agent.",
      },
      {
        label: "Repeat complaint reduction",
        value: 44,
        unit: "%",
        description: "Simulated drop in repeat contacts for the same household within 30 days.",
      },
      {
        label: "First-contact resolution",
        value: 81,
        unit: "%",
        description: "Modeled share of agent-handled cases resolved without a follow-up contact.",
      },
    ],
    riskDistribution: [
      { name: "Coverage gap", value: 32, color: "#22d3ee" },
      { name: "Interference", value: 26, color: "#f59e0b" },
      { name: "Firmware", value: 22, color: "#10b981" },
      { name: "Device-specific", value: 20, color: "#ef4444" },
    ],
    modules: [
      {
        title: "Household health view",
        description: "Real-time connectivity status and history for a single household.",
      },
      {
        title: "Diagnosis panel",
        description: "Agent-facing root-cause explanation with confidence score and recommended fix.",
      },
      {
        title: "Remediation tracker",
        description: "Status of applied fixes and post-fix verification results.",
      },
      {
        title: "Portfolio quality dashboard",
        description: "Aggregated Wi-Fi quality score, deflection rate, and repeat-issue trends.",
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
    talkingPoints: {
      problem:
        "Telecom teams usually learn about home connectivity issues only after a customer complains, with no link between network telemetry and support cost.",
      decision:
        "I designed the system around root-cause diagnosis and closed-loop verification, specifically built for support-agent explainability rather than pure network monitoring.",
      impact:
        "The model is designed to shorten diagnosis time, lift first-contact resolution, and reduce repeat complaints, which is where telecom operators actually save cost.",
    },
  },

  // ---------------------------------------------------------------------
  // 4. StreamOS Control Plane
  // ---------------------------------------------------------------------
  {
    slug: "streamos-control-plane",
    title: "StreamOS Control Plane",
    domain: "OTT / SmartTV / Platform Product",
    domainFilter: "ott-platform",
    oneLiner:
      "Control plane for managing playback quality, rollout risk, platform fragmentation, and SmartTV release decisions.",
    tags: [
      "OTT",
      "SmartTV",
      "Rollout control",
      "Device fragmentation",
      "KPI monitoring",
      "Release readiness",
    ],
    businessProblem:
      "Streaming platform teams deal with fragmented devices, inconsistent playback quality, and risky app rollouts.",
    outcome:
      "Helps product and platform teams decide when to release, pause, roll back, or investigate based on impact.",
    accent: "danger",
    liveDemoUrl: "#",
    githubUrl: "#",
    positioning:
      "Control plane for OTT/SmartTV product teams to manage release readiness, playback quality, platform fragmentation, and rollback decisions.",
    executiveSummary:
      "OTT and SmartTV platforms ship into an unusually fragmented device landscape — different OS versions, player SDKs, certification requirements, and network conditions — where a release that's clean on one platform can silently break playback on another. StreamOS Control Plane is a portfolio build focused on the release-decision problem specifically: it scores rollout risk by device segment, flags certification blockers, and gives product and engineering leaders one view to decide whether to continue, pause, or roll back a release. It is built to show governance thinking applied to platform releases, not just KPI monitoring.",
    problemLong:
      "OTT and SmartTV products run across fragmented devices, OS versions, app versions, player SDKs, network conditions, and certification constraints imposed by device manufacturers and platform stores. A release that works cleanly on one platform segment can break playback, cause crashes, or fail certification on another, and by the time aggregate KPIs show a problem, a large share of the affected audience has already had a bad experience. Product teams need rollout control and decision visibility that's segmented by device and platform, not just a single blended dashboard that hides where the real risk sits.",
    targetUsers: [
      {
        role: "OTT Product Manager",
        description:
          "Owns release strategy across platforms and needs a clear go/pause/rollback signal, not just raw telemetry.",
      },
      {
        role: "SmartTV Platform Product Owner",
        description:
          "Manages certification and platform-specific constraints for individual TV manufacturer ecosystems.",
      },
      {
        role: "QA / Certification Lead",
        description:
          "Tracks certification blockers and needs visibility into which device segments are at risk before submission.",
      },
      {
        role: "Playback Engineering Lead",
        description:
          "Diagnoses playback failures and crash patterns and needs them segmented by device/OS/SDK combination.",
      },
      {
        role: "Customer Experience Lead",
        description:
          "Cares about customer-impacted sessions and needs rollout decisions tied to actual audience exposure.",
      },
    ],
    workflow: [
      {
        title: "Platform / device signal ingestion",
        description:
          "Playback events, crash reports, and certification status are ingested per device, OS version, and app build.",
      },
      {
        title: "Playback / KPI monitoring",
        description:
          "Buffering rate, failure rate, and crash rate are tracked segmented by platform, not blended into one number.",
      },
      {
        title: "Release risk scoring",
        description:
          "A rollout risk score is computed per device segment based on anomaly magnitude and audience exposure.",
      },
      {
        title: "Certification / readiness check",
        description:
          "Known certification blockers and platform-specific constraints are checked against the current release build.",
      },
      {
        title: "Rollout / pause / rollback decision",
        description:
          "The system recommends continue, pause, or rollback per segment, with the reasoning shown alongside the recommendation.",
      },
      {
        title: "Impact tracking",
        description:
          "Customer-impacted sessions and resolution time are tracked to close the loop on every release decision.",
      },
    ],
    aiSystem: [
      {
        title: "Risk scoring based on device/platform anomalies",
        description:
          "Playback and crash anomalies are scored relative to per-segment historical baselines rather than a single global threshold.",
      },
      {
        title: "LLM-generated release notes and incident summaries",
        description:
          "Raw metric deltas are turned into a plain-language incident summary for product and leadership review.",
      },
      {
        title: "Rules for rollout thresholds",
        description:
          "Hard rollback thresholds (crash rate, failure rate ceilings) are enforced deterministically, not left to model discretion.",
      },
      {
        title: "Human approval for rollback/release decisions",
        description:
          "The system recommends; a release owner confirms pause, rollback, or continued rollout.",
      },
      {
        title: "Audit trail for release governance",
        description:
          "Every release decision, the data behind it, and who approved it is retained for post-incident review.",
      },
    ],
    architecture: [
      {
        layer: "Frontend",
        items: ["Next.js App Router", "Rollout control dashboard", "Device segment drill-down"],
      },
      {
        layer: "Backend / API",
        items: ["FastAPI service layer", "Risk scoring engine", "Certification rules engine"],
      },
      {
        layer: "Database",
        items: ["Postgres for releases, device segments, and decisions"],
      },
      {
        layer: "Vector store",
        items: ["pgvector index over past incident reports for similarity lookup"],
      },
      {
        layer: "LLM provider abstraction",
        items: ["Model-agnostic layer for incident summarization"],
      },
      {
        layer: "Auth / RBAC",
        items: ["Role-based access for Product, QA/Certification, and Engineering"],
      },
      {
        layer: "Audit log",
        items: ["Full release decision and approval history"],
      },
      {
        layer: "Integrations",
        items: ["Playback telemetry feed", "Crash reporting", "Certification status feed"],
      },
    ],
    decisions: [
      {
        decision: "Focus on rollout decisions, not generic monitoring.",
        why: "Dashboards already exist; what's missing is a clear go/pause/rollback recommendation tied to real risk.",
        tradeoff: "Narrower scope than a full observability platform.",
        impact: "Makes the tool decision-oriented rather than another screen to passively watch.",
      },
      {
        decision: "Track device and OS fragmentation explicitly, not blended.",
        why: "Aggregate KPIs hide segment-specific failures until they've already affected a large audience.",
        tradeoff: "More dimensions to model and visualize.",
        impact: "Surfaces platform-specific problems while the affected audience is still small.",
      },
      {
        decision: "Connect playback quality directly to release readiness.",
        why: "Certification and quality are usually tracked separately from the release decision itself.",
        tradeoff: "Requires integrating certification status into the same risk model as live telemetry.",
        impact: "One view for the actual go/no-go call, instead of stitching data manually under deadline pressure.",
      },
      {
        decision: "Use hard rollback thresholds, not purely model-driven discretion.",
        why: "Crash and failure ceilings are known risk lines that shouldn't depend on model interpretation.",
        tradeoff: "Less flexible than a fully learned scoring model.",
        impact: "Keeps rollback decisions predictable and defensible to engineering leadership.",
      },
      {
        decision: "Show product and engineering impact in one shared view.",
        why: "Release decisions get delayed when product and engineering are working from different data.",
        tradeoff: "Requires reconciling metrics that the two functions historically tracked differently.",
        impact: "Shortens the time from anomaly detection to an aligned rollout decision.",
      },
    ],
    metrics: [
      {
        label: "Playback failure rate",
        value: 29,
        unit: "% reduction",
        description: "Simulated reduction in playback failure rate caught before full rollout.",
      },
      {
        label: "Time to rollback decision",
        value: 71,
        unit: "% faster",
        description: "Modeled reduction in time from anomaly detection to a confirmed rollout decision.",
      },
      {
        label: "Certification blockers caught pre-submission",
        value: 5.2,
        unit: "avg / release",
        description: "Average number of certification risks flagged before formal submission in test scenarios.",
      },
      {
        label: "Customer-impacted sessions avoided",
        value: 33,
        unit: "% fewer",
        description: "Simulated reduction in sessions affected by a delayed or unmanaged rollback.",
      },
    ],
    riskDistribution: [
      { name: "Playback failure", value: 30, color: "#ef4444" },
      { name: "Crash rate", value: 27, color: "#f59e0b" },
      { name: "Certification blocker", value: 24, color: "#22d3ee" },
      { name: "Network/CDN variance", value: 19, color: "#10b981" },
    ],
    modules: [
      {
        title: "Rollout control dashboard",
        description: "Segment-level release risk score with continue/pause/rollback recommendation.",
      },
      {
        title: "Device segment drill-down",
        description: "Playback and crash detail filtered by device, OS version, and app build.",
      },
      {
        title: "Certification readiness panel",
        description: "Known blockers and platform-specific constraints checked against the current build.",
      },
      {
        title: "Incident summary view",
        description: "Plain-language incident report generated from raw metric deltas for leadership review.",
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
    talkingPoints: {
      problem:
        "OTT and SmartTV releases could look healthy in blended KPIs while quietly failing on specific device segments until a large audience was already affected.",
      decision:
        "I built the system around segmented risk scoring and hard rollback thresholds, with product and engineering sharing one view instead of separate dashboards.",
      impact:
        "The design is meant to shorten time-to-rollback-decision and catch certification and playback risk earlier, protecting the audience segments that would otherwise be affected first.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const domainFilters: { value: Project["domainFilter"]; label: string }[] = [
  { value: "ai-governance", label: "AI governance" },
  { value: "energy-regulation", label: "Energy / regulation" },
  { value: "telecom-connectivity", label: "Telecom / connectivity" },
  { value: "ott-platform", label: "OTT / platform" },
];
