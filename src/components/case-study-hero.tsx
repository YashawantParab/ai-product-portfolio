import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Mail, Compass, FileText, ExternalLink } from "lucide-react";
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

        {project.logo && (
          <Image
            src={project.logo.src}
            alt={project.logo.alt}
            width={project.logo.width}
            height={project.logo.height}
            className="mt-8 h-9 w-auto"
            preload
          />
        )}

        <p className={`mt-8 text-xs font-semibold uppercase tracking-[0.2em] ${accentText[project.accent]}`}>
          {project.domain}
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
          {project.positioning}
        </p>
        {project.availabilityNote && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
            {project.availabilityNote}
          </p>
        )}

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
              {project.liveUrl && (
                <Button
                  variant="outline"
                  className="h-11 w-full justify-center border-white/15 bg-transparent text-slate-100 hover:bg-white/5 sm:h-8 sm:w-auto"
                  render={
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" />
                  }
                >
                  <ExternalLink className="size-4" />
                  {project.liveLabel ?? "View Live Project"}
                </Button>
              )}
              {project.githubUrl && (
                <Button
                  variant="ghost"
                  className="h-11 w-full justify-center text-slate-400 hover:text-white sm:h-8 sm:w-auto"
                  render={
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" />
                  }
                >
                  <GithubIcon className="size-4" />
                  View GitHub Repo
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
