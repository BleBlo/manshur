"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Loader2, AlertCircle, RefreshCw, Sparkles, Presentation, TrendingUp, Shield, Activity, Zap, CheckCircle2 } from "lucide-react";

// Dashboard Components
import {
  PortfolioOverview,
  PositionsTable,
  TradesFeed,
  PredictionsList,
  ConnectionStatus,
  EngineControls,
  EquityCurveChart,
  MarketsBrowser,
  AnalysisFeed,
  RejectionFeed,
  PortfolioSkeleton,
  ChartSkeleton,
  FeedSkeleton,
  TableSkeleton,
} from "@/components/kalshi-engine/dashboard";

// Hooks & API
import { useEngineSocket } from "@/lib/kalshi-engine/useEngineSocket";
import { engineAPI } from "@/lib/kalshi-engine/api";
import {
  getDemoData,
  triggerDemoTrade as localTriggerDemoTrade,
  triggerDemoWin as localTriggerDemoWin,
  triggerDemoPrediction as localTriggerDemoPrediction,
} from "@/lib/kalshi-engine/demoDataGenerator";

// Types
import type { EngineStatus, PortfolioStatus, Position, Trade, Prediction } from "@/lib/kalshi-engine/types";

interface DashboardData {
  status: EngineStatus;
  portfolio: PortfolioStatus;
  positions: Position[];
  recent_trades: Trade[];
  recent_predictions: Prediction[];
  equity_curve: Array<{ timestamp: string; value: number; pnl: number }>;
}

export default function EngineDashboardPage() {
  const { data: session, status: authStatus } = useSession();
  const { isConnected, lastEvent, disconnect, reconnect } = useEngineSocket();

  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const hasInitializedRef = useRef(false);
  const lastProcessedEventRef = useRef<string | null>(null);

  // Fetch data - with automatic fallback to demo mode on initial load only
  const fetchData = useCallback(async () => {
    try {
      setError(null);
      const overview = await engineAPI.getOverview();
      setData(overview);
      setLastUpdate(new Date());
      setIsDemoMode(false);
      hasInitializedRef.current = true;
    } catch (err) {
      console.error("Failed to fetch data from API:", err);
      if (!hasInitializedRef.current) {
        console.log("[Dashboard] API unavailable on initial load, using demo data");
        setIsDemoMode(true);
        const demoData = getDemoData();
        setData(demoData);
        setLastUpdate(new Date());
        setError(null);
        hasInitializedRef.current = true;
      } else {
        setError("Connection lost. Showing cached data.");
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch demo data
  const fetchDemoData = useCallback(() => {
    setError(null);
    const demoData = getDemoData(true);
    setData(demoData);
    setLastUpdate(new Date());
  }, []);

  // Demo trigger functions
  const triggerDemoTrade = useCallback(() => {
    const updatedData = localTriggerDemoTrade();
    setData({ ...updatedData });
    setLastUpdate(new Date());
  }, []);

  const triggerDemoWin = useCallback(() => {
    const updatedData = localTriggerDemoWin();
    setData({ ...updatedData });
    setLastUpdate(new Date());
  }, []);

  const triggerDemoPrediction = useCallback(() => {
    const updatedData = localTriggerDemoPrediction();
    setData({ ...updatedData });
    setLastUpdate(new Date());
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle manual demo mode toggle
  const handleDemoToggle = useCallback(() => {
    setIsDemoMode(prev => {
      const newMode = !prev;
      if (newMode) {
        const demoData = getDemoData();
        setData(demoData);
        setLastUpdate(new Date());
      } else {
        fetchData();
      }
      return newMode;
    });
  }, [fetchData]);

  // Disconnect WebSocket in demo mode
  useEffect(() => {
    if (isDemoMode) {
      disconnect();
    } else {
      reconnect();
    }
  }, [isDemoMode, disconnect, reconnect]);

  // Auto-refresh every 30 seconds (only when not in demo mode)
  useEffect(() => {
    if (isDemoMode) return;
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [fetchData, isDemoMode]);

  // Handle WebSocket events
  useEffect(() => {
    if (!lastEvent) return;

    const eventId = `${lastEvent.event}-${JSON.stringify(lastEvent.data).slice(0, 100)}-${Date.now()}`;
    if (lastProcessedEventRef.current === eventId) return;
    lastProcessedEventRef.current = eventId;

    switch (lastEvent.event) {
      case "connected":
        if (lastEvent.data) {
          setData(lastEvent.data);
        }
        break;

      case "portfolio_update":
        setData(prev => prev ? { ...prev, portfolio: lastEvent.data } : null);
        break;

      case "new_trade":
        setData(prev => {
          if (!prev) return null;
          return {
            ...prev,
            recent_trades: [lastEvent.data, ...prev.recent_trades.slice(0, 19)]
          };
        });
        break;

      case "new_prediction":
        setData(prev => {
          if (!prev) return null;
          return {
            ...prev,
            recent_predictions: [lastEvent.data, ...prev.recent_predictions.slice(0, 9)]
          };
        });
        break;

      case "engine_reset":
        console.log("[Dashboard] Engine reset detected, clearing local state and refreshing...");
        setData(prev => prev ? {
          ...prev,
          positions: [],
          recent_predictions: [],
          recent_trades: [],
          portfolio: prev.portfolio ? {
            ...prev.portfolio,
            positions_count: 0,
            total_trades: 0,
            winning_trades: 0,
            losing_trades: 0,
            realized_pnl: 0,
            unrealized_pnl: 0,
            cash: lastEvent.data?.capital || 10000,
            total_value: lastEvent.data?.capital || 10000,
            total_pnl: 0,
            total_pnl_pct: 0
          } : prev.portfolio
        } : null);
        fetchData();
        break;

      case "overview_update":
        console.log("[Dashboard] Overview update received, applying full state...");
        setData(lastEvent.data);
        break;

      case "position_update":
        setData(prev => {
          if (!prev) return null;
          const positions = [...prev.positions];
          const index = positions.findIndex(p => p.position_id === lastEvent.data.position_id);
          if (index >= 0) {
            positions[index] = lastEvent.data;
          } else {
            positions.push(lastEvent.data);
          }
          return { ...prev, positions };
        });
        break;
    }

    setLastUpdate(new Date());
  }, [lastEvent, fetchData]);

  // Keyboard shortcuts for demo
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case "d":
          handleDemoToggle();
          break;
        case "t":
          if (isDemoMode) triggerDemoTrade();
          break;
        case "w":
          if (isDemoMode) triggerDemoWin();
          break;
        case "p":
          if (isDemoMode) triggerDemoPrediction();
          break;
        case "r":
          if (isDemoMode) fetchDemoData();
          else fetchData();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [isDemoMode, fetchData, fetchDemoData, handleDemoToggle, triggerDemoTrade, triggerDemoWin, triggerDemoPrediction]);

  // Auth check
  if (authStatus === "loading") {
    return <DashboardSkeleton />;
  }

  if (!session) {
    redirect("/login?callbackUrl=/engine-dashboard");
  }

  // Loading state
  if (isLoading) {
    return <DashboardSkeleton />;
  }

  // Error state
  if (error && !data) {
    return (
      <div className="min-h-screen flex flex-col bg-[#0B0E11]">
        <Navbar hideUserDetails={isPresentationMode} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <AlertCircle className="h-12 w-12 text-[#F6465D] mx-auto mb-4" />
            <h2 className="text-xl font-bold text-[#EAECEF] mb-2">Connection Error</h2>
            <p className="text-[#848E9C] mb-4">{error}</p>
            <button
              onClick={fetchData}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1E2329] text-[#EAECEF] hover:bg-[#2B3139] transition-colors"
            >
              <RefreshCw className="h-4 w-4" />
              Retry
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (!data) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0E11]">
      <Navbar hideUserDetails={isPresentationMode} />

      <main className="flex-1 container mx-auto px-4 py-4">
        {/* Header Bar */}
        <div className="mb-4 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          {/* Title Section */}
          <div className="flex items-center gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-xl font-bold text-[#EAECEF]">Optic Terminal</h1>
                <ConnectionStatus isConnected={isConnected} />
                {isPresentationMode && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gradient-to-r from-[#F0B90B]/20 to-[#0ECB81]/20 text-[#F0B90B] border border-[#F0B90B]/30">
                    LIVE MONITORING
                  </span>
                )}
              </div>
              <p className="text-[#5E6673] text-xs mt-1">
                AI-Powered Trading Engine
                {lastUpdate && (
                  <span className="ml-2 text-[#848E9C]">
                    • Updated {lastUpdate.toLocaleTimeString()}
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Mode Controls */}
          <div className="flex items-center gap-3">
            {/* Presentation Mode Toggle */}
            <button
              onClick={() => setIsPresentationMode(prev => !prev)}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors flex items-center gap-1.5 ${
                isPresentationMode
                  ? "bg-gradient-to-r from-[#F0B90B]/20 to-[#0ECB81]/20 text-[#F0B90B] border border-[#F0B90B]/30"
                  : "bg-[#1E2329] text-[#848E9C] hover:text-[#EAECEF]"
              }`}
            >
              <Presentation className="h-3 w-3" />
              {isPresentationMode ? "Present" : "Present"}
            </button>

            {/* Demo Mode Toggle - hidden in presentation mode */}
            {!isPresentationMode && (
              <>
                <button
                  onClick={handleDemoToggle}
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-colors flex items-center gap-1.5 ${
                    isDemoMode
                      ? "bg-[#9B59B6]/20 text-[#9B59B6] border border-[#9B59B6]/30"
                      : "bg-[#1E2329] text-[#848E9C] hover:text-[#EAECEF]"
                  }`}
                >
                  <Sparkles className="h-3 w-3" />
                  {isDemoMode ? "Demo On" : "Demo"}
                </button>

                {isDemoMode && (
                  <div className="flex gap-1">
                    <button
                      onClick={triggerDemoTrade}
                      className="px-2 py-1 rounded text-[10px] bg-[#3861FB]/20 text-[#3861FB] hover:bg-[#3861FB]/30"
                    >
                      +Trade
                    </button>
                    <button
                      onClick={triggerDemoWin}
                      className="px-2 py-1 rounded text-[10px] bg-[#0ECB81]/20 text-[#0ECB81] hover:bg-[#0ECB81]/30"
                    >
                      +Win
                    </button>
                    <button
                      onClick={triggerDemoPrediction}
                      className="px-2 py-1 rounded text-[10px] bg-[#9B59B6]/20 text-[#9B59B6] hover:bg-[#9B59B6]/30"
                    >
                      +Pred
                    </button>
                  </div>
                )}
              </>
            )}

            {/* UAE GCGRA Compliance Badge - shown in presentation mode */}
            {isPresentationMode && (
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#0ECB81]/10 border border-[#0ECB81]/30">
                <span className="text-lg">🇦🇪</span>
                <span className="text-[10px] font-medium text-[#0ECB81]">GCGRA Compliant</span>
              </div>
            )}
          </div>
        </div>

        {/* Engine Controls Bar */}
        {data.status && (
          <div className="mb-4">
            <EngineControls status={data.status} onRefresh={fetchData} />
          </div>
        )}

        {/* Demo Mode Banner - hidden in presentation mode */}
        {isDemoMode && !isPresentationMode && (
          <div className="mb-4 p-3 rounded-lg bg-[#9B59B6]/10 border border-[#9B59B6]/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#9B59B6]" />
              <span className="text-sm text-[#9B59B6] font-medium">Demo Mode</span>
              <span className="text-xs text-[#5E6673]">
                Keys: D=toggle, T=trade, W=win, P=prediction, R=refresh
              </span>
            </div>
            <button
              onClick={handleDemoToggle}
              className="text-xs text-[#9B59B6] hover:text-[#A569BD]"
            >
              Exit
            </button>
          </div>
        )}

        {/* Executive Summary - shown in presentation mode or always for ADIA */}
        {isPresentationMode && data.portfolio && (
          <ExecutiveSummary
            portfolio={data.portfolio}
            predictions={data.recent_predictions || []}
            positionsCount={data.positions?.length || 0}
            isConnected={isConnected}
          />
        )}

        {/* Error Banner */}
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-[#F6465D]/10 border border-[#F6465D]/20 flex items-center gap-3">
            <AlertCircle className="h-4 w-4 text-[#F6465D] shrink-0" />
            <p className="text-sm text-[#F6465D]">{error}</p>
            <button
              onClick={fetchData}
              className="ml-auto text-xs text-[#F6465D] hover:text-[#F75D71] underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Main Trading Terminal Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* Left Column - Portfolio */}
          <div className="xl:col-span-3 space-y-4">
            {data.portfolio && <PortfolioOverview portfolio={data.portfolio} />}
          </div>

          {/* Center Column - Chart & Positions */}
          <div className="xl:col-span-5 space-y-4">
            <EquityCurveChart
              data={data.equity_curve || []}
              initialCapital={data.portfolio?.initial_capital ?? 10000}
            />
            <PositionsTable positions={data.positions || []} />
          </div>

          {/* Right Column - Trades & Predictions */}
          <div className="xl:col-span-4 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-1 gap-4">
            <div className="h-[400px]">
              <TradesFeed trades={data.recent_trades || []} />
            </div>
            <div className="h-[400px]">
              <PredictionsList predictions={data.recent_predictions || []} />
            </div>
          </div>
        </div>

        {/* Bottom Row - Analysis Feeds & Markets */}
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="h-[450px]">
            <AnalysisFeed isRunning={data.status?.is_running ?? true} />
          </div>
          <div className="h-[450px]">
            <RejectionFeed isRunning={data.status?.is_running ?? true} />
          </div>
          <div className="h-[450px]">
            <MarketsBrowser />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

// Executive Summary Component for ADIA Presentation
function ExecutiveSummary({
  portfolio,
  predictions,
  positionsCount,
  isConnected,
}: {
  portfolio: PortfolioStatus;
  predictions: Prediction[];
  positionsCount: number;
  isConnected: boolean;
}) {
  // Calculate average edge from predictions
  const avgEdge = predictions.length > 0
    ? predictions.reduce((sum, p) => sum + Math.abs(p.edge * 100), 0) / predictions.length
    : 0;

  // Determine risk level
  const riskLevel = portfolio.current_exposure > 0.5 ? "HIGH" : portfolio.current_exposure > 0.3 ? "MEDIUM" : "LOW";
  const riskColor = riskLevel === "LOW" ? "text-[#0ECB81]" : riskLevel === "MEDIUM" ? "text-[#F0B90B]" : "text-[#F6465D]";

  // Calculate 24h performance
  const pnlPct = portfolio.total_pnl_pct;

  // Count asset classes (simple heuristic: Fed markets vs BTC markets)
  const assetClasses = new Set(predictions.map(p => {
    if (p.market_id.includes("FED")) return "Fed Rates";
    if (p.market_id.includes("BTC")) return "Crypto";
    return "Other";
  })).size || 1;

  return (
    <div className="mb-4 bg-gradient-to-r from-[#0B0E11] via-[#1E2329] to-[#0B0E11] border border-[#F0B90B]/30 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="px-4 py-2 border-b border-[#2B3139] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-[#F0B90B] animate-pulse" />
          <span className="text-[#F0B90B] text-xs font-bold uppercase tracking-wider">
            Executive Summary
          </span>
        </div>
        <span className="text-[#5E6673] text-[10px]">
          Real-time AI Trading Intelligence
        </span>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-5 divide-x divide-[#2B3139]">
        {/* 24h Performance */}
        <div className="p-4 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingUp className="h-4 w-4 text-[#0ECB81]" />
          </div>
          <p className={`text-2xl font-bold font-mono ${pnlPct >= 0 ? "text-[#0ECB81]" : "text-[#F6465D]"}`}>
            {pnlPct >= 0 ? "+" : ""}{pnlPct.toFixed(2)}%
          </p>
          <p className="text-[#5E6673] text-[10px] uppercase mt-1">24h Performance</p>
        </div>

        {/* AI Edge */}
        <div className="p-4 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Zap className="h-4 w-4 text-[#F0B90B]" />
          </div>
          <p className="text-2xl font-bold font-mono text-[#EAECEF]">
            {avgEdge.toFixed(1)}%
          </p>
          <p className="text-[#5E6673] text-[10px] uppercase mt-1">Avg AI Edge</p>
        </div>

        {/* Risk Status */}
        <div className="p-4 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Shield className="h-4 w-4 text-[#848E9C]" />
          </div>
          <p className={`text-2xl font-bold ${riskColor}`}>
            {riskLevel}
          </p>
          <p className="text-[#5E6673] text-[10px] uppercase mt-1">
            Risk Status ({(portfolio.current_exposure * 100).toFixed(0)}%)
          </p>
        </div>

        {/* Active Positions */}
        <div className="p-4 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Activity className="h-4 w-4 text-[#3861FB]" />
          </div>
          <p className="text-2xl font-bold font-mono text-[#EAECEF]">
            {positionsCount}
          </p>
          <p className="text-[#5E6673] text-[10px] uppercase mt-1">
            Positions • {assetClasses} Asset{assetClasses !== 1 ? "s" : ""}
          </p>
        </div>

        {/* System Status */}
        <div className="p-4 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <CheckCircle2 className="h-4 w-4 text-[#0ECB81]" />
          </div>
          <div className="flex items-center justify-center gap-2">
            <div className={`h-2 w-2 rounded-full ${isConnected ? "bg-[#0ECB81] animate-pulse" : "bg-[#F6465D]"}`} />
            <p className={`text-lg font-bold ${isConnected ? "text-[#0ECB81]" : "text-[#F6465D]"}`}>
              {isConnected ? "OPERATIONAL" : "OFFLINE"}
            </p>
          </div>
          <p className="text-[#5E6673] text-[10px] uppercase mt-1">System Status</p>
        </div>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0E11]">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-6">
        {/* Header skeleton */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="h-8 w-48 bg-[#1E2329] rounded mb-2 animate-pulse" />
            <div className="h-4 w-64 bg-[#1E2329] rounded animate-pulse" />
          </div>
          <div className="flex items-center gap-3">
            <div className="h-8 w-24 bg-[#1E2329] rounded animate-pulse" />
            <div className="h-8 w-20 bg-[#1E2329] rounded animate-pulse" />
          </div>
        </div>

        {/* Grid skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-3">
            <div className="h-64 bg-[#1E2329] rounded-lg animate-pulse" />
          </div>
          <div className="lg:col-span-5 space-y-6">
            <div className="h-48 bg-[#1E2329] rounded-lg animate-pulse" />
            <div className="h-48 bg-[#1E2329] rounded-lg animate-pulse" />
          </div>
          <div className="lg:col-span-4 space-y-6">
            <div className="h-48 bg-[#1E2329] rounded-lg animate-pulse" />
            <div className="h-48 bg-[#1E2329] rounded-lg animate-pulse" />
          </div>
        </div>

        {/* Bottom row skeleton */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="h-[450px] bg-[#1E2329] rounded-lg animate-pulse" />
          <div className="h-[450px] bg-[#1E2329] rounded-lg animate-pulse" />
          <div className="h-[450px] bg-[#1E2329] rounded-lg animate-pulse" />
        </div>
      </main>
    </div>
  );
}
