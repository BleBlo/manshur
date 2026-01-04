"use client";

import { use } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TradePanel } from "@/components/markets/TradePanel";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Clock,
  Circle,
  ExternalLink,
  Newspaper,
  TrendingUp,
  Building2,
  Trophy,
  Bitcoin,
  Cpu,
  Globe,
  Film,
  Brain,
  ThumbsUp,
  BarChart3,
  FileText,
} from "lucide-react";
import { mockMarkets, mockNews, formatVolume, getTimeUntil, formatDate, categoryLabels } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { PriceChart } from "@/components/markets/PriceChart";

const categoryIcons: Record<string, React.ReactNode> = {
  economics: <TrendingUp className="h-4 w-4" />,
  politics: <Building2 className="h-4 w-4" />,
  sports: <Trophy className="h-4 w-4" />,
  crypto: <Bitcoin className="h-4 w-4" />,
  tech: <Cpu className="h-4 w-4" />,
  world: <Globe className="h-4 w-4" />,
  entertainment: <Film className="h-4 w-4" />,
};

// Community Intelligence Briefs
const communityBriefs = [
  {
    id: "1",
    author: "QuantMaster420",
    authorIQ: 847,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=QuantMaster",
    side: "yes" as const,
    thesis: "CME FedWatch Tool shows 87% probability of rate cut. Historical pattern analysis of Fed communications suggests strong dovish pivot incoming.",
    tags: ["Data Analysis", "Model/Analysis"],
    upvotes: 124,
    timestamp: "2h ago",
    outcome: null, // Not yet resolved
  },
  {
    id: "2",
    author: "MacroMind_DC",
    authorIQ: 723,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MacroMind",
    side: "no" as const,
    thesis: "Core PCE remains elevated at 2.8%. Fed's own projections suggest patience. Markets are overpricing the cut probability.",
    tags: ["Domain Expertise", "News/Events"],
    upvotes: 89,
    timestamp: "4h ago",
    outcome: null,
  },
  {
    id: "3",
    author: "FedWatcher_DC",
    authorIQ: 612,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=FedWatcher",
    side: "yes" as const,
    thesis: "Recent Fed minutes show growing concern about labor market softening. Powell's Jackson Hole speech hinted at dovish turn.",
    tags: ["News/Events", "Domain Expertise"],
    upvotes: 67,
    timestamp: "6h ago",
    outcome: null,
  },
];

// Recent trades on this market
const recentTrades = [
  {
    id: "1",
    user: "AhmedK_UAE",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AhmedK",
    side: "yes" as const,
    shares: 500,
    price: 21,
    reasoning: "Fed futures pricing in cut",
    timestamp: "2 min ago",
    iqScore: 523,
  },
  {
    id: "2",
    user: "MariaTrader_",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MariaTrader",
    side: "no" as const,
    shares: 200,
    price: 23,
    reasoning: "Inflation still too high",
    timestamp: "5 min ago",
    iqScore: 412,
  },
  {
    id: "3",
    user: "QuantMaster420",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=QuantMaster",
    side: "yes" as const,
    shares: 1000,
    price: 20,
    reasoning: "Technical analysis shows support",
    timestamp: "12 min ago",
    iqScore: 689,
  },
];

export default function MarketPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const market = mockMarkets.find((m) => m.slug === resolvedParams.slug);

  if (!market) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Market not found</h1>
            <Link href="/" className="text-primary hover:underline">
              Go back home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const topOutcome = market.outcomes[0];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-6">
          {/* Back link */}
          <Link
            href={`/markets?category=${market.category}`}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {categoryLabels[market.category] || "Markets"}
          </Link>

          {/* Mobile Trade Panel - Shows at top on mobile */}
          <div className="lg:hidden mb-6">
            <TradePanel
              outcomes={market.outcomes}
              userCalibration={68}
              userRank={127}
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Market Header */}
              <Card className="p-4 sm:p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="gap-1">
                      {categoryIcons[market.category]}
                      {categoryLabels[market.category]}
                    </Badge>
                    {market.isNew && (
                      <Badge className="bg-primary/10 text-primary border-0">
                        NEW
                      </Badge>
                    )}
                  </div>
                  <Badge
                    variant="secondary"
                    className="bg-emerald-500/10 text-emerald-500 border-0 gap-1"
                  >
                    <Circle className="h-2 w-2 fill-current animate-pulse" />
                    OPEN
                  </Badge>
                </div>

                <h1 className="text-2xl font-bold text-foreground mb-3">
                  {market.question}
                </h1>

                <p className="text-muted-foreground mb-6">{market.description}</p>

                {/* Resolution info */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    Resolves: {formatDate(market.resolutionDate)}
                  </span>
                  <span>({getTimeUntil(market.resolutionDate)} remaining)</span>
                  {market.resolutionSource && (
                    <span className="flex items-center gap-1.5">
                      <ExternalLink className="h-4 w-4" />
                      Source: {market.resolutionSource}
                    </span>
                  )}
                </div>
              </Card>

              {/* Price Chart */}
              <Card className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                  <h2 className="font-semibold text-foreground">Price History</h2>
                </div>

                {/* Price Chart Visualization */}
                <PriceChart
                  marketSlug={market.slug}
                  category={market.category}
                  currentPrice={topOutcome.yesPrice}
                  className="h-64"
                  showControls={true}
                />

                {/* Volume bar */}
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">24h Volume</span>
                  <span className="font-mono font-semibold">
                    {formatVolume(market.volume)}
                  </span>
                </div>
              </Card>

              {/* Outcomes List */}
              <Card className="p-4 sm:p-6">
                <h2 className="font-semibold text-foreground mb-4">Outcomes</h2>
                <div className="space-y-3">
                  {market.outcomes.map((outcome) => (
                    <div
                      key={outcome.id}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 sm:p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-16 sm:w-20 shrink-0">
                          <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
                            <div
                              className="absolute inset-y-0 left-0 bg-primary rounded-full"
                              style={{ width: `${outcome.probability * 100}%` }}
                            />
                          </div>
                        </div>
                        <span className="font-medium text-sm sm:text-base">{outcome.name}</span>
                        <span className="font-mono text-base sm:text-lg font-bold shrink-0">
                          {Math.round(outcome.probability * 100)}%
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="h-10 sm:h-9 flex-1 sm:flex-initial bg-emerald-500 hover:bg-emerald-600 text-white"
                        >
                          Yes {outcome.yesPrice}¢
                        </Button>
                        <Button
                          size="sm"
                          className="h-10 sm:h-9 flex-1 sm:flex-initial bg-rose-500 hover:bg-rose-600 text-white"
                        >
                          No {outcome.noPrice}¢
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* News & Context */}
              <Card className="p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Newspaper className="h-5 w-5 text-muted-foreground" />
                  <h2 className="font-semibold text-foreground">News & Context</h2>
                </div>
                <div className="space-y-3">
                  {mockNews.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      className="block p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-medium text-foreground mb-1 text-sm sm:text-base">
                            {item.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {item.source} · {new Date(item.publishedAt).toLocaleDateString()}
                          </p>
                        </div>
                        <ExternalLink className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                      </div>
                    </a>
                  ))}
                </div>
              </Card>

              {/* Community Intelligence */}
              <Card className="p-4 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-primary" />
                    <h2 className="font-semibold text-foreground">Community Intelligence</h2>
                  </div>
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-0">
                    {communityBriefs.length} Briefs
                  </Badge>
                </div>

                {/* Intelligence Summary */}
                <div className="grid grid-cols-3 gap-3 p-3 rounded-lg bg-secondary/30 mb-4">
                  <div className="text-center">
                    <p className="text-lg font-bold text-emerald-400">67%</p>
                    <p className="text-xs text-muted-foreground">Bullish</p>
                  </div>
                  <div className="text-center border-x border-border/30">
                    <p className="text-lg font-bold text-foreground">{communityBriefs.length}</p>
                    <p className="text-xs text-muted-foreground">Intelligence Briefs</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-foreground">{communityBriefs.reduce((sum, b) => sum + b.upvotes, 0)}</p>
                    <p className="text-xs text-muted-foreground">Upvotes</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {communityBriefs.map((brief) => (
                    <div
                      key={brief.id}
                      className="p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                    >
                      {/* Brief Header */}
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-xs font-medium text-primary">
                              {brief.author.slice(0, 2).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <span className="font-medium text-foreground text-sm">{brief.author}</span>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Brain className="h-3 w-3 text-primary" />
                              IQ {brief.authorIQ}
                            </div>
                          </div>
                        </div>
                        <Badge
                          className={cn(
                            "text-xs border-0",
                            brief.side === "yes"
                              ? "bg-emerald-500/20 text-emerald-400"
                              : "bg-rose-500/20 text-rose-400"
                          )}
                        >
                          {brief.side.toUpperCase()}
                        </Badge>
                      </div>

                      {/* Thesis */}
                      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                        {brief.thesis}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {brief.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-xs bg-white/5 text-muted-foreground border-0"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{brief.timestamp}</span>
                        <button className="flex items-center gap-1 hover:text-foreground transition-colors">
                          <ThumbsUp className="h-3 w-3" />
                          {brief.upvotes}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <Button variant="ghost" className="w-full mt-3 text-sm text-muted-foreground hover:text-foreground">
                  View All Intelligence Briefs
                </Button>
              </Card>

              {/* Recent Trades */}
              <Card className="p-4 sm:p-6">
                <h2 className="font-semibold text-foreground mb-4">Recent Trades</h2>
                <div className="space-y-3">
                  {recentTrades.map((trade) => (
                    <div
                      key={trade.id}
                      className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30"
                    >
                      <div
                        className={cn(
                          "w-2 h-2 rounded-full mt-2 shrink-0",
                          trade.side === "yes" ? "bg-emerald-500" : "bg-rose-500"
                        )}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1">
                          <span className="font-medium text-foreground text-sm sm:text-base">
                            {trade.user}
                          </span>
                          <span className="text-xs sm:text-sm text-muted-foreground">
                            {trade.side === "yes" ? "bought" : "sold"}{" "}
                            {trade.shares} {trade.side.toUpperCase()} @ {trade.price}¢
                          </span>
                        </div>
                        {trade.reasoning && (
                          <p className="text-xs sm:text-sm text-muted-foreground italic">
                            &quot;{trade.reasoning}&quot;
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1.5 text-xs text-muted-foreground">
                          <span>{trade.timestamp}</span>
                          <span className="flex items-center gap-1">
                            <Brain className="h-3 w-3 text-primary" />
                            IQ {trade.iqScore}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar - Trade Panel (Desktop only) */}
            <div className="hidden lg:block lg:col-span-1">
              <TradePanel
                outcomes={market.outcomes}
                userCalibration={68}
                userRank={127}
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
