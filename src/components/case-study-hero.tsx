import Link from "next/link";
import { ArrowLeft, Mail, Compass, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TagPill } from "@/components/tag-pill";
import type { Project } from "@/types/project";
import { accentText, accentHex } from "@/lib/accent";
import { GithubIcon } from "@/components/icons";

export function CaseStudyHero({
  project,
  variant = "code",
}: {
  project: Project;
  /** "code" (default) shows GitHub/code-walkthrough CTAs. "product" shows product-case-study CTAs instead. */
  variant?: "code" | "product";
}) {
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

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button
            variant="outline"
            className="h-11 w-full justify-center border-white/15 bg-transparent text-slate-100 hover:bg-white/5 sm:h-8 sm:w-auto"
            render={<Link href="/contact" />}
          >
            <Mail className="size-4" />
            Contact Me
          </Button>
          {variant === "product" ? (
            <>
              <Button
                variant="outline"
                className="h-11 w-full justify-center border-white/15 bg-transparent text-slate-100 hover:bg-white/5 sm:h-8 sm:w-auto"
                render={<Link href="/product-approach" />}
              >
                <Compass className="size-4" />
                View Product Approach
              </Button>
              <Button
                variant="ghost"
                className="h-11 w-full justify-center text-slate-400 hover:text-white sm:h-8 sm:w-auto"
                render={<Link href="/resume" />}
              >
                <FileText className="size-4" />
                View Resume
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                className="h-11 w-full justify-center border-white/15 bg-transparent text-slate-100 hover:bg-white/5 sm:h-8 sm:w-auto"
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
                className="h-11 w-full justify-center text-slate-400 hover:text-white sm:h-8 sm:w-auto"
                render={
                  <a
                    href={project.githubUrl ?? "https://github.com/YashawantParab"}
                    target="_blank"
                    rel="noreferrer"
                  />
                }
              >
                <GithubIcon className="size-4" />
                {project.githubUrl ? "View GitHub Repo" : "View GitHub Profile"}
              </Button>
            </>
          )}
        </div>
        {variant === "code" && (
          <p className="mt-3 text-xs text-slate-500">
            {project.githubUrl
              ? "Source code available on GitHub."
              : "Technical walkthrough available via GitHub profile or on request."}
          </p>
        )}
      </div>
    </section>
  );
}
