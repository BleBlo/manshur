"use client";

import { useState, useMemo, useCallback } from "react";
import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  ReferenceLine,
} from "recharts";
import {
  generatePriceHistory,
  getChartColor,
  getMarketChartConfig,
  formatPriceChange,
  TimeRange,
} from "@/lib/priceHistory";
import { cn } from "@/lib/utils";

interface PriceChartProps {
  marketSlug: string;
  category: string;
  currentPrice: number;
  className?: string;
  showControls?: boolean;
  height?: number;
  compact?: boolean;
}

export function PriceChart({
  marketSlug,
  category,
  currentPrice,
  className,
  showControls = true,
  height = 256,
  compact = false,
}: PriceChartProps) {
  const [selectedRange, setSelectedRange] = useState<TimeRange>("1M");
  const [hoveredData, setHoveredData] = useState<{ price: number; timestamp: string } | null>(null);

  const chartConfig = useMemo(
    () => getMarketChartConfig(marketSlug, category),
    [marketSlug, category]
  );

  const priceHistory = useMemo(
    () =>
      generatePriceHistory(
        {
          currentPrice,
          volatility: chartConfig.volatility,
          trend: chartConfig.trend,
          marketSlug,
        },
        selectedRange
      ),
    [currentPrice, chartConfig, marketSlug, selectedRange]
  );

  const colors = useMemo(() => getChartColor(priceHistory), [priceHistory]);
  const priceChange = useMemo(() => formatPriceChange(priceHistory), [priceHistory]);

  // Format data for Recharts
  const chartData = useMemo(() => {
    return priceHistory.map((point, index) => ({
      ...point,
      index,
      formattedTime: new Date(point.timestamp).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        hour: selectedRange === "1D" ? "numeric" : undefined,
      }),
    }));
  }, [priceHistory, selectedRange]);

  const displayPrice = hoveredData?.price ?? currentPrice;
  const gradientId = `gradient-${marketSlug.replace(/[^a-zA-Z0-9]/g, "")}`;

  // Custom tooltip
  const CustomTooltip = useCallback(({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-card/95 backdrop-blur-sm border border-border/50 rounded-lg px-3 py-2 shadow-lg">
          <p className="text-xs text-muted-foreground">{data.formattedTime}</p>
          <p className="font-mono text-sm font-semibold" style={{ color: colors.stroke }}>
            {data.price}¢
          </p>
        </div>
      );
    }
    return null;
  }, [colors.stroke]);

  return (
    <div className={cn("relative rounded-lg bg-secondary/30 overflow-hidden", className)}>
      {/* Current price indicator */}
      <div className="absolute top-4 right-4 z-10 bg-card/90 backdrop-blur-sm rounded-md px-3 py-1.5 shadow-sm border border-border/30">
        <span className="text-xs text-muted-foreground">Current</span>
        <p
          className="font-mono text-lg font-bold tabular-nums"
          style={{ color: colors.stroke }}
        >
          {displayPrice}¢
        </p>
        <p
          className={cn(
            "text-xs font-mono",
            priceChange.isPositive ? "text-emerald-400" : "text-rose-400"
          )}
        >
          {priceChange.percent}
        </p>
      </div>

      {/* Chart */}
      <div style={{ height: height }} className="w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 20, right: 10, left: compact ? 0 : 40, bottom: 20 }}
            onMouseMove={(e: any) => {
              if (e.activePayload?.[0]) {
                setHoveredData({
                  price: e.activePayload[0].payload.price,
                  timestamp: e.activePayload[0].payload.timestamp,
                });
              }
            }}
            onMouseLeave={() => setHoveredData(null)}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={colors.stroke} stopOpacity={0.3} />
                <stop offset="100%" stopColor={colors.stroke} stopOpacity={0} />
              </linearGradient>
            </defs>

            {/* Grid lines */}
            <ReferenceLine y={25} stroke="#262626" strokeDasharray="3 3" />
            <ReferenceLine y={50} stroke="#262626" strokeDasharray="3 3" />
            <ReferenceLine y={75} stroke="#262626" strokeDasharray="3 3" />

            {!compact && (
              <YAxis
                domain={[0, 100]}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#71717A", fontSize: 11 }}
                tickFormatter={(value) => `${value}%`}
                width={35}
              />
            )}

            <XAxis
              dataKey="formattedTime"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#71717A", fontSize: 10 }}
              interval="preserveStartEnd"
              minTickGap={50}
            />

            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#71717A", strokeDasharray: "3 3" }} />

            <Area
              type="monotone"
              dataKey="price"
              stroke={colors.stroke}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              animationDuration={750}
              animationEasing="ease-out"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Time range controls */}
      {showControls && (
        <div className="absolute bottom-4 left-4 flex gap-1 z-10">
          {(["1D", "1W", "1M", "ALL"] as TimeRange[]).map((range) => (
            <button
              key={range}
              onClick={() => setSelectedRange(range)}
              className={cn(
                "px-3 py-1.5 text-xs rounded-md transition-all duration-200",
                selectedRange === range
                  ? "bg-white text-black font-semibold shadow-sm"
                  : "bg-white/10 text-muted-foreground hover:bg-white/20 hover:text-white"
              )}
            >
              {range}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Production-quality sparkline chart for market cards
export function MiniPriceChart({
  marketSlug,
  category,
  currentPrice,
  className,
}: {
  marketSlug: string;
  category: string;
  currentPrice: number;
  className?: string;
}) {
  const chartConfig = useMemo(
    () => getMarketChartConfig(marketSlug, category),
    [marketSlug, category]
  );

  const priceHistory = useMemo(
    () =>
      generatePriceHistory(
        {
          currentPrice,
          volatility: chartConfig.volatility,
          trend: chartConfig.trend,
          marketSlug,
        },
        "1W"
      ),
    [currentPrice, chartConfig, marketSlug]
  );

  const colors = useMemo(() => getChartColor(priceHistory), [priceHistory]);

  // Format data for Recharts
  const chartData = useMemo(() => {
    return priceHistory.map((point, index) => ({
      price: point.price,
      index,
    }));
  }, [priceHistory]);

  // Calculate min/max for better scaling
  const { minPrice, maxPrice } = useMemo(() => {
    const prices = priceHistory.map(p => p.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const range = max - min;
    const padding = range * 0.15 || 5;
    return {
      minPrice: Math.max(0, min - padding),
      maxPrice: Math.min(100, max + padding),
    };
  }, [priceHistory]);

  const gradientId = `mini-gradient-${marketSlug.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <div className={cn("w-full h-full min-h-[40px]", className)}>
      <ResponsiveContainer width="100%" height="100%" minWidth={50} minHeight={30}>
        <AreaChart data={chartData} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={colors.stroke} stopOpacity={0.25} />
              <stop offset="100%" stopColor={colors.stroke} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <YAxis domain={[minPrice, maxPrice]} hide />
          <Area
            type="monotone"
            dataKey="price"
            stroke={colors.stroke}
            strokeWidth={1.5}
            fill={`url(#${gradientId})`}
            animationDuration={500}
            animationEasing="ease-out"
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
