import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TagPill } from "@/components/tag-pill";
import type { Project } from "@/types/project";
import { accentText, accentHex } from "@/lib/accent";
import { GithubIcon } from "@/components/icons";

export function CaseStudyHero({ project }: { project: Project }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-navy">
      <div className="bg-grid absolute inset-0 opacity-30" />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full opacity-[0.09] blur-3xl"
        style={{ background: `radial-gradient(circle, ${accentHex[project.accent]}, transparent 70%)` }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-5xl px-6 pb-16 pt-10 sm:pb-20 sm:pt-14">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="size-4" />
          Back to projects
        </Link>

        <p className={`mt-8 text-xs font-semibold uppercase tracking-[0.2em] ${accentText[project.accent]}`}>
          {project.domain}
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
          {project.positioning}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <TagPill key={tag}>{tag}</TagPill>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            variant="outline"
            className="border-white/15 bg-transparent text-slate-100 hover:bg-white/5"
            render={<Link href="/contact" />}
          >
            <Mail className="size-4" />
            Contact Me
          </Button>
          <Button
            variant="outline"
            className="border-white/15 bg-transparent text-slate-100 hover:bg-white/5"
            render={
              <a
                href={`mailto:yashawant.parab07@gmail.com?subject=${encodeURIComponent(
                  `Code walkthrough request - ${project.title}`,
                )}`}
              />
            }
          >
            <Mail className="size-4" />
            Request Code Walkthrough
          </Button>
          <Button
            variant="ghost"
            className="text-slate-400 hover:text-white"
            render={
              <a
                href="https://github.com/YashawantParab"
                target="_blank"
                rel="noreferrer"
              />
            }
          >
            <GithubIcon className="size-4" />
            View GitHub Profile
          </Button>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Project code is available on request &mdash; request a walkthrough or see my GitHub profile.
        </p>
      </div>
    </section>
  );
}
