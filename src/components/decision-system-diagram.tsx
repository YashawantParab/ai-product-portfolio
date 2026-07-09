"use client";

import { motion } from "framer-motion";
import {
  AlertTriangle,
  Compass,
  Cog,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const STAGES = [
  {
    icon: AlertTriangle,
    label: "Domain complexity",
    detail: "Regulatory pressure · market signals · platform constraints · user pain",
    accent: "text-amber-500",
    ring: "border-amber-500/25 bg-amber-500/[0.06]",
  },
  {
    icon: Compass,
    label: "Product judgment",
    detail: "Problem framing · prioritization · roadmap tradeoffs · stakeholder alignment",
    accent: "text-slate-100",
    ring: "border-white/15 bg-white/[0.04]",
  },
  {
    icon: Cog,
    label: "Execution model",
    detail: "Workflows · MVP scope · technical architecture · launch readiness",
    accent: "text-slate-200",
    ring: "border-white/12 bg-white/[0.03]",
  },
  {
    icon: Sparkles,
    label: "AI leverage",
    detail: "RAG · rules · automation · decision support · human review",
    accent: "text-indigo-300",
    ring: "border-indigo-400/20 bg-indigo-400/[0.05]",
  },
  {
    icon: TrendingUp,
    label: "Measured outcome",
    detail: "Reliability · efficiency · revenue protection · compliance · customer experience",
    accent: "text-emerald-500",
    ring: "border-emerald-500/25 bg-emerald-500/[0.06]",
  },
];

export function DecisionSystemDiagram() {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-slate-section/70 p-5 shadow-2xl shadow-black/40 backdrop-blur sm:p-7">
      <div className="border-b border-white/10 pb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Product operating model
        </p>
        <p className="mt-2 font-heading text-base font-semibold leading-snug text-white sm:text-lg">
          Product clarity from messy systems
        </p>
      </div>

      <div className="relative mt-6 flex flex-col gap-0">
        <div
          className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-amber-500/40 via-white/10 to-emerald-500/40"
          aria-hidden
        />
        {STAGES.map((stage, i) => (
          <motion.div
            key={stage.label}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.12 }}
            className={`relative flex items-start gap-4 rounded-lg py-3.5 pl-1 ${i > 0 ? "mt-1" : ""}`}
          >
            <div
              className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border bg-navy ${stage.ring} ${stage.accent}`}
            >
              <stage.icon className="size-4.5" />
            </div>
            <div className="pt-1.5">
              <p className="text-sm font-semibold text-white">
                {i + 1}. {stage.label}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                {stage.detail}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-between rounded-lg border border-white/10 bg-navy/60 px-4 py-3 text-xs text-slate-400">
        <span>Product judgment sets direction. AI is one lever inside the operating model, not the strategy itself.</span>
      </div>
    </div>
  );
}
