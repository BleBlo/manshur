"use client";

import { Brain, Shield, Trophy } from "lucide-react";

const badges = [
  {
    icon: Brain,
    title: "Collective Intelligence",
    subtitle: "Capture the WHY, not just WHAT",
  },
  {
    icon: Shield,
    title: "Built for Regulation",
    subtitle: "UAE GCGRA ready",
  },
  {
    icon: Trophy,
    title: "Intelligence Rankings",
    subtitle: "Reputation by reasoning",
  },
];

export function TrustBadges() {
  return (
    <div className="rounded-xl border border-border/30 bg-card/50 p-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {badges.map((badge) => (
          <div
            key={badge.title}
            className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white/70">
              <badge.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {badge.title}
              </p>
              <p className="text-xs text-muted-foreground">{badge.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
