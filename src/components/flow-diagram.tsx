"use client";

import { motion } from "framer-motion";
import {
  Home,
  Cpu,
  Layers,
  Cloud,
  Router,
  Landmark,
  GitBranch,
  Wrench,
  Zap,
  AlertTriangle,
  ScrollText,
  Rocket,
  TrendingUp,
  Boxes,
  type LucideIcon,
} from "lucide-react";

const FLOW_ICONS: Record<string, LucideIcon> = {
  home: Home,
  cpu: Cpu,
  layers: Layers,
  cloud: Cloud,
  router: Router,
  landmark: Landmark,
  gitBranch: GitBranch,
  wrench: Wrench,
  zap: Zap,
  alertTriangle: AlertTriangle,
  scrollText: ScrollText,
  rocket: Rocket,
  trendingUp: TrendingUp,
};

export interface FlowStage {
  icon: string;
  label: string;
  detail: string;
}

export function FlowDiagram({
  eyebrow,
  title,
  stages,
  footer,
}: {
  eyebrow?: string;
  title?: string;
  stages: FlowStage[];
  footer?: string;
}) {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-slate-section/60 p-5 sm:p-7">
      {(eyebrow || title) && (
        <div className="border-b border-white/10 pb-4">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              {eyebrow}
            </p>
          )}
          {title && (
            <p className="mt-2 text-base font-semibold leading-snug text-white sm:text-lg">
              {title}
            </p>
          )}
        </div>
      )}

      <div className="relative mt-6 flex flex-col gap-0">
        <div
          className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-indigo-400/40 via-white/10 to-emerald-500/40"
          aria-hidden
        />
        {stages.map((stage, i) => {
          const Icon = FLOW_ICONS[stage.icon] ?? Boxes;
          return (
            <motion.div
              key={stage.label}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`relative flex items-start gap-4 rounded-lg py-3.5 pl-1 ${i > 0 ? "mt-1" : ""}`}
            >
              <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-navy text-indigo-300">
                <Icon className="size-4.5" />
              </div>
              <div className="pt-1.5">
                <p className="text-sm font-semibold text-white">
                  {i + 1}. {stage.label}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                  {stage.detail}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {footer && (
        <div className="mt-2 rounded-lg border border-white/10 bg-navy/60 px-4 py-3 text-xs text-slate-400">
          {footer}
        </div>
      )}
    </div>
  );
}
