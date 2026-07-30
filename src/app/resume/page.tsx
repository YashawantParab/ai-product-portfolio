import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { CTASection } from "@/components/cta-section";
import { TagPill } from "@/components/tag-pill";
import { ROLES, SKILL_GROUPS, TECH_TOOL_GROUPS } from "@/data/career";
import { projects } from "@/data/projects";
import { accentText } from "@/lib/accent";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume for Yashawant Parab — product leadership across energy, data platforms, regulated insurance products, and AI-enabled product strategy.",
};

const KEY_ACHIEVEMENTS = [
  "Scaled Home Energy Management System product direction toward a 10,000+ device base across DACH and wider European markets.",
  "Delivered €450K in annual savings through renegotiated supplier and partner terms.",
  "Improved a key partner service level to 99.1%.",
  "Owned an API-driven Big Data platform on Palantir Foundry and AWS, processing 10M+ daily events across 20+ integrated systems.",
  "Reduced platform breakages by 18%, cut latency by 35%, and enabled 3x growth in platform usage.",
  "Owned 7 regulated insurance products end to end and was awarded IBM Star Performer.",
];

const SELECTED_HIGHLIGHTS = [
  "Scaled HEMS product direction toward a 10,000+ device base",
  "Owned a 10M+ daily-event platform at BMW Group",
  "Delivered €450K annual savings through renegotiated supplier and partner terms",
  "Owned 7 regulated insurance products end to end",
];

const BULLET_PREVIEW_COUNT = 4;

export default function ResumePage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Resume
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
            Resume
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
            Product leadership across energy, data platforms, regulated
            insurance products, and AI-enabled product strategy.
          </p>
          <p className="mt-5 text-xs italic text-slate-500">
            PDF version will be added soon.
          </p>

          <div className="mt-8 border-t border-white/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Selected highlights
            </p>
            <ul className="mt-4 space-y-2.5">
              {SELECTED_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Profile */}
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-4xl px-6 py-14 sm:py-16">
          <SectionHeader eyebrow="01" title="Profile" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Senior Product Manager based in Berlin, building product
            direction across energy, data platforms, regulated industries,
            and AI-enabled systems &mdash; from roadmap and GTM through to
            launch, not just a spec.
          </p>
        </div>
      </section>

      {/* Key achievements */}
      <section className="border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="02" title="Key Achievements" />
          <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
            {KEY_ACHIEVEMENTS.map((item) => (
              <li key={item} className="flex gap-3 text-base leading-relaxed text-slate-300">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Professional experience */}
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="03" title="Professional Experience" />
          <div className="mt-8 space-y-5">
            {ROLES.map((role) => {
              const primaryBullets = role.bullets.slice(0, BULLET_PREVIEW_COUNT);
              const secondaryBullets = role.bullets.slice(BULLET_PREVIEW_COUNT);
              return (
                <div
                  key={`${role.company}-${role.period}`}
                  className="rounded-2xl border border-white/10 bg-slate-section/60 p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-base font-semibold text-white">{role.title}</p>
                    <span className="font-mono text-xs uppercase tracking-wide text-emerald-500">
                      {role.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-400">
                    {role.company} &middot; {role.location}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {primaryBullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-slate-500" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  {secondaryBullets.length > 0 && (
                    <ul className="mt-3 space-y-2 border-t border-white/5 pt-3">
                      {secondaryBullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 text-xs leading-relaxed text-slate-500">
                          <span className="mt-1.5 size-1 shrink-0 rounded-full bg-slate-600" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selected product systems / projects */}
      <section className="border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="04" title="Selected Product Systems / Projects" />
          <div className="mt-8 space-y-4">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col gap-2 rounded-xl border border-white/10 bg-slate-section/60 p-5 transition-colors hover:border-white/20 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wide ${accentText[project.accent]}`}
                  >
                    {project.domain}
                  </p>
                  <p className="mt-1 text-base font-semibold text-white">
                    {project.title}
                  </p>
                  <p className="mt-1 max-w-xl text-sm text-slate-400">
                    {project.oneLiner}
                  </p>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & competencies */}
      <section className="border-b border-white/10 bg-navy">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="05" title="Skills &amp; Competencies" />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="rounded-xl border border-white/10 bg-slate-section/40 p-5">
                <p className="text-sm font-semibold text-white">{group.title}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <TagPill key={skill} className="font-mono text-[0.7rem]">
                      {skill}
                    </TagPill>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology & tools */}
      <section className="border-b border-white/10 bg-navy-deep">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="06" title="Technology &amp; Tools" />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {TECH_TOOL_GROUPS.map((group) => (
              <div key={group.title} className="rounded-xl border border-white/10 bg-slate-section/40 p-5">
                <p className="text-sm font-semibold text-white">{group.title}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.tools.map((tool) => (
                    <TagPill key={tool} className="font-mono text-[0.7rem]">
                      {tool}
                    </TagPill>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-navy-deep">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
          <SectionHeader eyebrow="07" title="Contact" />
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href="https://www.linkedin.com/in/yashawant-parab-352199102/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-section/60 p-4 transition-colors hover:border-white/20"
            >
              <LinkedinIcon className="size-4.5 text-slate-300" />
              <span className="text-sm text-slate-200">LinkedIn</span>
            </a>
            <a
              href="https://github.com/YashawantParab"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-section/60 p-4 transition-colors hover:border-white/20"
            >
              <GithubIcon className="size-4.5 text-slate-300" />
              <span className="text-sm text-slate-200">GitHub</span>
            </a>
            <a
              href="mailto:yashawant.parab07@gmail.com"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-section/60 p-4 transition-colors hover:border-white/20"
            >
              <Mail className="size-4.5 text-slate-300" />
              <span className="text-sm text-slate-200">yashawant.parab07@gmail.com</span>
            </a>
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-section/60 p-4">
              <MapPin className="size-4.5 text-slate-300" />
              <span className="text-sm text-slate-200">Berlin, Germany</span>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Have a role this fits?"
        description="Reach out to talk through fit, or connect directly on LinkedIn."
        primaryLabel="Contact"
        primaryHref="/contact"
        secondaryLabel="Connect on LinkedIn"
        secondaryHref="https://www.linkedin.com/in/yashawant-parab-352199102/"
      />
    </>
  );
}
