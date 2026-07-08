import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/section-header";
import { CTASection } from "@/components/cta-section";
import { TagPill } from "@/components/tag-pill";
import { CareerTrackRecord } from "@/components/career-track-record";
import { CAREER_DOMAINS } from "@/data/career";
import { projects } from "@/data/projects";
import { accentText } from "@/lib/accent";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume overview for Yashawant Parab — Senior Product Manager focused on AI-enabled products across energy, AdTech, telecom, and media platforms.",
};

export default function ResumePage() {
  return (
    <>
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Resume
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
            Yashawant Parab
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
            Senior Product Manager &middot; AI Strategy &amp; Execution &middot;
            Berlin, Germany
          </p>
          <div className="mt-8">
            <Button
              size="lg"
              className="bg-cyan-400 text-navy hover:bg-cyan-300"
              render={
                <a href="mailto:yashawant.parab07@gmail.com?subject=Resume%20Request" />
              }
            >
              <Mail className="size-4" />
              Request Resume via Email
            </Button>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="Experience" title="Career track record" />
          <div className="mt-10">
            <CareerTrackRecord />
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="Case studies" title="Selected AI product case studies" />
          <div className="mt-8 space-y-4">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col gap-2 rounded-xl border border-white/10 bg-slate-section/60 p-5 transition-colors hover:border-white/20 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wide ${accentText[project.accent]}`}
                  >
                    {project.domain}
                  </p>
                  <p className="mt-1 text-base font-semibold text-white">
                    {project.title}
                  </p>
                  <p className="mt-1 max-w-xl text-sm text-slate-400">
                    {project.oneLiner}
                  </p>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-400" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="Focus areas" title="Domains" />
          <div className="mt-6 flex flex-wrap gap-2">
            {CAREER_DOMAINS.map((domain) => (
              <TagPill key={domain} className="text-sm">
                {domain}
              </TagPill>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Have a role this fits?"
        description="Reach out to talk through fit, or connect directly on LinkedIn."
        primaryLabel="Contact"
        primaryHref="/contact"
        secondaryLabel="Connect on LinkedIn"
        secondaryHref="https://www.linkedin.com/in/yashawant-parab-352199102/"
      />
    </>
  );
}
