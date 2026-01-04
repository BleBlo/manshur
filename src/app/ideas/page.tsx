"use client";

import { useState } from "react";
import { IdeasTabs, IdeasTab } from "@/components/ideas/IdeasTabs";
import { IdeasFeed } from "@/components/ideas/IdeasFeed";
import { LiveTradesFeed } from "@/components/ideas/LiveTradesFeed";
import { MarketBuilder, MarketBuilderData } from "@/components/ideas/MarketBuilder";
import { Card } from "@/components/ui/card";

export default function IdeasPage() {
  const [activeTab, setActiveTab] = useState<IdeasTab>("ideas");

  const handleMarketSubmit = (data: MarketBuilderData) => {
    console.log("Market proposal submitted:", data);
    // Handle market submission
  };

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <IdeasTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Tab Content */}
      {activeTab === "ideas" && <IdeasFeed />}

      {activeTab === "live-trades" && (
        <Card className="bg-card border-border/30 overflow-hidden">
          <LiveTradesFeed />
        </Card>
      )}

      {activeTab === "market-builder" && (
        <div className="space-y-6">
          <MarketBuilder onSubmit={handleMarketSubmit} />

          {/* Instructions */}
          <Card className="p-6 bg-card border-border/30">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              How Market Proposals Work
            </h3>
            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="flex gap-3">
                <span className="shrink-0 h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-medium">
                  1
                </span>
                <p>
                  <strong className="text-foreground">Submit your idea</strong> -
                  Propose a clear, verifiable question with resolution criteria.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="shrink-0 h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-medium">
                  2
                </span>
                <p>
                  <strong className="text-foreground">Community review</strong> -
                  Other users can upvote and comment on your proposal.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="shrink-0 h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-medium">
                  3
                </span>
                <p>
                  <strong className="text-foreground">Moderation</strong> - Our
                  team reviews popular proposals for clarity and feasibility.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="shrink-0 h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-medium">
                  4
                </span>
                <p>
                  <strong className="text-foreground">Market goes live</strong> -
                  Approved markets are launched for trading.
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
