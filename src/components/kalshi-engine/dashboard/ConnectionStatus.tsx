"use client";

import { useState, useEffect } from "react";
import { Wifi, WifiOff, Terminal, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ConnectionStatusProps {
  isConnected: boolean;
}

interface HealthStatus {
  status: string;
  engine_running: boolean;
  server_type?: string;
  mode?: string;
}

export function ConnectionStatus({ isConnected }: ConnectionStatusProps) {
  const [healthStatus, setHealthStatus] = useState<HealthStatus | null>(null);
  const [showTooltip, setShowTooltip] = useState(false);

  // Check health endpoint periodically
  useEffect(() => {
    const checkHealth = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_ENGINE_API_URL || "http://localhost:8000";
        const response = await fetch(`${apiUrl}/api/health`, {
          signal: AbortSignal.timeout(3000),
        });
        if (response.ok) {
          const data = await response.json();
          setHealthStatus(data);
        } else {
          setHealthStatus(null);
        }
      } catch {
        setHealthStatus(null);
      }
    };

    checkHealth();
    const interval = setInterval(checkHealth, 10000);
    return () => clearInterval(interval);
  }, []);

  const isBackendRunning = healthStatus?.status === "healthy";
  const isEngineRunning = healthStatus?.engine_running;
  const serverType = healthStatus?.server_type || "api";

  // Determine overall status
  let statusColor: string;
  let statusText: string;
  let StatusIcon: typeof Wifi;

  if (!isConnected && !isBackendRunning) {
    // Backend not running at all
    statusColor = "border-[#F6465D]/30 text-[#F6465D] bg-[#F6465D]/5";
    statusText = "Offline";
    StatusIcon = WifiOff;
  } else if (isBackendRunning && !isEngineRunning) {
    // Backend running but engine stopped
    statusColor = "border-[#F0B90B]/30 text-[#F0B90B] bg-[#F0B90B]/5";
    statusText = "Standby";
    StatusIcon = Terminal;
  } else if (isConnected && isEngineRunning) {
    // Fully connected and running
    statusColor = "border-[#0ECB81]/30 text-[#0ECB81] bg-[#0ECB81]/5";
    statusText = "Live";
    StatusIcon = Wifi;
  } else {
    // Connected but something off
    statusColor = "border-[#F0B90B]/30 text-[#F0B90B] bg-[#F0B90B]/5";
    statusText = "Partial";
    StatusIcon = AlertTriangle;
  }

  return (
    <div className="relative">
      <div
        className={cn(
          "inline-flex items-center gap-2 px-2 py-1 rounded border text-xs font-medium cursor-pointer transition-all hover:opacity-80",
          statusColor
        )}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {isConnected && isEngineRunning ? (
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0ECB81] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0ECB81]"></span>
          </span>
        ) : (
          <StatusIcon className="h-3 w-3" />
        )}
        <span className="hidden sm:inline">{statusText}</span>
      </div>

      {/* Tooltip with details */}
      {showTooltip && (
        <div className="absolute top-full left-0 mt-2 z-50 w-64 p-3 rounded-lg bg-[#1E2329] border border-[#2B3139] shadow-xl">
          <div className="space-y-2">
            {/* Connection Status */}
            <div className="flex items-center justify-between">
              <span className="text-[#848E9C] text-xs">WebSocket</span>
              <span className={cn("text-xs font-medium", isConnected ? "text-[#0ECB81]" : "text-[#F6465D]")}>
                {isConnected ? "Connected" : "Disconnected"}
              </span>
            </div>

            {/* Backend Status */}
            <div className="flex items-center justify-between">
              <span className="text-[#848E9C] text-xs">Backend</span>
              <span className={cn("text-xs font-medium", isBackendRunning ? "text-[#0ECB81]" : "text-[#F6465D]")}>
                {isBackendRunning ? "Running" : "Offline"}
              </span>
            </div>

            {/* Engine Status */}
            <div className="flex items-center justify-between">
              <span className="text-[#848E9C] text-xs">Trading Engine</span>
              <span className={cn("text-xs font-medium", isEngineRunning ? "text-[#0ECB81]" : "text-[#F0B90B]")}>
                {isEngineRunning ? "Active" : "Stopped"}
              </span>
            </div>

            {/* Server Type */}
            {serverType && (
              <div className="flex items-center justify-between">
                <span className="text-[#848E9C] text-xs">Server Type</span>
                <span className="text-xs font-medium text-[#EAECEF]">
                  {serverType === "embedded" ? "run_forever.py" : "API Server"}
                </span>
              </div>
            )}

            {/* Help text */}
            {!isBackendRunning && (
              <div className="mt-2 pt-2 border-t border-[#2B3139]">
                <p className="text-[10px] text-[#5E6673]">
                  Start the trading engine:
                </p>
                <code className="block mt-1 text-[10px] text-[#F0B90B] bg-[#0B0E11] px-2 py-1 rounded font-mono">
                  python scripts/run_forever.py
                </code>
              </div>
            )}

            {isBackendRunning && !isEngineRunning && (
              <div className="mt-2 pt-2 border-t border-[#2B3139]">
                <p className="text-[10px] text-[#5E6673]">
                  Engine is in standby. Click Start in Engine Controls to begin trading.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
