"use client";

import { useState } from "react";
import {
  Brain,
  TrendingUp,
  TrendingDown,
  Minus,
  Eye,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { parseMarketTicker, type Prediction } from "@/lib/kalshi-engine/types";

interface PredictionsListProps {
  predictions: Prediction[];
}

type FilterType = "ALL" | "BUY" | "HOLD" | "ABSTAIN";

export function PredictionsList({ predictions }: PredictionsListProps) {
  const [filter, setFilter] = useState<FilterType>("ALL");

  // Filter out past-dated markets
  const now = new Date();
  const filteredPredictions = predictions.filter((p: Prediction) => {
    if (
      p.market_title &&
      (p.market_title.includes("end of 2024") ||
        p.market_title.includes("by 2024") ||
        (p.market_title.includes("2024") && now.getFullYear() > 2024))
    ) {
      return false;
    }

    // Apply action filter
    if (filter === "BUY") return p.action === "BUY_YES" || p.action === "BUY_NO";
    if (filter === "HOLD") return p.action === "HOLD";
    if (filter === "ABSTAIN") return p.action === "ABSTAIN";
    return true;
  });

  const recentPredictions = filteredPredictions.slice(0, 10);

  // Stats
  const buyCount = predictions.filter(
    (p) => p.action === "BUY_YES" || p.action === "BUY_NO"
  ).length;
  const holdCount = predictions.filter((p) => p.action === "HOLD").length;
  const abstainCount = predictions.filter((p) => p.action === "ABSTAIN").length;

  // Average confidence and edge for tradeable predictions
  const tradeable = predictions.filter(
    (p) => p.action === "BUY_YES" || p.action === "BUY_NO"
  );
  const avgEdge =
    tradeable.length > 0
      ? tradeable.reduce((sum, p) => sum + Math.abs(p.edge), 0) / tradeable.length
      : 0;

  return (
    <div className="bg-[#0B0E11] border border-[#2B3139] rounded-lg overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="p-3 border-b border-[#2B3139]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Brain className="h-4 w-4 text-[#848E9C]" />
            <span className="text-[#848E9C] text-xs font-medium uppercase tracking-wider">
              AI Predictions
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-3 w-3 text-[#F0B90B]" />
            <span className="text-[#EAECEF] text-xs font-mono">
              {avgEdge > 0 ? `${(avgEdge * 100).toFixed(1)}% avg edge` : "—"}
            </span>
          </div>
        </div>

        {/* Filter Tabs - Order Book Style */}
        <div className="flex gap-1 bg-[#1E2329] rounded p-0.5">
          <FilterTab
            active={filter === "ALL"}
            onClick={() => setFilter("ALL")}
            label="All"
            count={predictions.length}
          />
          <FilterTab
            active={filter === "BUY"}
            onClick={() => setFilter("BUY")}
            label="Trade"
            count={buyCount}
            color="green"
          />
          <FilterTab
            active={filter === "HOLD"}
            onClick={() => setFilter("HOLD")}
            label="Hold"
            count={holdCount}
            color="yellow"
          />
          <FilterTab
            active={filter === "ABSTAIN"}
            onClick={() => setFilter("ABSTAIN")}
            label="Skip"
            count={abstainCount}
            color="gray"
          />
        </div>
      </div>

      {/* Predictions List - Order Book Style */}
      <div className="flex-1 overflow-y-auto">
        {recentPredictions.length === 0 ? (
          <div className="h-full flex items-center justify-center text-[#5E6673]">
            <div className="text-center py-8">
              <Brain className="h-10 w-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm">No predictions yet</p>
              <p className="text-xs mt-1 opacity-60">
                Analysis will appear here
              </p>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-[#2B3139]/50">
            {recentPredictions.map((prediction) => (
              <PredictionRow
                key={prediction.prediction_id}
                prediction={prediction}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer Summary */}
      <div className="border-t border-[#2B3139] p-3">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded-full bg-[#0ECB81]" />
              <span className="text-[#5E6673]">Buy</span>
              <span className="text-[#EAECEF] font-mono">{buyCount}</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded-full bg-[#F0B90B]" />
              <span className="text-[#5E6673]">Hold</span>
              <span className="text-[#EAECEF] font-mono">{holdCount}</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded-full bg-[#5E6673]" />
              <span className="text-[#5E6673]">Skip</span>
              <span className="text-[#EAECEF] font-mono">{abstainCount}</span>
            </div>
          </div>
          <span className="text-[#5E6673]">
            {predictions.length} analyzed
          </span>
        </div>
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
  color?: "green" | "red" | "yellow" | "gray";
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex-1 px-2 py-1.5 text-[10px] font-medium rounded transition-colors flex items-center justify-center gap-1",
        active
          ? "bg-[#2B3139] text-[#EAECEF]"
          : "text-[#5E6673] hover:text-[#848E9C]"
      )}
    >
      {label}
      <span
        className={cn(
          "text-[9px] px-1 rounded",
          active && color === "green" && "bg-[#0ECB81]/20 text-[#0ECB81]",
          active && color === "red" && "bg-[#F6465D]/20 text-[#F6465D]",
          active && color === "yellow" && "bg-[#F0B90B]/20 text-[#F0B90B]",
          active && color === "gray" && "bg-[#5E6673]/20 text-[#5E6673]",
          active && !color && "bg-[#848E9C]/20 text-[#848E9C]",
          !active && "opacity-60"
        )}
      >
        {count}
      </span>
    </button>
  );
}

function PredictionRow({ prediction }: { prediction: Prediction }) {
  const isBuy = prediction.action === "BUY_YES" || prediction.action === "BUY_NO";
  const isHold = prediction.action === "HOLD";
  const isYes = prediction.action === "BUY_YES";
  const parsed = parseMarketTicker(prediction.market_id, prediction.market_title);

  const edge = prediction.edge * 100;
  const isBullish = edge > 2;
  const isBearish = edge < -2;

  // Edge bar width (max 50% width on each side)
  const edgeWidth = Math.min(Math.abs(edge) * 5, 50);

  return (
    <div className="group px-3 py-2.5 hover:bg-[#1E2329] transition-colors">
      {/* Main Row */}
      <div className="flex items-center gap-3">
        {/* Status Icon */}
        <div
          className={cn(
            "h-6 w-6 rounded flex items-center justify-center shrink-0",
            isBuy && isYes && "bg-[#0ECB81]/10",
            isBuy && !isYes && "bg-[#F6465D]/10",
            isHold && "bg-[#F0B90B]/10",
            !isBuy && !isHold && "bg-[#5E6673]/10"
          )}
        >
          {isBuy && isYes && <TrendingUp className="h-3 w-3 text-[#0ECB81]" />}
          {isBuy && !isYes && <TrendingDown className="h-3 w-3 text-[#F6465D]" />}
          {isHold && <Eye className="h-3 w-3 text-[#F0B90B]" />}
          {!isBuy && !isHold && <Minus className="h-3 w-3 text-[#5E6673]" />}
        </div>

        {/* Market Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[#EAECEF] truncate">
              {parsed.shortName}
            </span>
            <span
              className={cn(
                "text-[9px] px-1.5 py-0.5 rounded font-bold",
                isBuy && isYes && "bg-[#0ECB81]/10 text-[#0ECB81]",
                isBuy && !isYes && "bg-[#F6465D]/10 text-[#F6465D]",
                isHold && "bg-[#F0B90B]/10 text-[#F0B90B]",
                !isBuy && !isHold && "bg-[#5E6673]/10 text-[#5E6673]"
              )}
            >
              {prediction.action.replace("_", " ")}
            </span>
          </div>

          {/* Probability Comparison */}
          <div className="flex items-center gap-2 text-[10px] mt-1">
            <span className="text-[#EAECEF] font-mono font-medium">
              {(prediction.predicted_probability * 100).toFixed(0)}%
            </span>
            <ArrowRight className="h-2.5 w-2.5 text-[#5E6673]" />
            <span className="text-[#5E6673] font-mono">
              {(prediction.market_price * 100).toFixed(0)}%
            </span>
          </div>
        </div>

        {/* Edge Display */}
        <div className="text-right shrink-0">
          <span
            className={cn(
              "text-sm font-mono font-bold",
              isBullish && "text-[#0ECB81]",
              isBearish && "text-[#F6465D]",
              !isBullish && !isBearish && "text-[#848E9C]"
            )}
          >
            {edge >= 0 ? "+" : ""}
            {edge.toFixed(1)}%
          </span>
          <p className="text-[9px] text-[#5E6673]">
            {(prediction.confidence * 100).toFixed(0)}% conf
          </p>
        </div>
      </div>

      {/* Edge Bar Visualization */}
      <div className="mt-2 h-1 bg-[#2B3139] rounded-full overflow-hidden relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#5E6673]/30" />
        <div
          className={cn(
            "absolute h-full rounded-full transition-all",
            isBullish && "bg-[#0ECB81]",
            isBearish && "bg-[#F6465D]",
            !isBullish && !isBearish && "bg-[#5E6673]"
          )}
          style={{
            width: `${edgeWidth}%`,
            left: edge >= 0 ? "50%" : `${50 - edgeWidth}%`,
          }}
        />
      </div>

      {/* Confidence Interval - Shown on hover */}
      <div className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="flex items-center justify-between text-[9px] text-[#5E6673]">
          <span>
            CI: [{(prediction.confidence_lower * 100).toFixed(0)}% -{" "}
            {(prediction.confidence_upper * 100).toFixed(0)}%]
          </span>
          <span className="truncate max-w-[150px]" title={prediction.reasoning}>
            {prediction.reasoning?.slice(0, 40)}
            {prediction.reasoning?.length > 40 ? "..." : ""}
          </span>
        </div>
      </div>
    </div>
  );
}
