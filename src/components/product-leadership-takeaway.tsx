import { Lightbulb, Scale, TrendingUp, Users } from "lucide-react";
import type { ProductTakeaway } from "@/types/project";

export function ProductLeadershipTakeaway({ takeaway }: { takeaway: ProductTakeaway }) {
  const items = [
    {
      icon: Lightbulb,
      label: "Product judgment",
      text: takeaway.judgment,
      accent: "text-cyan-400",
      bg: "bg-cyan-400/10",
    },
    {
      icon: Scale,
      label: "Tradeoff accepted",
      text: takeaway.tradeoff,
      accent: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      icon: TrendingUp,
      label: "Business relevance",
      text: takeaway.businessRelevance,
      accent: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      icon: Users,
      label: "Stakeholder complexity",
      text: takeaway.complexity,
      accent: "text-violet-400",
      bg: "bg-violet-400/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-white/10 bg-slate-section/60 p-5"
        >
          <div
            className={`flex size-9 items-center justify-center rounded-full ${item.bg}`}
          >
            <item.icon className={`size-4.5 ${item.accent}`} />
          </div>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
            {item.label}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-200">
            {item.text}
          </p>
        </div>
      ))}
    </div>
  );
}
