import type { Metadata } from "next";
import { Brain, Workflow, Layers, LineChart, TrendingUp } from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { WorkflowDiagram } from "@/components/workflow-diagram";
import { CTASection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "Product Approach",
  description:
    "How I turn regulatory pressure, operational complexity, and platform constraints into product strategy, AI-enabled execution, and measurable outcomes.",
};

const STRENGTHS = [
  {
    icon: Brain,
    title: "AI Product Strategy",
    description:
      "Defining where AI improves decision quality versus where it introduces unmanaged risk.",
  },
  {
    icon: Workflow,
    title: "Complex Workflow Design",
    description:
      "Mapping messy, multi-stakeholder operational workflows into clear product flows.",
  },
  {
    icon: Layers,
    title: "Technical Product Architecture",
    description:
      "Working fluently across frontend, backend, data, and vector search decisions with engineering.",
  },
  {
    icon: LineChart,
    title: "Business Impact Thinking",
    description:
      "Connecting every product decision to revenue, compliance, or customer-experience outcomes.",
  },
];

const GROWTH_LENS = [
  "I look at growth as a system, not only acquisition.",
  "Strong product growth depends on activation, engagement, retention, monetization, lifecycle moments, and feedback loops.",
  "In complex products, growth often comes from reducing friction, improving decision quality, increasing trust, and making workflows easier to repeat.",
  "AI can support growth when it improves personalization, diagnosis, workflow speed, or decision support, but the product still needs clear metrics and accountability.",
];

const OPERATING_MODEL = [
  {
    title: "Discover",
    description: "User pain, business context, and technical constraints.",
  },
  {
    title: "Define",
    description: "Problem framing, scope, and success metrics.",
  },
  {
    title: "Prototype",
    description: "Clickable or product MVP with a real API/data flow.",
  },
  {
    title: "Validate",
    description: "Scenario testing, edge cases, and decision quality.",
  },
  {
    title: "Launch",
    description: "Roadmap sequencing, rollout, and stakeholder alignment.",
  },
  {
    title: "Measure",
    description: "Adoption, risk reduction, efficiency, and revenue/customer impact.",
  },
  {
    title: "Iterate",
    description: "Improve the model, workflow, UX, and governance.",
  },
];

export default function ProductApproachPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Product Approach
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
            Product strategy first. AI as an execution lever.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-300">
            The same operating discipline runs through every case study on
            this site: start from the regulatory pressure, operational
            complexity, or platform constraint that&rsquo;s actually costing the
            business something, decide the product strategy, and only then
            scope where AI-enabled workflows improve the decision. AI never
            leads &mdash; it executes inside a strategy a human owns.
          </p>
        </div>
      </section>

      <section className="border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Strengths"
            title="Where this experience is strongest"
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STRENGTHS.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-white/10 bg-slate-section/50 p-6"
              >
                <div className="flex size-10 items-center justify-center rounded-full bg-white/10">
                  <s.icon className="size-5 text-white" />
                </div>
                <p className="mt-4 text-base font-semibold text-white">
                  {s.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="How I work"
            title="Product operating model"
            description="The same operating rhythm runs through every case study on this site."
          />
          <div className="mt-10">
            <WorkflowDiagram steps={OPERATING_MODEL} />
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Growth lens"
            title="Growth, Lifecycle, and Operating Model Thinking"
          />
          <div className="mt-4 flex size-10 items-center justify-center rounded-full bg-white/10">
            <TrendingUp className="size-5 text-white" />
          </div>
          <ul className="mt-6 space-y-4">
            {GROWTH_LENS.map((point) => (
              <li key={point} className="flex gap-3 text-base leading-relaxed text-slate-300">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        title="See the operating model applied to real domains."
        description="Each case study walks through this same discipline applied to energy, AdTech, growth systems, and media platforms."
      />
    </>
  );
}
