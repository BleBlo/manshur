"use client";

import { Brain } from "lucide-react";
import { cn } from "@/lib/utils";

interface ForecasterIQBadgeProps {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

interface Level {
  name: string;
  minScore: number;
  bgColor: string;
  textColor: string;
}

const levels: Level[] = [
  { name: "Novice", minScore: 0, bgColor: "bg-zinc-700", textColor: "text-zinc-300" },
  { name: "Analyst", minScore: 101, bgColor: "bg-blue-900/50", textColor: "text-blue-400" },
  { name: "Expert", minScore: 301, bgColor: "bg-purple-900/50", textColor: "text-purple-400" },
  { name: "Master", minScore: 601, bgColor: "bg-amber-900/50", textColor: "text-amber-400" },
  { name: "Grandmaster", minScore: 901, bgColor: "bg-emerald-900/50", textColor: "text-emerald-400" },
];

function getLevel(score: number): Level {
  for (let i = levels.length - 1; i >= 0; i--) {
    if (score >= levels[i].minScore) {
      return levels[i];
    }
  }
  return levels[0];
}

export function ForecasterIQBadge({ score, size = "md", showLabel = false }: ForecasterIQBadgeProps) {
  const level = getLevel(score);

  const sizeClasses = {
    sm: "px-1.5 py-0.5 text-xs gap-1",
    md: "px-2 py-1 text-sm gap-1.5",
    lg: "px-3 py-1.5 text-base gap-2",
  };

  const iconSizes = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full font-medium",
        level.bgColor,
        sizeClasses[size]
      )}
    >
      <Brain className={cn(iconSizes[size], level.textColor)} />
      <span className={level.textColor}>
        {showLabel && `${level.name} · `}IQ {score}
      </span>
    </div>
  );
}
