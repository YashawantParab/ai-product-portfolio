"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Star } from "lucide-react";
import type { Project } from "@/types/project";
import { TagPill } from "@/components/tag-pill";
import { accentText, accentBg, accentBgSoft, accentHex } from "@/lib/accent";
import { GithubIcon } from "@/components/icons";

export function FeaturedProjectCard({
  project,
  eyebrow = "Featured case study",
}: {
  project: Project;
  eyebrow?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-3xl border border-white/15 bg-slate-section/60"
    >
      <div
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full opacity-[0.12] blur-3xl"
        style={{ background: `radial-gradient(circle, ${accentHex[project.accent]}, transparent 70%)` }}
        aria-hidden
      />
      <div className="group relative grid grid-cols-1 gap-6 p-6 sm:gap-8 sm:p-9 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <Link
          href={`/projects/${project.slug}`}
          className="absolute inset-0 z-0"
          aria-label={`Read case study: ${project.title}`}
        />
        <div className="pointer-events-none relative">
          <div className="flex items-center gap-2">
            <span className={`flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${accentText[project.accent]}`}>
              <Star className="size-3" fill="currentColor" />
              {eyebrow}
            </span>
            <span
              className={`text-xs font-semibold uppercase tracking-[0.16em] ${accentText[project.accent]}`}
            >
              {project.domain}
            </span>
          </div>

          {project.logo && (
            <Image
              src={project.logo.src}
              alt={project.logo.alt}
              width={project.logo.width}
              height={project.logo.height}
              className="mt-5 h-7 w-auto sm:h-8"
            />
          )}

          <h3 className="mt-4 text-xl font-semibold tracking-tight text-white sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-300">
            {project.oneLiner}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 5).map((tag) => (
              <TagPill key={tag}>{tag}</TagPill>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white">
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

        <div className="pointer-events-none relative border-t border-white/10 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          {project.verifiedEvidence ? (
            <>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                Verified engineering evidence
              </p>
              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-4">
                {project.verifiedEvidence.metrics.slice(0, 4).map((metric) => (
                  <div key={metric.label}>
                    <dt className="sr-only">{metric.label}</dt>
                    <dd className={`text-xl font-semibold tracking-tight tabular-nums ${accentText[project.accent]}`}>
                      {metric.value}
                    </dd>
                    <dd className="mt-0.5 text-xs leading-snug text-slate-400">
                      {metric.label}
                    </dd>
                  </div>
                ))}
              </dl>
              {project.availabilityNote && (
                <p className="mt-4 text-xs leading-relaxed text-slate-400">
                  {project.availabilityNote}
                </p>
              )}
            </>
          ) : (
            <>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                Measurement focus
              </p>
              <ul className="mt-3 space-y-2.5">
                {project.measurementFocus.slice(0, 4).map((item) => (
                  <li key={item.label} className="flex items-baseline gap-2 text-sm">
                    <span
                      className={`mt-1.5 size-1 shrink-0 rounded-full ${accentBg[project.accent]}`}
                    />
                    <span className="text-slate-200">{item.label}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
      <div
        className={`absolute inset-x-0 bottom-0 h-0.5 ${accentBgSoft[project.accent]}`}
        aria-hidden
      />
    </motion.div>
  );
}
