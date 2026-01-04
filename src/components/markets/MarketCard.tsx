"use client";

import Link from "next/link";
import Image from "next/image";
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
  Plus,
  Bot,
  Landmark,
  Coins,
  Brain,
} from "lucide-react";
import { Market } from "@/lib/types";
import { formatVolume, getTimeUntil } from "@/lib/mockData";
import { MiniPriceChart } from "./PriceChart";

const categoryIcons: Record<string, React.ReactNode> = {
  economics: <TrendingUp className="h-4 w-4" />,
  politics: <Landmark className="h-4 w-4" />,
  sports: <Trophy className="h-4 w-4" />,
  crypto: <Bitcoin className="h-4 w-4" />,
  tech: <Cpu className="h-4 w-4" />,
  world: <Globe className="h-4 w-4" />,
  entertainment: <Film className="h-4 w-4" />,
};

const iconComponents: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp className="h-4 w-4" />,
  Building2: <Building2 className="h-4 w-4" />,
  Trophy: <Trophy className="h-4 w-4" />,
  Bitcoin: <Bitcoin className="h-4 w-4" />,
  Cpu: <Cpu className="h-4 w-4" />,
  Globe: <Globe className="h-4 w-4" />,
  Film: <Film className="h-4 w-4" />,
  Bot: <Bot className="h-4 w-4" />,
  Landmark: <Landmark className="h-4 w-4" />,
  Coins: <Coins className="h-4 w-4" />,
};

interface MarketCardProps {
  market: Market;
}

export function MarketCard({ market }: MarketCardProps) {
  const topOutcomes = market.outcomes.slice(0, 2);
  const moreCount = market.outcomes.length - 2;

  return (
    <Card className="group relative flex flex-col overflow-hidden bg-card hover:bg-card/80 transition-all duration-200 border-border/30 hover:border-border/60">
      <Link href={`/markets/${market.slug}`} className="flex flex-col h-full">
        {/* Header with image/icon and badges */}
        <div className="flex items-start justify-between p-4 pb-2">
          <div className="relative h-10 w-10 rounded-lg overflow-hidden bg-secondary flex-shrink-0">
            {market.image ? (
              <>
                <Image
                  src={market.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="40px"
                />
                {/* Subtle overlay for consistency */}
                <div className="absolute inset-0 bg-black/10" />
              </>
            ) : (
              <div className="h-full w-full flex items-center justify-center text-muted-foreground">
                {market.icon ? iconComponents[market.icon] : categoryIcons[market.category] || <Globe className="h-4 w-4" />}
              </div>
            )}
          </div>
          <div className="flex gap-1.5">
            {market.isNew && (
              <Badge className="bg-white/10 text-white border-0 text-xs font-medium">
                NEW
              </Badge>
            )}
          </div>
        </div>

        {/* Question */}
        <div className="px-4 pb-3">
          <h3 className="text-sm font-semibold text-card-foreground line-clamp-2 group-hover:text-white transition-colors">
            {market.question}
          </h3>
        </div>

        {/* Outcomes */}
        <div className="flex-1 px-4 space-y-2">
          {topOutcomes.map((outcome) => (
            <div
              key={outcome.id}
              className="flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm text-muted-foreground truncate max-w-[100px]">
                  {outcome.name}
                </span>
                <span className="font-mono text-sm font-semibold text-card-foreground">
                  {Math.round(outcome.probability * 100)}%
                </span>
              </div>
              <div className="flex gap-1.5" onClick={(e) => e.preventDefault()}>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 px-2 text-xs bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 hover:text-emerald-300 border-0"
                >
                  Yes {outcome.yesPrice}¢
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 px-2 text-xs bg-rose-500/15 text-rose-400 hover:bg-rose-500/25 hover:text-rose-300 border-0"
                >
                  No {outcome.noPrice}¢
                </Button>
              </div>
            </div>
          ))}
          {moreCount > 0 && (
            <p className="text-xs text-muted-foreground">
              +{moreCount} more outcome{moreCount > 1 ? "s" : ""}
            </p>
          )}
        </div>

        {/* Mini Chart */}
        <div className="px-4 py-2">
          <div className="h-10 w-full">
            <MiniPriceChart
              marketSlug={market.slug}
              category={market.category}
              currentPrice={topOutcomes[0]?.yesPrice || 50}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-3 mt-auto border-t border-border/30">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="font-mono font-medium">{formatVolume(market.volume)}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {getTimeUntil(market.resolutionDate)}
            </span>
            {market.intelligenceBriefs && market.intelligenceBriefs > 0 && (
              <span className="flex items-center gap-1 text-primary">
                <Brain className="h-3 w-3" />
                {market.intelligenceBriefs}
              </span>
            )}
          </div>
          <Button
            size="icon"
            variant="ghost"
            className="h-7 w-7 text-muted-foreground hover:text-white"
            onClick={(e) => {
              e.preventDefault();
              // Add to watchlist
            }}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </Link>
    </Card>
  );
}
