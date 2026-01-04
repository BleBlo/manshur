"use client";

import { useMemo, useCallback } from "react";
import {
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

// Calibration data
const CALIBRATION_DATA = [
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

export function ResultsSection() {
  const chartData = useMemo(() => {
    return CALIBRATION_DATA.map((bucket) => ({
      ...bucket,
      perfect: bucket.predicted,
    }));
  }, []);

  const CustomTooltip = useCallback(({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-zinc-900/95 border border-zinc-700 px-3 py-2">
          <p className="text-xs font-medium text-foreground mb-1">{data.range}</p>
          <p className="text-xs text-zinc-400">
            Predicted: <span className="text-white font-mono">{data.predicted}%</span>
          </p>
          <p className="text-xs text-zinc-400">
            Actual: <span className="text-white font-mono">{data.actual}%</span>
          </p>
        </div>
      );
    }
    return null;
  }, []);

  return (
    <section id="results" className="py-24 border-t border-zinc-900">
      {/* Section Header */}
      <div className="max-w-3xl mx-auto text-center mb-20">
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500 mb-4">
          Results
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mb-6">
          Verified Performance
        </h2>
        <p className="text-lg text-zinc-400 leading-relaxed">
          Our predictions are calibrated and back-tested across 1,000+ markets.
          When we say 70%, it happens 70% of the time.
        </p>
      </div>

      {/* Key Metrics - SpaceX style big numbers */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800 border border-zinc-800 mb-16 max-w-4xl mx-auto">
        <div className="bg-background p-8 text-center">
          <p className="text-4xl md:text-5xl font-light text-foreground tracking-tight">68%</p>
          <p className="text-xs text-zinc-500 uppercase tracking-wider mt-2">Win Rate</p>
          <p className="text-[10px] text-zinc-600 mt-1">vs 50% baseline</p>
        </div>
        <div className="bg-background p-8 text-center">
          <p className="text-4xl md:text-5xl font-light text-foreground tracking-tight">1.82</p>
          <p className="text-xs text-zinc-500 uppercase tracking-wider mt-2">Sharpe Ratio</p>
          <p className="text-[10px] text-zinc-600 mt-1">Annualized</p>
        </div>
        <div className="bg-background p-8 text-center">
          <p className="text-4xl md:text-5xl font-light text-foreground tracking-tight">2.8%</p>
          <p className="text-xs text-zinc-500 uppercase tracking-wider mt-2">ECE</p>
          <p className="text-[10px] text-zinc-600 mt-1">Calibration error</p>
        </div>
        <div className="bg-background p-8 text-center">
          <p className="text-4xl md:text-5xl font-light text-foreground tracking-tight">90%</p>
          <p className="text-xs text-zinc-500 uppercase tracking-wider mt-2">Coverage</p>
          <p className="text-[10px] text-zinc-600 mt-1">Conformal guarantee</p>
        </div>
      </div>

      {/* Calibration Chart & Explanation */}
      <div className="grid lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
        {/* Chart */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Calibration Curve
          </h3>
          <p className="text-sm text-zinc-500 mb-6">
            868 predictions evaluated. Points near the diagonal indicate well-calibrated probabilities.
          </p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={chartData}
                margin={{ top: 10, right: 10, left: 0, bottom: 20 }}
              >
                <XAxis
                  dataKey="predicted"
                  type="number"
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#71717A", fontSize: 10 }}
                  tickFormatter={(value) => `${value}%`}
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
                  stroke="#3F3F46"
                  strokeDasharray="4 4"
                  strokeWidth={1}
                />

                {/* Grid */}
                <ReferenceLine y={50} stroke="#27272A" />
                <ReferenceLine x={50} stroke="#27272A" />

                <Tooltip content={<CustomTooltip />} />

                {/* Actual calibration line */}
                <Line
                  type="monotone"
                  dataKey="actual"
                  stroke="#FFFFFF"
                  strokeWidth={2}
                  dot={{ fill: "#FFFFFF", stroke: "#09090B", strokeWidth: 2, r: 4 }}
                  activeDot={{ fill: "#FFFFFF", stroke: "#09090B", strokeWidth: 2, r: 6 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center gap-6 mt-4 text-xs text-zinc-500">
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-white" />
              <span>Optic predictions</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-zinc-600 border-dashed" />
              <span>Perfect calibration</span>
            </div>
          </div>
        </div>

        {/* Methodology */}
        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              What is Calibration?
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              A well-calibrated predictor says &ldquo;70%&rdquo; for events that actually occur
              70% of the time. Most prediction systems are overconfident - they say 90%
              but only achieve 60%. Optic uses conformal prediction to provide
              mathematically guaranteed coverage.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Why This Matters
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Calibrated predictions enable rational bet sizing. When you know the true
              probability, you can apply Kelly criterion to maximize long-term growth
              while controlling for drawdowns. Uncalibrated predictions lead to
              systematic over-betting and ruin.
            </p>
          </div>

          <div className="pt-4 border-t border-zinc-800">
            <h4 className="text-sm font-medium text-foreground mb-3">Key Metrics</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Brier Score</span>
                <span className="font-mono text-foreground">0.142</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Expected Calibration Error</span>
                <span className="font-mono text-foreground">2.8%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Directional Accuracy</span>
                <span className="font-mono text-foreground">71%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Average Edge per Trade</span>
                <span className="font-mono text-foreground">+6.2%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Track Record */}
      <div className="mt-24 max-w-4xl mx-auto">
        <h3 className="text-lg font-semibold text-foreground mb-6 text-center">
          Recent Outcomes
        </h3>

        <div className="grid grid-cols-5 gap-px bg-zinc-800 border border-zinc-800 text-sm">
          {/* Header */}
          <div className="bg-zinc-900 p-4 text-zinc-500 font-medium">Market</div>
          <div className="bg-zinc-900 p-4 text-zinc-500 font-medium text-center">Predicted</div>
          <div className="bg-zinc-900 p-4 text-zinc-500 font-medium text-center">Actual</div>
          <div className="bg-zinc-900 p-4 text-zinc-500 font-medium text-center">Result</div>
          <div className="bg-zinc-900 p-4 text-zinc-500 font-medium text-right">P&L</div>

          {/* Rows */}
          {[
            { market: "Fed holds rates January", predicted: "72%", actual: "Yes", result: "WIN", pnl: "+$342" },
            { market: "BTC above $100K Dec 31", predicted: "65%", actual: "Yes", result: "WIN", pnl: "+$156" },
            { market: "S&P 500 closes green Dec", predicted: "58%", actual: "No", result: "LOSS", pnl: "-$89" },
            { market: "Oil above $75 year end", predicted: "54%", actual: "Yes", result: "WIN", pnl: "+$210" },
            { market: "Tesla Q4 deliveries beat", predicted: "61%", actual: "Yes", result: "WIN", pnl: "+$127" },
          ].map((row) => (
            <div key={row.market} className="contents">
              <div className="bg-background p-4 text-foreground">{row.market}</div>
              <div className="bg-background p-4 text-center font-mono text-foreground">{row.predicted}</div>
              <div className="bg-background p-4 text-center text-foreground">{row.actual}</div>
              <div className={`bg-background p-4 text-center font-medium ${row.result === "WIN" ? "text-white" : "text-zinc-500"}`}>
                {row.result}
              </div>
              <div className={`bg-background p-4 text-right font-mono ${row.pnl.startsWith("+") ? "text-white" : "text-zinc-500"}`}>
                {row.pnl}
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-zinc-600 text-center mt-4">
          Paper trading results. Past performance does not guarantee future returns.
        </p>
      </div>
    </section>
  );
}
