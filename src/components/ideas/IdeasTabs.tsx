"use client";

import { cn } from "@/lib/utils";

export type IdeasTab = "ideas" | "live-trades" | "market-builder";

interface IdeasTabsProps {
  activeTab: IdeasTab;
  onTabChange: (tab: IdeasTab) => void;
}

const tabs: { id: IdeasTab; label: string }[] = [
  { id: "ideas", label: "Ideas" },
  { id: "live-trades", label: "Live Trades" },
  { id: "market-builder", label: "Market Builder" },
];

export function IdeasTabs({ activeTab, onTabChange }: IdeasTabsProps) {
  return (
    <div className="flex border-b border-border/30">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            "flex-1 sm:flex-initial px-4 sm:px-6 py-3 text-sm font-medium transition-colors relative",
            activeTab === tab.id
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-white/5"
          )}
        >
          {tab.label}
          {activeTab === tab.id && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
      ))}
    </div>
  );
}
