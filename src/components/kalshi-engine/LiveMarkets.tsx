"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, TrendingUp, BarChart3, Clock, RefreshCw } from "lucide-react";
import { engineAPI } from "@/lib/kalshi-engine/api";
import type { Market } from "@/lib/kalshi-engine/types";

const CATEGORY_COLORS: Record<string, string> = {
  sp500: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  fed_rates: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  inflation: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  economic: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  crypto: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  politics: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  earnings: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  other: "bg-gray-500/10 text-gray-400 border-gray-500/20",
};

export function LiveMarkets() {
  const [markets, setMarkets] = useState<Market[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const fetchMarkets = async () => {
    try {
      setError(null);
      const data = await engineAPI.getMarkets(8);
      setMarkets(data);
      setLastUpdate(new Date());
    } catch (err) {
      console.error("Failed to fetch markets:", err);
      setError("Unable to load live markets");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMarkets();
    // Refresh every 60 seconds
    const interval = setInterval(fetchMarkets, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16" id="live-markets">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10">
            <Activity className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              Live Kalshi Markets
            </h2>
            <p className="text-sm text-muted-foreground">
              Real-time prediction markets we analyze
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {lastUpdate && (
            <span className="text-xs text-muted-foreground">
              Updated {lastUpdate.toLocaleTimeString()}
            </span>
          )}
          <Badge
            variant="outline"
            className="border-emerald-500/30 text-emerald-400"
          >
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            Live
          </Badge>
        </div>
      </div>

      {/* Markets Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Card
              key={i}
              className="p-4 border-border/30 bg-card animate-pulse"
            >
              <div className="h-4 w-3/4 bg-muted rounded mb-3" />
              <div className="h-3 w-1/2 bg-muted rounded mb-4" />
              <div className="flex justify-between">
                <div className="h-8 w-16 bg-muted rounded" />
                <div className="h-8 w-20 bg-muted rounded" />
              </div>
            </Card>
          ))}
        </div>
      ) : error ? (
        <Card className="p-8 border-border/30 bg-card text-center">
          <p className="text-muted-foreground mb-4">{error}</p>
          <button
            onClick={fetchMarkets}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-sm"
          >
            <RefreshCw className="h-4 w-4" />
            Retry
          </button>
        </Card>
      ) : markets.length === 0 ? (
        <Card className="p-8 border-border/30 bg-card text-center">
          <p className="text-muted-foreground">No active markets available</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {markets.map((market) => (
            <MarketCard key={market.market_id} market={market} />
          ))}
        </div>
      )}

      {/* View More Link */}
      {markets.length > 0 && (
        <div className="mt-6 text-center">
          <a
            href="/engine-dashboard"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            View all markets in dashboard →
          </a>
        </div>
      )}
    </section>
  );
}

function MarketCard({ market }: { market: Market }) {
  const categoryColor = CATEGORY_COLORS[market.market_category] || CATEGORY_COLORS.other;
  const yesPercent = Math.round(market.yes_price * 100);

  // Calculate time until close
  const getTimeUntilClose = () => {
    if (!market.close_time) return null;
    const closeDate = new Date(market.close_time);
    const now = new Date();
    const diffMs = closeDate.getTime() - now.getTime();

    if (diffMs < 0) return "Closed";

    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffDays > 0) return `${diffDays}d`;
    if (diffHours > 0) return `${diffHours}h`;
    return "<1h";
  };

  const timeUntilClose = getTimeUntilClose();

  return (
    <Card className="p-4 border-border/30 bg-card hover:border-border/50 transition-colors group">
      {/* Title */}
      <h4 className="font-medium text-foreground text-sm line-clamp-2 mb-2 min-h-[40px]">
        {market.market_title}
      </h4>

      {/* Category & Time */}
      <div className="flex items-center gap-2 mb-4">
        <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${categoryColor}`}>
          {market.market_category}
        </Badge>
        {timeUntilClose && (
          <span className="text-[10px] text-muted-foreground flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {timeUntilClose}
          </span>
        )}
      </div>

      {/* Price Display */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] text-muted-foreground mb-1">YES Price</p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-foreground">{yesPercent}</span>
            <span className="text-sm text-muted-foreground">%</span>
          </div>
        </div>

        {/* Volume indicator */}
        <div className="text-right">
          <p className="text-[10px] text-muted-foreground mb-1">Volume</p>
          <div className="flex items-center gap-1 text-muted-foreground">
            <BarChart3 className="h-3 w-3" />
            <span className="text-xs font-mono">
              {market.volume > 1000
                ? `${(market.volume / 1000).toFixed(1)}K`
                : market.volume}
            </span>
          </div>
        </div>
      </div>

      {/* Probability bar */}
      <div className="mt-3 h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500"
          style={{ width: `${yesPercent}%` }}
        />
      </div>
    </Card>
  );
}
