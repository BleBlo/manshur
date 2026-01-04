"use client";

import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  BarChart3,
  Target,
  Activity,
  ChevronDown,
  ChevronUp,
  Zap,
  Shield,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { PortfolioStatus } from "@/lib/kalshi-engine/types";

interface PortfolioOverviewProps {
  portfolio: PortfolioStatus;
}

export function PortfolioOverview({ portfolio }: PortfolioOverviewProps) {
  const [expanded, setExpanded] = useState(true);
  const isPositive = portfolio.total_pnl > 0;
  const isNegative = portfolio.total_pnl < 0;
  const isNeutral = portfolio.total_pnl === 0;
  const pnlPercent = portfolio.total_pnl_pct;

  // Calculate resolved trades (wins + losses, excluding open positions)
  const resolvedTrades = portfolio.winning_trades + portfolio.losing_trades;
  const hasResolvedTrades = resolvedTrades > 0;

  // Calculate additional metrics with proper edge case handling
  const profitFactor = (() => {
    if (portfolio.losing_trades === 0) {
      return portfolio.winning_trades > 0 ? "No Losses" : "N/A";
    }
    return (portfolio.winning_trades / portfolio.losing_trades).toFixed(2);
  })();

  // Win rate should show N/A when no trades have been resolved
  const winRateDisplay = hasResolvedTrades
    ? `${(portfolio.win_rate * 100).toFixed(0)}%`
    : "N/A";
  const winRateValue = hasResolvedTrades ? portfolio.win_rate * 100 : null;

  // Avg trade should only calculate from resolved trades
  const avgTradeDisplay = hasResolvedTrades
    ? `$${(portfolio.realized_pnl / resolvedTrades).toFixed(0)}`
    : "N/A";

  const riskLevel = portfolio.current_exposure > 0.5 ? "HIGH" : portfolio.current_exposure > 0.3 ? "MEDIUM" : "LOW";

  return (
    <div className="bg-[#0B0E11] border border-[#2B3139] rounded-lg overflow-hidden">
      {/* Header with Total Value */}
      <div className="p-4 border-b border-[#2B3139]">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[#848E9C] text-xs font-medium uppercase tracking-wider">
            Portfolio Value
          </span>
          <div className={cn(
            "flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold",
            isPositive && "bg-[#0ECB81]/10 text-[#0ECB81]",
            isNegative && "bg-[#F6465D]/10 text-[#F6465D]",
            isNeutral && "bg-[#848E9C]/10 text-[#848E9C]"
          )}>
            {isPositive && <ArrowUpRight className="h-3 w-3" />}
            {isNegative && <ArrowDownRight className="h-3 w-3" />}
            {isPositive ? "+" : ""}{pnlPercent.toFixed(2)}%
          </div>
        </div>

        <div className="flex items-baseline gap-3">
          <span className="text-[#EAECEF] text-3xl font-bold font-mono tracking-tight">
            ${portfolio.total_value.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
          <span className={cn(
            "text-sm font-mono font-medium",
            isPositive && "text-[#0ECB81]",
            isNegative && "text-[#F6465D]",
            isNeutral && "text-[#848E9C]"
          )}>
            {isPositive ? "+" : isNegative ? "-" : ""}${Math.abs(portfolio.total_pnl).toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>

        {/* Mini P&L Bar */}
        <div className="mt-3 h-1 bg-[#2B3139] rounded-full overflow-hidden">
          <div
            className={cn(
              "h-full transition-all duration-700",
              isPositive && "bg-[#0ECB81]",
              isNegative && "bg-[#F6465D]",
              isNeutral && "bg-[#848E9C]"
            )}
            style={{
              width: isNeutral ? "0%" : `${Math.min(Math.abs(pnlPercent) * 5, 100)}%`,
              marginLeft: isNegative ? 'auto' : undefined
            }}
          />
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-4 divide-x divide-[#2B3139] border-b border-[#2B3139]">
        <QuickStat
          label="Available"
          value={`$${(portfolio.cash / 1000).toFixed(1)}K`}
          subtext={`${((portfolio.cash / portfolio.total_value) * 100).toFixed(0)}%`}
        />
        <QuickStat
          label="Positions"
          value={portfolio.positions_count.toString()}
          subtext="Open"
        />
        <QuickStat
          label="Win Rate"
          value={winRateDisplay}
          highlight={winRateValue !== null ? (winRateValue >= 55 ? "green" : winRateValue < 45 ? "red" : undefined) : undefined}
        />
        <QuickStat
          label="Resolved"
          value={hasResolvedTrades ? resolvedTrades.toString() : "--"}
          subtext={hasResolvedTrades ? `${portfolio.winning_trades}W/${portfolio.losing_trades}L` : "0W/0L"}
        />
      </div>

      {/* Expandable Details */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-4 py-2 flex items-center justify-between text-[#848E9C] hover:bg-[#1E2329] transition-colors"
      >
        <span className="text-xs font-medium uppercase tracking-wider">Details</span>
        {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-4">
          {/* Risk Exposure */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Shield className="h-3.5 w-3.5 text-[#848E9C]" />
                <span className="text-[#848E9C] text-xs">Capital Exposure</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={cn(
                  "text-xs font-bold px-1.5 py-0.5 rounded",
                  riskLevel === "LOW" && "bg-[#0ECB81]/10 text-[#0ECB81]",
                  riskLevel === "MEDIUM" && "bg-[#F0B90B]/10 text-[#F0B90B]",
                  riskLevel === "HIGH" && "bg-[#F6465D]/10 text-[#F6465D]"
                )}>
                  {riskLevel}
                </span>
                <span className="text-[#EAECEF] text-xs font-mono">
                  {(portfolio.current_exposure * 100).toFixed(1)}%
                </span>
              </div>
            </div>
            <div className="h-2 bg-[#2B3139] rounded overflow-hidden relative">
              {/* Warning zone marker */}
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#F0B90B]/50" />
              <div
                className={cn(
                  "h-full rounded transition-all duration-500",
                  portfolio.current_exposure > 0.5 ? "bg-[#F6465D]"
                    : portfolio.current_exposure > 0.3 ? "bg-[#F0B90B]"
                    : "bg-[#0ECB81]"
                )}
                style={{ width: `${Math.min(portfolio.current_exposure * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* P&L Breakdown */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#1E2329] rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="h-3.5 w-3.5 text-[#0ECB81]" />
                <span className="text-[#848E9C] text-xs">Realized P&L</span>
              </div>
              <span className={cn(
                "text-lg font-bold font-mono",
                portfolio.realized_pnl > 0 && "text-[#0ECB81]",
                portfolio.realized_pnl < 0 && "text-[#F6465D]",
                portfolio.realized_pnl === 0 && "text-[#848E9C]"
              )}>
                {portfolio.realized_pnl > 0 ? "+" : portfolio.realized_pnl < 0 ? "-" : ""}${Math.abs(portfolio.realized_pnl).toFixed(2)}
              </span>
            </div>
            <div className="bg-[#1E2329] rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="h-3.5 w-3.5 text-[#F0B90B]" />
                <span className="text-[#848E9C] text-xs">Unrealized P&L</span>
              </div>
              <span className={cn(
                "text-lg font-bold font-mono",
                portfolio.unrealized_pnl > 0 && "text-[#0ECB81]",
                portfolio.unrealized_pnl < 0 && "text-[#F6465D]",
                portfolio.unrealized_pnl === 0 && "text-[#848E9C]"
              )}>
                {portfolio.unrealized_pnl > 0 ? "+" : portfolio.unrealized_pnl < 0 ? "-" : ""}${Math.abs(portfolio.unrealized_pnl).toFixed(2)}
              </span>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-3 gap-2">
            <MetricPill
              icon={<Zap className="h-3 w-3" />}
              label="Profit Factor"
              value={profitFactor}
            />
            <MetricPill
              icon={<BarChart3 className="h-3 w-3" />}
              label="Max DD"
              value={`${(portfolio.max_drawdown * 100).toFixed(1)}%`}
              negative
            />
            <MetricPill
              icon={<Activity className="h-3 w-3" />}
              label="Avg Trade"
              value={avgTradeDisplay}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function QuickStat({
  label,
  value,
  subtext,
  highlight
}: {
  label: string;
  value: string;
  subtext?: string;
  highlight?: "green" | "red";
}) {
  return (
    <div className="py-3 px-2 text-center">
      <p className="text-[#848E9C] text-[10px] uppercase tracking-wider mb-1">{label}</p>
      <p className={cn(
        "text-sm font-bold font-mono",
        highlight === "green" && "text-[#0ECB81]",
        highlight === "red" && "text-[#F6465D]",
        !highlight && "text-[#EAECEF]"
      )}>
        {value}
      </p>
      {subtext && <p className="text-[#5E6673] text-[10px]">{subtext}</p>}
    </div>
  );
}

function MetricPill({
  icon,
  label,
  value,
  negative
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  negative?: boolean;
}) {
  return (
    <div className="bg-[#1E2329] rounded px-2 py-1.5 flex items-center gap-2">
      <span className="text-[#848E9C]">{icon}</span>
      <div>
        <p className="text-[#5E6673] text-[9px] uppercase">{label}</p>
        <p className={cn(
          "text-xs font-mono font-semibold",
          negative ? "text-[#F6465D]" : "text-[#EAECEF]"
        )}>
          {value}
        </p>
      </div>
    </div>
  );
}
