import type { ProductModule } from "@/types/project";
import { accentBg } from "@/lib/accent";
import type { Accent } from "@/lib/accent";

export function ProductModuleCard({
  module,
  accent,
}: {
  module: ProductModule;
  accent: Accent;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-section/60">
      <div className="border-b border-white/10 bg-navy/60 p-4">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex gap-2">
            <div className={`h-2 w-16 rounded-full ${accentBg[accent]} opacity-70`} />
            <div className="h-2 w-10 rounded-full bg-white/10" />
          </div>
          <div className="h-2 w-full rounded-full bg-white/10" />
          <div className="h-2 w-4/5 rounded-full bg-white/10" />
          <div className="flex gap-2 pt-1">
            <div className="h-8 flex-1 rounded-md bg-white/[0.06]" />
            <div className="h-8 flex-1 rounded-md bg-white/[0.06]" />
            <div className="h-8 flex-1 rounded-md bg-white/[0.06]" />
          </div>
        </div>
      </div>
      <div className="p-4">
        <p className="text-sm font-semibold text-white">{module.title}</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-400">
          {module.description}
        </p>
      </div>
    </div>
  );
}
