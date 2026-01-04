"use client";

import Link from "next/link";
import { Market } from "@/lib/types";
import { MarketCard } from "./MarketCard";
import { ArrowRight } from "lucide-react";

interface MarketGridProps {
  markets: Market[];
  title?: string;
  showMore?: boolean;
  category?: string;
  viewAllHref?: string;
}

export function MarketGrid({ markets, title, showMore, category, viewAllHref }: MarketGridProps) {
  // Determine the "View all" link
  const viewAllLink = viewAllHref
    ? viewAllHref
    : category
      ? `/markets?category=${category}`
      : "/markets";

  return (
    <section>
      {title && (
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">{title}</h2>
          {showMore && (
            <Link
              href={viewAllLink}
              className="group flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground font-medium transition-colors"
            >
              View all
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {markets.map((market) => (
          <MarketCard key={market.id} market={market} />
        ))}
      </div>
    </section>
  );
}
