import { CURRENT_ROLE, EARLIER_ROLES, SKILL_GROUPS } from "@/data/career";

export function CareerTrackRecord() {
  return (
    <div className="space-y-10">
      <div className="rounded-2xl border border-white/10 bg-slate-section/60 p-6 sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-base font-semibold text-white">{CURRENT_ROLE.title}</p>
          <span className="font-mono text-xs uppercase tracking-wide text-emerald-500">
            {CURRENT_ROLE.period}
          </span>
        </div>
        <p className="mt-1 text-sm font-medium text-slate-400">
          {CURRENT_ROLE.company} &middot; {CURRENT_ROLE.location}
        </p>
        <ul className="mt-4 space-y-2.5">
          {CURRENT_ROLE.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-slate-300">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-slate-500" />
              {bullet}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Earlier / technical background
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {EARLIER_ROLES.map((role) => (
            <div
              key={role.title}
              className="rounded-xl border border-white/10 bg-slate-section/40 p-4"
            >
              <p className="text-sm font-semibold text-white">{role.title}</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{role.bullets[0]}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Skills by category
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="rounded-xl border border-white/10 bg-slate-section/40 p-4">
              <p className="text-sm font-semibold text-white">{group.title}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[0.7rem] tracking-wide text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CareerTrackRecordCompact() {
  return (
    <div className="rounded-2xl border border-white/10 bg-navy-blue/30 p-6 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-base font-semibold text-white">{CURRENT_ROLE.title}</p>
        <span className="font-mono text-xs uppercase tracking-wide text-emerald-500">
          {CURRENT_ROLE.period}
        </span>
      </div>
      <p className="mt-1 text-sm font-medium text-slate-400">
        {CURRENT_ROLE.company} &middot; {CURRENT_ROLE.location}
      </p>
      <ul className="mt-4 space-y-2">
        {CURRENT_ROLE.bullets.slice(0, 3).map((bullet) => (
          <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-slate-300">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-slate-500" />
            {bullet}
          </li>
        ))}
      </ul>
      <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-500">
        Earlier background in software engineering, data, and ML — Python, SQL, APIs, cloud/data
        tooling, and technical product execution.
      </p>
    </div>
  );
}
