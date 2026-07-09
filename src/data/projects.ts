import type { Project } from "@/types/project";

export const projects: Project[] = [
  // ---------------------------------------------------------------------
  // 1. AdOps Signal
  // ---------------------------------------------------------------------
  {
    slug: "adops-signal",
    title: "AdOps Signal",
    domain: "AdTech / Campaign Operations",
    domainFilter: "adtech-campaign-ops",
    oneLiner:
      "Transforms campaign delivery signals, pacing anomalies, policy checks, and brand-safety risks into clear operational decisions, recommended actions, and accountable approvals.",
    tags: [
      "Campaign operations",
      "Delivery & pacing",
      "Policy checks",
      "Risk scoring",
      "Approval workflows",
      "Audit trail",
    ],
    businessProblem:
      "Campaign teams face underdelivery, brand-safety risk, policy ambiguity, and manual approval bottlenecks.",
    outcome:
      "Turns scattered campaign signals into clear operational decisions, recommended actions, and accountable approvals.",
    accent: "ops",

    positioning:
      "Campaign operations product for AdTech teams managing delivery risk, policy ambiguity, brand-safety checks, and approval workflows.",
    strategicContext:
      "AdOps teams sit at the intersection of revenue, brand safety, and policy compliance, but they typically make high-stakes calls from scattered dashboards and tribal knowledge. AdOps Signal is a campaign-operations case study that shows how a senior product leader reduces decision latency without removing accountability: campaign signals are triaged automatically, policy is checked against a governed knowledge base, and every recommendation carries a confidence score and an audit trail. Nothing ships without a human approval on high-risk calls. This case study demonstrates product judgment on where AI should assist versus decide inside a media-operations workflow, and how to design for enterprise trust from the first version.",
    productChallenge:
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
        role: "Product Manager for AdTech Platform (internal stakeholder)",
        description:
          "Owns the roadmap for internal tooling and needs to justify where automation reduces cost without increasing risk.",
      },
      {
        role: "Trust & Safety / Policy Reviewer (internal stakeholder)",
        description:
          "Approves or rejects high-risk decisions and needs evidence, not just a verdict, to stay accountable to policy.",
      },
      {
        role: "Revenue Operations Lead (internal stakeholder)",
        description:
          "Cares about revenue at risk and SLA exposure across the full campaign portfolio, not a single flagged case.",
      },
    ],
    productStrategy:
      "The product bet is that AdOps teams don't need more dashboards — they need a governed decision layer that turns scattered signals into one explainable, reviewable recommendation per flagged campaign, so decision quality improves without removing human accountability for revenue and brand-safety calls.",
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
          "Used only where explainability and traceability matter: publisher policy, brand-safety rules, and SLA terms are retrieved so recommendations cite the specific clause behind a decision.",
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
    aiNotUsed:
      "AI is not used to execute pause, spend, or brand-safety actions autonomously, and it does not override hard policy or SLA thresholds — those stay deterministic rules. The model's role is confined to explanation, synthesis, and recommendation.",
    architectureFraming:
      "The architecture is built around one question a reviewer asks under time pressure: why is this campaign flagged, and what evidence backs the recommendation? Each stage exists to answer that question with less manual digging, not to automate the decision itself.",
    architecture: [
      {
        layer: "Campaign signal intake",
        items: [
          "Delivery pacing and spend variance feeds",
          "Targeting and creative metadata",
          "Publisher policy and SLA documents",
        ],
      },
      {
        layer: "Delivery & pacing anomaly detection",
        items: ["Account-level pacing baselines", "Spend variance thresholds"],
      },
      {
        layer: "Policy / RAG reasoning layer",
        items: [
          "Retrieval over publisher policy and brand-safety guidelines",
          "Policy citation attached to every flag",
        ],
      },
      {
        layer: "Brand-safety & approval risk scoring",
        items: [
          "Deterministic thresholds combined with model confidence",
          "Severity and exposure scoring",
        ],
      },
      {
        layer: "Recommended action layer",
        items: [
          "Pause, adjust pacing, escalate, or no action",
          "Plain-language rationale for reviewers",
        ],
      },
      {
        layer: "Human approval workflow",
        items: [
          "Reviewer queue for medium/high-risk cases",
          "Role-based routing to AdOps, Policy, and Revenue Ops",
        ],
      },
      {
        layer: "Audit log",
        items: ["Full decision provenance for compliance review"],
      },
      {
        layer: "AdOps dashboard & campaign impact tracking",
        items: ["Revenue at risk", "SLA exposure", "Reviewer throughput"],
      },
    ],
    decisions: [
      {
        decision:
          "Keep every medium- and high-risk recommendation behind human approval instead of full automation.",
        why: "An incorrect automated action on spend or brand safety is more costly and harder to reverse than a slower, reviewed one.",
        tradeoff: "Slower resolution than full automation, and it requires sustained reviewer capacity.",
        impact: "Builds the trust with operations and policy teams that adoption actually depends on.",
      },
      {
        decision:
          "Use RAG only where explainability and traceability matter, and keep deterministic rules for policy and SLA thresholds.",
        why: "Hard thresholds need to be enforced exactly; the model's value is explaining and synthesizing, not doing arithmetic on pacing bands.",
        tradeoff: "More implementation complexity than a single-model approach.",
        impact: "A more defensible system than a pure-LLM design, which matters when a reviewer has to justify a call to legal or finance.",
      },
      {
        decision:
          "Choose revenue-at-risk and SLA exposure reduced as the north-star metrics, not raw automation volume.",
        why: "AdOps and revenue leaders act on dollars and SLA exposure; a high 'cases auto-handled' number says nothing about whether the right calls were made.",
        tradeoff: "Requires explicit, labeled impact estimates rather than a simpler throughput count.",
        impact: "Keeps the roadmap pointed at the outcome the business actually cares about.",
      },
      {
        decision: "Design auditability into the schema from day one, not as a later add-on.",
        why: "AI-influenced decisions touching revenue and brand safety must be reviewable after the fact.",
        tradeoff: "More upfront data modeling effort before any feature work ships.",
        impact: "Removes a rework cycle later and signals enterprise-readiness to compliance stakeholders early.",
      },
      {
        decision:
          "Route decisions through the reviewer roles that already own the outcome, instead of introducing a new approval authority.",
        why: "Policy and revenue teams were unlikely to adopt a system that changed who was accountable for a call.",
        tradeoff: "Slower initial rollout while trust in the recommendations is established.",
        impact: "Lowers adoption risk by fitting into an existing accountability structure rather than fighting it.",
      },
      {
        decision: "Exclude autonomous execution of any campaign-changing action from MVP scope.",
        why: "Proving recommendation quality has to come before removing the human step, not after.",
        tradeoff: "The MVP moves slower than a fully automated pipeline would.",
        impact: "Keeps the first release low-risk enough to actually get approved for a real campaign book.",
      },
    ],
    mvpScope: {
      included: [
        "Rule-based signal classification for pacing, spend, and SLA thresholds",
        "RAG-backed policy explanation with citations",
        "Manual reviewer approval queue for medium/high-risk cases",
        "Portfolio-level revenue-at-risk and SLA dashboard",
      ],
      excluded: [
        "Autonomous execution of pause, adjust, or spend actions",
        "Cross-campaign predictive risk modeling",
        "Client-facing transparency reporting",
      ],
    },
    metricsFramingLabel: "MVP success metrics",
    metrics: [
      {
        label: "Campaign review time",
        value: 62,
        unit: "% faster",
        description:
          "Target reduction in time to triage a flagged campaign versus today's manual review, once the workflow reaches steady-state adoption.",
      },
      {
        label: "High-risk decision coverage",
        value: 94,
        unit: "%",
        description: "Target share of high-risk signals surfaced by the system before manual escalation is needed.",
      },
      {
        label: "Approval throughput",
        value: 3.1,
        unit: "x",
        description: "Target increase in reviewer throughput once cases arrive pre-triaged with evidence attached.",
      },
      {
        label: "Manual escalation reduction",
        value: 41,
        unit: "%",
        description: "Target drop in tickets escalated without a clear next action already attached.",
      },
    ],
    riskDistribution: [
      { name: "Delivery pacing", value: 34, color: "#818cf8" },
      { name: "Brand safety", value: 26, color: "#ef4444" },
      { name: "Policy ambiguity", value: 22, color: "#f59e0b" },
      { name: "Spend variance", value: 18, color: "#10b981" },
    ],
    productModules: [
      {
        name: "Campaign Risk Queue",
        purpose: "Prioritizes campaigns with pacing, delivery, policy, or brand-safety risk.",
        primaryUser: "AdOps Manager / Campaign Manager",
        productValue: "Reduces manual triage and highlights revenue-risk campaigns.",
        icon: "alertTriangle",
        layer: "Decision Layer",
      },
      {
        name: "Policy & Brand-Safety Check",
        purpose: "Checks campaign setup, creative signals, targeting, and publisher constraints against policy logic.",
        primaryUser: "Policy Reviewer / AdOps Manager",
        productValue: "Makes approval decisions more consistent and explainable.",
        icon: "shieldCheck",
        layer: "Review Layer",
      },
      {
        name: "Recommendation & Action Panel",
        purpose: "Shows recommended next actions such as approve, hold, adjust targeting, review creative, or escalate.",
        primaryUser: "Campaign Manager",
        productValue: "Converts risk signals into operational action.",
        icon: "lightbulb",
        layer: "Operator View",
      },
      {
        name: "Human Approval Workflow",
        purpose: "Keeps high-risk decisions accountable through review, approval, and audit trail.",
        primaryUser: "AdOps Lead / Reviewer",
        productValue: "Balances speed with brand, revenue, and compliance risk.",
        icon: "userCheck",
        layer: "Review Layer",
      },
      {
        name: "Campaign Impact View",
        purpose: "Links risk decisions to delivery gap, spend variance, SLA pressure, and affected campaigns.",
        primaryUser: "Revenue Operations / Product Lead",
        productValue: "Connects AdOps decisions to business impact.",
        icon: "barChart",
        layer: "Insights Layer",
      },
    ],
    roadmap: [
      {
        version: "V1",
        title: "Governed triage MVP",
        items: ["Rule-based signal classification", "RAG-backed policy explanation", "Manual approval queue"],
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
    productTakeaway: {
      judgment:
        "Recognizing that AdOps' real bottleneck was inconsistent judgment across reviewers, not a lack of data — and designing a system that standardizes the explanation, not just the alert.",
      tradeoff:
        "Chose slower, human-approved decisions over faster full automation, accepting reviewer-capacity cost in exchange for defensibility on revenue- and brand-safety-critical calls.",
      businessRelevance:
        "Ties directly to revenue protection, SLA exposure, and the audit trail enterprise buyers and compliance teams require before they'll adopt any AI-assisted approval workflow.",
      complexity:
        "Required aligning AdOps, campaign management, policy/trust & safety, and revenue operations stakeholders around one shared, explainable decision record instead of four separate views of the same campaign.",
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
    architecture: [
      {
        layer: "Regulation & document ingestion",
        items: ["Regulatory publications, amendments, and grid code updates", "Source text captured with version history"],
      },
      {
        layer: "Chunking & indexing",
        items: ["Regulatory text segmented and embedded for retrieval"],
      },
      {
        layer: "Entity extraction",
        items: ["Obligations, effective dates, affected market segments, referenced standards"],
      },
      {
        layer: "Product capability mapping",
        items: ["Retrieval over the internal capability catalog", "Obligations linked to named capabilities and owners"],
      },
      {
        layer: "Deadline & risk scoring",
        items: ["Severity and urgency scored by deadline proximity and exposure"],
      },
      {
        layer: "Backlog & action generation",
        items: ["Backlog-ready items: capability, required change, owner, target date"],
      },
      {
        layer: "Human regulatory / product review",
        items: ["Regulatory affairs and product leads validate before publication"],
      },
      {
        layer: "Regulatory audit trail",
        items: ["Full history of extraction, scoring, and reviewer decisions"],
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
    metricsFramingLabel: "Target product metrics",
    metrics: [
      {
        label: "Time to impact assessment",
        value: 74,
        unit: "% faster",
        description: "Target reduction in time from document intake to a reviewed impact map.",
      },
      {
        label: "Affected capabilities detected",
        value: 4.6,
        unit: "avg / doc",
        description: "Average number of product capabilities the system is expected to identify per regulatory document.",
      },
      {
        label: "Action-plan completeness",
        value: 88,
        unit: "%",
        description: "Target share of generated backlog items accepted by reviewers without material rework.",
      },
      {
        label: "Deadline risk visibility",
        value: 100,
        unit: "% tracked",
        description: "Every extracted obligation is designed to carry a tracked deadline, versus ad hoc tracking today.",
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
  // 3. HomeNet Assurance MVP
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
    architecture: [
      {
        layer: "Router / CPE / mesh / device telemetry",
        items: ["Signal strength, drop events, throughput, firmware state"],
      },
      {
        layer: "Event pipeline",
        items: ["Continuous ingestion normalized to household-level baselines"],
      },
      {
        layer: "Anomaly & issue classification",
        items: ["Household anomalies flagged against household-specific baselines"],
      },
      {
        layer: "Root-cause diagnosis",
        items: ["Rules plus a classification model narrow cause: interference, coverage, firmware, congestion, device fault"],
      },
      {
        layer: "Support-agent explanation",
        items: ["Plain-language diagnosis and suggested script with confidence score"],
      },
      {
        layer: "Remediation workflow",
        items: ["Remote push, guided self-service, or agent-assisted fix"],
      },
      {
        layer: "Verification loop",
        items: ["Post-fix telemetry confirms resolution before a case closes"],
      },
      {
        layer: "Customer-experience impact layer",
        items: ["Support deflection, repeat-complaint, and quality-score roll-up"],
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
    metricsFramingLabel: "Operating metrics",
    metrics: [
      {
        label: "Mean time to diagnosis",
        value: 68,
        unit: "% faster",
        description: "Target reduction in time from anomaly detection to a confirmed root cause.",
      },
      {
        label: "Support call deflection",
        value: 37,
        unit: "%",
        description: "Target share of cases resolved via guided self-service before reaching a live agent.",
      },
      {
        label: "Repeat complaint reduction",
        value: 44,
        unit: "%",
        description: "Target drop in repeat contacts from the same household within 30 days.",
      },
      {
        label: "First-contact resolution",
        value: 81,
        unit: "%",
        description: "Target share of agent-handled cases resolved without a follow-up contact.",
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
  // 4. StreamOS Control Plane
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
    architecture: [
      {
        layer: "Device / OS / app-version signals",
        items: ["Playback events, crash reports, certification status per device/OS/app build"],
      },
      {
        layer: "Playback quality metrics",
        items: ["Buffering, failure, and crash rate segmented by platform, not blended"],
      },
      {
        layer: "Release & certification readiness",
        items: ["Known certification blockers checked against the current build"],
      },
      {
        layer: "Staged rollout / canary controls",
        items: ["Per-segment rollout risk score based on anomaly magnitude and audience exposure"],
      },
      {
        layer: "Rollback thresholds",
        items: ["Hard crash/failure ceilings enforced deterministically"],
      },
      {
        layer: "Incident summary",
        items: ["Plain-language incident report generated from metric deltas"],
      },
      {
        layer: "Product / engineering decision board",
        items: ["Shared continue/pause/rollback view for product and engineering"],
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
    metricsFramingLabel: "MVP success metrics",
    metrics: [
      {
        label: "Playback failure rate",
        value: 29,
        unit: "% reduction",
        description: "Target reduction in playback failure rate caught before full rollout.",
      },
      {
        label: "Time to rollback decision",
        value: 71,
        unit: "% faster",
        description: "Target reduction in time from anomaly detection to a confirmed rollout decision.",
      },
      {
        label: "Certification blockers caught pre-submission",
        value: 5.2,
        unit: "avg / release",
        description: "Average number of certification risks the system is expected to flag before formal submission.",
      },
      {
        label: "Customer-impacted sessions avoided",
        value: 33,
        unit: "% fewer",
        description: "Target reduction in sessions affected by a delayed or unmanaged rollback.",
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

  // ---------------------------------------------------------------------
  // 5. AgentOps Control Tower
  // ---------------------------------------------------------------------
  {
    slug: "agentops-control-tower",
    title: "AgentOps Control Tower",
    domain: "AI Governance / Agent Operations",
    domainFilter: "ai-governance",
    oneLiner:
      "Helps teams monitor AI-agent runs, inspect reasoning and retrieval traces, evaluate groundedness and completeness, enforce approval controls, and maintain accountable AI operations.",
    tags: [
      "Agent observability",
      "Evaluation metrics",
      "RBAC",
      "Approval controls",
      "Audit trail",
      "Human review",
    ],
    businessProblem:
      "Teams adopting AI agents lack visibility into what an agent actually did, why, and whether the output can be trusted before it reaches a customer or a system of record.",
    outcome:
      "Gives AI platform owners a governance layer that makes agent behavior traceable, measurable, and accountable before autonomy is extended.",
    accent: "ai",

    positioning:
      "Governance layer for AI agents and LLM workflows, focused on traceability, approval controls, retrieval evidence, evaluation metrics, and auditability.",
    strategicContext:
      "Most organizations adopting AI agents move faster on capability than on governance: agents get more tools and more autonomy before anyone can reliably answer what did this agent do, on what evidence, and who signed off. AgentOps Control Tower is a governance case study built on the opposite sequencing — instrument the run, ground the output in retrieved evidence, score it, and route anything high-risk to a named reviewer, before extending what an agent is allowed to do on its own. It is the direct counterpart to AdOps Signal: where that system governs a media-operations workflow, this one governs the AI systems themselves.",
    productChallenge:
      "Agent and LLM runs are opaque by default: prompts, tool calls, and retrieved context typically live in separate logs that are never reassembled into a single reviewable trace. When an agent produces a wrong or unsafe output, answering why usually means manually cross-referencing a prompt log, a vector-store query log, and a tool-call log — if they were even captured. Without consistent evaluation of groundedness and completeness, teams can't tell whether an agent is reliably correct or just usually lucky, and without role-based approval and an audit trail, no one can prove a high-risk agent action was actually reviewed. That combination blocks safe scaling of agentic workflows in any environment with real compliance, security, or brand exposure.",
    targetUsers: [
      {
        role: "AI Platform Product Manager",
        description:
          "Owns the rollout policy for agents across the organization and needs to prove any deployed agent is observable and reviewable before its autonomy is extended.",
      },
      {
        role: "ML / Applied AI Engineer (internal stakeholder)",
        description:
          "Builds and tunes the agents and needs trace-level detail on individual failures, not just an aggregate accuracy number.",
      },
      {
        role: "Risk & Compliance Reviewer (internal stakeholder)",
        description:
          "Approves high-risk agent actions and needs retrieval evidence and a reasoning trace, not just a final output to sign off on.",
      },
      {
        role: "Engineering Leadership (internal stakeholder)",
        description:
          "Decides how much autonomy to grant a given agent and needs evaluation metrics to justify that call to the business.",
      },
      {
        role: "Support / Operations Lead (internal stakeholder)",
        description:
          "Consumes agent output inside a live workflow and needs to know, run by run, when to trust it versus escalate to a person.",
      },
    ],
    productStrategy:
      "The product bet is that AI-agent adoption is gated by observability and evaluation, not by model capability: teams that can see what an agent did, ground it in evidence, score it, and route high-risk output to a human will scale agent usage faster and more safely than teams that chase more autonomy first.",
    workflow: [
      {
        title: "Agent run capture",
        description:
          "Every agent or LLM run — prompts, tool calls, and intermediate steps — is captured as it executes, not reconstructed after the fact.",
      },
      {
        title: "Retrieval evidence logging",
        description:
          "Any documents or context retrieved by the agent are logged and linked directly to the run that used them.",
      },
      {
        title: "Evaluation scoring",
        description:
          "Groundedness, completeness, and task-success metrics are computed against the retrieved evidence and the stated task.",
      },
      {
        title: "Risk classification",
        description:
          "Runs are classified by risk level based on action type, model confidence, and evaluation scores.",
      },
      {
        title: "Approval routing",
        description:
          "High-risk runs route to a reviewer with the right role before any downstream action is taken.",
      },
      {
        title: "Human review",
        description:
          "Reviewers inspect the trace, the evidence, and the score, then approve, reject, or request a rerun.",
      },
      {
        title: "Audit logging",
        description:
          "Every run, score, and reviewer decision is stored for compliance review and post-incident analysis.",
      },
      {
        title: "Reporting",
        description:
          "Aggregated dashboards show approval throughput, evaluation trends, and risk exposure across all agents.",
      },
    ],
    aiSystem: [
      {
        title: "Trace capture across prompts and tool calls",
        description:
          "The full sequence of an agent's reasoning and tool use is recorded, not just its final output.",
      },
      {
        title: "Retrieval evidence linking",
        description:
          "Retrieved context is attached directly to the run it informed, so a reviewer can check the output against its source.",
      },
      {
        title: "Automated groundedness / completeness scoring",
        description:
          "Every run is scored against its retrieved evidence and task definition, surfacing likely hallucination or omission before a human reviews it.",
      },
      {
        title: "Risk classification informed by evaluation output",
        description:
          "Action type, confidence, and evaluation scores combine into a risk tier that determines review priority.",
      },
      {
        title: "Role-based approval routing",
        description:
          "High-risk runs are routed to the reviewer role accountable for that action, not a generic queue.",
      },
      {
        title: "Human review for high-risk agent actions",
        description:
          "Automation stops at evidence and scoring. Anything high-risk requires a named reviewer's decision before it proceeds.",
      },
    ],
    aiNotUsed:
      "AI is not used to approve its own output or to expand its own permitted actions based on a passing evaluation score. Evaluation metrics inform a human or policy decision — they never replace one — and widening what an agent is allowed to do is a deliberate, reviewed change, never an automatic one.",
    architectureFraming:
      "The architecture exists to answer one question before any agent is granted more autonomy: can we see what it did, ground it in evidence, and prove someone reviewed the runs that mattered? Observability and evaluation come first; automating the review step itself is a later, separately justified decision.",
    architecture: [
      {
        layer: "Agent / LLM run ingestion",
        items: ["Prompts, model responses, and execution metadata captured per run"],
      },
      {
        layer: "Prompt and tool-call trace capture",
        items: ["Full sequence of tool calls and intermediate reasoning steps recorded"],
      },
      {
        layer: "Retrieval evidence logging",
        items: ["Retrieved documents and context linked directly to the run that used them"],
      },
      {
        layer: "Evaluation metrics layer",
        items: ["Task-success, latency, and cost metrics computed per run"],
      },
      {
        layer: "Groundedness / completeness scoring",
        items: ["Output checked against retrieved evidence and the stated task"],
      },
      {
        layer: "Risk and approval policy engine",
        items: ["Risk tier assigned from action type, confidence, and evaluation scores"],
      },
      {
        layer: "Role-based review workflow",
        items: ["Reviewer queue routed by role and risk tier"],
      },
      {
        layer: "Audit trail and reporting dashboard",
        items: ["Full run history, scores, and reviewer decisions for compliance reporting"],
      },
    ],
    decisions: [
      {
        decision: "Ship observability before any automation or autonomy feature.",
        why: "Teams can't govern what they can't see; without trace and evidence capture, every later control — evaluation, approval, audit — has nothing to act on.",
        tradeoff: "Delays visible agent-capability features in favor of instrumentation work with no direct user-facing payoff in v1.",
        impact: "Makes every later governance decision defensible because it's backed by a full run record, not a sample or a guess.",
      },
      {
        decision: "Route high-risk agent outputs to human review instead of letting the agent act autonomously.",
        why: "An incorrect autonomous action from an agent is harder to catch and reverse than a slower, reviewed one, especially early in trust-building.",
        tradeoff: "Reduces the speed advantage autonomy is supposed to deliver, and requires sustained reviewer capacity.",
        impact: "Lets the business extend agent usage into higher-stakes workflows without betting the outcome on unverified model behavior.",
      },
      {
        decision: "Require evaluation metrics to clear a defined bar before scaling an agent to more volume or more autonomy.",
        why: "Small pilots rarely reveal failure modes that only show up at scale; a defined evaluation bar turns 'looks good in the demo' into a measurable gate.",
        tradeoff: "Slows the path from pilot to production for agents that look promising but haven't cleared the bar yet.",
        impact: "Prevents the common failure pattern of scaling an agent on anecdotal success and discovering systemic errors after rollout.",
      },
      {
        decision: "Build role-based access control and full auditability into the schema from day one.",
        why: "Retrofitting RBAC and audit trails after an agent is already handling real workflows is expensive and leaves a gap risk and security teams will flag.",
        tradeoff: "Adds upfront data-modeling and permissions work before any agent-facing feature ships.",
        impact: "Makes the platform adoptable by risk, compliance, and security stakeholders instead of only by the team that built the agent.",
      },
      {
        decision: "Combine deterministic rules, evaluation scores, and human review instead of relying on agent autonomy alone.",
        why: "No single layer is sufficient by itself: rules miss novel failure modes, evaluation scores can be blind-spotted, and human review alone doesn't scale.",
        tradeoff: "More moving parts to build, tune, and keep in agreement than a single-layer approach.",
        impact: "Produces a control system that's more resilient to any one layer's failure than betting entirely on model judgment.",
      },
      {
        decision: "Scope MVP to traceability, review, and decision quality — explicitly excluding autonomous optimization.",
        why: "Proving the system can make agent behavior visible and reviewable has to come before adding a feature that acts on that visibility on its own.",
        tradeoff: "The MVP doesn't yet reduce reviewer workload through automation, so early operating cost stays higher.",
        impact: "Keeps the first release focused on the trust-building work that everything else — including future automation — depends on.",
      },
    ],
    mvpScope: {
      included: [
        "Agent/LLM run capture with full prompt and tool-call trace",
        "Retrieval evidence logging linked to each run",
        "Groundedness/completeness evaluation scoring",
        "Role-based approval queue for high-risk runs with full audit trail",
      ],
      excluded: [
        "Autonomous remediation or self-correction by agents",
        "Cross-agent orchestration and multi-agent workflow governance",
        "Automated expansion of agent permissions based on evaluation history",
      ],
    },
    metricsFramingLabel: "Target governance metrics",
    metrics: [
      {
        label: "Run traceability coverage",
        value: 100,
        unit: "% of runs",
        description: "Every agent run is designed to be captured with a full prompt, tool-call, and retrieval trace, versus partial logging today.",
      },
      {
        label: "High-risk runs reviewed pre-action",
        value: 96,
        unit: "%",
        description: "Target share of high-risk agent runs routed to a reviewer before any downstream action is taken.",
      },
      {
        label: "Groundedness score coverage",
        value: 100,
        unit: "% scored",
        description: "Every run is designed to carry a groundedness and completeness score against its retrieved evidence.",
      },
      {
        label: "Reviewer decision turnaround",
        value: 58,
        unit: "% faster",
        description: "Target reduction in time for a reviewer to approve or reject a flagged run once trace and evidence are pre-assembled.",
      },
    ],
    riskDistribution: [
      { name: "Ungrounded output", value: 33, color: "#f59e0b" },
      { name: "Tool-call failure", value: 24, color: "#818cf8" },
      { name: "Low-confidence retrieval", value: 23, color: "#818cf8" },
      { name: "Policy/permission violation", value: 20, color: "#ef4444" },
    ],
    productModules: [
      {
        name: "Agent Run Monitor",
        purpose: "Tracks agent and LLM workflow runs, status, latency, and completion outcomes.",
        primaryUser: "AI Product Manager / Platform Owner",
        productValue: "Makes AI workflow behavior observable.",
        icon: "bot",
        layer: "Insights Layer",
      },
      {
        name: "Trace & Retrieval Inspector",
        purpose: "Shows prompts, tool calls, retrieval evidence, citations, and reasoning steps.",
        primaryUser: "Reviewer / AI Engineer / Product Owner",
        productValue: "Helps teams understand why an AI output was produced.",
        icon: "fileSearch",
        layer: "Review Layer",
      },
      {
        name: "Evaluation Metrics Layer",
        purpose: "Measures groundedness, completeness, citation quality, risk, and confidence.",
        primaryUser: "AI Governance Lead / Product Manager",
        productValue: "Creates decision-quality signals before scaling AI workflows.",
        icon: "gauge",
        layer: "Decision Layer",
      },
      {
        name: "Approval & Escalation Queue",
        purpose: "Routes high-risk or low-confidence outputs to human reviewers.",
        primaryUser: "Human Reviewer / Operations Lead",
        productValue: "Keeps accountability in high-risk AI workflows.",
        icon: "userCheck",
        layer: "Review Layer",
      },
      {
        name: "Audit & Governance Log",
        purpose: "Records decisions, approvals, evidence, reviewer actions, and policy outcomes.",
        primaryUser: "Compliance / Product Leadership",
        productValue: "Supports responsible AI operations and enterprise readiness.",
        icon: "scrollText",
        layer: "Review Layer",
      },
    ],
    roadmap: [
      {
        version: "V1",
        title: "Traceability and review MVP",
        items: ["Run capture and retrieval evidence logging", "Groundedness/completeness scoring", "Role-based approval queue with audit trail"],
      },
      {
        version: "V2",
        title: "Governance at scale",
        items: [
          "Cross-agent evaluation benchmarking",
          "Configurable risk policies per agent / use case",
          "Reviewer performance and SLA analytics",
        ],
      },
      {
        version: "V3",
        title: "Guarded autonomy",
        items: [
          "Policy-gated autonomous actions for proven-low-risk cases",
          "Continuous evaluation-driven permission review",
          "Predictive risk alerts before a run reaches a customer-facing step",
        ],
      },
    ],
    productTakeaway: {
      judgment:
        "Recognized that the bottleneck to safe agent adoption wasn't model capability, it was the absence of a governance layer that could make agent behavior visible, measurable, and reviewable.",
      tradeoff:
        "Prioritized observability and evaluation infrastructure over autonomy-expanding features, accepting a slower path to 'more capable agents' in exchange for a defensible trust foundation.",
      businessRelevance:
        "Directly de-risks AI agent adoption for the business by making agent behavior auditable and reviewable — the prerequisite compliance, security, and engineering leadership actually ask for before approving wider rollout.",
      complexity:
        "Required aligning AI/ML engineering, risk and compliance, and operations stakeholders around one shared evidence and evaluation model instead of each function tracking agent behavior separately.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const domainFilters: { value: Project["domainFilter"]; label: string }[] = [
  { value: "adtech-campaign-ops", label: "AdTech / campaign ops" },
  { value: "ai-governance", label: "AI governance / AgentOps" },
  { value: "energy-regulation", label: "Energy / regulation" },
  { value: "telecom-connectivity", label: "Telecom / connectivity" },
  { value: "ott-platform", label: "OTT / platform" },
];
