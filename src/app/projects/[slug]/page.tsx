import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Sparkles,
  ShieldCheck,
  Gauge,
  UserCheck,
  FileSearch,
  GitBranch,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { projects, getProjectBySlug } from "@/data/projects";
import { CaseStudyHero } from "@/components/case-study-hero";
import { SectionHeader } from "@/components/section-header";
import { WorkflowDiagram } from "@/components/workflow-diagram";
import { ProductDecisionPipeline } from "@/components/product-decision-pipeline";
import { DecisionCard } from "@/components/decision-card";
import { MeasurementFocusCard } from "@/components/measurement-focus-card";
import { RiskDonutChart } from "@/components/impact-chart";
import { TechnologyStack } from "@/components/technology-stack";
import { ProductModules } from "@/components/product-modules";
import { RoadmapTimeline } from "@/components/roadmap-timeline";
import { ProductLeadershipTakeaway } from "@/components/product-leadership-takeaway";
import { CTASection } from "@/components/cta-section";
import { accentText, accentBg } from "@/lib/accent";

const AI_ICONS = [Sparkles, ShieldCheck, Gauge, UserCheck, FileSearch, GitBranch];

// "qcells-hems-vpp-smgw" has its own dedicated static route at
// src/app/projects/qcells-hems-vpp-smgw/page.tsx and must be excluded here
// to avoid a duplicate-route conflict at build time.
export function generateStaticParams() {
  return projects
    .filter((p) => p.slug !== "qcells-hems-vpp-smgw")
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const description = project.metaDescription ?? project.oneLiner;
  const openGraphTitle = project.metaTitle ?? `${project.title} | Yashawant Parab`;
  return {
    // A custom metaTitle is already a full compound title, so it bypasses
    // the root layout's "%s | Yashawant Parab" template via `absolute`.
    title: project.metaTitle ? { absolute: project.metaTitle } : project.title,
    description,
    openGraph: {
      title: openGraphTitle,
      description,
      ...(project.ogImage && {
        images: [{ url: project.ogImage, width: 1200, height: 630, alt: project.title }],
      }),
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

      {/* Verified engineering evidence (only for projects with documented results) */}
      {project.verifiedEvidence && (
        <section id="verified-evidence" className="scroll-mt-24 border-b border-white/10 bg-navy-deep">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <SectionHeader
              eyebrow="Verified engineering evidence"
              title="What has been verified"
              description={project.verifiedEvidence.note}
            />
            <dl className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {project.verifiedEvidence.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/10 bg-slate-section/60 p-5"
                >
                  <dt className="sr-only">{metric.label}</dt>
                  <dd className={`text-2xl font-semibold tracking-tight tabular-nums ${accentText[project.accent]}`}>
                    {metric.value}
                  </dd>
                  <dd className="mt-1.5 text-sm leading-snug text-slate-400">
                    {metric.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* My role (only for projects that list a personal contribution) */}
      {project.contribution && (
        <section id="my-role" className="scroll-mt-24 border-b border-white/10 bg-navy">
          <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
            <SectionHeader eyebrow="My role" title="AI & Technical Product Manager and AI Builder" />
            <ul className="mt-8 space-y-3">
              {project.contribution.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-slate-300">
                  <span className={`mt-2.5 size-1.5 shrink-0 rounded-full ${accentBg[project.accent]}`} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Strategic context */}
      <section id="strategic-context" className="scroll-mt-24 border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="Strategic context" title="Why this matters" />
          <p className="mt-6 text-lg leading-relaxed text-slate-300">
            {project.strategicContext}
          </p>
        </div>
      </section>

      {/* Product challenge */}
      <section id="product-challenge" className="scroll-mt-24 border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="The problem" title="Product challenge" />
          <p className="mt-6 text-base leading-relaxed text-slate-300">
            {project.productChallenge}
          </p>
        </div>
      </section>

      {/* Target users */}
      <section id="target-users" className="scroll-mt-24 border-b border-white/10 bg-navy">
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

      {/* Product strategy */}
      <section id="product-strategy" className="scroll-mt-24 border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="Product bet" title="Product strategy" />
          <p className="mt-6 text-base leading-relaxed text-slate-300">
            {project.productStrategy}
          </p>
        </div>
      </section>

      {/* Product workflow */}
      <section id="product-workflow" className="scroll-mt-24 border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="How it works" title="Product workflow" />
          <div className="mt-10">
            <WorkflowDiagram steps={project.workflow} />
          </div>
        </div>
      </section>

      {/* AI strategy */}
      <section id="ai-leverage" className="scroll-mt-24 border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="AI leverage"
            title="Where AI is used — and where it isn't"
            description="AI is scoped in as one execution lever inside the product strategy, not the strategy itself. Every recommendation is explainable and every high-risk action is reviewable."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.aiSystem.map((item, i) => {
              const Icon = AI_ICONS[i % AI_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-slate-section/60 p-5"
                >
                  <div className="flex size-9 items-center justify-center rounded-full bg-indigo-400/10">
                    <Icon className="size-4.5 text-indigo-300" />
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
          <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-500">
              Where AI is deliberately not used
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {project.aiNotUsed}
            </p>
          </div>
        </div>
      </section>

      {/* Core product modules */}
      <section id="core-product-modules" className="scroll-mt-24 border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Product system"
            title="Core Product Modules"
            description="The product broken into its core operating modules — what each one does, who it's built for, and why it matters, before the architecture behind it."
          />
          <div className="mt-10">
            <ProductModules modules={project.productModules} accent={project.accent} />
          </div>
          <p className="mt-6 text-sm leading-relaxed text-slate-400">
            These modules define the product surface before the architecture and roadmap decisions.
          </p>
        </div>
      </section>

      {/* MCP Governance Architecture */}
      {project.mcpArchitecture && (
        <section id="mcp-architecture" className="scroll-mt-24 border-b border-white/10 bg-navy-deep">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <SectionHeader
              eyebrow="Governed AI access"
              title="MCP Governance Architecture"
              description="How the decision workspace, backend APIs, MCP layer, and human review fit together. Agents propose; they do not execute high-risk actions on their own."
            />
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.mcpArchitecture.map((item, i) => {
                const Icon = AI_ICONS[i % AI_ICONS.length];
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/10 bg-slate-section/60 p-5"
                  >
                    <div className="flex size-9 items-center justify-center rounded-full bg-indigo-400/10">
                      <Icon className="size-4.5 text-indigo-300" />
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
      )}

      {/* Product Architecture & Decision Pipeline */}
      <section id="architecture" className="scroll-mt-24 border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="How decisions flow"
            title="Product Architecture &amp; Decision Pipeline"
          />
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-300">
            {project.architectureFraming}
          </p>
          <div className="mt-10">
            <ProductDecisionPipeline pipeline={project.decisionPipeline} />
          </div>
        </div>
      </section>

      {/* Technology behind the product */}
      <section id="technology" className="scroll-mt-24 border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Under the hood"
            title="Technology Behind the Product"
            description="A compact view of what supports the product story — not a developer stack showcase."
          />
          <div className="mt-10">
            <TechnologyStack groups={project.techStack} />
          </div>
        </div>
      </section>

      {/* Key product decisions */}
      <section id="key-product-decisions" className="scroll-mt-24 border-b border-white/10 bg-navy">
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

      {/* MVP scope */}
      <section id="mvp-scope" className="scroll-mt-24 border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Scope discipline"
            title="MVP scope"
            description="What shipped in v1, and what was deliberately left out."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-slate-section/60 p-5">
              <div className="flex items-center gap-2 text-emerald-500">
                <CheckCircle2 className="size-4.5" />
                <p className="text-xs font-semibold uppercase tracking-wide">
                  Included
                </p>
              </div>
              <ul className="mt-4 space-y-2.5">
                {project.mvpScope.included.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-section/60 p-5">
              <div className="flex items-center gap-2 text-slate-500">
                <XCircle className="size-4.5" />
                <p className="text-xs font-semibold uppercase tracking-wide">
                  Excluded from v1
                </p>
              </div>
              <ul className="mt-4 space-y-2.5">
                {project.mvpScope.excluded.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-400">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-slate-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Measurement focus and impact model */}
      <section id="product-measurement-model" className="scroll-mt-24 border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Impact model"
            title="Measurement focus"
            description="What this system's output would be measured against once in operation — a measurement framework, not results from a live enterprise deployment."
          />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.measurementFocus.map((item, i) => (
              <MeasurementFocusCard key={item.label} item={item} index={i} />
            ))}
          </div>
          {project.riskDistribution.length > 0 && (
            <div className="mt-6 max-w-xl">
              <RiskDonutChart slices={project.riskDistribution} />
            </div>
          )}
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="scroll-mt-24 border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="Roadmap" title="What comes next" />
          <div className="mt-10">
            <RoadmapTimeline phases={project.roadmap} />
          </div>
        </div>
      </section>

      {/* Product leadership takeaway */}
      <section id="product-leadership-takeaway" className="scroll-mt-24 border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Product leadership takeaway"
            title="What this case study demonstrates"
          />
          <div className="mt-10">
            <ProductLeadershipTakeaway takeaway={project.productTakeaway} />
          </div>
        </div>
      </section>

      <CTASection
        title="See how this pattern applies across other domains."
        description="Every case study follows the same discipline: real problem, real users, explainable AI, and a measurable impact model."
        primaryLabel="View all case studies"
        primaryHref="/projects"
        secondaryLabel="Contact"
        secondaryHref="/contact"
      />
    </>
  );
}
