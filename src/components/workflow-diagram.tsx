"use client";

import { motion } from "framer-motion";
import type { WorkflowStep } from "@/types/project";

export function WorkflowDiagram({ steps }: { steps: WorkflowStep[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <motion.div
          key={step.title}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, delay: i * 0.06 }}
          className="flex flex-col rounded-xl border border-white/10 bg-slate-section/60 p-4"
        >
          <div className="flex items-center gap-2">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-xs font-semibold text-cyan-400">
              {i + 1}
            </span>
            <p className="text-sm font-semibold text-white">{step.title}</p>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            {step.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
