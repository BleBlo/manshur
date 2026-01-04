"use client";

import { useMemo, useCallback } from "react";
import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Line,
  ComposedChart,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Target } from "lucide-react";

interface CalibrationBucket {
  predicted_prob: number;
  actual_rate: number;
  count: number;
}

interface CalibrationChartProps {
  data: CalibrationBucket[];
}

export function CalibrationChart({ data }: CalibrationChartProps) {
  // Format data for Recharts (convert to percentages)
  const chartData = useMemo(() => {
    return data.map((bucket) => ({
      predicted: bucket.predicted_prob * 100,
      actual: bucket.actual_rate * 100,
      count: bucket.count,
    }));
  }, [data]);

  // Calculate calibration score (mean squared error)
  const calibrationScore = useMemo(() => {
    if (data.length === 0) return 0;
    const mse =
      data.reduce((sum, bucket) => {
        const diff = bucket.actual_rate - bucket.predicted_prob;
        return sum + diff * diff * bucket.count;
      }, 0) / data.reduce((sum, bucket) => sum + bucket.count, 0);
    return Math.max(0, 1 - Math.sqrt(mse) * 2);
  }, [data]);

  // Custom tooltip
  const CustomTooltip = useCallback(({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const point = payload[0].payload;
      return (
        <div className="bg-card/95 backdrop-blur-sm border border-border/50 rounded-lg px-3 py-2 shadow-lg">
          <p className="text-xs text-muted-foreground">
            Predicted: <span className="text-purple-400 font-mono">{point.predicted.toFixed(0)}%</span>
          </p>
          <p className="text-xs text-muted-foreground">
            Actual: <span className="text-emerald-400 font-mono">{point.actual.toFixed(0)}%</span>
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {point.count} samples
          </p>
        </div>
      );
    }
    return null;
  }, []);

  if (data.length === 0) {
    return (
      <Card className="bg-card border-border/30">
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Target className="h-5 w-5 text-muted-foreground" />
            Model Calibration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48 flex items-center justify-center text-muted-foreground">
            No calibration data available
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card border-border/30">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Target className="h-5 w-5 text-muted-foreground" />
            Model Calibration
          </CardTitle>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Score</p>
            <p
              className={`text-xl font-bold font-mono tabular-nums ${
                calibrationScore >= 0.8
                  ? "text-emerald-400"
                  : calibrationScore >= 0.6
                    ? "text-amber-400"
                    : "text-rose-400"
              }`}
            >
              {(calibrationScore * 100).toFixed(0)}%
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={chartData}
              margin={{ top: 10, right: 10, left: 0, bottom: 25 }}
            >
              <XAxis
                dataKey="predicted"
                type="number"
                domain={[0, 100]}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#71717A", fontSize: 10 }}
                tickFormatter={(value) => `${value}%`}
                label={{
                  value: "Predicted Probability",
                  position: "bottom",
                  offset: 5,
                  fill: "#71717A",
                  fontSize: 10,
                }}
              />

              <YAxis
                dataKey="actual"
                type="number"
                domain={[0, 100]}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#71717A", fontSize: 10 }}
                tickFormatter={(value) => `${value}%`}
                width={35}
              />

              {/* Perfect calibration diagonal */}
              <ReferenceLine
                segment={[{ x: 0, y: 0 }, { x: 100, y: 100 }]}
                stroke="#A855F7"
                strokeDasharray="6 6"
                strokeOpacity={0.5}
                strokeWidth={2}
              />

              {/* Grid lines */}
              <ReferenceLine y={25} stroke="#262626" strokeDasharray="3 3" />
              <ReferenceLine y={50} stroke="#262626" strokeDasharray="3 3" />
              <ReferenceLine y={75} stroke="#262626" strokeDasharray="3 3" />

              <Tooltip content={<CustomTooltip />} />

              {/* Actual calibration line */}
              <Line
                type="monotone"
                dataKey="actual"
                stroke="#10B981"
                strokeWidth={2}
                dot={{
                  fill: "#10B981",
                  stroke: "#09090B",
                  strokeWidth: 2,
                  r: 4,
                }}
                activeDot={{
                  fill: "#10B981",
                  stroke: "#09090B",
                  strokeWidth: 2,
                  r: 6,
                }}
                animationDuration={750}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mt-3 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-purple-500/50" style={{ borderTop: "2px dashed" }} />
            <span className="text-muted-foreground">Perfect</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-emerald-500" />
            <span className="text-muted-foreground">Actual</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
