"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { Search, TrendingUp, RefreshCw, Clock, Activity } from "lucide-react";
import { engineAPI } from "@/lib/kalshi-engine/api";
import { formatVolume } from "@/lib/kalshi-engine/mockData";
import type { Market } from "@/lib/kalshi-engine/types";
import { cn } from "@/lib/utils";

// Unified market type for display
interface DisplayMarket {
  market_id: string;
  market_title: string;
  market_category: string;
  yes_price: number;
  volume_24h: number;
  time_remaining?: string;
}

const MARKETS_PER_PAGE = 30;
const AUTO_REFRESH_INTERVAL = 60000;

export function MarketsBrowser() {
  const [markets, setMarkets] = useState<DisplayMarket[]>([]);
  const [filteredMarkets, setFilteredMarkets] = useState<DisplayMarket[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [displayCount, setDisplayCount] = useState(MARKETS_PER_PAGE);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);
  const refreshIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Calculate time remaining from close_time
  const getTimeRemaining = (closeTime: string): string => {
    if (!closeTime) return "";
    try {
      const close = new Date(closeTime);
      const now = new Date();
      const diffMs = close.getTime() - now.getTime();

      if (diffMs <= 0) return "Expired";

      const diffHours = diffMs / (1000 * 60 * 60);
      const diffDays = diffHours / 24;

      if (diffDays >= 365) {
        const years = Math.floor(diffDays / 365);
        return `${years}y`;
      }
      if (diffDays >= 30) {
        const months = Math.floor(diffDays / 30);
        return `${months}mo`;
      }
      if (diffDays >= 1) {
        return `${Math.floor(diffDays)}d`;
      }
      if (diffHours >= 1) {
        return `${Math.floor(diffHours)}h`;
      }
      const diffMins = diffMs / (1000 * 60);
      return `${Math.floor(diffMins)}m`;
    } catch {
      return "";
    }
  };

  // Convert API market to display format
  const apiToDisplay = (m: Market): DisplayMarket => ({
    market_id: m.market_id,
    market_title: m.market_title,
    market_category: m.market_category,
    yes_price: m.yes_price,
    volume_24h: m.volume_24h,
    time_remaining: getTimeRemaining(m.close_time || m.expiration_time),
  });

  // Deduplicate similar markets
  const deduplicateMarkets = (markets: DisplayMarket[]): DisplayMarket[] => {
    const titleGroups = new Map<string, DisplayMarket[]>();

    markets.forEach(m => {
      const baseTitle = m.market_title
        .replace(/\$[\d,]+/g, '')
        .replace(/\d+%/g, '')
        .replace(/on \w+ \d+, \d{4}/g, '')
        .trim();

      if (!titleGroups.has(baseTitle)) {
        titleGroups.set(baseTitle, []);
      }
      titleGroups.get(baseTitle)!.push(m);
    });

    const result: DisplayMarket[] = [];
    titleGroups.forEach((group) => {
      if (group.length === 1) {
        result.push(group[0]);
      } else {
        const sorted = group.sort((a, b) => b.volume_24h - a.volume_24h);
        result.push(...sorted.slice(0, 3));
      }
    });

    return result;
  };

  const fetchMarkets = useCallback(async (isAutoRefresh = false) => {
    if (isAutoRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setError(null);

    try {
      let data;
      try {
        data = await engineAPI.getMarkets(500, undefined, "trending", false);
      } catch (apiErr) {
        console.warn("[MarketsBrowser] API unavailable:", apiErr);
        setError("Unable to fetch markets. Backend may be offline.");
        return;
      }

      if (!data || data.length === 0) {
        setError("No markets available.");
        setMarkets([]);
        setFilteredMarkets([]);
        return;
      }

      const now = new Date();
      const activeMarkets = data.filter((m: Market) => {
        const closeTime = m.close_time;
        if (!closeTime) return true;
        try {
          return new Date(closeTime) > now;
        } catch {
          return true;
        }
      });

      let displayData = activeMarkets.map(apiToDisplay);
      displayData.sort((a, b) => b.volume_24h - a.volume_24h);
      displayData = deduplicateMarkets(displayData);

      console.log(`[MarketsBrowser] Loaded ${displayData.length} unique markets`);

      setMarkets(displayData);
      setFilteredMarkets(displayData);
      setLastUpdated(new Date());
    } catch (error) {
      console.error("Failed to fetch markets:", error);
      setError("Failed to load markets.");
      if (!isAutoRefresh) {
        setMarkets([]);
        setFilteredMarkets([]);
      }
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchMarkets();
    setDisplayCount(MARKETS_PER_PAGE);

    if (refreshIntervalRef.current) {
      clearInterval(refreshIntervalRef.current);
    }
    refreshIntervalRef.current = setInterval(() => {
      fetchMarkets(true);
    }, AUTO_REFRESH_INTERVAL);

    return () => {
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }
    };
  }, [fetchMarkets]);

  const formatTimeAgo = (date: Date | null) => {
    if (!date) return "Never";
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 5) return "Just now";
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    return date.toLocaleTimeString();
  };

  const [, setTick] = useState(0);
  useEffect(() => {
    const tickInterval = setInterval(() => setTick(t => t + 1), 30000);
    return () => clearInterval(tickInterval);
  }, []);

  useEffect(() => {
    if (!search) {
      setFilteredMarkets(markets);
    } else {
      const lower = search.toLowerCase();
      setFilteredMarkets(
        markets.filter(m =>
          m.market_id.toLowerCase().includes(lower) ||
          m.market_title.toLowerCase().includes(lower) ||
          m.market_category.toLowerCase().includes(lower)
        )
      );
    }
  }, [search, markets]);

  return (
    <div className="bg-[#1E2329] border border-[#2B3139] rounded-lg overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#2B3139]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-[#3861FB]" />
            <h3 className="text-sm font-semibold text-[#EAECEF]">Top Markets</h3>
            {isRefreshing && (
              <RefreshCw className="h-3.5 w-3.5 text-[#848E9C] animate-spin" />
            )}
          </div>
          <div className="flex items-center gap-3">
            {/* Last Updated */}
            <div className="flex items-center gap-1.5 text-[10px] text-[#5E6673]">
              <Clock className="h-3 w-3" />
              <span>{formatTimeAgo(lastUpdated)}</span>
            </div>
            {/* Refresh Button */}
            <button
              onClick={() => fetchMarkets(true)}
              disabled={isRefreshing}
              className="p-1.5 rounded hover:bg-[#2B3139] transition-colors disabled:opacity-50"
            >
              <RefreshCw className={cn("h-3.5 w-3.5 text-[#848E9C]", isRefreshing && "animate-spin")} />
            </button>
            {/* Market Count */}
            <span className="px-2 py-0.5 text-[10px] font-mono text-[#848E9C] bg-[#2B3139] rounded">
              {markets.length}
            </span>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mt-2 p-2 rounded-lg bg-[#F6465D]/10 border border-[#F6465D]/20 text-xs text-[#F6465D]">
            {error}
          </div>
        )}

        {/* Search */}
        <div className="relative mt-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5E6673]" />
          <input
            type="text"
            placeholder="Search markets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm bg-[#0B0E11] border border-[#2B3139] rounded-lg text-[#EAECEF] placeholder-[#5E6673] focus:outline-none focus:border-[#3861FB] transition-colors"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-track-[#1E2329] scrollbar-thumb-[#2B3139]">
        {isLoading ? (
          <div className="p-3 space-y-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-14 bg-[#2B3139]/50 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="p-3 space-y-1.5">
            {filteredMarkets.slice(0, displayCount).map((market) => (
              <MarketRow key={market.market_id} market={market} />
            ))}
            {filteredMarkets.length === 0 && (
              <p className="text-center text-[#5E6673] py-8 text-sm">
                No markets found
              </p>
            )}
            {filteredMarkets.length > displayCount && (
              <div className="flex justify-center pt-3">
                <button
                  onClick={() => setDisplayCount(prev => prev + MARKETS_PER_PAGE)}
                  className="px-4 py-2 text-xs font-medium text-[#EAECEF] bg-[#2B3139] hover:bg-[#363D47] rounded-lg transition-colors"
                >
                  Load More ({filteredMarkets.length - displayCount} more)
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function MarketRow({ market }: { market: DisplayMarket }) {
  const isHighPrice = market.yes_price > 0.6;
  const isLowPrice = market.yes_price < 0.4;

  return (
    <div className="p-2.5 rounded-lg bg-[#0B0E11] border border-[#2B3139]/50 hover:border-[#2B3139] transition-colors">
      <div className="flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-[#EAECEF] truncate">
            {market.market_title}
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[10px] text-[#5E6673] font-mono">
              {market.market_id}
            </span>
            {market.time_remaining && (
              <span className="text-[10px] text-[#3861FB]">
                {market.time_remaining}
              </span>
            )}
          </div>
        </div>
        <div className="text-right shrink-0">
          <p className={cn(
            "text-sm font-bold font-mono",
            isHighPrice && "text-[#0ECB81]",
            isLowPrice && "text-[#F6465D]",
            !isHighPrice && !isLowPrice && "text-[#EAECEF]"
          )}>
            {(market.yes_price * 100).toFixed(0)}¢
          </p>
          <p className="text-[10px] text-[#5E6673]">
            {formatVolume(market.volume_24h)}
          </p>
        </div>
      </div>
    </div>
  );
}
