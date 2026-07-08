import type { Metadata } from "next";
import { SectionHeader } from "@/components/section-header";
import { CTASection } from "@/components/cta-section";
import { CareerTrackRecord } from "@/components/career-track-record";

export const metadata: Metadata = {
  title: "About",
  description:
    "Professional profile of Yashawant Parab, Senior Product Manager based in Berlin, focused on AI-enabled products for complex operational and regulated domains.",
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            About
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
            Professional profile
          </h1>

          <p className="mt-8 text-lg leading-relaxed text-slate-300">
            Yashawant Parab is a Senior Product Manager based in Berlin,
            focused on AI-enabled products for complex operational and
            regulated domains. His work combines product strategy, technical
            architecture, hands-on prototyping, data/AI workflows, and
            stakeholder execution across energy, AdTech, telecom, and media
            platforms.
          </p>
          <p className="mt-5 text-base leading-relaxed text-slate-400">
            The consistent thread across that work is decision quality:
            taking a domain where information is scattered, incentives are
            mixed, and the cost of a wrong call is real &mdash; campaign
            risk, regulatory exposure, network fault diagnosis, release
            governance &mdash; and building a product that makes the right
            decision easier to reach, explain, and audit. AI is one tool in
            that system, applied where it improves judgment, not a default
            answer applied everywhere.
          </p>
          <p className="mt-5 text-base leading-relaxed text-slate-400">
            That approach carries through to how he builds: prototyping
            product flows and API/data models directly, reviewing
            architecture decisions with engineering rather than handing off a
            spec, and treating governance, auditability, and human-in-the-loop
            control as product requirements rather than an afterthought.
          </p>
        </div>
      </section>

      <section className="border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Background"
            title="Where this experience comes from"
          />
          <div className="mt-10">
            <CareerTrackRecord />
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="How he works" title="Operating principles" />
          <ul className="mt-8 space-y-5">
            {[
              "Start from the operational risk or business cost, not the technology — AI is scoped in only where it improves a decision that's actually being made today.",
              "Keep a human in the loop wherever a decision is hard to reverse or carries compliance, revenue, or safety weight.",
              "Design for auditability from the first version, not as a retrofit once something breaks.",
              "Work close enough to the architecture to make informed tradeoffs with engineering, not just prioritize a backlog.",
              "Tie every roadmap decision back to a measurable operational, revenue, compliance, or customer-experience outcome.",
            ].map((point) => (
              <li key={point} className="flex gap-3 text-base leading-relaxed text-slate-300">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-cyan-400" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        title="See how these principles show up in the product work."
        description="The case studies walk through the same operating model applied to four different domains."
      />
    </>
  );
}
