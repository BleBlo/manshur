"use client";

import { useMemo, useState } from "react";
import { TrendingUp, TrendingDown, BarChart2, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface EquityPoint {
  timestamp: string;
  value: number;
  pnl: number;
}

interface EquityCurveChartProps {
  data: EquityPoint[];
  initialCapital?: number;
}

type TimeRange = "1H" | "24H" | "7D" | "30D" | "ALL";

export function EquityCurveChart({ data, initialCapital = 10000 }: EquityCurveChartProps) {
  const [timeRange, setTimeRange] = useState<TimeRange>("ALL");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Filter data based on time range
  const filteredData = useMemo(() => {
    if (!data || data.length === 0) return [];

    const now = new Date();
    const cutoff = new Date();

    switch (timeRange) {
      case "1H":
        cutoff.setHours(now.getHours() - 1);
        break;
      case "24H":
        cutoff.setHours(now.getHours() - 24);
        break;
      case "7D":
        cutoff.setDate(now.getDate() - 7);
        break;
      case "30D":
        cutoff.setDate(now.getDate() - 30);
        break;
      case "ALL":
      default:
        return data;
    }

    return data.filter(d => new Date(d.timestamp) >= cutoff);
  }, [data, timeRange]);

  const { currentValue, pnlPct, pnlValue, isPositive, minVal, maxVal, normalizedValues, baselinePos } = useMemo(() => {
    const displayData = filteredData.length > 0 ? filteredData : data;
    const currentVal = displayData.length > 0 ? displayData[displayData.length - 1].value : initialCapital;
    const startVal = displayData.length > 0 ? displayData[0].value : initialCapital;
    const pnlVal = currentVal - startVal;
    const pnlPctVal = startVal > 0 ? (pnlVal / startVal) * 100 : 0;
    const positive = pnlVal >= 0;

    if (!displayData || displayData.length === 0) {
      return {
        currentValue: initialCapital,
        pnlPct: 0,
        pnlValue: 0,
        isPositive: true,
        minVal: initialCapital * 0.95,
        maxVal: initialCapital * 1.05,
        normalizedValues: [],
        baselinePos: 50,
      };
    }

    const values = displayData.map(d => d.value);
    const min = Math.min(...values) * 0.995;
    const max = Math.max(...values) * 1.005;
    const range = max - min || 1;
    const normalized = values.map(v => ((v - min) / range) * 100);
    const baseline = ((startVal - min) / range) * 100;

    return {
      currentValue: currentVal,
      pnlPct: pnlPctVal,
      pnlValue: pnlVal,
      isPositive: positive,
      minVal: min,
      maxVal: max,
      normalizedValues: normalized,
      baselinePos: baseline,
    };
  }, [filteredData, data, initialCapital]);

  const hoveredData = hoveredIndex !== null && filteredData[hoveredIndex]
    ? filteredData[hoveredIndex]
    : null;

  if (!data || data.length === 0) {
    return (
      <div className="bg-[#0B0E11] border border-[#2B3139] rounded-lg overflow-hidden">
        <div className="p-4 border-b border-[#2B3139]">
          <div className="flex items-center gap-2">
            <BarChart2 className="h-4 w-4 text-[#848E9C]" />
            <span className="text-[#848E9C] text-xs font-medium uppercase tracking-wider">
              Performance
            </span>
          </div>
        </div>
        <div className="h-[200px] flex items-center justify-center text-[#5E6673]">
          <div className="text-center py-6">
            <div className="h-12 w-12 rounded-lg bg-[#1E2329] mx-auto mb-3 flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-[#5E6673]" />
            </div>
            <p className="text-[#EAECEF] text-sm font-medium">Awaiting Trade Data</p>
            <p className="text-[10px] text-[#5E6673] mt-1 max-w-[180px] mx-auto">
              Performance chart will populate after first trade execution
            </p>
            <div className="flex items-center justify-center gap-1 mt-3 text-[10px] text-[#5E6673]">
              <span className="px-2 py-0.5 rounded bg-[#1E2329]">
                Initial: ${initialCapital.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0B0E11] border border-[#2B3139] rounded-lg overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#2B3139]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <BarChart2 className="h-4 w-4 text-[#848E9C]" />
            <span className="text-[#848E9C] text-xs font-medium uppercase tracking-wider">
              Performance
            </span>
          </div>

          {/* Time Range Selector */}
          <div className="flex gap-1 bg-[#1E2329] rounded p-0.5">
            {(["1H", "24H", "7D", "30D", "ALL"] as TimeRange[]).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={cn(
                  "px-2 py-1 text-[10px] font-medium rounded transition-colors",
                  timeRange === range
                    ? "bg-[#2B3139] text-[#EAECEF]"
                    : "text-[#5E6673] hover:text-[#848E9C]"
                )}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Value Display */}
        <div className="flex items-baseline justify-between">
          <div>
            <span className="text-[#EAECEF] text-2xl font-bold font-mono">
              ${(hoveredData?.value ?? currentValue).toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
            <div className="flex items-center gap-2 mt-1">
              <span className={cn(
                "flex items-center gap-1 text-sm font-mono font-medium",
                isPositive ? "text-[#0ECB81]" : "text-[#F6465D]"
              )}>
                {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {isPositive ? "+" : ""}{pnlPct.toFixed(2)}%
              </span>
              <span className={cn(
                "text-xs font-mono",
                isPositive ? "text-[#0ECB81]" : "text-[#F6465D]"
              )}>
                ({isPositive ? "+" : ""}${Math.abs(pnlValue).toFixed(2)})
              </span>
            </div>
          </div>

          {hoveredData && (
            <div className="text-right">
              <p className="text-[#5E6673] text-xs">
                {new Date(hoveredData.timestamp).toLocaleString()}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Chart Area */}
      <div className="relative h-[180px] px-4 py-2">
        {/* Grid Lines */}
        <div className="absolute inset-x-4 inset-y-2 flex flex-col justify-between pointer-events-none">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="w-full border-t border-[#2B3139]/50" />
          ))}
        </div>

        {/* Baseline reference */}
        <div
          className="absolute left-4 right-4 border-t border-dashed border-[#F0B90B]/30"
          style={{ bottom: `${baselinePos}%` }}
        />

        {/* Area Chart */}
        <svg
          className="absolute inset-x-4 inset-y-2 w-[calc(100%-2rem)] h-[calc(100%-1rem)]"
          preserveAspectRatio="none"
          viewBox={`0 0 ${normalizedValues.length - 1} 100`}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {/* Gradient Definition */}
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={isPositive ? "#0ECB81" : "#F6465D"}
                stopOpacity="0.3"
              />
              <stop
                offset="100%"
                stopColor={isPositive ? "#0ECB81" : "#F6465D"}
                stopOpacity="0.02"
              />
            </linearGradient>
          </defs>

          {/* Area Fill */}
          {normalizedValues.length > 1 && (
            <path
              d={`
                M 0 ${100 - normalizedValues[0]}
                ${normalizedValues.map((v, i) => `L ${i} ${100 - v}`).join(" ")}
                L ${normalizedValues.length - 1} 100
                L 0 100
                Z
              `}
              fill="url(#areaGradient)"
            />
          )}

          {/* Line */}
          {normalizedValues.length > 1 && (
            <path
              d={`M 0 ${100 - normalizedValues[0]} ${normalizedValues.map((v, i) => `L ${i} ${100 - v}`).join(" ")}`}
              fill="none"
              stroke={isPositive ? "#0ECB81" : "#F6465D"}
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          )}

          {/* Hover Areas */}
          {normalizedValues.map((_, i) => (
            <rect
              key={i}
              x={i - 0.5}
              y={0}
              width={1}
              height={100}
              fill="transparent"
              onMouseEnter={() => setHoveredIndex(i)}
              className="cursor-crosshair"
            />
          ))}

          {/* Hover Point */}
          {hoveredIndex !== null && normalizedValues[hoveredIndex] !== undefined && (
            <>
              <line
                x1={hoveredIndex}
                y1={0}
                x2={hoveredIndex}
                y2={100}
                stroke="#5E6673"
                strokeWidth="1"
                strokeDasharray="2,2"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx={hoveredIndex}
                cy={100 - normalizedValues[hoveredIndex]}
                r="4"
                fill={isPositive ? "#0ECB81" : "#F6465D"}
                stroke="#0B0E11"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </>
          )}
        </svg>

        {/* Y-axis Labels */}
        <div className="absolute right-6 top-2 text-[10px] text-[#5E6673] font-mono">
          ${(maxVal / 1000).toFixed(2)}k
        </div>
        <div className="absolute right-6 bottom-2 text-[10px] text-[#5E6673] font-mono">
          ${(minVal / 1000).toFixed(2)}k
        </div>
      </div>

      {/* Footer Stats */}
      <div className="grid grid-cols-4 divide-x divide-[#2B3139] border-t border-[#2B3139]">
        <div className="py-2 px-2 text-center">
          <p className="text-[#5E6673] text-[10px] uppercase">Session High</p>
          <p className="text-[#0ECB81] text-xs font-mono font-medium">
            ${maxVal.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </p>
        </div>
        <div className="py-2 px-2 text-center">
          <p className="text-[#5E6673] text-[10px] uppercase">Session Low</p>
          <p className="text-[#F6465D] text-xs font-mono font-medium">
            ${minVal.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </p>
        </div>
        <div className="py-2 px-2 text-center">
          <p className="text-[#5E6673] text-[10px] uppercase">Volatility</p>
          <p className="text-[#EAECEF] text-xs font-mono font-medium">
            {minVal > 0 ? (((maxVal - minVal) / minVal) * 100).toFixed(2) : 0}%
          </p>
        </div>
        <div className="py-2 px-2 text-center">
          <p className="text-[#5E6673] text-[10px] uppercase">Samples</p>
          <p className="text-[#EAECEF] text-xs font-mono font-medium">
            {filteredData.length}
          </p>
        </div>
      </div>
    </div>
  );
}
