"use client";

import { motion } from "framer-motion";
import { Gauge } from "lucide-react";
import type { MeasurementFocusItem } from "@/types/project";

export function MeasurementFocusCard({
  item,
  index = 0,
}: {
  item: MeasurementFocusItem;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="rounded-xl border border-white/10 bg-slate-section/60 p-5"
    >
      <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10">
        <Gauge className="size-4 text-emerald-500" />
      </div>
      <p className="mt-3 text-sm font-semibold text-white">{item.label}</p>
      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
        {item.description}
      </p>
    </motion.div>
  );
}
