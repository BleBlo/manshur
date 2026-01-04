"use client";

import { useState } from "react";
import {
  Briefcase,
  TrendingUp,
  TrendingDown,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Clock,
  BarChart3,
  Calendar,
  Timer,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { parseMarketTicker, type Position } from "@/lib/kalshi-engine/types";

// Format date/time for display
function formatDateTime(isoString: string | undefined): { date: string; time: string; relative: string } {
  if (!isoString) return { date: "N/A", time: "", relative: "" };

  try {
    const date = new Date(isoString);
    const now = new Date();

    // Format date
    const dateStr = date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "2-digit" });
    const timeStr = date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

    // Calculate relative time
    const diffMs = date.getTime() - now.getTime();
    const diffHours = Math.abs(diffMs) / (1000 * 60 * 60);
    const diffDays = Math.abs(diffMs) / (1000 * 60 * 60 * 24);

    let relative = "";
    if (diffMs > 0) {
      // Future (for close time)
      if (diffHours < 1) {
        relative = `in ${Math.round(diffHours * 60)}m`;
      } else if (diffHours < 24) {
        relative = `in ${Math.round(diffHours)}h`;
      } else if (diffDays < 7) {
        relative = `in ${Math.round(diffDays)}d`;
      } else {
        relative = `in ${Math.round(diffDays / 7)}w`;
      }
    } else {
      // Past (for entry time)
      if (diffHours < 1) {
        relative = `${Math.round(diffHours * 60)}m ago`;
      } else if (diffHours < 24) {
        relative = `${Math.round(diffHours)}h ago`;
      } else if (diffDays < 7) {
        relative = `${Math.round(diffDays)}d ago`;
      } else {
        relative = `${Math.round(diffDays / 7)}w ago`;
      }
    }

    return { date: dateStr, time: timeStr, relative };
  } catch {
    return { date: "N/A", time: "", relative: "" };
  }
}

interface PositionsTableProps {
  positions: Position[];
}

export function PositionsTable({ positions }: PositionsTableProps) {
  const [sortBy, setSortBy] = useState<"pnl" | "value" | "time">("pnl");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  // Calculate totals
  const totalValue = positions.reduce(
    (sum, p) => sum + p.contracts * p.current_price,
    0
  );
  const totalPnl = positions.reduce((sum, p) => sum + p.unrealized_pnl, 0);
  const totalCost = positions.reduce(
    (sum, p) => sum + p.contracts * p.entry_price,
    0
  );

  // Sort positions
  const sortedPositions = [...positions].sort((a, b) => {
    let aVal, bVal;
    switch (sortBy) {
      case "pnl":
        aVal = a.unrealized_pnl;
        bVal = b.unrealized_pnl;
        break;
      case "value":
        aVal = a.contracts * a.current_price;
        bVal = b.contracts * b.current_price;
        break;
      case "time":
        aVal = new Date(a.entry_time).getTime();
        bVal = new Date(b.entry_time).getTime();
        break;
      default:
        return 0;
    }
    return sortDir === "asc" ? aVal - bVal : bVal - aVal;
  });

  const toggleSort = (col: "pnl" | "value" | "time") => {
    if (sortBy === col) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortBy(col);
      setSortDir("desc");
    }
  };

  if (positions.length === 0) {
    return (
      <div className="bg-[#0B0E11] border border-[#2B3139] rounded-lg overflow-hidden">
        <div className="p-4 border-b border-[#2B3139]">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-[#848E9C]" />
            <span className="text-[#848E9C] text-xs font-medium uppercase tracking-wider">
              Open Positions
            </span>
          </div>
        </div>
        <div className="py-12 text-center">
          <div className="h-16 w-16 rounded-full bg-[#1E2329] mx-auto mb-4 flex items-center justify-center">
            <Briefcase className="h-8 w-8 text-[#5E6673]" />
          </div>
          <p className="text-[#848E9C] text-sm">No open positions</p>
          <p className="text-[#5E6673] text-xs mt-1">
            Positions will appear here when trades execute
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0B0E11] border border-[#2B3139] rounded-lg overflow-hidden">
      {/* Header with Summary */}
      <div className="p-4 border-b border-[#2B3139]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-[#848E9C]" />
            <span className="text-[#848E9C] text-xs font-medium uppercase tracking-wider">
              Open Positions
            </span>
            <span className="text-[#F0B90B] text-xs font-mono bg-[#F0B90B]/10 px-2 py-0.5 rounded">
              {positions.length}
            </span>
          </div>

          {/* Total P&L */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-[#5E6673] text-[10px] uppercase">Total Value</p>
              <p className="text-[#EAECEF] text-sm font-mono font-bold">
                ${totalValue.toFixed(2)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[#5E6673] text-[10px] uppercase">Unrealized P&L</p>
              <p
                className={cn(
                  "text-sm font-mono font-bold flex items-center justify-end gap-1",
                  totalPnl > 0 && "text-[#0ECB81]",
                  totalPnl < 0 && "text-[#F6465D]",
                  totalPnl === 0 && "text-[#848E9C]"
                )}
              >
                {totalPnl > 0 && <ArrowUpRight className="h-3 w-3" />}
                {totalPnl < 0 && <ArrowDownRight className="h-3 w-3" />}
                {totalPnl > 0 ? "+" : totalPnl < 0 ? "-" : ""}${Math.abs(totalPnl).toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        {/* Sort Controls */}
        <div className="flex gap-2">
          <SortButton
            active={sortBy === "pnl"}
            direction={sortBy === "pnl" ? sortDir : undefined}
            onClick={() => toggleSort("pnl")}
          >
            P&L
          </SortButton>
          <SortButton
            active={sortBy === "value"}
            direction={sortBy === "value" ? sortDir : undefined}
            onClick={() => toggleSort("value")}
          >
            Value
          </SortButton>
          <SortButton
            active={sortBy === "time"}
            direction={sortBy === "time" ? sortDir : undefined}
            onClick={() => toggleSort("time")}
          >
            Time
          </SortButton>
        </div>
      </div>

      {/* Positions Grid */}
      <div className="divide-y divide-[#2B3139]/50">
        {sortedPositions.map((position) => (
          <PositionCard key={position.position_id} position={position} />
        ))}
      </div>

      {/* Footer Summary */}
      <div className="grid grid-cols-4 divide-x divide-[#2B3139] border-t border-[#2B3139]">
        <SummaryCell label="Positions" value={positions.length.toString()} />
        <SummaryCell
          label="Cost Basis"
          value={`$${totalCost.toFixed(0)}`}
        />
        <SummaryCell
          label="Current"
          value={`$${totalValue.toFixed(0)}`}
        />
        <SummaryCell
          label="Return"
          value={`${totalCost > 0 ? ((totalPnl / totalCost) * 100).toFixed(1) : 0}%`}
          color={totalPnl > 0 ? "green" : totalPnl < 0 ? "red" : undefined}
        />
      </div>
    </div>
  );
}

function SortButton({
  children,
  active,
  direction,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  direction?: "asc" | "desc";
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-3 py-1.5 text-[10px] font-medium rounded flex items-center gap-1 transition-colors",
        active
          ? "bg-[#2B3139] text-[#EAECEF]"
          : "text-[#5E6673] hover:text-[#848E9C] hover:bg-[#1E2329]"
      )}
    >
      {children}
      {active && direction && (
        direction === "desc" ? (
          <ChevronDown className="h-3 w-3" />
        ) : (
          <ChevronUp className="h-3 w-3" />
        )
      )}
    </button>
  );
}

function PositionCard({ position }: { position: Position }) {
  const isPositive = position.unrealized_pnl > 0;
  const isNegative = position.unrealized_pnl < 0;
  const isNeutral = position.unrealized_pnl === 0;
  const isYes = position.side === "yes";
  const parsed = parseMarketTicker(position.market_id, position.market_title);

  const pnlPct =
    position.entry_price > 0
      ? ((position.current_price - position.entry_price) / position.entry_price) *
        100 *
        (isYes ? 1 : -1)
      : 0;

  const value = position.contracts * position.current_price;
  const cost = position.contracts * position.entry_price;

  // Format entry and close times
  const entryFormatted = formatDateTime(position.entry_time);
  const closeFormatted = formatDateTime(position.close_time);

  return (
    <div className="p-4 hover:bg-[#1E2329] transition-colors">
      {/* Main Row */}
      <div className="flex items-start gap-4">
        {/* Side Indicator */}
        <div
          className={cn(
            "h-10 w-10 rounded-lg flex items-center justify-center shrink-0",
            isYes ? "bg-[#0ECB81]/10" : "bg-[#F6465D]/10"
          )}
        >
          {isYes ? (
            <TrendingUp className="h-5 w-5 text-[#0ECB81]" />
          ) : (
            <TrendingDown className="h-5 w-5 text-[#F6465D]" />
          )}
        </div>

        {/* Market Info */}
        <div className="flex-1 min-w-0 group relative">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-sm font-medium text-[#EAECEF] truncate cursor-help"
              title={position.market_title}
            >
              {parsed.shortName}
            </span>
            <span
              className={cn(
                "text-[10px] px-2 py-0.5 rounded font-bold shrink-0",
                isYes ? "bg-[#0ECB81]/10 text-[#0ECB81]" : "bg-[#F6465D]/10 text-[#F6465D]"
              )}
            >
              {position.side.toUpperCase()}
            </span>
          </div>
          <p
            className="text-[10px] text-[#5E6673] font-mono truncate cursor-help"
            title={position.market_id}
          >
            {position.market_id}
          </p>
          {/* Full title tooltip on hover */}
          <div className="absolute left-0 top-full mt-1 z-50 hidden group-hover:block max-w-xs">
            <div className="bg-[#1E2329] border border-[#2B3139] rounded-lg p-2 shadow-lg">
              <p className="text-xs text-[#EAECEF] break-words">{position.market_title}</p>
              <p className="text-[10px] text-[#5E6673] font-mono mt-1">{position.market_id}</p>
            </div>
          </div>
        </div>

        {/* P&L */}
        <div className="text-right shrink-0">
          <p
            className={cn(
              "text-lg font-mono font-bold",
              isPositive && "text-[#0ECB81]",
              isNegative && "text-[#F6465D]",
              isNeutral && "text-[#848E9C]"
            )}
          >
            {isPositive ? "+" : isNegative ? "-" : ""}${Math.abs(position.unrealized_pnl).toFixed(2)}
          </p>
          <p
            className={cn(
              "text-xs font-mono",
              pnlPct > 0 && "text-[#0ECB81]",
              pnlPct < 0 && "text-[#F6465D]",
              pnlPct === 0 && "text-[#848E9C]"
            )}
          >
            {pnlPct > 0 ? "+" : pnlPct < 0 ? "" : ""}
            {pnlPct.toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Details Row */}
      <div className="mt-3 grid grid-cols-4 gap-4">
        <DetailCell
          icon={<BarChart3 className="h-3 w-3" />}
          label="Contracts"
          value={position.contracts.toString()}
        />
        <DetailCell
          icon={<Target className="h-3 w-3" />}
          label="Entry"
          value={`$${position.entry_price.toFixed(2)}`}
        />
        <DetailCell
          label="Current"
          value={`$${position.current_price.toFixed(2)}`}
          highlight={isPositive ? "green" : isNegative ? "red" : undefined}
        />
        <DetailCell
          icon={<Clock className="h-3 w-3" />}
          label="Prediction"
          value={`${(position.predicted_probability * 100).toFixed(0)}%`}
          subvalue={`[${(position.confidence_lower * 100).toFixed(0)}-${(position.confidence_upper * 100).toFixed(0)}]`}
        />
      </div>

      {/* Time Details Row */}
      <div className="mt-2 grid grid-cols-2 gap-4 pt-2 border-t border-[#2B3139]/50">
        <DetailCell
          icon={<Calendar className="h-3 w-3" />}
          label="Opened"
          value={entryFormatted.date}
          subvalue={entryFormatted.relative}
        />
        <DetailCell
          icon={<Timer className="h-3 w-3" />}
          label="Resolves"
          value={closeFormatted.date !== "N/A" ? closeFormatted.date : "Unknown"}
          subvalue={closeFormatted.relative}
          highlight={closeFormatted.relative.startsWith("in ") && closeFormatted.relative.includes("h") ? "green" : undefined}
        />
      </div>

      {/* Progress Bar showing position value relative to cost */}
      <div className="mt-3">
        <div className="flex items-center justify-between text-[10px] text-[#5E6673] mb-1">
          <span>Cost: ${cost.toFixed(2)}</span>
          <span>Value: ${value.toFixed(2)}</span>
        </div>
        <div className="h-1.5 bg-[#2B3139] rounded-full overflow-hidden relative">
          <div
            className={cn(
              "h-full rounded-full transition-all",
              isPositive && "bg-[#0ECB81]",
              isNegative && "bg-[#F6465D]",
              isNeutral && "bg-[#848E9C]"
            )}
            style={{
              width: `${Math.min((value / cost) * 100, 200)}%`,
            }}
          />
          {/* Cost marker */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-[#F0B90B]"
            style={{ left: "100%" }}
          />
        </div>
      </div>
    </div>
  );
}

function DetailCell({
  icon,
  label,
  value,
  subvalue,
  highlight,
}: {
  icon?: React.ReactNode;
  label: string;
  value: string;
  subvalue?: string;
  highlight?: "green" | "red";
}) {
  return (
    <div>
      <div className="flex items-center gap-1 text-[#5E6673] mb-0.5">
        {icon}
        <span className="text-[10px] uppercase">{label}</span>
      </div>
      <p
        className={cn(
          "text-xs font-mono font-medium",
          highlight === "green" && "text-[#0ECB81]",
          highlight === "red" && "text-[#F6465D]",
          !highlight && "text-[#EAECEF]"
        )}
      >
        {value}
        {subvalue && (
          <span className="text-[#5E6673] ml-1">{subvalue}</span>
        )}
      </p>
    </div>
  );
}

function SummaryCell({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color?: "green" | "red";
}) {
  return (
    <div className="py-3 px-4 text-center">
      <p className="text-[#5E6673] text-[10px] uppercase">{label}</p>
      <p
        className={cn(
          "text-sm font-mono font-semibold",
          color === "green" && "text-[#0ECB81]",
          color === "red" && "text-[#F6465D]",
          !color && "text-[#EAECEF]"
        )}
      >
        {value}
      </p>
    </div>
  );
}
