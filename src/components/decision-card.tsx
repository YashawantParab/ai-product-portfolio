"use client";

import { motion } from "framer-motion";
import type { DecisionCardData } from "@/types/project";

export function DecisionCard({ decision, index = 0 }: { decision: DecisionCardData; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="rounded-2xl border border-white/10 bg-slate-section/60 p-5 sm:p-6"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-xs font-bold text-white">
          {index + 1}
        </span>
        <p className="text-base font-semibold leading-snug text-white">
          {decision.decision}
        </p>
      </div>

      <dl className="mt-4 space-y-3 pl-10 text-sm">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Why
          </dt>
          <dd className="mt-1 leading-relaxed text-slate-300">{decision.why}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-amber-500">
            Tradeoff
          </dt>
          <dd className="mt-1 leading-relaxed text-slate-300">
            {decision.tradeoff}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-emerald-500">
            Impact
          </dt>
          <dd className="mt-1 leading-relaxed text-slate-300">
            {decision.impact}
          </dd>
        </div>
      </dl>
    </motion.div>
  );
}
