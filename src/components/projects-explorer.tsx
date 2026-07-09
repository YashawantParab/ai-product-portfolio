"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ProjectFilter } from "@/components/project-filter";
import { ProjectOverviewCard } from "@/components/project-overview-card";
import { FeaturedProjectCard } from "@/components/featured-project-card";
import { ProjectCard } from "@/components/project-card";
import type { Project, DomainFilter } from "@/types/project";

const FEATURED_SLUG = "adops-signal";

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

  const featured = projects.find((p) => p.slug === FEATURED_SLUG);
  const rest = projects.filter((p) => p.slug !== FEATURED_SLUG);

  if (active === "all" && featured) {
    return (
      <div>
        <ProjectFilter filters={filters} active={active} onChange={setActive} />
        <div className="mt-8">
          <FeaturedProjectCard project={featured} />
        </div>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {rest.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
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
