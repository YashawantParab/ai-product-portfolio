"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";
import { TagPill } from "@/components/tag-pill";
import { accentText, accentBgSoft } from "@/lib/accent";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group flex h-full flex-col rounded-2xl border border-white/10 bg-slate-section/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-slate-section sm:p-7"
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
          </div>
          <div
            className={`flex size-9 shrink-0 items-center justify-center rounded-full ${accentBgSoft[project.accent]}`}
          >
            <ArrowUpRight
              className={`size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${accentText[project.accent]}`}
            />
          </div>
        </div>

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

        <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-cyan-400">
          Read case study
          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </Link>
    </motion.div>
  );
}
