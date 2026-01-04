"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

// Core pillars - simplified from 6 categories to 4 main concepts
const TECHNOLOGY_PILLARS = [
  {
    id: "reasoning",
    title: "Structured Reasoning",
    count: 5,
    description: "Multi-stage analysis with verification and self-critique",
    techniques: [
      "Superforecasting principles (Tetlock)",
      "Metacognitive prompting",
      "Chain of verification",
      "Devil's advocate critique",
      "Abstention protocols",
    ],
  },
  {
    id: "debate",
    title: "Multi-Agent Debate",
    count: 3,
    description: "Adversarial reasoning between specialized agents",
    techniques: [
      "Believer vs Skeptic architecture",
      "Anti-sycophancy mechanisms",
      "Consensus aggregation",
    ],
  },
  {
    id: "calibration",
    title: "Statistical Calibration",
    count: 5,
    description: "Mathematical guarantees on prediction intervals",
    techniques: [
      "Conformal prediction (90% coverage)",
      "Temperature scaling",
      "Self-consistency sampling",
      "Extremization",
      "Top-K confidence",
    ],
  },
  {
    id: "execution",
    title: "Execution & Learning",
    count: 6,
    description: "Intelligent routing, risk management, and continuous improvement",
    techniques: [
      "Smart model routing",
      "LLM cascade architecture",
      "Kelly criterion sizing",
      "DPO learning from outcomes",
      "Real-time telemetry",
      "Automated risk controls",
    ],
  },
];

export function TechniqueGrid() {
  const [expandedPillar, setExpandedPillar] = useState<string | null>(null);

  return (
    <section id="technology" className="py-24">
      {/* Section Header - SpaceX style */}
      <div className="max-w-3xl mx-auto text-center mb-20">
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500 mb-4">
          Technology
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mb-6">
          19 Research-Backed Techniques
        </h2>
        <p className="text-lg text-zinc-400 leading-relaxed">
          Each technique is grounded in peer-reviewed research from leading AI
          and forecasting labs. Combined, they deliver consistent edge over market prices.
        </p>
      </div>

      {/* Four Pillars Grid */}
      <div className="grid md:grid-cols-2 gap-px bg-zinc-800/50 border border-zinc-800">
        {TECHNOLOGY_PILLARS.map((pillar) => (
          <div
            key={pillar.id}
            className="bg-background p-8 md:p-12 cursor-pointer group"
            onClick={() =>
              setExpandedPillar(expandedPillar === pillar.id ? null : pillar.id)
            }
          >
            {/* Pillar Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-2 group-hover:text-white transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-sm text-zinc-500">
                  {pillar.count} techniques
                </p>
              </div>
              <ChevronDown
                className={`h-5 w-5 text-zinc-600 transition-transform ${
                  expandedPillar === pillar.id ? "rotate-180" : ""
                }`}
              />
            </div>

            {/* Description */}
            <p className="text-zinc-400 mb-4">{pillar.description}</p>

            {/* Techniques List - Expandable */}
            <div
              className={`overflow-hidden transition-all duration-300 ${
                expandedPillar === pillar.id ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="pt-4 border-t border-zinc-800">
                <ul className="space-y-2">
                  {pillar.techniques.map((technique, i) => (
                    <li
                      key={i}
                      className="text-sm text-zinc-500 flex items-center gap-2"
                    >
                      <span className="h-1 w-1 rounded-full bg-zinc-600" />
                      {technique}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Stats - Clean */}
      <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto text-center">
        <div>
          <p className="text-3xl md:text-4xl font-light text-foreground">15</p>
          <p className="text-xs text-zinc-500 uppercase tracking-wider mt-1">
            Academic Papers
          </p>
        </div>
        <div>
          <p className="text-3xl md:text-4xl font-light text-foreground">23-43%</p>
          <p className="text-xs text-zinc-500 uppercase tracking-wider mt-1">
            Improvement
          </p>
        </div>
        <div>
          <p className="text-3xl md:text-4xl font-light text-foreground">1000+</p>
          <p className="text-xs text-zinc-500 uppercase tracking-wider mt-1">
            Markets Tested
          </p>
        </div>
      </div>
    </section>
  );
}
