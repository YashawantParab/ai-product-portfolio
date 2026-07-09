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
        "flex min-h-9 items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        active
          ? "border-white/30 bg-white/10 text-white"
          : "border-white/10 text-slate-400 hover:border-white/20 hover:text-slate-200",
      )}
    >
      {children}
    </button>
  );
}
