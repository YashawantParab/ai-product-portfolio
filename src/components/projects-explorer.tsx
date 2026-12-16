"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ProjectFilter } from "@/components/project-filter";
import { ProjectOverviewCard } from "@/components/project-overview-card";
import { FeaturedProjectCard } from "@/components/featured-project-card";
import { ProjectCard } from "@/components/project-card";
import type { Project, DomainFilter } from "@/types/project";

const FEATURED_SLUGS = ["ai-evaluation-engine", "signalops-ai", "qcells-hems-vpp-smgw"];

export function ProjectsExplorer({
  projects,
  filters,
}: {
  projects: Project[];
  filters: { value: DomainFilter; label: string }[];
}) {
  const [active, setActive] = useState<DomainFilter | "all">("all");

  const visible = useMemo(
    () =>
      active === "all"
        ? projects
        : projects.filter((p) => p.domainFilter === active),
    [projects, active],
  );

  const product = projects.find((p) => p.slug === "ai-evaluation-engine");
  const flagship = projects.find((p) => p.slug === "signalops-ai");
  const strategic = projects.find((p) => p.slug === "qcells-hems-vpp-smgw");
  const domainProjects = projects.filter((p) => !FEATURED_SLUGS.includes(p.slug));

  if (active === "all" && flagship && strategic) {
    return (
      <div>
        <ProjectFilter filters={filters} active={active} onChange={setActive} />

        <div className="mt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Featured Projects
          </p>
          <div className="mt-4 flex flex-col gap-5">
            {product && (
              <FeaturedProjectCard project={product} eyebrow="Featured product" />
            )}
            <FeaturedProjectCard project={flagship} eyebrow="Flagship case study" />
            <FeaturedProjectCard project={strategic} eyebrow="Strategic focus" />
          </div>
        </div>

        <div className="mt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Domain Projects
          </p>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {domainProjects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <ProjectFilter filters={filters} active={active} onChange={setActive} />
      <div className="mt-8 flex flex-col gap-5">
        <AnimatePresence mode="popLayout">
          {visible.map((project, i) => (
            <ProjectOverviewCard key={project.slug} project={project} index={i} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
