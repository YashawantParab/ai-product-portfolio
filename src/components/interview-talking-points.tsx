import { MessageSquareText, Lightbulb, TrendingUp } from "lucide-react";
import type { TalkingPoints } from "@/types/project";

export function InterviewTalkingPoints({ points }: { points: TalkingPoints }) {
  const items = [
    {
      icon: MessageSquareText,
      label: "Product problem",
      text: points.problem,
      accent: "text-cyan-400",
      bg: "bg-cyan-400/10",
    },
    {
      icon: Lightbulb,
      label: "AI / product decision",
      text: points.decision,
      accent: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      icon: TrendingUp,
      label: "Business impact",
      text: points.impact,
      accent: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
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
