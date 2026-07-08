import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Sparkles,
  ShieldCheck,
  Gauge,
  UserCheck,
  FileSearch,
  GitBranch,
} from "lucide-react";
import { projects, getProjectBySlug } from "@/data/projects";
import { CaseStudyHero } from "@/components/case-study-hero";
import { SectionHeader } from "@/components/section-header";
import { WorkflowDiagram } from "@/components/workflow-diagram";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { DecisionCard } from "@/components/decision-card";
import { MetricCard } from "@/components/metric-card";
import { ImpactBarChart, RiskDonutChart } from "@/components/impact-chart";
import { ProductModuleCard } from "@/components/product-module-card";
import { RoadmapTimeline } from "@/components/roadmap-timeline";
import { InterviewTalkingPoints } from "@/components/interview-talking-points";
import { CTASection } from "@/components/cta-section";

const AI_ICONS = [Sparkles, ShieldCheck, Gauge, UserCheck, FileSearch, GitBranch];

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.oneLiner,
    openGraph: {
      title: `${project.title} | Yashawant Parab`,
      description: project.oneLiner,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <CaseStudyHero project={project} />

      {/* Executive summary */}
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="Executive summary" title="Why this matters" />
          <p className="mt-6 text-lg leading-relaxed text-slate-300">
            {project.executiveSummary}
          </p>
        </div>
      </section>

      {/* Problem */}
      <section className="border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="The problem" title="Business and operational pain" />
          <p className="mt-6 text-base leading-relaxed text-slate-300">
            {project.problemLong}
          </p>
        </div>
      </section>

      {/* Target users */}
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="Who this is for" title="Target users" />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.targetUsers.map((persona) => (
              <div
                key={persona.role}
                className="rounded-xl border border-white/10 bg-slate-section/60 p-5"
              >
                <p className="text-sm font-semibold text-white">
                  {persona.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {persona.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product workflow */}
      <section className="border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="How it works" title="Product workflow" />
          <div className="mt-10">
            <WorkflowDiagram steps={project.workflow} />
          </div>
        </div>
      </section>

      {/* AI / system design */}
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="System design"
            title="AI / system design"
            description="AI is used to assist judgment, not to replace accountability. Every recommendation is explainable and every high-risk action is reviewable."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.aiSystem.map((item, i) => {
              const Icon = AI_ICONS[i % AI_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-slate-section/60 p-5"
                >
                  <div className="flex size-9 items-center justify-center rounded-full bg-cyan-400/10">
                    <Icon className="size-4.5 text-cyan-400" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-white">
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="System architecture" title="Architecture" />
          <div className="mt-10">
            <ArchitectureDiagram layers={project.architecture} />
          </div>
        </div>
      </section>

      {/* Key product decisions */}
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Product judgment"
            title="Key product decisions"
            description="The decisions below are the ones that actually shape whether a system like this earns trust in production."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {project.decisions.map((decision, i) => (
              <DecisionCard key={decision.decision} decision={decision} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Metrics and impact model */}
      <section className="border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Impact model"
            title="Metrics and impact model"
            description="These figures are a simulated MVP impact model built to demonstrate how the system's output would be measured — not results from a live enterprise deployment."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.metrics.map((metric, i) => (
              <MetricCard key={metric.label} metric={metric} index={i} />
            ))}
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <ImpactBarChart metrics={project.metrics} />
            <RiskDonutChart slices={project.riskDistribution} />
          </div>
        </div>
      </section>

      {/* Product modules */}
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Product surface"
            title="Product modules"
            description="Portfolio build — module layouts shown here represent the product surface; live screenshots will replace these placeholders."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {project.modules.map((module) => (
              <ProductModuleCard
                key={module.title}
                module={module}
                accent={project.accent}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="Roadmap" title="What I would build next" />
          <div className="mt-10">
            <RoadmapTimeline phases={project.roadmap} />
          </div>
        </div>
      </section>

      {/* Interview talking points */}
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Interview prep"
            title="How I would explain this in an interview"
          />
          <div className="mt-10">
            <InterviewTalkingPoints points={project.talkingPoints} />
          </div>
        </div>
      </section>

      <CTASection
        title="See how this pattern applies across other domains."
        description="Every case study in this portfolio follows the same discipline: real problem, real users, explainable AI, and a measurable impact model."
        primaryLabel="View all case studies"
        primaryHref="/projects"
        secondaryLabel="Download Resume"
        secondaryHref="/resume"
      />
    </>
  );
}
