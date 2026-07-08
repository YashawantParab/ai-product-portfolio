"use client";

import { cn } from "@/lib/utils";
import type { DomainFilter } from "@/types/project";

export function ProjectFilter({
  filters,
  active,
  onChange,
}: {
  filters: { value: DomainFilter; label: string }[];
  active: DomainFilter | "all";
  onChange: (value: DomainFilter | "all") => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <FilterButton active={active === "all"} onClick={() => onChange("all")}>
        All projects
      </FilterButton>
      {filters.map((f) => (
        <FilterButton
          key={f.value}
          active={active === f.value}
          onClick={() => onChange(f.value)}
        >
          {f.label}
        </FilterButton>
      ))}
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
        active
          ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-300"
          : "border-white/10 text-slate-400 hover:border-white/20 hover:text-slate-200",
      )}
    >
      {children}
    </button>
  );
}
