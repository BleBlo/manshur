"use client";

import { useEffect, useState, useRef } from "react";
import { Brain, XCircle, CheckCircle, AlertTriangle, TrendingUp, Clock, Zap, Eye, Loader2, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import { engineAPI } from "@/lib/kalshi-engine/api";
import { MOCK_MARKETS } from "@/lib/kalshi-engine/mockData";
import { parseMarketTicker } from "@/lib/kalshi-engine/types";

// Rejection reasons - NOTE: actual rejection messages come from backend via data.rejection_reason
// These are fallback labels only used when backend doesn't provide specific text
const REJECTION_REASONS = [
  { code: "LOW_EDGE", label: "Edge too small", detail: "Expected edge below threshold" },
  { code: "LOW_VOLUME", label: "Low liquidity", detail: "24h volume below minimum" },
  { code: "HIGH_SPREAD", label: "Wide spread", detail: "Bid-ask spread too wide" },
  { code: "CLOSING_SOON", label: "Closing soon", detail: "Market closes too soon" },
  { code: "LOW_CONFIDENCE", label: "Low confidence", detail: "Model confidence below threshold" },
  { code: "POSITION_LIMIT", label: "Position limit", detail: "Would exceed portfolio allocation" },
  { code: "CORRELATED", label: "Correlated exposure", detail: "High correlation with existing position" },
  { code: "STALE_DATA", label: "Stale pricing", detail: "Last trade too long ago" },
  { code: "INSUFFICIENT_DATA", label: "Insufficient data", detail: "Not enough historical data" },
  { code: "ABSTAIN", label: "Abstention", detail: "Model chose to abstain" },
];

// Analysis states
type AnalysisStatus = "scanning" | "analyzing" | "rejected" | "accepted" | "watching";

interface AnalysisEntry {
  id: string;
  timestamp: Date;
  market_id: string;
  market_title: string;
  status: AnalysisStatus;
  reason?: { code: string; label: string; detail: string };
  prediction?: number;
  market_price?: number;
  edge?: number;
  confidence?: number;
}

interface AnalysisFeedProps {
  isRunning?: boolean;
  onAccepted?: (market: AnalysisEntry) => void;
}

export function AnalysisFeed({ isRunning = true, onAccepted }: AnalysisFeedProps) {
  const [entries, setEntries] = useState<AnalysisEntry[]>([]);
  const [stats, setStats] = useState({ scanned: 0, rejected: 0, accepted: 0, watching: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const hasLoadedInitialDataRef = useRef(false);

  // Connect to WebSocket for live analysis stream
  useEffect(() => {
    if (!isRunning) {
      setEntries([]);
      setStats({ scanned: 0, rejected: 0, accepted: 0, watching: 0 });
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
          console.log("[AnalysisFeed] WebSocket connected");
          if (reconnectTimeout) {
            clearTimeout(reconnectTimeout);
            reconnectTimeout = null;
          }
        };

        ws.onmessage = (event) => {
          try {
            const message = JSON.parse(event.data);

            if (message.event === "market_analysis") {
              console.log("[AnalysisFeed] Received:", message.data?.status, message.data?.market_id);
            }

            if (message.event === "market_analysis") {
              const data = message.data;

              // Filter out past-dated markets
              if (data.market_title && (
                data.market_title.includes("end of 2024") ||
                data.market_title.includes("by 2024") ||
                (data.market_title.includes("2024") && new Date().getFullYear() > 2024)
              )) {
                return;
              }

              let status: AnalysisStatus;
              if (data.status === "scanning") status = "scanning";
              else if (data.status === "analyzing") status = "analyzing";
              else if (data.status === "rejected") status = "rejected";
              else if (data.status === "accepted") status = "accepted";
              else status = "watching";

              let reason: typeof REJECTION_REASONS[0] | undefined;
              if (data.status === "rejected" && data.rejection_reason) {
                const reasonLower = data.rejection_reason.toLowerCase();
                // Use the ACTUAL rejection reason from backend instead of static labels
                // This ensures the displayed message matches the real threshold values
                if (reasonLower.includes("edge")) {
                  reason = { code: "LOW_EDGE", label: "Edge too small", detail: data.rejection_reason };
                } else if (reasonLower.includes("confidence")) {
                  reason = { code: "LOW_CONFIDENCE", label: "Low confidence", detail: data.rejection_reason };
                } else if (reasonLower.includes("position") || reasonLower.includes("allocation")) {
                  reason = { code: "POSITION_LIMIT", label: "Position limit", detail: data.rejection_reason };
                } else if (reasonLower.includes("abstain") || reasonLower.includes("fair value")) {
                  reason = { code: "ABSTAIN", label: "Abstention", detail: data.rejection_reason };
                } else {
                  // Use backend reason as-is for any other case
                  reason = { code: "OTHER", label: "Rejected", detail: data.rejection_reason };
                }
              }

              const entry: AnalysisEntry = {
                id: `${data.market_id}-${Date.now()}`,
                timestamp: new Date(data.timestamp),
                market_id: data.market_id,
                market_title: data.market_title,
                status,
                prediction: data.prediction,
                market_price: data.market_price,
                edge: data.edge ? Math.abs(data.edge) : undefined,
                confidence: data.confidence,
                reason,
              };

              setEntries(prev => {
                const filtered = prev.filter(e => e.market_id !== data.market_id);
                const now = Date.now();
                const nonStale = filtered.filter(e =>
                  e.status !== "scanning" || (now - e.timestamp.getTime() < 30000)
                );

                const newEntries = [entry, ...nonStale].slice(0, 50);

                setStats({
                  scanned: newEntries.filter(e => e.status === "scanning").length,
                  rejected: newEntries.filter(e => e.status === "rejected").length,
                  accepted: newEntries.filter(e => e.status === "accepted").length,
                  watching: newEntries.filter(e => e.status === "watching").length,
                });

                return newEntries;
              });
            }
          } catch (err) {
            console.error("[AnalysisFeed] Error parsing WebSocket message:", err);
          }
        };

        ws.onerror = (error) => {
          console.warn("[AnalysisFeed] WebSocket error (will attempt reconnect):", error);
        };

        ws.onclose = (event) => {
          console.log("[AnalysisFeed] WebSocket disconnected", event.code, event.reason);
          ws = null;

          if (isRunning && isMounted) {
            reconnectTimeout = setTimeout(() => {
              if (isRunning && isMounted) {
                console.log("[AnalysisFeed] Attempting to reconnect WebSocket...");
                connectWebSocket();
              }
            }, 3000);
          }
        };
      } catch (err) {
        console.error("[AnalysisFeed] Failed to create WebSocket:", err);
        if (isRunning && isMounted) {
          reconnectTimeout = setTimeout(() => {
            if (isRunning && isMounted) {
              connectWebSocket();
            }
          }, 5000);
        }
      }
    };

    connectWebSocket();

    return () => {
      isMounted = false;
      if (reconnectTimeout) {
        clearTimeout(reconnectTimeout);
      }
      if (ws) {
        ws.close();
      }
    };
  }, [isRunning]);

  // Periodically clean up stale "scanning" entries
  useEffect(() => {
    if (!isRunning) return;

    const cleanupInterval = setInterval(() => {
      const now = Date.now();
      setEntries(prev => {
        const cleaned = prev.filter(e =>
          e.status !== "scanning" || (now - e.timestamp.getTime() < 30000)
        );
        if (cleaned.length !== prev.length) {
          setStats({
            scanned: cleaned.filter(e => e.status === "scanning").length,
            rejected: cleaned.filter(e => e.status === "rejected").length,
            accepted: cleaned.filter(e => e.status === "accepted").length,
            watching: cleaned.filter(e => e.status === "watching").length,
          });
          return cleaned;
        }
        return prev;
      });
    }, 10000);

    return () => clearInterval(cleanupInterval);
  }, [isRunning]);

  // Generate mock analysis entries from mock markets
  const generateMockAnalysisEntries = (): AnalysisEntry[] => {
    return MOCK_MARKETS.slice(0, 15).map((m, i) => {
      const prediction = m.yes_price + (Math.random() - 0.5) * 0.2;
      const edge = Math.abs(prediction - m.yes_price);
      const confidence = 0.6 + Math.random() * 0.3;

      let status: AnalysisStatus;
      let reason: typeof REJECTION_REASONS[0] | undefined;

      if (edge > 0.08 && confidence > 0.7) {
        status = "accepted";
      } else if (edge > 0.05) {
        status = "watching";
      } else {
        status = "rejected";
        reason = REJECTION_REASONS[Math.floor(Math.random() * 5)];
      }

      return {
        id: `mock-${m.market_id}-${Date.now()}-${i}`,
        timestamp: new Date(Date.now() - i * 120000),
        market_id: m.market_id,
        market_title: m.market_title,
        status,
        prediction: Math.max(0.1, Math.min(0.9, prediction)),
        market_price: m.yes_price,
        edge,
        confidence,
        reason,
      };
    });
  };

  // Fetch initial predictions on mount
  useEffect(() => {
    if (hasLoadedInitialDataRef.current) return;

    const fetchInitialPredictions = async () => {
      try {
        const predictions = await engineAPI.getPredictions(50);

        const newEntries: AnalysisEntry[] = predictions
          .filter((p: any) => {
            if (p.market_title && (
              p.market_title.includes("end of 2024") ||
              p.market_title.includes("by 2024") ||
              (p.market_title.includes("2024") && new Date().getFullYear() > 2024)
            )) {
              return false;
            }
            return true;
          })
          .map((p: any) => {
            const edge = Math.abs(p.edge || 0);
            let status: AnalysisStatus;
            let reason: typeof REJECTION_REASONS[0] | undefined;

            if (p.action === "BUY_YES" || p.action === "BUY_NO") {
              status = "accepted";
            } else if (p.action === "HOLD") {
              status = "rejected";
              if (edge < 0.05) {
                reason = REJECTION_REASONS[0];
              } else if (p.confidence < 0.6) {
                reason = REJECTION_REASONS[4];
              } else {
                reason = REJECTION_REASONS[0];
              }
            } else {
              status = "rejected";
              reason = REJECTION_REASONS[4];
            }

            return {
              id: p.prediction_id,
              timestamp: new Date(p.timestamp),
              market_id: p.market_id,
              market_title: p.market_title,
              status,
              prediction: p.predicted_probability,
              market_price: p.market_price,
              edge,
              confidence: p.confidence,
              reason,
            };
          });

        hasLoadedInitialDataRef.current = true;
        const finalEntries = newEntries.slice(0, 50);
        setEntries(finalEntries);
        setStats({
          scanned: finalEntries.filter(e => e.status === "scanning").length,
          rejected: finalEntries.filter(e => e.status === "rejected").length,
          accepted: finalEntries.filter(e => e.status === "accepted").length,
          watching: finalEntries.filter(e => e.status === "watching").length,
        });
      } catch (err) {
        console.error("Failed to fetch initial predictions, using mock data:", err);
        hasLoadedInitialDataRef.current = true;
        const mockEntries = generateMockAnalysisEntries();
        setEntries(mockEntries);
        setStats({
          scanned: mockEntries.filter(e => e.status === "scanning").length,
          rejected: mockEntries.filter(e => e.status === "rejected").length,
          accepted: mockEntries.filter(e => e.status === "accepted").length,
          watching: mockEntries.filter(e => e.status === "watching").length,
        });
      }
    };

    fetchInitialPredictions();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getStatusIcon = (status: AnalysisStatus) => {
    switch (status) {
      case "scanning":
        return <Eye className="h-3.5 w-3.5 text-[#3861FB] animate-pulse" />;
      case "analyzing":
        return <Loader2 className="h-3.5 w-3.5 text-[#F0B90B] animate-spin" />;
      case "rejected":
        return <XCircle className="h-3.5 w-3.5 text-[#F6465D]" />;
      case "accepted":
        return <CheckCircle className="h-3.5 w-3.5 text-[#0ECB81]" />;
      case "watching":
        return <Clock className="h-3.5 w-3.5 text-[#9B59B6]" />;
    }
  };

  const getStatusStyles = (status: AnalysisStatus) => {
    switch (status) {
      case "scanning":
        return "border-[#3861FB]/30 bg-[#3861FB]/5";
      case "analyzing":
        return "border-[#F0B90B]/30 bg-[#F0B90B]/5";
      case "rejected":
        return "border-[#F6465D]/30 bg-[#F6465D]/5";
      case "accepted":
        return "border-[#0ECB81]/30 bg-[#0ECB81]/5";
      case "watching":
        return "border-[#9B59B6]/30 bg-[#9B59B6]/5";
    }
  };

  const getStatusBadgeStyles = (status: AnalysisStatus) => {
    switch (status) {
      case "scanning":
        return "text-[#3861FB] border-[#3861FB]/30 bg-[#3861FB]/10";
      case "analyzing":
        return "text-[#F0B90B] border-[#F0B90B]/30 bg-[#F0B90B]/10";
      case "rejected":
        return "text-[#F6465D] border-[#F6465D]/30 bg-[#F6465D]/10";
      case "accepted":
        return "text-[#0ECB81] border-[#0ECB81]/30 bg-[#0ECB81]/10";
      case "watching":
        return "text-[#9B59B6] border-[#9B59B6]/30 bg-[#9B59B6]/10";
    }
  };

  return (
    <div className="bg-[#1E2329] border border-[#2B3139] rounded-lg overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#2B3139]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="h-4 w-4 text-[#3861FB]" />
            <h3 className="text-sm font-semibold text-[#EAECEF]">Analysis Feed</h3>
            {isRunning && (
              <span className="px-1.5 py-0.5 text-[9px] font-medium text-[#0ECB81] border border-[#0ECB81]/30 rounded bg-[#0ECB81]/10 animate-pulse">
                LIVE
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-[10px]">
            <span className="text-[#848E9C] flex items-center gap-1">
              <Eye className="h-3 w-3" />
              {stats.scanned}
            </span>
            <span className="text-[#F6465D] flex items-center gap-1">
              <XCircle className="h-3 w-3" />
              {stats.rejected}
            </span>
            <span className="text-[#0ECB81] flex items-center gap-1">
              <CheckCircle className="h-3 w-3" />
              {stats.accepted}
            </span>
            <span className="text-[#9B59B6] flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {stats.watching}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-thin scrollbar-track-[#1E2329] scrollbar-thumb-[#2B3139]"
      >
        {entries.length === 0 ? (
          <div className="h-full flex items-center justify-center text-[#5E6673] text-sm">
            <div className="text-center py-8">
              <div className="relative inline-block">
                <Brain className="h-10 w-10 mx-auto mb-3 text-[#3861FB]/50" />
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#0ECB81] rounded-full animate-pulse" />
              </div>
              <p className="text-[#EAECEF] font-medium">Initializing Analysis Pipeline</p>
              <p className="text-xs mt-1.5 text-[#5E6673] max-w-[200px] mx-auto">
                AI models are warming up. Market scanning will begin automatically.
              </p>
              <div className="flex items-center justify-center gap-2 mt-4">
                <div className="flex items-center gap-1 px-2 py-1 rounded bg-[#1E2329] text-[10px] text-[#848E9C]">
                  <Eye className="h-3 w-3" />
                  Scanner Ready
                </div>
                <div className="flex items-center gap-1 px-2 py-1 rounded bg-[#1E2329] text-[10px] text-[#848E9C]">
                  <Zap className="h-3 w-3" />
                  Models Loaded
                </div>
              </div>
            </div>
          </div>
        ) : (
          entries.map((entry) => {
            const parsed = parseMarketTicker(entry.market_id, entry.market_title);
            return (
              <div
                key={entry.id}
                className={cn(
                  "p-2.5 rounded-lg border transition-all duration-300",
                  getStatusStyles(entry.status),
                  entry.status === "analyzing" && "animate-pulse"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2 min-w-0 flex-1">
                    {getStatusIcon(entry.status)}
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[#EAECEF] truncate" title={parsed.displayName}>
                        {parsed.shortName}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span
                      className={cn(
                        "px-1.5 py-0.5 text-[9px] uppercase tracking-wider font-medium rounded border",
                        getStatusBadgeStyles(entry.status)
                      )}
                    >
                      {entry.status}
                    </span>
                  </div>
                </div>

                {/* Show analysis details for completed entries */}
                {(entry.status === "rejected" || entry.status === "accepted" || entry.status === "watching") && (
                  <div className="mt-2 pt-2 border-t border-[#2B3139]/50">
                    {entry.reason && (
                      <div className="flex items-center gap-1.5 text-[10px]">
                        <AlertTriangle className="h-3 w-3 text-[#F0B90B]" />
                        <span className="font-medium text-[#F6465D]">{entry.reason.label}:</span>
                        <span className="text-[#848E9C]">{entry.reason.detail}</span>
                      </div>
                    )}

                    {entry.prediction !== undefined && (
                      <div className="flex items-center gap-4 mt-1.5 text-[10px]">
                        <span className="text-[#5E6673]">
                          Model: <span className="font-mono text-[#EAECEF]">{(entry.prediction * 100).toFixed(0)}%</span>
                        </span>
                        <span className="text-[#5E6673]">
                          Market: <span className="font-mono text-[#EAECEF]">{((entry.market_price || 0) * 100).toFixed(0)}%</span>
                        </span>
                        <span className="text-[#5E6673]">
                          Edge: <span className={cn(
                            "font-mono font-medium",
                            (entry.edge || 0) > 0.1 ? "text-[#0ECB81]" : "text-[#F0B90B]"
                          )}>
                            {((entry.edge || 0) * 100).toFixed(1)}%
                          </span>
                        </span>
                        <span className="text-[#5E6673]">
                          Conf: <span className="font-mono text-[#EAECEF]">{((entry.confidence || 0) * 100).toFixed(0)}%</span>
                        </span>
                      </div>
                    )}

                    {entry.status === "accepted" && (
                      <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-[#0ECB81]">
                        <Zap className="h-3 w-3" />
                        <span className="font-medium">Signal generated - preparing order</span>
                      </div>
                    )}

                    {entry.status === "watching" && (
                      <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-[#9B59B6]">
                        <Clock className="h-3 w-3" />
                        <span>Added to watchlist - monitoring for better entry</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Show pipeline progress for scanning/analyzing */}
                {(entry.status === "scanning" || entry.status === "analyzing") && (
                  <div className="mt-2 pt-2 border-t border-[#2B3139]/30">
                    {/* Pipeline Steps */}
                    <div className="flex items-center gap-1 mb-1.5">
                      <div className={cn(
                        "flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-medium",
                        entry.status === "scanning" ? "bg-[#3861FB]/20 text-[#3861FB]" : "bg-[#0ECB81]/20 text-[#0ECB81]"
                      )}>
                        <Eye className="h-2.5 w-2.5" />
                        Scan
                      </div>
                      <div className="w-3 h-px bg-[#2B3139]" />
                      <div className={cn(
                        "flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-medium",
                        entry.status === "analyzing" ? "bg-[#F0B90B]/20 text-[#F0B90B]" : "bg-[#2B3139] text-[#5E6673]"
                      )}>
                        <Brain className="h-2.5 w-2.5" />
                        Analyze
                      </div>
                      <div className="w-3 h-px bg-[#2B3139]" />
                      <div className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-medium bg-[#2B3139] text-[#5E6673]">
                        <Target className="h-2.5 w-2.5" />
                        Decision
                      </div>
                    </div>
                    {/* Progress bar */}
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1 bg-[#2B3139] rounded-full overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full",
                            entry.status === "scanning" && "bg-[#3861FB] animate-scan-progress",
                            entry.status === "analyzing" && "bg-[#F0B90B] animate-analyze-progress"
                          )}
                        />
                      </div>
                      <span className="text-[9px] text-[#5E6673] shrink-0 font-mono">
                        {entry.status === "scanning" ? "1/3" : "2/3"}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
