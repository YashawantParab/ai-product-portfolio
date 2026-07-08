"use client";

import { motion } from "framer-motion";
import type { ArchitectureLayer } from "@/types/project";

const FULL_WIDTH_LAYERS = new Set(["Frontend", "Integrations"]);

export function ArchitectureDiagram({ layers }: { layers: ArchitectureLayer[] }) {
  const full = layers.filter((l) => FULL_WIDTH_LAYERS.has(l.layer));
  const middle = layers.filter((l) => !FULL_WIDTH_LAYERS.has(l.layer));
  const firstFull = full[0];
  const lastFull = full[full.length - 1];

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-section/50 p-4 sm:p-6">
      <div className="flex flex-col gap-3">
        {firstFull && <LayerCard layer={firstFull} highlight />}

        <div className="flex justify-center py-0.5 text-slate-600">
          <div className="h-4 w-px bg-white/15" />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {middle.map((layer, i) => (
            <LayerCard key={layer.layer} layer={layer} index={i} />
          ))}
        </div>

        {lastFull && (
          <>
            <div className="flex justify-center py-0.5 text-slate-600">
              <div className="h-4 w-px bg-white/15" />
            </div>
            <LayerCard layer={lastFull} highlight />
          </>
        )}
      </div>
    </div>
  );
}

function LayerCard({
  layer,
  highlight = false,
  index = 0,
}: {
  layer: ArchitectureLayer;
  highlight?: boolean;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`rounded-xl border p-4 ${
        highlight
          ? "border-cyan-400/25 bg-cyan-400/[0.04]"
          : "border-white/10 bg-navy/50"
      }`}
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {layer.layer}
      </p>
      <ul className="mt-2 space-y-1">
        {layer.items.map((item) => (
          <li key={item} className="text-sm leading-snug text-slate-200">
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
