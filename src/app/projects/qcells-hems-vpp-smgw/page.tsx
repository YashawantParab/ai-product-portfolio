import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, ShieldCheck, MinusCircle, Handshake } from "lucide-react";
import { getProjectBySlug } from "@/data/projects";
import { CaseStudyHero } from "@/components/case-study-hero";
import { SectionHeader } from "@/components/section-header";
import { WorkflowDiagram } from "@/components/workflow-diagram";
import { DecisionCard } from "@/components/decision-card";
import { RoadmapTimeline } from "@/components/roadmap-timeline";
import { MeasurementFocusCard } from "@/components/measurement-focus-card";
import { TechnologyStack } from "@/components/technology-stack";
import { FlowDiagram } from "@/components/flow-diagram";
import { CTASection } from "@/components/cta-section";

const SLUG = "qcells-hems-vpp-smgw";

export const metadata: Metadata = {
  title: {
    absolute: "Qcells HEMS, VPP & Smart Meter Gateway Platform | Yashawant Parab",
  },
  description:
    "Real product leadership case study covering HEMS product ownership in Germany across PV, battery, EV charging, heat pumps, dynamic tariffs, §14a controllability, Smart Meter Gateway rollout thinking, installer commissioning, vendor selection, and Gen1 to Gen2 roadmap execution.",
  openGraph: {
    title: "Qcells HEMS, VPP & Smart Meter Gateway Platform | Yashawant Parab",
    description:
      "Real product leadership case study covering HEMS product ownership in Germany across PV, battery, EV charging, heat pumps, dynamic tariffs, §14a controllability, Smart Meter Gateway rollout thinking, installer commissioning, vendor selection, and Gen1 to Gen2 roadmap execution.",
  },
};

const ECOSYSTEM_ACTORS: {
  name: string;
  owns: string;
  depends: string;
  leverageLabel: "Leverage" | "Rule-taker";
  leverage: string;
}[] = [
  {
    name: "Homeowner",
    owns: "The physical assets and consent to let them be controlled automatically.",
    depends: "Installation context and honest expectations about what automation can and can't do.",
    leverageLabel: "Leverage",
    leverage: "Trust and comprehensibility of automation are directly product-owned.",
  },
  {
    name: "Installer / field technician",
    owns: "Wiring, physical commissioning, and first-line configuration.",
    depends: "Clear compatibility rules and a repeatable setup flow.",
    leverageLabel: "Leverage",
    leverage: "Commissioning flow quality is one of the highest-leverage product surfaces.",
  },
  {
    name: "HEMS platform",
    owns: "Control logic, device abstraction, and roadmap sequencing.",
    depends: "Every other actor in this map behaving predictably.",
    leverageLabel: "Leverage",
    leverage: "The only actor with a full-system view across devices, installer, and grid context.",
  },
  {
    name: "PV inverter vendor",
    owns: "Inverter firmware, telemetry format, and local protocol support.",
    depends: "Stable protocol and data behavior from the vendor's device.",
    leverageLabel: "Rule-taker",
    leverage: "Firmware release cadence and protocol changes are vendor-controlled.",
  },
  {
    name: "Battery system",
    owns: "Charge/discharge safety logic and battery management firmware.",
    depends: "Accurate state-of-charge data and safety limits from the device.",
    leverageLabel: "Rule-taker",
    leverage: "Battery management behavior is defined by the vendor, not the HEMS.",
  },
  {
    name: "EV wallbox",
    owns: "Charging session control and its own app/API surface.",
    depends: "Charging state and a usable control API.",
    leverageLabel: "Rule-taker",
    leverage: "Wallbox firmware and protocol support set the ceiling on integration depth.",
  },
  {
    name: "Heat pump / SG-Ready device",
    owns: "Comfort and safety logic, and SG-Ready signal handling.",
    depends: "The device exposing SG-Ready or a vendor API at all.",
    leverageLabel: "Rule-taker",
    leverage: "Whether controllability exists is decided by the device, not the HEMS.",
  },
  {
    name: "Smart meter",
    owns: "Metering accuracy and data format.",
    depends: "Metering data availability and format consistency.",
    leverageLabel: "Rule-taker",
    leverage: "Meter rollout timing sits outside the HEMS product boundary.",
  },
  {
    name: "Smart Meter Gateway (SMGW)",
    owns: "The regulated communication channel and CLS path.",
    depends: "Gateway provisioning and CLS channel readiness.",
    leverageLabel: "Rule-taker",
    leverage: "SMGW rollout pace and certification are externally governed.",
  },
  {
    name: "Gateway Administrator (GWA)",
    owns: "Gateway configuration and administration rights.",
    depends: "GWA-authorized access to the CLS channel.",
    leverageLabel: "Rule-taker",
    leverage: "GWA processes sit outside the HEMS product boundary.",
  },
  {
    name: "Messstellenbetreiber (MSB)",
    owns: "Operation of the metering point.",
    depends: "MSB-provided meter and gateway data access.",
    leverageLabel: "Rule-taker",
    leverage: "MSB contracts and rollout timelines are set independently.",
  },
  {
    name: "Verteilnetzbetreiber (VNB)",
    owns: "Grid controllability requirements and control signal definitions.",
    depends: "VNB-defined control signals for §14a scenarios.",
    leverageLabel: "Rule-taker",
    leverage: "Grid operator requirements are a compliance input, not a negotiation.",
  },
  {
    name: "External market participant (EMT)",
    owns: "Market-facing energy data exchange role.",
    depends: "EMT-defined exchange formats where applicable.",
    leverageLabel: "Rule-taker",
    leverage: "EMT role definitions are set by market design, not by the HEMS.",
  },
  {
    name: "VPP / aggregation layer",
    owns: "Flexibility market participation logic.",
    depends: "Reliable telemetry and controllability confidence from the home.",
    leverageLabel: "Leverage",
    leverage: "Any future VPP layer is built on the home-level foundation this product owns.",
  },
  {
    name: "Energy tariff provider",
    owns: "Tariff structures and price signal design.",
    depends: "Tariff signal format and timing from the provider.",
    leverageLabel: "Leverage",
    leverage: "Converting a price signal into safe device behavior is where the HEMS adds value.",
  },
  {
    name: "Internal service / support team",
    owns: "Customer-facing issue resolution.",
    depends: "Field feedback and diagnostic data from support interactions.",
    leverageLabel: "Leverage",
    leverage: "Shapes which compatibility and reliability data the roadmap prioritizes next.",
  },
  {
    name: "Software / vendor partners",
    owns: "Their own integration depth and support quality.",
    depends: "Partner roadmap alignment and API stability.",
    leverageLabel: "Leverage",
    leverage: "Vendor selection is itself a product architecture decision, not just procurement.",
  },
];

const ARCHITECTURE_STAGES = [
  { icon: "home", label: "Home Devices", detail: "PV inverter · battery · EV wallbox · heat pump" },
  { icon: "cpu", label: "Local EMS / HEMS Controller", detail: "Local optimization · fallback logic · device communication" },
  { icon: "layers", label: "Device Abstraction Layer", detail: "EEBUS/SPINE · Modbus/SunSpec · SG-Ready · vendor APIs · ISO 15118 context where relevant" },
  { icon: "cloud", label: "Cloud Orchestration Layer", detail: "Tariff signals · user preferences · fleet visibility · service diagnostics · roadmap controls" },
  { icon: "router", label: "Smart Meter / SMGW / CLS Context", detail: "Metering data · gateway path · controllability context · §14a readiness" },
  { icon: "landmark", label: "Grid / Market Signals", detail: "VNB control signals · dynamic tariffs · future VPP/flexibility readiness" },
  { icon: "gitBranch", label: "Product Decision Layer", detail: "Optimize · limit · fallback · notify · support · escalate" },
  { icon: "wrench", label: "Installer / Service Feedback Loop", detail: "Commissioning validation · support diagnosis · compatibility learnings · roadmap updates" },
];

const CONTROL_PATH_STAGES = [
  { icon: "layers", label: "Combined inputs", detail: "User preference, device state, tariff signal, grid constraint, and gateway availability considered together." },
  { icon: "gitBranch", label: "Control decision", detail: "Weighs comfort, safety, controllability, and tariff signals into one bounded action." },
  { icon: "zap", label: "Local or cloud-orchestrated execution", detail: "Executes locally when reliability is required, or via cloud orchestration for broader coordination." },
  { icon: "alertTriangle", label: "Fallback / review / service diagnosis", detail: "Uncertain or failed actions fall back safely or route to service diagnosis rather than guessing." },
  { icon: "scrollText", label: "Audit / learning loop", detail: "Outcomes feed back into compatibility rules, roadmap priorities, and controllability confidence." },
];

const GEN_ROADMAP_STAGES = [
  { icon: "rocket", label: "Gen1", detail: "Core HEMS foundation" },
  { icon: "wrench", label: "Gen1.5", detail: "Controllable loads and commissioning maturity" },
  { icon: "layers", label: "Gen2", detail: "Multi-vendor, dynamic tariff, §14a, SMGW readiness" },
  { icon: "trendingUp", label: "Future", detail: "VPP/flexibility readiness" },
];

const VENDOR_EVALUATION_DIMENSIONS = [
  "Device compatibility",
  "Protocol support",
  "Smart meter / SMGW readiness",
  "§14a roadmap alignment",
  "Installer experience",
  "Support maturity",
  "API / data quality",
  "Certification burden",
  "Roadmap credibility",
  "Commercial and operational fit",
  "Ability to support Gen1 and Gen2 needs",
];

const VENDOR_TRADEOFFS = [
  "Speed vs. strategic fit",
  "Cost vs. roadmap readiness",
  "Feature coverage vs. operational reliability",
  "One-vendor simplicity vs. multi-vendor resilience",
  "Current capability vs. future regulatory readiness",
  "Integration depth vs. implementation complexity",
];

const SMGW_CONSTRAINTS = [
  "MSB and GWA dependency for gateway provisioning and access",
  "CLS channel readiness ahead of any control-path activation",
  "VNB control requirements for §14a controllable-load scenarios",
  "FNN Steuerbox context for standardized controllable-load hardware",
  "BSI TR-03109 constraints on gateway communication and security",
  "TAF use case relevance for which data and control paths apply",
  "EMT role context for market-facing data exchange",
  "Homeowner communication about what the gateway path does and doesn't change",
  "Installer commissioning implications when a gateway isn't provisioned yet",
  "Fallback behavior when the gateway path is unavailable",
];

const OWNED = [
  "HEMS product requirements",
  "Product scope and roadmap input",
  "Gen1 → Gen2 product direction",
  "Feature prioritization",
  "Compatibility and integration priorities",
  "Installer-facing product needs",
  "Beta testing and field-feedback loops",
  "Service/support feedback integration",
  "Product documentation and enablement direction",
  "Cross-functional coordination across software, service, sales, and external partners",
  "Vendor evaluation input and product-side negotiation support",
];

const INFLUENCED = [
  "Architecture tradeoffs",
  "Local vs. cloud control model",
  "Device abstraction strategy",
  "Regulatory requirement translation",
  "SMGW / §14a readiness planning",
  "Partner/vendor selection",
  "Device integration priorities",
  "Commissioning process design",
  "Commercial and product tradeoffs",
  "Future VPP readiness assumptions",
  "Engineering implementation approach at product and architecture level",
];

const MANAGED_DEPENDENCIES = [
  "Third-party firmware variability through compatibility lists, testing, and vendor follow-up",
  "Installer execution quality through beta testing, commissioning guidance, and setup documentation",
  "Smart meter infrastructure rollout through staged roadmap assumptions",
  "Grid operator and VNB requirements through controllability scenarios and product boundaries",
  "Certification and regulatory constraints through roadmap planning and compliance-aware requirements",
  "Device OEM limitations through protocol abstraction and integration prioritization",
  "External regulatory timelines through phased readiness planning",
  "Vendor commercial constraints through product-side negotiation support",
  "Engineering detail depth through close technical collaboration without claiming sole implementation ownership",
];

const LEADERSHIP_TAKEAWAYS = [
  "In regulated hardware/software ecosystems, product leverage is often at the boundaries.",
  "Installer experience is part of the product.",
  "Protocol support does not equal field reliability.",
  "Compliance must be built into roadmap sequencing, not handled as a late legal review.",
  "Smart meter and grid-control readiness require staged product thinking.",
  "Dynamic tariff value depends on controllable devices, fallback behavior, and user trust.",
  "VPP readiness starts with reliable home-level controllability.",
  "Vendor selection is a product architecture decision, not only procurement.",
];

const WOULD_DO_DIFFERENTLY = [
  "Define the device abstraction model earlier.",
  "Create stronger commissioning diagnostics earlier.",
  "Separate homeowner UX, installer UX, and service UX more explicitly.",
  "Define §14a / SMGW readiness milestones earlier.",
  "Create a clearer control-path decision matrix.",
  "Build a more formal vendor scorecard from day one.",
  "Separate HEMS optimization, grid controllability, and VPP readiness into clearer roadmap layers.",
  "Make fallback behavior a named product capability.",
];

export default function QcellsHemsCaseStudyPage() {
  const project = getProjectBySlug(SLUG);
  if (!project) notFound();

  return (
    <>
      <CaseStudyHero project={project} variant="product" />

      {/* 1. Executive Summary */}
      <section id="executive-summary" className="scroll-mt-24 border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="Executive summary" title="Product ownership across a regulated home energy ecosystem" />
          <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-300">
            <p>
              I owned product work for a Home Energy Management System platform in the German residential energy
              market, at Hanwha Qcells GmbH.
            </p>
            <p>
              The platform had to coordinate PV inverter, home battery, EV wallbox, heat pump, smart meter
              integration, local EMS behavior, installer commissioning, and future grid and VPP readiness — as one
              coherent product, not five separate features.
            </p>
            <p>
              The product challenge was not only software delivery. It was a multi-actor operating model across
              hardware, regulation, installers, grid requirements, device OEMs, vendors, and homeowner trust.
            </p>
            <p>
              My role was to turn regulatory, technical, and market ambiguity into product scope, roadmap decisions,
              vendor evaluation, installer enablement, and Gen1 → Gen2 product direction.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Strategic Context */}
      <section id="strategic-context" className="scroll-mt-24 border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Strategic context"
            title="HEMS Is an Operating System, Not Just an App"
          />
          <p className="mt-6 text-base leading-relaxed text-slate-300">{project.strategicContext}</p>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            The product had to respond to PV self-consumption optimization, battery charging and discharge logic, EV
            charging coordination, heat pump controllability, dynamic electricity tariffs, §14a EnWG
            controllable-load requirements, Smart Meter Gateway and CLS control-path readiness, installer
            commissioning quality, device compatibility and firmware fragmentation, and future VPP and
            flexibility-readiness — all at once. The HEMS product sits between home devices, homeowner experience,
            installer reality, regulatory obligations, grid constraints, and energy market signals.
          </p>
        </div>
      </section>

      {/* 3. Product Challenge */}
      <section id="product-challenge" className="scroll-mt-24 border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="The problem" title="The Product Challenge" />
          <p className="mt-6 text-base leading-relaxed text-slate-300">{project.productChallenge}</p>
          <div className="mt-6 rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-5">
            <p className="text-sm leading-relaxed text-slate-200">
              The product risk was not only whether a feature worked in software. The risk was whether the complete
              chain worked in the field: device, wiring, protocol, gateway, installer setup, tariff signal, control
              logic, fallback behavior, and support diagnosis.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Ecosystem Map */}
      <section id="ecosystem-map" className="scroll-mt-24 border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Ecosystem"
            title="Ecosystem Map: Where Product Had Leverage"
            description="Seventeen actors, each with their own ownership boundary. The HEMS product's job was knowing exactly where it could lead and where it had to adapt."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ECOSYSTEM_ACTORS.map((actor) => (
              <div key={actor.name} className="flex flex-col rounded-xl border border-white/10 bg-slate-section/60 p-5">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-white">{actor.name}</p>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                      actor.leverageLabel === "Leverage"
                        ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-500"
                        : "border-slate-500/25 bg-slate-500/10 text-slate-400"
                    }`}
                  >
                    {actor.leverageLabel}
                  </span>
                </div>
                <div className="mt-3 space-y-2 text-xs leading-relaxed">
                  <p className="text-slate-300">
                    <span className="font-semibold uppercase tracking-wide text-slate-500">Owns: </span>
                    {actor.owns}
                  </p>
                  <p className="text-slate-300">
                    <span className="font-semibold uppercase tracking-wide text-slate-500">HEMS depends on: </span>
                    {actor.depends}
                  </p>
                  <p className="text-slate-300">
                    <span className="font-semibold uppercase tracking-wide text-slate-500">
                      {actor.leverageLabel}:{" "}
                    </span>
                    {actor.leverage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Product Architecture */}
      <section id="architecture" className="scroll-mt-24 border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="How it fits together"
            title="Product Architecture: From Home Device to Grid-Ready Control"
            description="A non-confidential view of the layers the product model had to account for and design around — not a diagram of any proprietary system implementation."
          />
          <div className="mt-10">
            <FlowDiagram stages={ARCHITECTURE_STAGES} />
          </div>
          <p className="mt-8 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Technology and Domain Interfaces
          </p>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">
            Product ownership across the system interfaces and standards this platform had to account for —
            not a claim of writing every implementation line.
          </p>
          <div className="mt-4">
            <TechnologyStack groups={project.techStack} />
          </div>
        </div>
      </section>

      {/* 6. Control and Decision Pipeline */}
      <section id="control-decision-pipeline" className="scroll-mt-24 border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Decision logic"
            title="Control Decision Pipeline"
            description="Input signals, decision logic, execution, and a feedback loop — the same shape whether the decision is about a battery, a heat pump, or a tariff signal."
          />
          <div className="mt-10">
            <WorkflowDiagram steps={project.workflow} />
          </div>
        </div>
      </section>

      {/* 7. Key Product Decisions */}
      <section id="key-product-decisions" className="scroll-mt-24 border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Product judgment"
            title="Key Product Decisions"
            description="The decisions that shaped whether this platform could be trusted with a homeowner's PV, battery, EV, and heat pump."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {project.decisions.map((decision, i) => (
              <DecisionCard key={decision.decision} decision={decision} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Execution Roadmap */}
      <section id="execution-roadmap" className="scroll-mt-24 border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Roadmap"
            title="Execution Roadmap: From Gen1 Launch to Gen2 Platform"
            description="A product execution model, not a claim that every phase was fully shipped."
          />
          <div className="mt-10">
            <RoadmapTimeline phases={project.roadmap} />
          </div>
        </div>
      </section>

      {/* 9. Vendor Selection and Partner Strategy */}
      <section id="vendor-selection" className="scroll-mt-24 border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="Partner strategy" title="Vendor Selection and Partner Strategy" />
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-300">
            Vendor selection was not only procurement. It was product strategy — the device ecosystem a vendor
            brought determined how much of the roadmap above was actually buildable.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-slate-section/60 p-5">
              <div className="flex items-center gap-2 text-white">
                <Handshake className="size-4.5" />
                <p className="text-xs font-semibold uppercase tracking-wide">Evaluation dimensions</p>
              </div>
              <ul className="mt-4 space-y-2.5">
                {VENDOR_EVALUATION_DIMENSIONS.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-white/40" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-section/60 p-5">
              <div className="flex items-center gap-2 text-amber-500">
                <MinusCircle className="size-4.5" />
                <p className="text-xs font-semibold uppercase tracking-wide">Tradeoffs weighed</p>
              </div>
              <ul className="mt-4 space-y-2.5">
                {VENDOR_TRADEOFFS.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-amber-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-slate-400">
            No confidential vendor terms, private negotiation details, or vendor names are referenced here.
          </p>
        </div>
      </section>

      {/* 10. Smart Meter Gateway Rollout Thinking */}
      <section id="smgw-rollout" className="scroll-mt-24 border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="Regulated rollout" title="Smart Meter Gateway Rollout Thinking" />
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-300">
            The SMGW path was not a simple feature toggle. It introduced ecosystem dependency, certification
            constraints, actor coordination, rollout uncertainty, and control-path design questions. Product
            ownership meant translating these constraints into roadmap sequencing, interface assumptions, and
            product boundaries.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SMGW_CONSTRAINTS.map((item) => (
              <div key={item} className="flex gap-3 rounded-lg border border-white/10 bg-slate-section/50 p-4 text-sm leading-relaxed text-slate-300">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-indigo-400" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Scope of Accountability */}
      <section id="ownership" className="scroll-mt-24 border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="Scope of accountability" title="What I Owned, Influenced, and Managed" />
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-slate-section/60 p-5">
              <div className="flex items-center gap-2 text-emerald-500">
                <CheckCircle2 className="size-4.5" />
                <p className="text-xs font-semibold uppercase tracking-wide">Owned</p>
              </div>
              <ul className="mt-4 space-y-2.5">
                {OWNED.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-section/60 p-5">
              <div className="flex items-center gap-2 text-indigo-400">
                <Handshake className="size-4.5" />
                <p className="text-xs font-semibold uppercase tracking-wide">Influenced</p>
              </div>
              <ul className="mt-4 space-y-2.5">
                {INFLUENCED.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-indigo-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-5">
              <div className="flex items-center gap-2 text-amber-500">
                <ShieldCheck className="size-4.5" />
                <p className="text-xs font-semibold uppercase tracking-wide">Managed Dependencies</p>
              </div>
              <ul className="mt-4 space-y-2.5">
                {MANAGED_DEPENDENCIES.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Measurement Model */}
      <section id="measurement-model" className="scroll-mt-24 border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Impact model"
            title="How Success Was Framed"
            description="The dimensions this product should be judged on — not claimed measured outcomes from a live deployment."
          />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.measurementFocus.map((item, i) => (
              <MeasurementFocusCard key={item.label} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 13. Architecture Diagrams / Visual Sections */}
      <section id="visual-systems" className="scroll-mt-24 border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Visual systems"
            title="Two More Views of the Same System"
            description="The Home Energy Control Stack is shown above. Here's the regulated control path and the compressed Gen1 → Gen2 arc."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <FlowDiagram eyebrow="Diagram" title="Regulated Control Path" stages={CONTROL_PATH_STAGES} />
            <FlowDiagram eyebrow="Diagram" title="Gen1 → Gen2 Roadmap" stages={GEN_ROADMAP_STAGES} />
          </div>
        </div>
      </section>

      {/* 14. Product Leadership Takeaways */}
      <section id="leadership-takeaways" className="scroll-mt-24 border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="Takeaways" title="Product Leadership Takeaways" />
          <ul className="mt-8 space-y-4">
            {LEADERSHIP_TAKEAWAYS.map((item) => (
              <li key={item} className="flex gap-3 text-base leading-relaxed text-slate-300">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 15. What I Would Do Differently Now */}
      <section id="what-id-do-differently" className="scroll-mt-24 border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="Hindsight" title="What I Would Do Differently Now" />
          <ul className="mt-8 space-y-4">
            {WOULD_DO_DIFFERENTLY.map((item) => (
              <li key={item} className="flex gap-3 text-base leading-relaxed text-slate-300">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-amber-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        title="See how this pattern applies across other domains."
        description="Every case study follows the same discipline: real problem, real constraints, real product judgment, and an honest measurement model."
        primaryLabel="View all case studies"
        primaryHref="/projects"
        secondaryLabel="Contact"
        secondaryHref="/contact"
      />
    </>
  );
}
