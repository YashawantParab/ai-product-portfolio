export type Accent = "ai" | "value" | "risk" | "danger" | "ops";

export const accentText: Record<Accent, string> = {
  ai: "text-cyan-400",
  value: "text-emerald-500",
  risk: "text-amber-500",
  danger: "text-red-500",
  ops: "text-indigo-400",
};

export const accentBg: Record<Accent, string> = {
  ai: "bg-cyan-400",
  value: "bg-emerald-500",
  risk: "bg-amber-500",
  danger: "bg-red-500",
  ops: "bg-indigo-400",
};

export const accentBorder: Record<Accent, string> = {
  ai: "border-cyan-400/30",
  value: "border-emerald-500/30",
  risk: "border-amber-500/30",
  danger: "border-red-500/30",
  ops: "border-indigo-400/30",
};

export const accentBgSoft: Record<Accent, string> = {
  ai: "bg-cyan-400/10",
  value: "bg-emerald-500/10",
  risk: "bg-amber-500/10",
  danger: "bg-red-500/10",
  ops: "bg-indigo-400/10",
};

export const accentHex: Record<Accent, string> = {
  ai: "#22d3ee",
  value: "#10b981",
  risk: "#f59e0b",
  danger: "#ef4444",
  ops: "#818cf8",
};
