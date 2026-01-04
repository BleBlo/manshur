"use client";

import { useState } from "react";
import {
  Play,
  Square,
  RefreshCw,
  RotateCcw,
  Zap,
  Activity,
  Clock,
  Server,
  AlertTriangle,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { EngineStatus } from "@/lib/kalshi-engine/types";

interface EngineControlsProps {
  status: EngineStatus;
  onRefresh?: () => void;
  initialCapital?: number;
}

export function EngineControls({ status, onRefresh, initialCapital = 10000 }: EngineControlsProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [resetStatus, setResetStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [resetMessage, setResetMessage] = useState("");

  // Format uptime
  const formatUptime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    if (hours > 0) return `${hours}h ${minutes}m`;
    if (minutes > 0) return `${minutes}m ${secs}s`;
    return `${secs}s`;
  };

  const handleStart = async () => {
    setIsLoading(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_ENGINE_API_URL || "http://localhost:8000";
      const response = await fetch(`${apiUrl}/api/engine/start`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to start: ${response.status} - ${errorText}`);
      }

      setTimeout(() => onRefresh?.(), 1000);
    } catch (error) {
      console.error("Failed to start engine:", error);
      alert(`Failed to start engine: ${error instanceof Error ? error.message : "Unknown error"}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStop = async () => {
    setIsLoading(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_ENGINE_API_URL || "http://localhost:8000";
      const response = await fetch(`${apiUrl}/api/engine/stop`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to stop: ${response.status} - ${errorText}`);
      }

      setTimeout(() => onRefresh?.(), 1000);
    } catch (error) {
      console.error("Failed to stop engine:", error);
      alert(`Failed to stop engine: ${error instanceof Error ? error.message : "Unknown error"}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetClick = () => {
    setShowResetDialog(true);
    setResetStatus("idle");
    setResetMessage("");
  };

  const handleResetConfirm = async () => {
    setResetStatus("loading");
    setResetMessage("Resetting portfolio...");

    try {
      const apiUrl = process.env.NEXT_PUBLIC_ENGINE_API_URL || "http://localhost:8000";
      const response = await fetch(`${apiUrl}/api/engine/reset?capital=${initialCapital}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Reset failed: ${response.status} - ${errorText}`);
      }

      const result = await response.json();

      if (result.status === "reset") {
        setResetStatus("success");
        setResetMessage(`Portfolio reset to $${initialCapital.toLocaleString()}`);

        // Refresh data after a delay
        setTimeout(() => onRefresh?.(), 500);
        setTimeout(() => onRefresh?.(), 1500);

        // Close dialog and reload after showing success
        setTimeout(() => {
          setShowResetDialog(false);
          window.location.reload();
        }, 2000);
      } else {
        throw new Error(result.message || "Reset returned unexpected status");
      }
    } catch (error) {
      console.error("Failed to reset engine:", error);
      setResetStatus("error");
      setResetMessage(error instanceof Error ? error.message : "Unknown error occurred");
    }
  };

  const handleResetCancel = () => {
    setShowResetDialog(false);
    setResetStatus("idle");
    setResetMessage("");
  };

  return (
    <div className="bg-[#0B0E11] border border-[#2B3139] rounded-lg">
      <div className="flex items-center divide-x divide-[#2B3139]">
        {/* Engine Status */}
        <div className="px-4 py-3 flex items-center gap-3">
          <div className="relative">
            <Server className="h-5 w-5 text-[#848E9C]" />
            <div
              className={cn(
                "absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0B0E11]",
                status.is_running ? "bg-[#0ECB81]" : "bg-[#F6465D]"
              )}
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[#EAECEF] text-sm font-medium">
                {status.is_running ? "Running" : "Stopped"}
              </span>
              <span
                className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded font-bold uppercase",
                  status.mode === "paper"
                    ? "bg-[#F0B90B]/10 text-[#F0B90B]"
                    : "bg-[#0ECB81]/10 text-[#0ECB81]"
                )}
              >
                {status.mode}
              </span>
            </div>
            <p className="text-[#5E6673] text-[10px]">
              v{status.version} • {status.session_id}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="px-4 py-3 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-[#5E6673]" />
            <div>
              <p className="text-[#5E6673] text-[10px]">Uptime</p>
              <p className="text-[#EAECEF] text-xs font-mono">
                {formatUptime(status.uptime_seconds)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="h-3.5 w-3.5 text-[#5E6673]" />
            <div>
              <p className="text-[#5E6673] text-[10px]">Markets</p>
              <p className="text-[#EAECEF] text-xs font-mono">
                {status.markets_analyzed}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="h-3.5 w-3.5 text-[#5E6673]" />
            <div>
              <p className="text-[#5E6673] text-[10px]">Trades</p>
              <p className="text-[#EAECEF] text-xs font-mono">
                {status.trades_today}
              </p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="px-4 py-3 flex items-center gap-2">
          {status.is_running ? (
            <button
              onClick={handleStop}
              disabled={isLoading}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors",
                "bg-[#F6465D]/10 text-[#F6465D] hover:bg-[#F6465D]/20",
                "disabled:opacity-50 disabled:cursor-not-allowed"
              )}
            >
              <Square className="h-3.5 w-3.5" />
              Stop
            </button>
          ) : (
            <button
              onClick={handleStart}
              disabled={isLoading}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors",
                "bg-[#0ECB81]/10 text-[#0ECB81] hover:bg-[#0ECB81]/20",
                "disabled:opacity-50 disabled:cursor-not-allowed"
              )}
            >
              <Play className="h-3.5 w-3.5" />
              Start
            </button>
          )}

          <button
            onClick={handleResetClick}
            disabled={isLoading}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors",
              "bg-[#F0B90B]/10 text-[#F0B90B] hover:bg-[#F0B90B]/20",
              "disabled:opacity-50 disabled:cursor-not-allowed"
            )}
            title="Reset portfolio"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>

          <button
            onClick={onRefresh}
            disabled={isLoading}
            className={cn(
              "p-1.5 rounded text-[#848E9C] hover:text-[#EAECEF] hover:bg-[#1E2329] transition-colors",
              "disabled:opacity-50 disabled:cursor-not-allowed"
            )}
          >
            <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
          </button>
        </div>
      </div>

      {/* Reset Confirmation Dialog */}
      {showResetDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={resetStatus === "idle" ? handleResetCancel : undefined}
          />

          {/* Dialog */}
          <div className="relative bg-[#1E2329] border border-[#2B3139] rounded-lg shadow-2xl w-full max-w-md mx-4 overflow-hidden">
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#2B3139]">
              <div className="flex items-center gap-3">
                {resetStatus === "idle" && (
                  <div className="p-2 rounded-full bg-[#F0B90B]/10">
                    <AlertTriangle className="h-5 w-5 text-[#F0B90B]" />
                  </div>
                )}
                {resetStatus === "loading" && (
                  <div className="p-2 rounded-full bg-[#3861FB]/10">
                    <Loader2 className="h-5 w-5 text-[#3861FB] animate-spin" />
                  </div>
                )}
                {resetStatus === "success" && (
                  <div className="p-2 rounded-full bg-[#0ECB81]/10">
                    <CheckCircle className="h-5 w-5 text-[#0ECB81]" />
                  </div>
                )}
                {resetStatus === "error" && (
                  <div className="p-2 rounded-full bg-[#F6465D]/10">
                    <AlertTriangle className="h-5 w-5 text-[#F6465D]" />
                  </div>
                )}
                <h3 className="text-lg font-semibold text-[#EAECEF]">
                  {resetStatus === "idle" && "Reset Portfolio?"}
                  {resetStatus === "loading" && "Resetting..."}
                  {resetStatus === "success" && "Reset Complete"}
                  {resetStatus === "error" && "Reset Failed"}
                </h3>
              </div>
            </div>

            {/* Body */}
            <div className="px-5 py-4">
              {resetStatus === "idle" && (
                <>
                  <p className="text-[#848E9C] text-sm mb-4">
                    This will permanently reset your paper trading portfolio:
                  </p>
                  <ul className="space-y-2 text-sm text-[#848E9C] mb-4">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F6465D]" />
                      Close all open positions
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F6465D]" />
                      Clear all trade history
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F6465D]" />
                      Reset P&L to $0
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0ECB81]" />
                      Reset capital to ${initialCapital.toLocaleString()}
                    </li>
                  </ul>
                  <div className="p-3 rounded-lg bg-[#F0B90B]/5 border border-[#F0B90B]/20">
                    <p className="text-[#F0B90B] text-xs font-medium">
                      This action cannot be undone. Previous state will be archived.
                    </p>
                  </div>
                </>
              )}

              {(resetStatus === "loading" || resetStatus === "success" || resetStatus === "error") && (
                <p className={cn(
                  "text-sm",
                  resetStatus === "loading" && "text-[#848E9C]",
                  resetStatus === "success" && "text-[#0ECB81]",
                  resetStatus === "error" && "text-[#F6465D]"
                )}>
                  {resetMessage}
                </p>
              )}
            </div>

            {/* Footer */}
            <div className="px-5 py-4 border-t border-[#2B3139] flex justify-end gap-3">
              {resetStatus === "idle" && (
                <>
                  <button
                    onClick={handleResetCancel}
                    className="px-4 py-2 rounded text-sm font-medium text-[#848E9C] hover:text-[#EAECEF] hover:bg-[#2B3139] transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleResetConfirm}
                    className="px-4 py-2 rounded text-sm font-medium bg-[#F0B90B] text-[#0B0E11] hover:bg-[#F0B90B]/80 transition-colors"
                  >
                    Reset Portfolio
                  </button>
                </>
              )}

              {resetStatus === "error" && (
                <button
                  onClick={handleResetCancel}
                  className="px-4 py-2 rounded text-sm font-medium bg-[#2B3139] text-[#EAECEF] hover:bg-[#363D47] transition-colors"
                >
                  Close
                </button>
              )}

              {resetStatus === "success" && (
                <p className="text-xs text-[#5E6673]">
                  Reloading page...
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
