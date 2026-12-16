"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/types/project";
import { TagPill } from "@/components/tag-pill";
import { accentText, accentBgSoft } from "@/lib/accent";
import { GithubIcon } from "@/components/icons";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
    >
      <div className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-slate-section/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-slate-section sm:p-7">
        <Link
          href={`/projects/${project.slug}`}
          className="absolute inset-0 z-0"
          aria-label={`Read case study: ${project.title}`}
        />
        <div className="pointer-events-none relative flex items-start justify-between gap-4">
          <div>
            <p
              className={`text-xs font-semibold uppercase tracking-[0.16em] ${accentText[project.accent]}`}
            >
              {project.domain}
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">
              {project.title}
            </h3>
          </div>
          <div
            className={`flex size-9 shrink-0 items-center justify-center rounded-full ${accentBgSoft[project.accent]}`}
          >
            <ArrowUpRight
              className={`size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${accentText[project.accent]}`}
            />
          </div>
        </div>

        <div className="pointer-events-none relative">
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {project.oneLiner}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tag) => (
              <TagPill key={tag}>{tag}</TagPill>
            ))}
          </div>

          <div className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Business problem
              </p>
              <p className="mt-1 text-slate-300">{project.businessProblem}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Product outcome
              </p>
              <p className="mt-1 text-slate-300">{project.outcome}</p>
            </div>
          </div>
        </div>

        <div className="relative mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="pointer-events-none inline-flex items-center gap-1.5 text-sm font-medium text-white">
            Read case study
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto relative z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/30 hover:text-white"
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
              className="pointer-events-auto relative z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/30 hover:text-white"
            >
              <GithubIcon className="size-3.5" />
              View GitHub Repo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
