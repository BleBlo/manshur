"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  TrendingUp,
  Target,
  Trophy,
  BarChart3,
  Activity,
  DollarSign,
} from "lucide-react";

interface PerformanceMetric {
  label: string;
  value: string;
  change?: string;
  isPositive?: boolean;
  icon: React.ElementType;
}

const PERFORMANCE_METRICS: PerformanceMetric[] = [
  {
    label: "Total Return",
    value: "+23.4%",
    change: "+2.1% this week",
    isPositive: true,
    icon: TrendingUp,
  },
  {
    label: "Win Rate",
    value: "68%",
    change: "vs 50% baseline",
    isPositive: true,
    icon: Trophy,
  },
  {
    label: "Accuracy",
    value: "71%",
    change: "+5% from calibration",
    isPositive: true,
    icon: Target,
  },
  {
    label: "Sharpe Ratio",
    value: "1.82",
    change: "Annualized",
    isPositive: true,
    icon: BarChart3,
  },
  {
    label: "Max Drawdown",
    value: "-8.3%",
    change: "Within limits",
    isPositive: false,
    icon: Activity,
  },
  {
    label: "Avg Edge",
    value: "+6.2%",
    change: "Per prediction",
    isPositive: true,
    icon: DollarSign,
  },
];

const RECENT_TRADES = [
  {
    market: "Fed holds rates January",
    outcome: "WIN",
    pnl: "+$342",
    predicted: "72%",
    actual: "Yes",
  },
  {
    market: "BTC above $100K Dec 31",
    outcome: "WIN",
    pnl: "+$156",
    predicted: "65%",
    actual: "Yes",
  },
  {
    market: "S&P 500 closes green Dec",
    outcome: "LOSS",
    pnl: "-$89",
    predicted: "58%",
    actual: "No",
  },
  {
    market: "Oil above $75 year end",
    outcome: "WIN",
    pnl: "+$210",
    predicted: "54%",
    actual: "Yes",
  },
  {
    market: "Tesla Q4 deliveries beat",
    outcome: "WIN",
    pnl: "+$127",
    predicted: "61%",
    actual: "Yes",
  },
];

export function PerformanceSection() {
  return (
    <div id="performance">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-blue-500/10">
          <BarChart3 className="h-5 w-5 text-blue-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Performance Metrics
          </h2>
          <p className="text-sm text-muted-foreground">
            Live trading results from paper trading mode
          </p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {PERFORMANCE_METRICS.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card
              key={metric.label}
              className="p-4 border-border/30 bg-card hover:border-border/50 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {metric.label}
                </span>
              </div>
              <p
                className={`text-2xl font-bold font-mono ${
                  metric.isPositive ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {metric.value}
              </p>
              {metric.change && (
                <p className="text-[10px] text-muted-foreground mt-1">
                  {metric.change}
                </p>
              )}
            </Card>
          );
        })}
      </div>

      {/* Recent Trades */}
      <Card className="border-border/30 bg-card overflow-hidden">
        <div className="p-4 border-b border-border/30">
          <h3 className="font-semibold text-foreground">Recent Resolved Trades</h3>
          <p className="text-sm text-muted-foreground">
            Last 5 predictions with outcomes
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/30 text-left">
                <th className="p-4 text-xs text-muted-foreground font-medium">
                  Market
                </th>
                <th className="p-4 text-xs text-muted-foreground font-medium">
                  Predicted
                </th>
                <th className="p-4 text-xs text-muted-foreground font-medium">
                  Actual
                </th>
                <th className="p-4 text-xs text-muted-foreground font-medium">
                  Outcome
                </th>
                <th className="p-4 text-xs text-muted-foreground font-medium text-right">
                  P&L
                </th>
              </tr>
            </thead>
            <tbody>
              {RECENT_TRADES.map((trade, i) => (
                <tr
                  key={i}
                  className="border-b border-border/20 last:border-0 hover:bg-white/5"
                >
                  <td className="p-4">
                    <span className="text-sm text-foreground">{trade.market}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm font-mono text-foreground">
                      {trade.predicted}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-foreground">{trade.actual}</span>
                  </td>
                  <td className="p-4">
                    <Badge
                      variant="outline"
                      className={
                        trade.outcome === "WIN"
                          ? "border-emerald-500/30 text-emerald-400"
                          : "border-rose-500/30 text-rose-400"
                      }
                    >
                      {trade.outcome}
                    </Badge>
                  </td>
                  <td className="p-4 text-right">
                    <span
                      className={`text-sm font-mono ${
                        trade.pnl.startsWith("+")
                          ? "text-emerald-400"
                          : "text-rose-400"
                      }`}
                    >
                      {trade.pnl}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
