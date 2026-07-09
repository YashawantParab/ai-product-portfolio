"use client";

import { motion } from "framer-motion";
import type { MetricData } from "@/types/project";

export function MetricCard({ metric, index = 0 }: { metric: MetricData; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="rounded-xl border border-white/10 bg-slate-section/60 p-5"
    >
      <p className="font-mono text-3xl font-semibold leading-tight tracking-tight text-white">
        {metric.value}
        <span className="ml-1.5 text-sm font-medium leading-snug text-emerald-500">
          {metric.unit}
        </span>
      </p>
      <p className="mt-2 text-sm font-semibold text-slate-200">{metric.label}</p>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">
        {metric.description}
      </p>
    </motion.div>
  );
}
