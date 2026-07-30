import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/section-header";
import { ProjectCard } from "@/components/project-card";
import { DecisionSystemDiagram } from "@/components/decision-system-diagram";
import { CTASection } from "@/components/cta-section";
import { projects } from "@/data/projects";
import { GithubIcon } from "@/components/icons";

const PROOF_POINTS = ["Energy", "AdTech", "Growth Systems", "Media Platforms", "AI-enabled Product Systems"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-navy">
        <div className="bg-grid absolute inset-0 opacity-[0.15]" />
        <div
          className="pointer-events-none absolute -top-40 left-[8%] h-[28rem] w-[28rem] rounded-full opacity-[0.07] blur-3xl"
          style={{ background: "radial-gradient(circle, #f59e0b, transparent 70%)" }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-48 right-[6%] h-[30rem] w-[30rem] rounded-full opacity-[0.07] blur-3xl"
          style={{ background: "radial-gradient(circle, #10b981, transparent 70%)" }}
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:gap-14 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-32">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              PRODUCT JUDGMENT &middot; OPERATING MODELS &middot; AI LEVERAGE
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl md:text-[3.6rem] md:leading-[1.1]">
              From Complexity to Product Clarity.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300">
              I work at the intersection of product strategy, regulated
              domains, growth systems, platform complexity, and AI-enabled
              execution &mdash; turning ambiguous business problems into clear
              product direction, workflows, and measurable outcomes.
            </p>

            <p className="mt-6 font-mono text-xs uppercase tracking-[0.15em] text-slate-500">
              {PROOF_POINTS.join(" · ")}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                size="lg"
                className="h-11 w-full justify-center bg-white text-navy hover:bg-slate-200 sm:h-9 sm:w-auto"
                render={<Link href="/projects" />}
              >
                View Projects
                <ArrowRight className="ml-1.5 size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 w-full justify-center border-white/15 bg-transparent text-slate-100 hover:bg-white/5 sm:h-9 sm:w-auto"
                render={<Link href="/product-approach" />}
              >
                Product Approach
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="h-11 w-full justify-center text-slate-300 hover:text-white sm:h-9 sm:w-auto"
                render={
                  <a
                    href="https://github.com/YashawantParab"
                    target="_blank"
                    rel="noreferrer"
                  />
                }
              >
                <GithubIcon className="size-4" />
                View GitHub Profile
              </Button>
            </div>
          </div>

          <DecisionSystemDiagram />
        </div>
      </section>

      {/* Project cards */}
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <SectionHeader
            eyebrow="Selected work"
            title="Product systems built from real operational complexity"
            description="Five product systems, each covering a distinct domain and a distinct pattern of product judgment under regulatory, platform, or operational constraint."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Product approach teaser */}
      <section className="border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                How I work
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl md:text-4xl">
                Product strategy first. AI where it earns its place.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
                Every case study follows the same discipline: frame the
                business problem, decide the product strategy, then scope AI
                as one execution lever among several &mdash; never the
                starting point.
              </p>
            </div>
            <Link
              href="/product-approach"
              className="group inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-slate-100 transition-colors hover:border-white/30 hover:bg-white/5"
            >
              See the product approach
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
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
