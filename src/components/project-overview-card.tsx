"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/types/project";
import { TagPill } from "@/components/tag-pill";
import { accentText, accentBgSoft } from "@/lib/accent";
import { GithubIcon } from "@/components/icons";

export function ProjectOverviewCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="rounded-2xl border border-white/10 bg-slate-section/60 p-6 sm:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p
            className={`text-xs font-semibold uppercase tracking-[0.16em] ${accentText[project.accent]}`}
          >
            {project.domain}
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">
            {project.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            {project.oneLiner}
          </p>
        </div>
        <div
          className={`flex size-9 shrink-0 items-center justify-center rounded-full ${accentBgSoft[project.accent]}`}
        >
          <ArrowUpRight className={`size-4 ${accentText[project.accent]}`} />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 border-t border-white/10 pt-5 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Problem" value={project.businessProblem} clamp />
        <Field
          label="Users"
          value={project.targetUsers
            .slice(0, 3)
            .map((u) => u.role)
            .join(", ")}
          clamp
        />
        <Field label="Product bet" value={project.productStrategy} clamp />
        <Field label="Business value" value={project.outcome} clamp />
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.tags.slice(0, 6).map((tag) => (
          <TagPill key={tag}>{tag}</TagPill>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-slate-300"
        >
          Read case study
          <ArrowUpRight className="size-3.5" />
        </Link>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/30 hover:text-white"
          >
            <ExternalLink className="size-3.5" />
            {project.liveLabel ?? "View Live Project"}
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/30 hover:text-white"
          >
            <GithubIcon className="size-3.5" />
            View GitHub Repo
          </a>
        )}
      </div>
    </motion.div>
  );
}

function Field({
  label,
  value,
  clamp = false,
}: {
  label: string;
  value: string;
  clamp?: boolean;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p
        className={`mt-1 text-sm leading-snug text-slate-300 ${clamp ? "line-clamp-3" : ""}`}
      >
        {value}
      </p>
    </div>
  );
}
