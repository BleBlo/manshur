"use client";

import { useState } from "react";
import {
  History,
  TrendingUp,
  TrendingDown,
  Clock,
  ChevronDown,
  ChevronUp,
  Filter,
  CheckCircle2,
  XCircle,
  Circle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { parseMarketTicker, type Trade } from "@/lib/kalshi-engine/types";

interface TradesFeedProps {
  trades: Trade[];
}

type FilterType = "ALL" | "WIN" | "LOSS" | "PENDING";

export function TradesFeed({ trades }: TradesFeedProps) {
  const [filter, setFilter] = useState<FilterType>("ALL");
  const [expanded, setExpanded] = useState<string | null>(null);

  // Filter trades
  const filteredTrades = trades.filter((trade) => {
    if (filter === "ALL") return true;
    if (filter === "WIN") return trade.outcome === "WIN";
    if (filter === "LOSS") return trade.outcome === "LOSS";
    if (filter === "PENDING") return trade.outcome === "PENDING";
    return true;
  }).slice(0, 15);

  // Calculate stats
  const wins = trades.filter((t) => t.outcome === "WIN").length;
  const losses = trades.filter((t) => t.outcome === "LOSS").length;
  const pending = trades.filter((t) => t.outcome === "PENDING").length;
  const totalPnl = trades.reduce((sum, t) => sum + (t.pnl || 0), 0);

  return (
    <div className="bg-[#0B0E11] border border-[#2B3139] rounded-lg overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="p-3 border-b border-[#2B3139]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-[#848E9C]" />
            <span className="text-[#848E9C] text-xs font-medium uppercase tracking-wider">
              Trade History
            </span>
          </div>
          <span className={cn(
            "text-sm font-mono font-bold",
            totalPnl >= 0 ? "text-[#0ECB81]" : "text-[#F6465D]"
          )}>
            {totalPnl >= 0 ? "+" : ""}${totalPnl.toFixed(2)}
          </span>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-1">
          <FilterTab
            active={filter === "ALL"}
            onClick={() => setFilter("ALL")}
            label="All"
            count={trades.length}
          />
          <FilterTab
            active={filter === "WIN"}
            onClick={() => setFilter("WIN")}
            label="Wins"
            count={wins}
            color="green"
          />
          <FilterTab
            active={filter === "LOSS"}
            onClick={() => setFilter("LOSS")}
            label="Losses"
            count={losses}
            color="red"
          />
          <FilterTab
            active={filter === "PENDING"}
            onClick={() => setFilter("PENDING")}
            label="Open"
            count={pending}
            color="yellow"
          />
        </div>
      </div>

      {/* Trades List */}
      <div className="flex-1 overflow-y-auto">
        {filteredTrades.length === 0 ? (
          <div className="h-full flex items-center justify-center text-[#5E6673]">
            <div className="text-center py-8">
              <History className="h-10 w-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm">No trades yet</p>
              <p className="text-xs mt-1 opacity-60">Trades will appear here</p>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-[#2B3139]/50">
            {filteredTrades.map((trade) => (
              <TradeRow
                key={trade.trade_id}
                trade={trade}
                expanded={expanded === trade.trade_id}
                onToggle={() => setExpanded(expanded === trade.trade_id ? null : trade.trade_id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer Stats */}
      <div className="grid grid-cols-4 divide-x divide-[#2B3139] border-t border-[#2B3139]">
        <StatCell label="Total" value={trades.length.toString()} />
        <StatCell label="Wins" value={wins.toString()} color="green" />
        <StatCell label="Losses" value={losses.toString()} color="red" />
        <StatCell
          label="Win %"
          value={trades.length > 0 ? `${((wins / (wins + losses || 1)) * 100).toFixed(0)}%` : "0%"}
          color={wins > losses ? "green" : wins < losses ? "red" : undefined}
        />
      </div>
    </div>
  );
}

function FilterTab({
  active,
  onClick,
  label,
  count,
  color,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
  color?: "green" | "red" | "yellow";
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex-1 px-2 py-1.5 text-[10px] font-medium rounded transition-colors flex items-center justify-center gap-1",
        active
          ? "bg-[#2B3139] text-[#EAECEF]"
          : "text-[#5E6673] hover:text-[#848E9C] hover:bg-[#1E2329]"
      )}
    >
      {label}
      <span className={cn(
        "text-[9px] px-1 rounded",
        active && color === "green" && "bg-[#0ECB81]/20 text-[#0ECB81]",
        active && color === "red" && "bg-[#F6465D]/20 text-[#F6465D]",
        active && color === "yellow" && "bg-[#F0B90B]/20 text-[#F0B90B]",
        active && !color && "bg-[#848E9C]/20 text-[#848E9C]",
        !active && "opacity-60"
      )}>
        {count}
      </span>
    </button>
  );
}

function TradeRow({
  trade,
  expanded,
  onToggle,
}: {
  trade: Trade;
  expanded: boolean;
  onToggle: () => void;
}) {
  const isWin = trade.outcome === "WIN";
  const isLoss = trade.outcome === "LOSS";
  const isPending = trade.outcome === "PENDING";
  const isYes = trade.side === "yes";
  const parsed = parseMarketTicker(trade.market_id, trade.market_title);

  const tradeTime = new Date(trade.entry_time);
  const timeStr = tradeTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const dateStr = tradeTime.toLocaleDateString([], { month: "short", day: "numeric" });

  return (
    <div className="group">
      <button
        onClick={onToggle}
        className="w-full px-3 py-2.5 flex items-center gap-3 hover:bg-[#1E2329] transition-colors"
      >
        {/* Status Icon */}
        <div className={cn(
          "h-6 w-6 rounded-full flex items-center justify-center shrink-0",
          isPending && "bg-[#F0B90B]/10",
          isWin && "bg-[#0ECB81]/10",
          isLoss && "bg-[#F6465D]/10"
        )}>
          {isPending && <Clock className="h-3 w-3 text-[#F0B90B]" />}
          {isWin && <CheckCircle2 className="h-3 w-3 text-[#0ECB81]" />}
          {isLoss && <XCircle className="h-3 w-3 text-[#F6465D]" />}
        </div>

        {/* Trade Info */}
        <div className="flex-1 min-w-0 text-left">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[#EAECEF] truncate">
              {parsed.shortName}
            </span>
            <span className={cn(
              "text-[9px] px-1.5 py-0.5 rounded font-bold",
              isYes ? "bg-[#0ECB81]/10 text-[#0ECB81]" : "bg-[#F6465D]/10 text-[#F6465D]"
            )}>
              {trade.side.toUpperCase()}
            </span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-[#5E6673]">
            <span>{trade.contracts}x</span>
            <span>@</span>
            <span className="font-mono">${trade.entry_price.toFixed(2)}</span>
          </div>
        </div>

        {/* Time */}
        <div className="text-right shrink-0 hidden sm:block">
          <p className="text-[10px] text-[#5E6673]">{dateStr}</p>
          <p className="text-[10px] text-[#5E6673]">{timeStr}</p>
        </div>

        {/* P&L */}
        <div className={cn(
          "text-right font-mono text-sm font-bold shrink-0 min-w-[70px]",
          isPending && "text-[#F0B90B]",
          isWin && "text-[#0ECB81]",
          isLoss && "text-[#F6465D]"
        )}>
          {isPending ? (
            <span className="text-xs">OPEN</span>
          ) : (
            <span>{trade.pnl >= 0 ? "+" : ""}${trade.pnl.toFixed(2)}</span>
          )}
        </div>

        {/* Expand Icon */}
        <div className="text-[#5E6673] opacity-0 group-hover:opacity-100 transition-opacity">
          {expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
        </div>
      </button>

      {/* Expanded Details */}
      {expanded && (
        <div className="px-3 pb-3 pt-0">
          <div className="bg-[#1E2329] rounded-lg p-3 text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-[#5E6673]">Trade ID</span>
              <span className="text-[#848E9C] font-mono">{trade.trade_id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5E6673]">Entry Price</span>
              <span className="text-[#EAECEF] font-mono">${trade.entry_price.toFixed(3)}</span>
            </div>
            {trade.exit_price !== null && (
              <div className="flex justify-between">
                <span className="text-[#5E6673]">Exit Price</span>
                <span className="text-[#EAECEF] font-mono">${trade.exit_price.toFixed(3)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#5E6673]">Prediction</span>
              <span className="text-[#EAECEF] font-mono">{(trade.predicted_probability * 100).toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5E6673]">Cost Basis</span>
              <span className="text-[#EAECEF] font-mono">${(trade.contracts * trade.entry_price).toFixed(2)}</span>
            </div>
            {trade.was_correct !== null && (
              <div className="flex justify-between">
                <span className="text-[#5E6673]">Prediction Correct</span>
                <span className={trade.was_correct ? "text-[#0ECB81]" : "text-[#F6465D]"}>
                  {trade.was_correct ? "Yes" : "No"}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCell({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color?: "green" | "red";
}) {
  return (
    <div className="py-2 px-2 text-center">
      <p className="text-[#5E6673] text-[9px] uppercase">{label}</p>
      <p className={cn(
        "text-xs font-mono font-semibold",
        color === "green" && "text-[#0ECB81]",
        color === "red" && "text-[#F6465D]",
        !color && "text-[#EAECEF]"
      )}>
        {value}
      </p>
    </div>
  );
}
