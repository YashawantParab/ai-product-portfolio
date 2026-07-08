"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ProjectFilter } from "@/components/project-filter";
import { ProjectOverviewCard } from "@/components/project-overview-card";
import type { Project, DomainFilter } from "@/types/project";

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
