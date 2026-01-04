"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  History,
  Brain,
  FileText,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatVolume } from "@/lib/mockData";

// Portfolio summary data
const portfolioSummary = {
  cashBalance: 4521.34,
  portfolioValue: 3287.66,
  totalValue: 7809.00,
  unrealizedPnL: 892.45,
  unrealizedPnLPercent: 12.9,
};

// Intelligence stats
const intelligenceStats = {
  forecasterIQ: 687,
  iqLevel: "Expert",
  intelligenceScore: 74,
  briefsWritten: 23,
  briefsUpvoted: 156,
  reasoningImpact: 12.4,
  rank: 127,
};

const openPositions = [
  {
    id: "1",
    market: "Fed rate Jan 2026",
    slug: "fed-rate-cut-january-2026",
    side: "yes" as const,
    shares: 500,
    avgCost: 18,
    currentPrice: 22,
    pnl: 20,
    pnlPercent: 22.2,
  },
  {
    id: "2",
    market: "Bitcoin $150k",
    slug: "bitcoin-150k-2025",
    side: "no" as const,
    shares: 200,
    avgCost: 75,
    currentPrice: 78,
    pnl: 6,
    pnlPercent: 4.0,
  },
  {
    id: "3",
    market: "S&P 6,800+ EOY",
    slug: "sp500-close-2025",
    side: "yes" as const,
    shares: 100,
    avgCost: 55,
    currentPrice: 52,
    pnl: -3,
    pnlPercent: -5.5,
  },
  {
    id: "4",
    market: "Best AI 2025",
    slug: "best-ai-model-2025",
    side: "yes" as const,
    shares: 750,
    avgCost: 38,
    currentPrice: 45,
    pnl: 52.5,
    pnlPercent: 18.4,
  },
  {
    id: "5",
    market: "Tesla $500 by 2026",
    slug: "tesla-500-2026",
    side: "yes" as const,
    shares: 400,
    avgCost: 28,
    currentPrice: 34,
    pnl: 24,
    pnlPercent: 21.4,
  },
  {
    id: "6",
    market: "OpenAI IPO 2026",
    slug: "openai-ipo-2026",
    side: "yes" as const,
    shares: 300,
    avgCost: 52,
    currentPrice: 55,
    pnl: 9,
    pnlPercent: 5.8,
  },
  {
    id: "7",
    market: "Ethereum $10k 2026",
    slug: "ethereum-10k-2026",
    side: "no" as const,
    shares: 600,
    avgCost: 80,
    currentPrice: 82,
    pnl: 12,
    pnlPercent: 2.5,
  },
  {
    id: "8",
    market: "Champions League 2026",
    slug: "champions-league-winner-2026",
    side: "yes" as const,
    shares: 250,
    avgCost: 24,
    currentPrice: 28,
    pnl: 10,
    pnlPercent: 16.7,
  },
];

const tradeHistory = [
  {
    id: "1",
    market: "NBA Champion 2026",
    side: "yes" as const,
    shares: 300,
    price: 51,
    total: 153,
    type: "buy" as const,
    timestamp: "2025-12-10T14:30:00Z",
  },
  {
    id: "2",
    market: "Fed rate Jan 2026",
    side: "yes" as const,
    shares: 200,
    price: 18,
    total: 36,
    type: "buy" as const,
    timestamp: "2025-12-09T10:15:00Z",
  },
  {
    id: "3",
    market: "Best AI 2025",
    side: "yes" as const,
    shares: 150,
    price: 45,
    total: 67.5,
    type: "sell" as const,
    timestamp: "2025-12-08T16:45:00Z",
  },
  {
    id: "4",
    market: "Tesla $500 by 2026",
    side: "yes" as const,
    shares: 400,
    price: 28,
    total: 112,
    type: "buy" as const,
    timestamp: "2025-12-07T09:20:00Z",
  },
  {
    id: "5",
    market: "US Recession 2026",
    side: "no" as const,
    shares: 250,
    price: 62,
    total: 155,
    type: "sell" as const,
    timestamp: "2025-12-06T15:45:00Z",
  },
  {
    id: "6",
    market: "OpenAI IPO 2026",
    side: "yes" as const,
    shares: 300,
    price: 52,
    total: 156,
    type: "buy" as const,
    timestamp: "2025-12-05T11:30:00Z",
  },
  {
    id: "7",
    market: "Champions League 2026",
    side: "yes" as const,
    shares: 250,
    price: 24,
    total: 60,
    type: "buy" as const,
    timestamp: "2025-12-04T08:15:00Z",
  },
  {
    id: "8",
    market: "Gold $3000 2026",
    side: "yes" as const,
    shares: 180,
    price: 38,
    total: 68.4,
    type: "sell" as const,
    timestamp: "2025-12-03T14:00:00Z",
  },
  {
    id: "9",
    market: "Ethereum $10k 2026",
    side: "no" as const,
    shares: 600,
    price: 80,
    total: 480,
    type: "buy" as const,
    timestamp: "2025-12-02T10:45:00Z",
  },
  {
    id: "10",
    market: "Bitcoin $150k",
    side: "no" as const,
    shares: 200,
    price: 75,
    total: 150,
    type: "buy" as const,
    timestamp: "2025-12-01T16:30:00Z",
  },
  {
    id: "11",
    market: "World Cup 2026 Winner",
    side: "yes" as const,
    shares: 350,
    price: 22,
    total: 77,
    type: "sell" as const,
    timestamp: "2025-11-30T12:15:00Z",
  },
  {
    id: "12",
    market: "Apple Vision Pro 1M",
    side: "no" as const,
    shares: 200,
    price: 58,
    total: 116,
    type: "sell" as const,
    timestamp: "2025-11-28T09:00:00Z",
  },
];

const watchlist = [
  {
    id: "1",
    market: "Democratic nominee 2028",
    slug: "democratic-nominee-2028",
    topOutcome: "Newsom",
    probability: 37,
    volume: 31642890,
  },
  {
    id: "2",
    market: "Oscar Best Picture 2026",
    slug: "oscar-best-picture-2026",
    topOutcome: "The Brutalist",
    probability: 28,
    volume: 4521890,
  },
  {
    id: "3",
    market: "Super Bowl LX Winner",
    slug: "super-bowl-lx-winner",
    topOutcome: "Chiefs",
    probability: 22,
    volume: 8765430,
  },
  {
    id: "4",
    market: "UK General Election",
    slug: "uk-general-election-2029",
    topOutcome: "Labour",
    probability: 45,
    volume: 5432100,
  },
  {
    id: "5",
    market: "SpaceX Mars Landing",
    slug: "spacex-mars-landing-2028",
    topOutcome: "Yes",
    probability: 18,
    volume: 12345670,
  },
  {
    id: "6",
    market: "Apple $250 Stock",
    slug: "apple-250-2026",
    topOutcome: "Yes",
    probability: 42,
    volume: 6789000,
  },
];

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState<"positions" | "history" | "watchlist">("positions");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-8">
          {/* Portfolio Summary */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <h1 className="text-xl sm:text-2xl font-bold text-foreground">My Portfolio</h1>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10 border border-primary/20">
                <Brain className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Forecaster IQ</p>
                  <p className="font-bold text-foreground">{intelligenceStats.forecasterIQ} <span className="text-xs font-normal text-primary">({intelligenceStats.iqLevel})</span></p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              <Card className="p-3 sm:p-4 bg-card border-border/30">
                <div className="flex items-center gap-2 mb-2">
                  <Wallet className="h-4 w-4 text-muted-foreground hidden sm:block" />
                  <span className="text-xs text-muted-foreground">Cash</span>
                </div>
                <p className="text-lg sm:text-2xl font-bold font-mono text-foreground">
                  ${portfolioSummary.cashBalance.toLocaleString()}
                </p>
              </Card>

              <Card className="p-3 sm:p-4 bg-card border-border/30">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-muted-foreground hidden sm:block" />
                  <span className="text-xs text-muted-foreground">Portfolio</span>
                </div>
                <p className="text-lg sm:text-2xl font-bold font-mono text-foreground">
                  ${portfolioSummary.portfolioValue.toLocaleString()}
                </p>
              </Card>

              <Card className="p-3 sm:p-4 bg-card border-border/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-muted-foreground">Total</span>
                </div>
                <p className="text-lg sm:text-2xl font-bold font-mono text-foreground">
                  ${portfolioSummary.totalValue.toLocaleString()}
                </p>
              </Card>

              <Card className="p-3 sm:p-4 bg-card border-border/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-muted-foreground">P&L</span>
                </div>
                <p
                  className={cn(
                    "text-lg sm:text-2xl font-bold font-mono",
                    portfolioSummary.unrealizedPnL >= 0
                      ? "text-emerald-400"
                      : "text-rose-400"
                  )}
                >
                  {portfolioSummary.unrealizedPnL >= 0 ? "+" : ""}$
                  {portfolioSummary.unrealizedPnL.toLocaleString()}
                </p>
                <p
                  className={cn(
                    "text-xs font-mono",
                    portfolioSummary.unrealizedPnLPercent >= 0
                      ? "text-emerald-400"
                      : "text-rose-400"
                  )}
                >
                  ({portfolioSummary.unrealizedPnLPercent >= 0 ? "+" : ""}
                  {portfolioSummary.unrealizedPnLPercent}%)
                </p>
              </Card>
            </div>

            {/* Intelligence Stats */}
            <div className="mt-6">
              <Card className="p-4 sm:p-6 bg-card border-border/30">
                <div className="flex items-center gap-2 mb-4">
                  <Brain className="h-5 w-5 text-primary" />
                  <h2 className="font-semibold text-foreground">Your Intelligence Stats</h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Target className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Intelligence Score</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">{intelligenceStats.intelligenceScore}%</p>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="flex items-center gap-1.5 mb-1">
                      <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Briefs Written</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">{intelligenceStats.briefsWritten}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="flex items-center gap-1.5 mb-1">
                      <TrendingUp className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Reasoning Impact</span>
                    </div>
                    <p className="text-xl font-bold text-emerald-400">+{intelligenceStats.reasoningImpact}%</p>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Brain className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Global Rank</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">#{intelligenceStats.rank}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-border/30 flex flex-col sm:flex-row gap-3">
                  <Button variant="outline" className="flex-1 border-border/30 hover:bg-white/10" asChild>
                    <Link href="/leaderboard">View Intelligence Rankings</Link>
                  </Button>
                  <Button variant="outline" className="flex-1 border-border/30 hover:bg-white/10" asChild>
                    <Link href="/ideas">Share Intelligence Brief</Link>
                  </Button>
                </div>
              </Card>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-6 border-b border-border/30 pb-4">
            {[
              { id: "positions", label: "Positions", labelFull: "Open Positions", count: openPositions.length },
              { id: "history", label: "History", labelFull: "Trade History", count: tradeHistory.length },
              { id: "watchlist", label: "Watchlist", labelFull: "Watchlist", count: watchlist.length },
            ].map((tab) => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? "default" : "ghost"}
                size="sm"
                className={cn(
                  "flex-1 sm:flex-initial",
                  activeTab === tab.id
                    ? "bg-white text-black"
                    : "text-muted-foreground hover:text-foreground"
                )}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
              >
                <span className="sm:hidden">{tab.label}</span>
                <span className="hidden sm:inline">{tab.labelFull}</span>
                <Badge
                  variant="secondary"
                  className={cn(
                    "ml-2 text-xs",
                    activeTab === tab.id
                      ? "bg-black/20 text-black"
                      : "bg-white/10 text-muted-foreground"
                  )}
                >
                  {tab.count}
                </Badge>
              </Button>
            ))}
          </div>

          {/* Content */}
          {activeTab === "positions" && (
            <>
              {/* Mobile Card View */}
              <div className="space-y-3 md:hidden">
                {openPositions.map((position) => (
                  <Card key={position.id} className="p-4 bg-card border-border/30">
                    <Link href={`/markets/${position.slug}`} className="block">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-foreground text-sm mb-1 truncate">
                            {position.market}
                          </h3>
                          <Badge
                            className={cn(
                              "text-xs",
                              position.side === "yes"
                                ? "bg-emerald-500/20 text-emerald-400 border-0"
                                : "bg-rose-500/20 text-rose-400 border-0"
                            )}
                          >
                            {position.shares} {position.side.toUpperCase()}
                          </Badge>
                        </div>
                        <div
                          className={cn(
                            "flex items-center gap-1 shrink-0",
                            position.pnl >= 0 ? "text-emerald-400" : "text-rose-400"
                          )}
                        >
                          {position.pnl >= 0 ? (
                            <ArrowUpRight className="h-4 w-4" />
                          ) : (
                            <ArrowDownRight className="h-4 w-4" />
                          )}
                          <span className="font-mono font-semibold text-sm">
                            {position.pnl >= 0 ? "+" : ""}${position.pnl}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex gap-4">
                          <span>Avg: <span className="font-mono">{position.avgCost}¢</span></span>
                          <span>Now: <span className="font-mono">{position.currentPrice}¢</span></span>
                        </div>
                        <span className={cn(
                          "font-mono",
                          position.pnlPercent >= 0 ? "text-emerald-400" : "text-rose-400"
                        )}>
                          {position.pnlPercent >= 0 ? "+" : ""}{position.pnlPercent.toFixed(1)}%
                        </span>
                      </div>
                    </Link>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full mt-3 h-10 border-border/30 hover:bg-white/10"
                    >
                      Sell
                    </Button>
                  </Card>
                ))}
              </div>

              {/* Desktop Table View */}
              <Card className="overflow-hidden bg-card border-border/30 hidden md:block">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-white/5">
                      <tr className="text-left text-sm text-muted-foreground">
                        <th className="p-4 font-medium">Market</th>
                        <th className="p-4 font-medium">Position</th>
                        <th className="p-4 font-medium text-right">Avg Cost</th>
                        <th className="p-4 font-medium text-right">Current</th>
                        <th className="p-4 font-medium text-right">P&L</th>
                        <th className="p-4 font-medium text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {openPositions.map((position) => (
                        <tr
                          key={position.id}
                          className="border-t border-border/30 hover:bg-white/5 transition-colors"
                        >
                          <td className="p-4">
                            <Link
                              href={`/markets/${position.slug}`}
                              className="font-medium text-foreground hover:text-white"
                            >
                              {position.market}
                            </Link>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <Badge
                                className={cn(
                                  "text-xs",
                                  position.side === "yes"
                                    ? "bg-emerald-500/20 text-emerald-400 border-0"
                                    : "bg-rose-500/20 text-rose-400 border-0"
                                )}
                              >
                                {position.shares} {position.side.toUpperCase()}
                              </Badge>
                            </div>
                          </td>
                          <td className="p-4 text-right font-mono">
                            {position.avgCost}¢
                          </td>
                          <td className="p-4 text-right font-mono">
                            {position.currentPrice}¢
                          </td>
                          <td className="p-4 text-right">
                            <div
                              className={cn(
                                "flex items-center justify-end gap-1",
                                position.pnl >= 0 ? "text-emerald-400" : "text-rose-400"
                              )}
                            >
                              {position.pnl >= 0 ? (
                                <ArrowUpRight className="h-4 w-4" />
                              ) : (
                                <ArrowDownRight className="h-4 w-4" />
                              )}
                              <span className="font-mono font-semibold">
                                {position.pnl >= 0 ? "+" : ""}${position.pnl}
                              </span>
                              <span className="text-xs">
                                ({position.pnlPercent >= 0 ? "+" : ""}
                                {position.pnlPercent.toFixed(1)}%)
                              </span>
                            </div>
                          </td>
                          <td className="p-4 text-right">
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-border/30 hover:bg-white/10"
                            >
                              Sell
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </>
          )}

          {activeTab === "history" && (
            <>
              {/* Mobile Card View */}
              <div className="space-y-3 md:hidden">
                {tradeHistory.map((trade) => (
                  <Card key={trade.id} className="p-4 bg-card border-border/30">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground text-sm mb-1 truncate">
                          {trade.market}
                        </h3>
                        <div className="flex items-center gap-2">
                          <Badge
                            className={cn(
                              "text-xs",
                              trade.type === "buy"
                                ? "bg-emerald-500/20 text-emerald-400 border-0"
                                : "bg-rose-500/20 text-rose-400 border-0"
                            )}
                          >
                            {trade.type.toUpperCase()}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {trade.shares} {trade.side.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono font-semibold text-sm text-foreground">
                          ${trade.total.toFixed(2)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          @ {trade.price}¢
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {new Date(trade.timestamp).toLocaleDateString()}
                    </p>
                  </Card>
                ))}
              </div>

              {/* Desktop Table View */}
              <Card className="overflow-hidden bg-card border-border/30 hidden md:block">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-white/5">
                      <tr className="text-left text-sm text-muted-foreground">
                        <th className="p-4 font-medium">Market</th>
                        <th className="p-4 font-medium">Type</th>
                        <th className="p-4 font-medium">Position</th>
                        <th className="p-4 font-medium text-right">Price</th>
                        <th className="p-4 font-medium text-right">Total</th>
                        <th className="p-4 font-medium text-right">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tradeHistory.map((trade) => (
                        <tr
                          key={trade.id}
                          className="border-t border-border/30 hover:bg-white/5 transition-colors"
                        >
                          <td className="p-4">
                            <span className="font-medium text-foreground">
                              {trade.market}
                            </span>
                          </td>
                          <td className="p-4">
                            <Badge
                              className={cn(
                                "text-xs",
                                trade.type === "buy"
                                  ? "bg-emerald-500/20 text-emerald-400 border-0"
                                  : "bg-rose-500/20 text-rose-400 border-0"
                              )}
                            >
                              {trade.type.toUpperCase()}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <span className="text-muted-foreground">
                              {trade.shares} {trade.side.toUpperCase()}
                            </span>
                          </td>
                          <td className="p-4 text-right font-mono">
                            {trade.price}¢
                          </td>
                          <td className="p-4 text-right font-mono font-semibold">
                            ${trade.total.toFixed(2)}
                          </td>
                          <td className="p-4 text-right text-sm text-muted-foreground">
                            {new Date(trade.timestamp).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </>
          )}

          {activeTab === "watchlist" && (
            <div className="space-y-4">
              {watchlist.map((item) => (
                <Card
                  key={item.id}
                  className="p-4 bg-card border-border/30 hover:bg-card/80 transition-colors"
                >
                  <Link
                    href={`/markets/${item.slug}`}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <h3 className="font-medium text-foreground mb-1">
                        {item.market}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {item.topOutcome}:{" "}
                        <span className="font-mono">{item.probability}%</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm text-muted-foreground">
                        {formatVolume(item.volume)} vol
                      </p>
                      <Button
                        size="sm"
                        className="mt-2 bg-white text-black hover:bg-white/90"
                      >
                        Trade
                      </Button>
                    </div>
                  </Link>
                </Card>
              ))}

              <Button
                variant="outline"
                className="w-full border-border/30 border-dashed hover:bg-white/5"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add to Watchlist
              </Button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
