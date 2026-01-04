"use client";

import { cn } from "@/lib/utils";

interface ReasoningBreakdown {
  data: number;
  news: number;
  model: number;
  expertise: number;
  contrarian: number;
  momentum: number;
}

interface IntelligenceBreakdownProps {
  breakdown: ReasoningBreakdown;
  compact?: boolean;
}

const reasoningLabels: Record<keyof ReasoningBreakdown, { label: string; color: string }> = {
  data: { label: "Data Analysis", color: "bg-blue-500" },
  news: { label: "News/Events", color: "bg-amber-500" },
  model: { label: "Model/Analysis", color: "bg-purple-500" },
  expertise: { label: "Domain Expertise", color: "bg-emerald-500" },
  contrarian: { label: "Contrarian View", color: "bg-rose-500" },
  momentum: { label: "Momentum", color: "bg-cyan-500" },
};

function ReasoningBar({
  label,
  percentage,
  color,
  compact = false,
}: {
  label: string;
  percentage: number;
  color: string;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "space-y-1" : "space-y-1.5"}>
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="text-foreground font-medium">{percentage}%</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all", color)}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export function IntelligenceBreakdown({ breakdown, compact = false }: IntelligenceBreakdownProps) {
  // Sort by percentage descending
  const sortedBreakdown = Object.entries(breakdown)
    .map(([key, value]) => ({
      key: key as keyof ReasoningBreakdown,
      value,
      ...reasoningLabels[key as keyof ReasoningBreakdown],
    }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className={cn("space-y-3", compact && "space-y-2")}>
      {sortedBreakdown.map((item) => (
        <ReasoningBar
          key={item.key}
          label={item.label}
          percentage={item.value}
          color={item.color}
          compact={compact}
        />
      ))}
    </div>
  );
}
