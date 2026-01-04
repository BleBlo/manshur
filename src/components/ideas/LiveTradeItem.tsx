"use client";

import Link from "next/link";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { LiveTrade } from "@/lib/ideas/types";
import { cn } from "@/lib/utils";

interface LiveTradeItemProps {
  trade: LiveTrade;
  isNew?: boolean;
}

function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);

  if (diffSecs < 60) return `${diffSecs}s ago`;
  if (diffMins < 60) return `${diffMins}m ago`;
  return date.toLocaleTimeString();
}

export function LiveTradeItem({ trade, isNew }: LiveTradeItemProps) {
  const isYes = trade.side === "yes";

  return (
    <div
      className={cn(
        "flex items-start gap-3 p-4 border-b border-border/30 transition-all duration-300",
        isNew && "bg-white/5 animate-pulse"
      )}
    >
      {/* Side indicator */}
      <div
        className={cn(
          "w-2 h-2 rounded-full mt-2 shrink-0",
          isYes ? "bg-emerald-500" : "bg-rose-500"
        )}
      />

      {/* Avatar */}
      <Avatar className="h-8 w-8 shrink-0">
        <AvatarFallback className="bg-primary/10 text-primary text-xs">
          {trade.user.username.slice(0, 2).toUpperCase()}
        </AvatarFallback>
      </Avatar>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm">
          <span className="font-medium text-foreground">@{trade.user.username}</span>
          {" "}
          <span className="text-muted-foreground">bought</span>
          {" "}
          <span
            className={cn(
              "font-semibold",
              isYes ? "text-emerald-400" : "text-rose-400"
            )}
          >
            {trade.contracts.toLocaleString()} {trade.side.toUpperCase()}
          </span>
          {" "}
          <span className="text-muted-foreground">@</span>
          {" "}
          <span className="font-mono text-foreground">${(trade.price / 100).toFixed(2)}</span>
        </p>

        <Link
          href={`/markets/${trade.market.slug}`}
          className="text-sm text-muted-foreground hover:text-primary line-clamp-1 mt-0.5"
        >
          &ldquo;{trade.market.title}&rdquo;
        </Link>

        {trade.reasoning && (
          <p className="text-sm text-muted-foreground italic mt-1">
            &ldquo;{trade.reasoning}&rdquo;
          </p>
        )}

        <p className="text-xs text-muted-foreground mt-1">
          {formatRelativeTime(trade.timestamp)}
        </p>
      </div>
    </div>
  );
}
