"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const steps = [
  {
    number: 1,
    title: "Predict",
    description: "Buy YES or NO contracts on real-world events",
    color: "bg-blue-500",
  },
  {
    number: 2,
    title: "Reason",
    description: "Share WHY you're making this prediction",
    tags: ["Data", "News", "Analysis"],
    color: "bg-purple-500",
  },
  {
    number: 3,
    title: "Resolve",
    description: "Markets settle based on real outcomes",
    color: "bg-amber-500",
  },
  {
    number: 4,
    title: "Learn",
    description: "See which reasoning led to correct predictions",
    color: "bg-emerald-500",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-16 md:py-20 rounded-2xl bg-zinc-900/50 border border-border/20 px-6 md:px-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          How Collective Intelligence Works
        </h2>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
          Every prediction makes the platform smarter
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step) => (
          <Card
            key={step.number}
            className="relative p-6 bg-card/50 border-border/30 group"
          >
            {/* Step number */}
            <div
              className={`inline-flex items-center justify-center h-10 w-10 rounded-full ${step.color} text-white font-bold text-lg mb-4`}
            >
              {step.number}
            </div>

            <h3 className="text-lg font-semibold text-foreground mb-2">
              {step.title}
            </h3>

            <p className="text-sm text-muted-foreground mb-3">
              {step.description}
            </p>

            {step.tags && (
              <div className="flex flex-wrap gap-1.5">
                {step.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="bg-white/5 text-muted-foreground text-xs"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* Connector line (hidden on mobile and last item) */}
            {step.number < 4 && (
              <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border/30" />
            )}
          </Card>
        ))}
      </div>

      <p className="text-center mt-12 text-lg md:text-xl text-muted-foreground">
        The result:{" "}
        <span className="text-foreground font-medium">
          A platform that gets smarter with every prediction.
        </span>
      </p>
    </section>
  );
}
