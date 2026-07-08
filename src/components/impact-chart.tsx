"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { MetricData, RiskSlice } from "@/types/project";

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number | string; payload: { unit?: string } }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  const entry = payload[0];
  return (
    <div className="rounded-lg border border-white/10 bg-navy px-3 py-2 text-xs shadow-xl">
      <p className="font-medium text-white">{label}</p>
      <p className="mt-0.5 text-slate-400">
        {entry.value}
        {entry.payload.unit ? ` ${entry.payload.unit}` : ""}
      </p>
    </div>
  );
}

export function ImpactBarChart({ metrics }: { metrics: MetricData[] }) {
  const data = metrics.map((m) => ({
    name: m.label,
    value: m.value,
    unit: m.unit,
  }));

  return (
    <div className="h-72 w-full rounded-2xl border border-white/10 bg-slate-section/50 p-4 sm:p-6">
      <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
        MVP impact model &mdash; simulated
      </p>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={data} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            axisLine={{ stroke: "rgba(148,163,184,0.2)" }}
            tickLine={false}
            interval={0}
            tickFormatter={(v: string) => (v.length > 16 ? `${v.slice(0, 15)}…` : v)}
          />
          <YAxis
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(148,163,184,0.06)" }} />
          <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={56}>
            {data.map((_, i) => (
              <Cell key={i} fill="#22d3ee" fillOpacity={1 - i * 0.12} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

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
