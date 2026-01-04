"use client";

import { useState, useMemo, useCallback } from "react";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Line,
  ComposedChart,
  Area,
} from "recharts";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Info } from "lucide-react";

interface CalibrationBucket {
  range: string;
  predicted: number;
  actual: number;
  count: number;
}

const CALIBRATION_DATA: CalibrationBucket[] = [
  { range: "0-10%", predicted: 5, actual: 6, count: 42 },
  { range: "10-20%", predicted: 15, actual: 13, count: 67 },
  { range: "20-30%", predicted: 25, actual: 27, count: 89 },
  { range: "30-40%", predicted: 35, actual: 33, count: 112 },
  { range: "40-50%", predicted: 45, actual: 47, count: 156 },
  { range: "50-60%", predicted: 55, actual: 52, count: 143 },
  { range: "60-70%", predicted: 65, actual: 67, count: 98 },
  { range: "70-80%", predicted: 75, actual: 72, count: 76 },
  { range: "80-90%", predicted: 85, actual: 88, count: 54 },
  { range: "90-100%", predicted: 95, actual: 93, count: 31 },
];

export function CalibrationChart() {
  const brierScore = 0.142;
  const ece = 2.8;
  const accuracy = 71;

  // Format data for Recharts
  const chartData = useMemo(() => {
    return CALIBRATION_DATA.map((bucket) => ({
      ...bucket,
      perfect: bucket.predicted, // For the diagonal line
    }));
  }, []);

  // Perfect calibration line data
  const perfectLine = useMemo(() => {
    return [
      { predicted: 0, perfect: 0 },
      { predicted: 100, perfect: 100 },
    ];
  }, []);

  // Custom tooltip
  const CustomTooltip = useCallback(({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-card/95 backdrop-blur-sm border border-border/50 rounded-lg px-3 py-2 shadow-lg">
          <p className="text-xs font-semibold text-foreground mb-1">{data.range}</p>
          <p className="text-xs text-muted-foreground">
            Predicted: <span className="text-purple-400 font-mono">{data.predicted}%</span>
          </p>
          <p className="text-xs text-muted-foreground">
            Actual: <span className="text-emerald-400 font-mono">{data.actual}%</span>
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {data.count} predictions
          </p>
        </div>
      );
    }
    return null;
  }, []);

  return (
    <div id="calibration">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-purple-500/10">
          <Target className="h-5 w-5 text-purple-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Calibration Analysis
          </h2>
          <p className="text-sm text-muted-foreground">
            How well our predicted probabilities match actual outcomes
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calibration Chart */}
        <Card className="lg:col-span-2 p-6 border-border/30 bg-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Calibration Curve</h3>
            <Badge variant="outline" className="border-purple-500/30 text-purple-400">
              868 predictions
            </Badge>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={chartData}
                margin={{ top: 20, right: 20, left: 10, bottom: 20 }}
              >
                <defs>
                  <linearGradient id="calibrationGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity={0.1} />
                    <stop offset="100%" stopColor="#A855F7" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <XAxis
                  dataKey="predicted"
                  type="number"
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#71717A", fontSize: 10 }}
                  tickFormatter={(value) => `${value}%`}
                  label={{
                    value: "Predicted Probability (%)",
                    position: "bottom",
                    offset: 0,
                    fill: "#71717A",
                    fontSize: 11,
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
                  label={{
                    value: "Actual Frequency (%)",
                    angle: -90,
                    position: "insideLeft",
                    offset: 10,
                    fill: "#71717A",
                    fontSize: 11,
                  }}
                  width={40}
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
                <ReferenceLine x={25} stroke="#262626" strokeDasharray="3 3" />
                <ReferenceLine x={50} stroke="#262626" strokeDasharray="3 3" />
                <ReferenceLine x={75} stroke="#262626" strokeDasharray="3 3" />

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
                    r: 5,
                  }}
                  activeDot={{
                    fill: "#10B981",
                    stroke: "#09090B",
                    strokeWidth: 2,
                    r: 7,
                  }}
                  animationDuration={750}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mt-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span>Model predictions</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-0.5 bg-purple-500/50" style={{ borderTop: "2px dashed" }} />
              <span>Perfect calibration</span>
            </div>
          </div>
        </Card>

        {/* Metrics */}
        <div className="space-y-4">
          <Card className="p-4 border-border/30 bg-card">
            <div className="flex items-center gap-2 mb-2">
              <Info className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Brier Score</span>
            </div>
            <p className="text-3xl font-bold font-mono tabular-nums text-emerald-400">
              {brierScore.toFixed(3)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Lower is better (0 = perfect)
            </p>
          </Card>

          <Card className="p-4 border-border/30 bg-card">
            <div className="flex items-center gap-2 mb-2">
              <Info className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Expected Calibration Error
              </span>
            </div>
            <p className="text-3xl font-bold font-mono tabular-nums text-emerald-400">
              {ece}%
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Average deviation from perfect
            </p>
          </Card>

          <Card className="p-4 border-border/30 bg-card">
            <div className="flex items-center gap-2 mb-2">
              <Info className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Accuracy</span>
            </div>
            <p className="text-3xl font-bold font-mono tabular-nums text-emerald-400">
              {accuracy}%
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Correct directional predictions
            </p>
          </Card>

          <div className="p-4 rounded-lg bg-purple-500/5 border border-purple-500/20">
            <p className="text-xs text-muted-foreground">
              <span className="text-purple-400 font-medium">
                What is calibration?
              </span>{" "}
              A well-calibrated model says &ldquo;60%&rdquo; for events that actually happen
              60% of the time. Points close to the diagonal line indicate good
              calibration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
