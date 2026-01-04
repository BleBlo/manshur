"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { IdeaPosition } from "@/lib/ideas/types";
import { cn } from "@/lib/utils";

interface PositionIndicatorProps {
  position: IdeaPosition;
  className?: string;
}

export function PositionIndicator({ position, className }: PositionIndicatorProps) {
  const isYes = position.side === "yes";
  const Icon = isYes ? TrendingUp : TrendingDown;

  return (
    <div
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm",
        isYes ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400",
        className
      )}
    >
      <Icon className="h-4 w-4" />
      <span className="font-medium">
        Holding {position.contracts.toLocaleString()} {position.side.toUpperCase()}
      </span>
      <span className="text-muted-foreground">
        @ ${(position.avgPrice / 100).toFixed(2)}
      </span>
    </div>
  );
}
