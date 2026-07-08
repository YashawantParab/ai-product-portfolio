import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/section-header";
import { ProjectCard } from "@/components/project-card";
import { DecisionSystemDiagram } from "@/components/decision-system-diagram";
import { WorkflowDiagram } from "@/components/workflow-diagram";
import { CTASection } from "@/components/cta-section";
import { projects } from "@/data/projects";
import { Brain, Workflow, Layers, LineChart } from "lucide-react";

const TRUST_POINTS = [
  "Senior PM / Product Owner — HEMS & VPP, Hanwha Qcells",
  "Cross-functional across product, engineering, regulatory, and vendor ecosystems",
  "Case studies across energy, AdTech, telecom, and OTT domains",
  "Technical fluency: Python, SQL, APIs, cloud/data tooling",
];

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

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-navy">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div
          className="pointer-events-none absolute -top-40 left-1/3 h-[32rem] w-[32rem] rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #22d3ee, transparent 70%)" }}
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-28">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Senior Product Manager &middot; AI Strategy &amp; Execution
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
              Senior Product Manager turning complex, regulated domains into
              AI-enabled product strategy and execution.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              I turn messy business, regulatory, and technical workflows into
              AI-enabled products with clear user value, human-in-the-loop
              control, auditability, and measurable business impact — across
              energy, AdTech, telecom, and media platforms. Based in Berlin.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="bg-cyan-400 text-navy hover:bg-cyan-300"
                render={<Link href="/projects" />}
              >
                View Case Studies
                <ArrowRight className="ml-1.5 size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/15 bg-transparent text-slate-100 hover:bg-white/5"
                render={<Link href="/resume" />}
              >
                View Resume
              </Button>
            </div>
          </div>

          <DecisionSystemDiagram />
        </div>

        {/* Trust bar */}
        <div className="relative border-t border-white/10">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_POINTS.map((point) => (
              <div key={point} className="flex items-start gap-2.5">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cyan-400" />
                <p className="text-sm font-medium text-slate-300">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project cards */}
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <SectionHeader
            eyebrow="Selected work"
            title="Case studies in AI-enabled product decisions"
            description="Four case studies, each covering a distinct operational domain and a distinct pattern of AI-assisted decision-making."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Core strengths */}
      <section className="border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <SectionHeader
            eyebrow="Strengths"
            title="Where this experience is strongest"
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STRENGTHS.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-white/10 bg-slate-section/50 p-6"
              >
                <div className="flex size-10 items-center justify-center rounded-full bg-cyan-400/10">
                  <s.icon className="size-5 text-cyan-400" />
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

      {/* Product operating model */}
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <SectionHeader
            eyebrow="How I work"
            title="Product operating model"
            description="The same operating rhythm runs through every case study below."
          />
          <div className="mt-10">
            <WorkflowDiagram steps={OPERATING_MODEL} />
          </div>
        </div>
      </section>

      <CTASection
        title="Explore the case studies behind the systems."
        description="Each case study walks through the problem, the workflow, the AI system design, the architecture, and the business impact model."
      />
    </>
  );
}
