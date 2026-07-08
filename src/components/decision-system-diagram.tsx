"use client";

import { motion } from "framer-motion";
import { Radar, BrainCircuit, ShieldAlert, UserCheck, TrendingUp } from "lucide-react";

const NODES = [
  {
    icon: Radar,
    label: "Data signals",
    detail: "Telemetry, documents, campaign & regulatory events",
    accent: "text-cyan-400",
    dot: "bg-cyan-400",
  },
  {
    icon: BrainCircuit,
    label: "AI / RAG reasoning",
    detail: "Retrieval-grounded analysis over policy & domain data",
    accent: "text-cyan-400",
    dot: "bg-cyan-400",
  },
  {
    icon: ShieldAlert,
    label: "Risk / impact scoring",
    detail: "Confidence-weighted severity and business exposure",
    accent: "text-amber-500",
    dot: "bg-amber-500",
  },
  {
    icon: UserCheck,
    label: "Human approval",
    detail: "Accountable reviewer sign-off on high-risk decisions",
    accent: "text-emerald-500",
    dot: "bg-emerald-500",
  },
  {
    icon: TrendingUp,
    label: "Business outcome",
    detail: "Tracked revenue, compliance, and CX impact",
    accent: "text-emerald-500",
    dot: "bg-emerald-500",
  },
];

export function DecisionSystemDiagram() {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-slate-section/70 p-5 shadow-2xl shadow-black/40 backdrop-blur sm:p-7">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Product decision system
        </p>
        <span className="flex items-center gap-1.5 text-xs text-slate-500">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Reference architecture
        </span>
      </div>

      <div className="relative mt-6 flex flex-col gap-0">
        <div
          className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400/40 via-amber-500/30 to-emerald-500/40"
          aria-hidden
        />
        {NODES.map((node, i) => (
          <motion.div
            key={node.label}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.12 }}
            className="relative flex items-start gap-4 py-3.5"
          >
            <div
              className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-navy ${node.accent}`}
            >
              <node.icon className="size-4.5" />
            </div>
            <div className="pt-1.5">
              <p className="text-sm font-semibold text-white">{node.label}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                {node.detail}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-between rounded-lg border border-white/10 bg-navy/60 px-4 py-3 text-xs text-slate-400">
        <span>Every high-risk step is reviewable and audit-logged.</span>
      </div>
    </div>
  );
}
