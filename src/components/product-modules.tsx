"use client";

import { motion } from "framer-motion";
import {
  AlertTriangle,
  ShieldCheck,
  Lightbulb,
  UserCheck,
  BarChart3,
  Inbox,
  FileSearch,
  Workflow,
  ListTodo,
  Activity,
  Radar,
  Stethoscope,
  Wrench,
  RefreshCcw,
  MonitorSmartphone,
  PlayCircle,
  ClipboardCheck,
  Rocket,
  History,
  Bot,
  Gauge,
  ScrollText,
  Layers,
  type LucideIcon,
} from "lucide-react";
import type { ProductModule } from "@/types/project";
import { accentBgSoft, accentText } from "@/lib/accent";
import type { Accent } from "@/lib/accent";

const MODULE_ICONS: Record<string, LucideIcon> = {
  alertTriangle: AlertTriangle,
  shieldCheck: ShieldCheck,
  lightbulb: Lightbulb,
  userCheck: UserCheck,
  barChart: BarChart3,
  inbox: Inbox,
  fileSearch: FileSearch,
  workflow: Workflow,
  listTodo: ListTodo,
  activity: Activity,
  radar: Radar,
  stethoscope: Stethoscope,
  wrench: Wrench,
  refreshCcw: RefreshCcw,
  monitorSmartphone: MonitorSmartphone,
  playCircle: PlayCircle,
  clipboardCheck: ClipboardCheck,
  rocket: Rocket,
  history: History,
  bot: Bot,
  gauge: Gauge,
  scrollText: ScrollText,
};

export function ProductModules({
  modules,
  accent,
}: {
  modules: ProductModule[];
  accent: Accent;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {modules.map((module, i) => {
        const Icon = MODULE_ICONS[module.icon] ?? Layers;
        return (
          <motion.div
            key={module.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            className="flex flex-col rounded-xl border border-white/10 bg-slate-section/60 p-4 transition-colors duration-200 hover:border-white/20 hover:bg-slate-section/80"
          >
            <div className="flex items-start justify-between gap-3">
              <div
                className={`flex size-9 shrink-0 items-center justify-center rounded-full ${accentBgSoft[accent]}`}
              >
                <Icon className={`size-4.5 ${accentText[accent]}`} />
              </div>
              {module.layer && (
                <span
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${accentText[accent]} border-white/15 bg-white/5`}
                >
                  {module.layer}
                </span>
              )}
            </div>

            <p className="mt-3 text-base font-semibold leading-snug text-white">
              {module.name}
            </p>
            <p className="mt-1.5 text-sm leading-snug text-slate-300">
              {module.purpose}
            </p>

            <div className="mt-3 space-y-1.5 border-t border-white/5 pt-3 text-sm">
              <p className="text-left leading-snug text-slate-200">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  User:{" "}
                </span>
                {module.primaryUser}
              </p>
              <p className="text-left leading-snug text-slate-300">
                <span
                  className={`text-xs font-semibold uppercase tracking-wide ${accentText[accent]}`}
                >
                  Value:{" "}
                </span>
                {module.productValue}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
