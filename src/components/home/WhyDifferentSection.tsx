"use client";

import { Brain, Trophy, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Brain,
    title: "Intelligence Capture™",
    description:
      "Every trade includes reasoning. Quick tags + detailed thesis create a dataset of human forecasting intelligence.",
    gradient: "from-blue-500/20 to-purple-500/20",
  },
  {
    icon: Trophy,
    title: "Forecaster IQ",
    description:
      "Reputation based on reasoning quality, not just returns. Be recognized for HOW you think, not just accuracy.",
    gradient: "from-amber-500/20 to-orange-500/20",
  },
  {
    icon: TrendingUp,
    title: "Collective Insights",
    description:
      "See what the smartest predictors are thinking. Learn from the best reasoning, not just the best results.",
    gradient: "from-emerald-500/20 to-cyan-500/20",
  },
];

export function WhyDifferentSection() {
  return (
    <section className="py-16 md:py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Why Manshur is Different
        </h2>
        <p className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto">
          Other platforms show you probabilities.
          We show you <span className="text-foreground font-medium">why</span> people believe them, creating collective intelligence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card
              key={feature.title}
              className="relative p-6 bg-card border-border/30 overflow-hidden group hover:border-border/50 transition-colors"
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity`}
              />

              <div className="relative">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-white/10 mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
