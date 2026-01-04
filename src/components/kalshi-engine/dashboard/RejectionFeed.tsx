"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { Filter, XCircle, AlertTriangle, TrendingDown, Clock, DollarSign, BarChart3, Gauge, Ban, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { MOCK_MARKETS } from "@/lib/kalshi-engine/mockData";
import { parseMarketTicker } from "@/lib/kalshi-engine/types";

// Rejection/Filter reasons with icons
const FILTER_REASONS = {
  LOW_VOLUME: { label: "Low Volume", icon: BarChart3, detail: "24h volume below threshold", color: "text-[#F0B90B]" },
  LOW_LIQUIDITY: { label: "Low Liquidity", icon: DollarSign, detail: "Insufficient market depth", color: "text-[#F0B90B]" },
  CLOSING_SOON: { label: "Closing Soon", icon: Clock, detail: "Expires in < 1 hour", color: "text-[#3861FB]" },
  TOO_FAR_OUT: { label: "Too Far Out", icon: Clock, detail: "Expires in > 7 days", color: "text-[#3861FB]" },
  ALREADY_ANALYZED: { label: "Cooldown", icon: Clock, detail: "Recently analyzed, waiting", color: "text-[#9B59B6]" },
  HAS_POSITION: { label: "Has Position", icon: Eye, detail: "Already holding position", color: "text-[#22C55E]" },
  LOW_EDGE: { label: "Low Edge", icon: TrendingDown, detail: "Expected edge below threshold", color: "text-[#F6465D]" },
  LOW_CONFIDENCE: { label: "Low Confidence", icon: Gauge, detail: "Model confidence too low", color: "text-[#F6465D]" },
  ABSTAINED: { label: "Abstained", icon: Ban, detail: "Model chose to abstain", color: "text-[#848E9C]" },
  EXPIRED: { label: "Expired", icon: XCircle, detail: "Market already closed", color: "text-[#5E6673]" },
  UNKNOWN: { label: "Filtered", icon: Filter, detail: "Did not pass filters", color: "text-[#848E9C]" },
} as const;

type FilterReasonCode = keyof typeof FILTER_REASONS;

interface FilteredMarket {
  id: string;
  timestamp: Date;
  market_id: string;
  market_title: string;
  reason: FilterReasonCode;
  details?: string;
  market_price?: number;
  volume?: number;
  hours_to_expiry?: number;
}

interface RejectionFeedProps {
  isRunning?: boolean;
}

export function RejectionFeed({ isRunning = true }: RejectionFeedProps) {
  const [entries, setEntries] = useState<FilteredMarket[]>([]);
  const [stats, setStats] = useState<Record<FilterReasonCode, number>>({} as Record<FilterReasonCode, number>);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasLoadedMockDataRef = useRef(false);

  // Generate mock rejection entries
  const generateMockRejections = useCallback((): FilteredMarket[] => {
    const reasons: FilterReasonCode[] = [
      "LOW_VOLUME", "LOW_LIQUIDITY", "CLOSING_SOON", "TOO_FAR_OUT",
      "LOW_EDGE", "LOW_CONFIDENCE", "ABSTAINED"
    ];

    return MOCK_MARKETS.slice(5, 20).map((m, i) => {
      const reason = reasons[i % reasons.length];
      return {
        id: `mock-reject-${m.market_id}-${i}`,
        timestamp: new Date(Date.now() - i * 60000),
        market_id: m.market_id,
        market_title: m.market_title,
        reason,
        details: FILTER_REASONS[reason].detail,
        market_price: m.yes_price,
        volume: m.volume_24h,
      };
    });
  }, []);

  // Calculate stats from entries
  const calculateStats = useCallback((entryList: FilteredMarket[]) => {
    const newStats: Record<FilterReasonCode, number> = {} as Record<FilterReasonCode, number>;
    entryList.forEach(entry => {
      newStats[entry.reason] = (newStats[entry.reason] || 0) + 1;
    });
    return newStats;
  }, []);

  // Connect to WebSocket for live filter events
  useEffect(() => {
    if (!isRunning) {
      setEntries([]);
      setStats({} as Record<FilterReasonCode, number>);
      return;
    }

    let ws: WebSocket | null = null;
    let reconnectTimeout: NodeJS.Timeout | null = null;
    let isMounted = true;

    const connectWebSocket = () => {
      try {
        const API_URL = process.env.NEXT_PUBLIC_ENGINE_API_URL || "http://localhost:8000";
        const wsUrl = API_URL.replace("http://", "ws://").replace("https://", "wss://");
        ws = new WebSocket(`${wsUrl}/api/ws`);

        ws.onopen = () => {
          console.log("[RejectionFeed] WebSocket connected");
        };

        ws.onmessage = (event) => {
          try {
            const message = JSON.parse(event.data);

            if (message.event === "market_filtered") {
              console.log("[RejectionFeed] Received filter event:", message.data?.market_id, message.data?.reason);
            }

            // Handle market_filtered events from backend
            if (message.event === "market_filtered") {
              const data = message.data;

              // Map reason to our codes
              let reason: FilterReasonCode = "UNKNOWN";
              const reasonLower = (data.reason || "").toLowerCase();

              if (reasonLower.includes("volume")) reason = "LOW_VOLUME";
              else if (reasonLower.includes("liquidity")) reason = "LOW_LIQUIDITY";
              else if (reasonLower.includes("closing") || reasonLower.includes("soon") || reasonLower.includes("< 1")) reason = "CLOSING_SOON";
              else if (reasonLower.includes("far") || reasonLower.includes("> 7") || reasonLower.includes("168")) reason = "TOO_FAR_OUT";
              else if (reasonLower.includes("cooldown") || reasonLower.includes("analyzed")) reason = "ALREADY_ANALYZED";
              else if (reasonLower.includes("position")) reason = "HAS_POSITION";
              else if (reasonLower.includes("edge")) reason = "LOW_EDGE";
              else if (reasonLower.includes("confidence")) reason = "LOW_CONFIDENCE";
              else if (reasonLower.includes("abstain")) reason = "ABSTAINED";
              else if (reasonLower.includes("expired") || reasonLower.includes("closed")) reason = "EXPIRED";

              const entry: FilteredMarket = {
                id: `${data.market_id}-${Date.now()}`,
                timestamp: new Date(),
                market_id: data.market_id,
                market_title: data.market_title || data.market_id,
                reason,
                details: data.reason,
                market_price: data.market_price,
                volume: data.volume,
                hours_to_expiry: data.hours_to_expiry,
              };

              setEntries(prev => {
                const exists = prev.some(e => e.market_id === data.market_id && Date.now() - e.timestamp.getTime() < 30000);
                if (exists) return prev;
                const newEntries = [entry, ...prev].slice(0, 100);
                return newEntries;
              });

              setStats(prev => ({
                ...prev,
                [reason]: (prev[reason] || 0) + 1,
              }));
            }

            // Also handle market_analysis rejections
            if (message.event === "market_analysis" && message.data?.status === "rejected") {
              const data = message.data;

              let reason: FilterReasonCode = "LOW_EDGE";
              const rejectionReason = (data.rejection_reason || "").toLowerCase();

              if (rejectionReason.includes("edge")) reason = "LOW_EDGE";
              else if (rejectionReason.includes("confidence")) reason = "LOW_CONFIDENCE";
              else if (rejectionReason.includes("abstain")) reason = "ABSTAINED";

              const entry: FilteredMarket = {
                id: `${data.market_id}-${Date.now()}`,
                timestamp: new Date(data.timestamp || Date.now()),
                market_id: data.market_id,
                market_title: data.market_title,
                reason,
                details: data.rejection_reason,
                market_price: data.market_price,
              };

              setEntries(prev => {
                const exists = prev.some(e => e.market_id === data.market_id && Date.now() - e.timestamp.getTime() < 5000);
                if (exists) return prev;
                return [entry, ...prev].slice(0, 100);
              });

              setStats(prev => ({
                ...prev,
                [reason]: (prev[reason] || 0) + 1,
              }));
            }
          } catch (err) {
            console.error("[RejectionFeed] Error parsing WebSocket message:", err);
          }
        };

        ws.onerror = () => {
          // Silently handle errors - reconnect will happen
        };

        ws.onclose = () => {
          ws = null;
          if (isRunning && isMounted) {
            reconnectTimeout = setTimeout(() => {
              if (isRunning && isMounted) {
                connectWebSocket();
              }
            }, 3000);
          }
        };
      } catch (err) {
        console.error("[RejectionFeed] Failed to create WebSocket:", err);
        // Use mock data as fallback
        if (isRunning && isMounted && !hasLoadedMockDataRef.current) {
          console.log("[RejectionFeed] Using mock data as fallback");
          hasLoadedMockDataRef.current = true;
          const mockData = generateMockRejections();
          setEntries(mockData);
          setStats(calculateStats(mockData));
        }
      }
    };

    connectWebSocket();

    // If no entries after 3 seconds, show mock data
    const mockFallbackTimeout = setTimeout(() => {
      if (isMounted && !hasLoadedMockDataRef.current) {
        console.log("[RejectionFeed] No entries received, using mock data");
        hasLoadedMockDataRef.current = true;
        const mockData = generateMockRejections();
        setEntries(mockData);
        setStats(calculateStats(mockData));
      }
    }, 3000);

    return () => {
      isMounted = false;
      if (reconnectTimeout) clearTimeout(reconnectTimeout);
      clearTimeout(mockFallbackTimeout);
      if (ws) ws.close();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning]);

  const topReasons = Object.entries(stats)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  return (
    <div className="bg-[#1E2329] border border-[#2B3139] rounded-lg overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#2B3139]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-[#F0B90B]" />
            <h3 className="text-sm font-semibold text-[#EAECEF]">Filtered Markets</h3>
            {isRunning && (
              <span className="px-1.5 py-0.5 text-[9px] font-medium text-[#F0B90B] border border-[#F0B90B]/30 rounded bg-[#F0B90B]/10">
                LIVE
              </span>
            )}
          </div>
          <span className="px-2 py-0.5 text-[10px] font-mono text-[#848E9C] bg-[#2B3139] rounded">
            {entries.length} filtered
          </span>
        </div>

        {/* Stats Summary */}
        {topReasons.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {topReasons.map(([code, count]) => {
              const reason = FILTER_REASONS[code as FilterReasonCode];
              const Icon = reason.icon;
              return (
                <div
                  key={code}
                  className={cn(
                    "flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-[#2B3139]",
                    reason.color
                  )}
                >
                  <Icon className="h-3 w-3" />
                  <span>{count}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Content */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto p-3 space-y-1.5 scrollbar-thin scrollbar-track-[#1E2329] scrollbar-thumb-[#2B3139]"
      >
        {entries.length === 0 ? (
          <div className="h-full flex items-center justify-center text-[#5E6673] text-sm">
            <div className="text-center">
              <Filter className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>No filtered markets yet</p>
              <p className="text-xs mt-1">Markets not meeting criteria will appear here</p>
            </div>
          </div>
        ) : (
          entries.map((entry) => {
            const reasonInfo = FILTER_REASONS[entry.reason];
            const Icon = reasonInfo.icon;
            const parsed = parseMarketTicker(entry.market_id, entry.market_title);
            return (
              <div
                key={entry.id}
                className="p-2 rounded-lg bg-[#0B0E11] border border-[#2B3139]/50 hover:border-[#2B3139] transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2 min-w-0 flex-1">
                    <Icon className={cn("h-3.5 w-3.5 mt-0.5 shrink-0", reasonInfo.color)} />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[#EAECEF]/80 truncate" title={parsed.displayName}>
                        {parsed.shortName}
                      </p>
                      {entry.market_price !== undefined && (
                        <span className="text-[10px] text-[#848E9C]">
                          {(entry.market_price * 100).toFixed(0)}¢
                        </span>
                      )}
                    </div>
                  </div>
                  <span
                    className={cn(
                      "px-1.5 py-0.5 text-[9px] shrink-0 rounded border",
                      reasonInfo.color,
                      "border-current/30 bg-current/5"
                    )}
                  >
                    {reasonInfo.label}
                  </span>
                </div>
                {entry.details && (
                  <p className="text-[10px] text-[#5E6673] mt-1 pl-5 truncate">
                    {entry.details}
                  </p>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
