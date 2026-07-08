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
      "Transforms campaign delivery signals, policy ambiguity, and brand-safety risks into explainable decisions, recommended actions, and auditable human approvals.",
    tags: [
      "Campaign governance",
      "RAG",
      "Policy reasoning",
      "Risk scoring",
      "Approval workflows",
      "Audit trail",
    ],
    businessProblem:
      "Campaign teams face underdelivery, brand-safety risk, policy ambiguity, and manual approval bottlenecks.",
    outcome:
      "Transforms campaign signals into explainable risk decisions, recommended actions, and auditable approvals.",
    accent: "ai",

    positioning: "AI-enabled campaign governance product for AdTech teams.",
    strategicContext:
      "AdOps teams sit at the intersection of revenue, brand safety, and policy compliance, but they typically make high-stakes calls from scattered dashboards and tribal knowledge. AdOps Signal is a decision-system case study built to show how a senior product leader reduces decision latency without removing accountability: campaign signals are triaged automatically, policy is checked against a governed knowledge base, and every recommendation carries a confidence score and an audit trail. Nothing ships without a human approval on high-risk calls. This case study demonstrates product judgment on where AI should assist versus decide, and how to design for enterprise trust from the first version.",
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
      "Most telecom operators find out about a home connectivity problem when the customer calls in already frustrated. HomeNet Assurance is a concept-to-MVP case study that shows how to close that loop: telemetry from routers and mesh devices is classified into likely root causes, support agents get an explainable diagnosis instead of a raw alert, and every fix is verified rather than assumed. This case study is built to show product thinking that connects a technical signal all the way through to customer experience and support cost — the discipline telecom product organizations most need from a senior PM in this space.",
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
      "OTT and SmartTV platforms ship into an unusually fragmented device landscape — different OS versions, player SDKs, certification requirements, and network conditions — where a release that's clean on one platform can silently break playback on another. StreamOS Control Plane is a product operating model focused on the release-decision problem specifically: it scores rollout risk by device segment, flags certification blockers, and gives product and engineering leaders one view to decide whether to continue, pause, or roll back a release. It is built to show governance thinking applied to platform releases, not just KPI monitoring.",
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
  { value: "ai-governance", label: "AI governance" },
  { value: "energy-regulation", label: "Energy / regulation" },
  { value: "telecom-connectivity", label: "Telecom / connectivity" },
  { value: "ott-platform", label: "OTT / platform" },
];
