"use client";

import { motion } from "framer-motion";
import type { RoadmapPhase } from "@/types/project";

export function RoadmapTimeline({ phases }: { phases: RoadmapPhase[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {phases.map((phase, i) => (
        <motion.div
          key={phase.version}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, delay: i * 0.08 }}
          className="relative flex flex-col rounded-2xl border border-white/10 bg-slate-section/60 p-5 sm:p-6"
        >
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-white/10 px-2 py-1 font-mono text-xs font-bold text-white">
              {phase.version}
            </span>
            <p className="text-sm font-semibold text-white">{phase.title}</p>
          </div>
          <ul className="mt-4 space-y-2.5">
            {phase.items.map((item) => (
              <li key={item} className="flex gap-2 text-sm text-slate-300">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-slate-500" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}
