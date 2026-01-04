"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ThumbsUp, TrendingUp, TrendingDown } from "lucide-react";
import { ForecasterIQBadge } from "./ForecasterIQBadge";
import { cn } from "@/lib/utils";

interface IntelligenceBriefProps {
  author: {
    username: string;
    avatar?: string;
    intelligenceScore: number;
  };
  side: "yes" | "no";
  thesis: string;
  tags: string[];
  upvotes: number;
  timestamp: Date;
  outcome?: "correct" | "incorrect" | "pending";
  compact?: boolean;
}

function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}

export function IntelligenceBrief({
  author,
  side,
  thesis,
  tags,
  upvotes,
  timestamp,
  outcome = "pending",
  compact = false,
}: IntelligenceBriefProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border/30 bg-white/5",
        compact ? "p-3" : "p-4",
        outcome === "correct" && "border-l-2 border-l-emerald-500",
        outcome === "incorrect" && "border-l-2 border-l-rose-500"
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Avatar className={compact ? "h-7 w-7" : "h-8 w-8"}>
            <AvatarFallback className="bg-primary/10 text-primary text-xs">
              {author.username.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            <span className="font-medium text-foreground text-sm truncate">
              {author.username}
            </span>
            <ForecasterIQBadge score={author.intelligenceScore} size="sm" />
          </div>
        </div>
        <Badge
          className={cn(
            "shrink-0",
            side === "yes"
              ? "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30"
              : "bg-rose-500/20 text-rose-400 hover:bg-rose-500/30"
          )}
        >
          {side === "yes" ? (
            <TrendingUp className="h-3 w-3 mr-1" />
          ) : (
            <TrendingDown className="h-3 w-3 mr-1" />
          )}
          {side.toUpperCase()}
        </Badge>
      </div>

      <p
        className={cn(
          "text-muted-foreground mt-2",
          compact ? "text-xs line-clamp-2" : "text-sm"
        )}
      >
        {thesis}
      </p>

      <div className="flex items-center justify-between mt-3 gap-2">
        <div className="flex flex-wrap gap-1">
          {tags.slice(0, compact ? 2 : 4).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-zinc-700/50 rounded text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground shrink-0">
          <button className="flex items-center gap-1 hover:text-foreground transition-colors">
            <ThumbsUp className="h-3 w-3" />
            {upvotes}
          </button>
          <span>{formatRelativeTime(timestamp)}</span>
        </div>
      </div>

      {outcome !== "pending" && (
        <div
          className={cn(
            "mt-2 pt-2 border-t border-border/30 text-xs font-medium",
            outcome === "correct" ? "text-emerald-400" : "text-rose-400"
          )}
        >
          {outcome === "correct" ? "Correct prediction" : "Incorrect prediction"}
        </div>
      )}
    </div>
  );
}
