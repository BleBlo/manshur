"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  Building2,
  Trophy,
  Bitcoin,
  Cpu,
  Globe,
  Film,
  Clock,
  Newspaper,
  Circle,
} from "lucide-react";
import { Market, NewsItem } from "@/lib/types";
import { formatVolume, getTimeUntil, formatDate } from "@/lib/mockData";
import { PriceChart } from "./PriceChart";

interface FeaturedMarketProps {
  market: Market;
  news?: NewsItem[];
}

export function FeaturedMarket({ market, news }: FeaturedMarketProps) {
  const topOutcome = market.outcomes[0];

  return (
    <Card className="relative overflow-hidden bg-card border-border/30">
      {/* Subtle rainbow gradient accent at top */}
      <div className="absolute top-0 left-0 right-0 h-[2px] rainbow-gradient opacity-60" />

      {/* Live indicator */}
      <div className="absolute top-4 right-4 flex items-center gap-1.5">
        <Badge
          variant="secondary"
          className="bg-rose-500/20 text-rose-400 border-0 gap-1"
        >
          <Circle className="h-2 w-2 fill-current animate-pulse" />
          LIVE
        </Badge>
      </div>

      <div className="p-4 sm:p-6">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <Badge variant="outline" className="text-xs border-border/50 text-muted-foreground">
            FEATURED MARKET
          </Badge>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Left side - Market Info */}
          <div className="space-y-4">
            <Link href={`/markets/${market.slug}`}>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground hover:text-white/80 transition-colors">
                {market.question}
              </h2>
            </Link>

            <p className="text-muted-foreground text-sm line-clamp-2">
              {market.description}
            </p>

            {/* Outcomes */}
            <div className="space-y-3 pt-2">
              {market.outcomes.slice(0, 2).map((outcome) => (
                <div
                  key={outcome.id}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 rounded-lg bg-white/5"
                >
                  <div className="flex items-center justify-between sm:justify-start gap-3">
                    <span className="text-sm font-medium text-white/90">{outcome.name}</span>
                    <span className="font-mono text-lg font-bold text-foreground">
                      {Math.round(outcome.probability * 100)}%
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="h-10 sm:h-9 flex-1 sm:flex-initial bg-emerald-500 hover:bg-emerald-400 text-white font-medium"
                    >
                      Yes {outcome.yesPrice}¢
                    </Button>
                    <Button
                      size="sm"
                      className="h-10 sm:h-9 flex-1 sm:flex-initial bg-rose-500 hover:bg-rose-400 text-white font-medium"
                    >
                      No {outcome.noPrice}¢
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* News context */}
            {news && news.length > 0 && (
              <div className="pt-4 border-t border-border/30">
                <div className="flex items-center gap-2 mb-2">
                  <Newspaper className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    Related News
                  </span>
                </div>
                <div className="space-y-2">
                  {news.slice(0, 2).map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span className="font-medium text-white/70">{item.source}:</span>{" "}
                      {item.title}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right side - Price Chart */}
          <div className="space-y-4">
            {/* Price trend visualization */}
            <PriceChart
              marketSlug={market.slug}
              category={market.category}
              currentPrice={topOutcome.yesPrice}
              height={192}
              showControls={true}
            />

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              <div className="text-center p-2 sm:p-3 rounded-lg bg-white/5">
                <p className="text-xs text-muted-foreground mb-1">Volume</p>
                <p className="font-mono font-semibold text-foreground text-sm sm:text-base">
                  {formatVolume(market.volume)}
                </p>
              </div>
              <div className="text-center p-2 sm:p-3 rounded-lg bg-white/5">
                <p className="text-xs text-muted-foreground mb-1">Resolves</p>
                <p className="font-mono font-semibold text-foreground text-sm sm:text-base">
                  {formatDate(market.resolutionDate)}
                </p>
              </div>
              <div className="text-center p-2 sm:p-3 rounded-lg bg-white/5">
                <p className="text-xs text-muted-foreground mb-1">Time left</p>
                <p className="font-mono font-semibold text-foreground flex items-center justify-center gap-1 text-sm sm:text-base">
                  <Clock className="h-3 w-3" />
                  {getTimeUntil(market.resolutionDate)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
