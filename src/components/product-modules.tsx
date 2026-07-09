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
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {modules.map((module, i) => {
        const Icon = MODULE_ICONS[module.icon] ?? Layers;
        return (
          <motion.div
            key={module.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            className="flex flex-col rounded-2xl border border-white/10 bg-slate-section/60 p-5 transition-colors duration-200 hover:border-white/20 hover:bg-slate-section/80 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-full ${accentBgSoft[accent]}`}
              >
                <Icon className={`size-5 ${accentText[accent]}`} />
              </div>
              {module.layer && (
                <span
                  className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${accentText[accent]} border-white/15 bg-white/5`}
                >
                  {module.layer}
                </span>
              )}
            </div>

            <p className="mt-4 text-base font-semibold leading-snug text-white">
              {module.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {module.purpose}
            </p>

            <dl className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-sm">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                <dt className="shrink-0 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Primary user:
                </dt>
                <dd className="leading-relaxed text-slate-200">
                  {module.primaryUser}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                <dt
                  className={`shrink-0 text-xs font-semibold uppercase tracking-wide ${accentText[accent]}`}
                >
                  Product value:
                </dt>
                <dd className="leading-relaxed text-slate-300">
                  {module.productValue}
                </dd>
              </div>
            </dl>
          </motion.div>
        );
      })}
    </div>
  );
}
