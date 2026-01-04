"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Clock,
  Users,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

// Recent trading activity
const liveActivity = [
  {
    id: "1",
    type: "trade",
    user: "SuperforecasterX",
    market: "Fed rate Jan 2026",
    slug: "fed-rate-cut-january-2026",
    side: "yes" as const,
    outcome: "Cut 25bps",
    shares: 500,
    price: 22,
    timestamp: new Date(Date.now() - 15000).toISOString(),
  },
  {
    id: "2",
    type: "trade",
    user: "BayesianBrain_",
    market: "Bitcoin $150k",
    slug: "bitcoin-150k-2025",
    side: "no" as const,
    outcome: "Before June",
    shares: 200,
    price: 78,
    timestamp: new Date(Date.now() - 45000).toISOString(),
  },
  {
    id: "3",
    type: "trade",
    user: "QuantQueen2023",
    market: "S&P 6,800+ EOY",
    slug: "sp500-close-2025",
    side: "yes" as const,
    outcome: "6,800+",
    shares: 1000,
    price: 52,
    timestamp: new Date(Date.now() - 90000).toISOString(),
  },
  {
    id: "4",
    type: "trade",
    user: "SignalNotNoise",
    market: "NBA Champion 2026",
    slug: "nba-champion-2026",
    side: "yes" as const,
    outcome: "Thunder",
    shares: 300,
    price: 51,
    timestamp: new Date(Date.now() - 120000).toISOString(),
  },
  {
    id: "5",
    type: "trade",
    user: "ProbabilityPro_",
    market: "Best AI 2025",
    slug: "best-ai-model-2025",
    side: "yes" as const,
    outcome: "Claude",
    shares: 750,
    price: 45,
    timestamp: new Date(Date.now() - 180000).toISOString(),
  },
  {
    id: "6",
    type: "trade",
    user: "DubaiForecaster",
    market: "Tesla Stock $500",
    slug: "tesla-500-2026",
    side: "yes" as const,
    outcome: "Yes",
    shares: 1250,
    price: 34,
    timestamp: new Date(Date.now() - 210000).toISOString(),
  },
  {
    id: "7",
    type: "trade",
    user: "AlphaHunterX",
    market: "Champions League 2026",
    slug: "champions-league-winner-2026",
    side: "yes" as const,
    outcome: "Real Madrid",
    shares: 450,
    price: 28,
    timestamp: new Date(Date.now() - 245000).toISOString(),
  },
  {
    id: "8",
    type: "trade",
    user: "RiskNeutralCFA",
    market: "US Recession 2026",
    slug: "us-recession-2026",
    side: "no" as const,
    outcome: "No",
    shares: 800,
    price: 65,
    timestamp: new Date(Date.now() - 280000).toISOString(),
  },
  {
    id: "9",
    type: "trade",
    user: "DeFi_Degen_69",
    market: "Ethereum $10k",
    slug: "ethereum-10k-2026",
    side: "yes" as const,
    outcome: "Yes",
    shares: 2000,
    price: 18,
    timestamp: new Date(Date.now() - 320000).toISOString(),
  },
  {
    id: "10",
    type: "trade",
    user: "BayesianBob_",
    market: "Apple Vision Pro 1M",
    slug: "apple-vision-pro-1m-sales-2026",
    side: "no" as const,
    outcome: "No",
    shares: 350,
    price: 62,
    timestamp: new Date(Date.now() - 360000).toISOString(),
  },
  {
    id: "11",
    type: "trade",
    user: "MacroMind_DC",
    market: "Gold $3,000",
    slug: "gold-3000-2026",
    side: "yes" as const,
    outcome: "Yes",
    shares: 600,
    price: 42,
    timestamp: new Date(Date.now() - 400000).toISOString(),
  },
  {
    id: "12",
    type: "trade",
    user: "TechOracleSF",
    market: "OpenAI IPO 2026",
    slug: "openai-ipo-2026",
    side: "yes" as const,
    outcome: "Yes",
    shares: 1500,
    price: 55,
    timestamp: new Date(Date.now() - 450000).toISOString(),
  },
  {
    id: "13",
    type: "trade",
    user: "FantasyKingMVP",
    market: "World Cup 2026 Winner",
    slug: "world-cup-2026-winner",
    side: "yes" as const,
    outcome: "Argentina",
    shares: 400,
    price: 24,
    timestamp: new Date(Date.now() - 500000).toISOString(),
  },
  {
    id: "14",
    type: "trade",
    user: "QuantAlpha_PhD",
    market: "Fed Rate Dec 2025",
    slug: "fed-rate-cut-december-2025",
    side: "yes" as const,
    outcome: "Cut 25bps",
    shares: 900,
    price: 72,
    timestamp: new Date(Date.now() - 550000).toISOString(),
  },
  {
    id: "15",
    type: "trade",
    user: "GulfInvestor_",
    market: "Oil $100 Barrel",
    slug: "oil-100-barrel-2026",
    side: "no" as const,
    outcome: "No",
    shares: 550,
    price: 58,
    timestamp: new Date(Date.now() - 600000).toISOString(),
  },
];

const priceMovements = [
  {
    market: "Fed rate Jan 2026",
    slug: "fed-rate-cut-january-2026",
    outcome: "Cut 25bps",
    currentPrice: 22,
    change: 3,
    changePercent: 15.8,
    volume24h: 452300,
  },
  {
    market: "Bitcoin $150k",
    slug: "bitcoin-150k-2025",
    outcome: "Before June",
    currentPrice: 22,
    change: -5,
    changePercent: -18.5,
    volume24h: 1234000,
  },
  {
    market: "Best AI 2025",
    slug: "best-ai-model-2025",
    outcome: "Claude",
    currentPrice: 45,
    change: 8,
    changePercent: 21.6,
    volume24h: 892000,
  },
  {
    market: "NBA Champion 2026",
    slug: "nba-champion-2026",
    outcome: "Thunder",
    currentPrice: 51,
    change: 2,
    changePercent: 4.1,
    volume24h: 678000,
  },
  {
    market: "Tesla $500 by 2026",
    slug: "tesla-500-2026",
    outcome: "Yes",
    currentPrice: 34,
    change: 6,
    changePercent: 21.4,
    volume24h: 567800,
  },
  {
    market: "OpenAI IPO 2026",
    slug: "openai-ipo-2026",
    outcome: "Yes",
    currentPrice: 55,
    change: -3,
    changePercent: -5.2,
    volume24h: 345600,
  },
  {
    market: "World Cup 2026",
    slug: "world-cup-2026-winner",
    outcome: "Argentina",
    currentPrice: 24,
    change: 4,
    changePercent: 20.0,
    volume24h: 234500,
  },
  {
    market: "Ethereum $10k",
    slug: "ethereum-10k-2026",
    outcome: "Yes",
    currentPrice: 18,
    change: -2,
    changePercent: -10.0,
    volume24h: 789400,
  },
];

const liveStats = {
  activeTraders: 2847,
  tradesLastHour: 8456,
  volumeLastHour: 1234567,
  marketsActive: 178,
};

function formatTimeAgo(timestamp: string): string {
  const seconds = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
}

export default function LivePage() {
  const [filter, setFilter] = useState<"all" | "buys" | "sells">("all");

  const filteredActivity = liveActivity.filter((activity) => {
    if (filter === "all") return true;
    if (filter === "buys") return activity.side === "yes";
    if (filter === "sells") return activity.side === "no";
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center gap-3 mb-8">
            <div className="relative">
              <Activity className="h-8 w-8 text-white" />
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-emerald-500 rounded-full animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Live Activity</h1>
              <p className="text-sm text-muted-foreground">Real-time trades and price movements</p>
            </div>
          </div>

          {/* Live Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-4 bg-card border-border/30">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Active Traders</span>
              </div>
              <p className="text-2xl font-bold font-mono text-foreground">
                {liveStats.activeTraders.toLocaleString()}
              </p>
            </Card>
            <Card className="p-4 bg-card border-border/30">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Trades (1h)</span>
              </div>
              <p className="text-2xl font-bold font-mono text-foreground">
                {liveStats.tradesLastHour.toLocaleString()}
              </p>
            </Card>
            <Card className="p-4 bg-card border-border/30">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Volume (1h)</span>
              </div>
              <p className="text-2xl font-bold font-mono text-foreground">
                ${(liveStats.volumeLastHour / 1000).toFixed(0)}K
              </p>
            </Card>
            <Card className="p-4 bg-card border-border/30">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Active Markets</span>
              </div>
              <p className="text-2xl font-bold font-mono text-foreground">
                {liveStats.marketsActive}
              </p>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Live Feed */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">Live Feed</h2>
                <div className="flex gap-2">
                  {(["all", "buys", "sells"] as const).map((f) => (
                    <Button
                      key={f}
                      variant={filter === f ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setFilter(f)}
                      className={filter === f ? "bg-white text-black" : "text-muted-foreground"}
                    >
                      {f.charAt(0).toUpperCase() + f.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {filteredActivity.map((activity) => (
                  <Card
                    key={activity.id}
                    className="p-4 bg-card border-border/30 hover:border-border/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-white">{activity.user}</span>
                          <Badge
                            className={`text-xs border-0 ${
                              activity.side === "yes"
                                ? "bg-emerald-500/20 text-emerald-400"
                                : "bg-rose-500/20 text-rose-400"
                            }`}
                          >
                            {activity.side === "yes" ? "BUY" : "SELL"}
                          </Badge>
                        </div>
                        <Link
                          href={`/markets/${activity.slug}`}
                          className="text-sm text-muted-foreground hover:text-white transition-colors line-clamp-1"
                        >
                          {activity.market} - {activity.outcome}
                        </Link>
                      </div>
                      <div className="text-right">
                        <p className="font-mono font-semibold text-foreground">
                          {activity.shares} @ {activity.price}¢
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center justify-end gap-1">
                          <Clock className="h-3 w-3" />
                          {formatTimeAgo(activity.timestamp)}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <Button
                variant="outline"
                className="w-full mt-4 border-border/30 text-muted-foreground hover:text-white"
              >
                Load More
              </Button>
            </div>

            {/* Price Movers */}
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">Top Movers</h2>
              <div className="space-y-3">
                {priceMovements.map((movement, index) => (
                  <Card
                    key={index}
                    className="p-4 bg-card border-border/30 hover:border-border/50 transition-colors"
                  >
                    <Link href={`/markets/${movement.slug}`}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground line-clamp-1">
                            {movement.market}
                          </p>
                          <p className="text-sm text-muted-foreground">{movement.outcome}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-semibold text-foreground">
                              {movement.currentPrice}¢
                            </span>
                            <div
                              className={`flex items-center ${
                                movement.change >= 0 ? "text-emerald-400" : "text-rose-400"
                              }`}
                            >
                              {movement.change >= 0 ? (
                                <ArrowUpRight className="h-4 w-4" />
                              ) : (
                                <ArrowDownRight className="h-4 w-4" />
                              )}
                              <span className="font-mono text-sm">
                                {movement.change >= 0 ? "+" : ""}
                                {movement.changePercent.toFixed(1)}%
                              </span>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground font-mono">
                            ${(movement.volume24h / 1000).toFixed(0)}K vol
                          </p>
                        </div>
                      </div>
                    </Link>
                  </Card>
                ))}
              </div>

              {/* Hot Markets */}
              <h2 className="text-lg font-semibold text-foreground mt-8 mb-4">Trending Now</h2>
              <Card className="p-4 bg-card border-border/30">
                <div className="space-y-4">
                  {[
                    { market: "Fed rate Jan 2026", trades: 534, trend: "up" },
                    { market: "Best AI 2025", trades: 489, trend: "up" },
                    { market: "Bitcoin $150k", trades: 456, trend: "down" },
                    { market: "Tesla $500", trades: 378, trend: "up" },
                    { market: "NBA Champion 2026", trades: 312, trend: "up" },
                    { market: "OpenAI IPO", trades: 267, trend: "down" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-2 border-b border-border/30 last:border-0"
                    >
                      <span className="text-sm text-foreground">{item.market}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          {item.trades} trades/hr
                        </span>
                        {item.trend === "up" ? (
                          <TrendingUp className="h-4 w-4 text-emerald-400" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-rose-400" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
