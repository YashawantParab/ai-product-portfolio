"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { RiskSlice } from "@/types/project";

export function RiskDonutChart({ slices }: { slices: RiskSlice[] }) {
  return (
    <div className="h-72 w-full rounded-2xl border border-white/10 bg-slate-section/50 p-4 sm:p-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Risk signal distribution
      </p>
      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie
            data={slices}
            dataKey="value"
            nameKey="name"
            innerRadius="55%"
            outerRadius="80%"
            paddingAngle={2}
            stroke="none"
          >
            {slices.map((slice) => (
              <Cell key={slice.name} fill={slice.color} />
            ))}
          </Pie>
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const p = payload[0];
              return (
                <div className="rounded-lg border border-white/10 bg-navy px-3 py-2 text-xs shadow-xl">
                  <p className="font-medium text-white">{p.name}</p>
                  <p className="mt-0.5 text-slate-400">{p.value}%</p>
                </div>
              );
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-1 flex flex-wrap justify-center gap-x-4 gap-y-1.5">
        {slices.map((slice) => (
          <div key={slice.name} className="flex items-center gap-1.5 text-xs text-slate-400">
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: slice.color }}
            />
            {slice.name}
          </div>
        ))}
      </div>
    </div>
  );
}
