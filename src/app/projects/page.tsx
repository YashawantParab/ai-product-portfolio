import type { Metadata } from "next";
import { SectionHeader } from "@/components/section-header";
import { CTASection } from "@/components/cta-section";
import { ProjectsExplorer } from "@/components/projects-explorer";
import { projects, domainFilters } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies in AI-enabled product decisions across AdTech governance, energy regulation, telecom connectivity, and OTT/SmartTV platforms.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeader
            eyebrow="Case studies"
            title="Product systems built around real operational problems"
            description="Filter by domain to see how the same product pattern — risk framing, workflow design, AI decisioning, and business impact — applies across AdTech, energy, telecom, and media."
          />
        </div>
      </section>

      <section className="bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
          <ProjectsExplorer projects={projects} filters={domainFilters} />
        </div>
      </section>

      <CTASection
        title="Read the case study behind any of these systems."
        description="Every case study covers the problem, target users, product workflow, AI/system design, architecture, key decisions, and impact model."
        primaryLabel="View Resume"
        primaryHref="/resume"
        secondaryLabel="Connect on LinkedIn"
        secondaryHref="https://www.linkedin.com/in/yashawant-parab-352199102/"
      />
    </>
  );
}
