"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import {
  Radar,
  GitBranch,
  Sparkles,
  UserCheck,
  Zap,
  TrendingUp,
  ChevronRight,
} from "lucide-react";
import type { DecisionPipeline } from "@/types/project";

const STAGES = [
  { label: "Inputs / Signals", icon: Radar, tone: "text-slate-300", ring: "border-white/15 bg-white/[0.04]" },
  { label: "Processing / Decision Logic", icon: GitBranch, tone: "text-slate-300", ring: "border-white/15 bg-white/[0.04]" },
  { label: "AI / Automation Leverage", icon: Sparkles, tone: "text-indigo-300", ring: "border-indigo-400/25 bg-indigo-400/[0.06]" },
  { label: "Human Review / Governance", icon: UserCheck, tone: "text-amber-500", ring: "border-amber-500/25 bg-amber-500/[0.06]" },
  { label: "Product Action", icon: Zap, tone: "text-slate-100", ring: "border-white/20 bg-white/[0.05]" },
  { label: "Measurement / Outcome", icon: TrendingUp, tone: "text-emerald-500", ring: "border-emerald-500/25 bg-emerald-500/[0.06]" },
] as const;

export function ProductDecisionPipeline({ pipeline }: { pipeline: DecisionPipeline }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-section/40 p-4 sm:p-6">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-0">
        {STAGES.map((stage, i) => (
          <Fragment key={stage.label}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`flex flex-1 flex-col rounded-xl border p-4 ${stage.ring}`}
            >
              <div className="flex items-center gap-2">
                <stage.icon className={`size-4 ${stage.tone}`} />
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  Stage {i + 1}
                </p>
              </div>
              <p className={`mt-2 text-xs font-semibold uppercase tracking-wide ${stage.tone}`}>
                {stage.label}
              </p>
              <p className="mt-1.5 text-sm leading-snug text-slate-300">
                {pipeline[i]}
              </p>
            </motion.div>
            {i < STAGES.length - 1 && (
              <div className="flex items-center justify-center py-1 lg:px-1 lg:py-0">
                <ChevronRight className="size-4 rotate-90 text-slate-600 lg:rotate-0" />
              </div>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
