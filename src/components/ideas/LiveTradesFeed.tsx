"use client";

import { useState, useEffect } from "react";
import { LiveTradeItem } from "./LiveTradeItem";
import { LiveTrade } from "@/lib/ideas/types";
import { mockLiveTrades, generateRandomTrade } from "@/lib/ideas/mockIdeas";
import { Activity, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LiveTradesFeed() {
  const [trades, setTrades] = useState<LiveTrade[]>(mockLiveTrades);
  const [isPaused, setIsPaused] = useState(false);
  const [newTradeIds, setNewTradeIds] = useState<Set<string>>(new Set());

  // Simulate new trades coming in
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const newTrade = generateRandomTrade();
      setTrades((prev) => [newTrade, ...prev.slice(0, 49)]);
      setNewTradeIds((prev) => new Set([...prev, newTrade.id]));

      // Remove "new" highlight after animation
      setTimeout(() => {
        setNewTradeIds((prev) => {
          const next = new Set(prev);
          next.delete(newTrade.id);
          return next;
        });
      }, 2000);
    }, 5000); // New trade every 5 seconds

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div className="h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border/30">
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-emerald-400 animate-pulse" />
          <span className="font-semibold text-foreground">Live Trades</span>
          <span className="text-xs text-muted-foreground">
            {trades.length} trades
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsPaused(!isPaused)}
          className="gap-2"
        >
          {isPaused ? (
            <>
              <Play className="h-4 w-4" />
              Resume
            </>
          ) : (
            <>
              <Pause className="h-4 w-4" />
              Pause
            </>
          )}
        </Button>
      </div>

      {/* Trades list */}
      <div className="divide-y divide-border/30">
        {trades.map((trade) => (
          <LiveTradeItem
            key={trade.id}
            trade={trade}
            isNew={newTradeIds.has(trade.id)}
          />
        ))}
      </div>
    </div>
  );
}
