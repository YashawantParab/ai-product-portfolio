"use client";

import { motion } from "framer-motion";
import type { TechStackGroup } from "@/types/project";

export function TechnologyStack({ groups }: { groups: TechStackGroup[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map((group, i) => (
        <motion.div
          key={group.category}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
          className="rounded-xl border border-white/10 bg-slate-section/40 p-4"
        >
          <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
            {group.category}
          </p>
          <p className="mt-1.5 font-mono text-xs leading-snug text-slate-200">
            {group.tools}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            {group.relevance}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
