"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowDown } from "lucide-react";
import { engineAPI } from "@/lib/kalshi-engine/api";

export function EngineHero() {
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    engineAPI
      .health()
      .then(() => setIsLive(true))
      .catch(() => setIsLive(false));
  }, []);

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden">
      {/* Minimal gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-zinc-950/50" />

      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:100px_100px]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Status indicator - minimal */}
        <div className="flex justify-center mb-16">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className={`h-1.5 w-1.5 rounded-full ${isLive ? "bg-emerald-500" : "bg-zinc-500"}`} />
            <span className="uppercase tracking-[0.2em] text-xs">
              {isLive ? "System Active" : "System Offline"}
            </span>
          </div>
        </div>

        {/* Main content - SpaceX style: big, bold, clear */}
        <div className="text-center max-w-4xl mx-auto">
          {/* Brand name */}
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight text-foreground mb-6">
            OPTIC
          </h1>

          {/* Tagline - clear value proposition */}
          <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground font-light tracking-wide mb-8">
            Multi-Agent Prediction Intelligence
          </p>

          {/* The meaning - brand story */}
          <div className="max-w-2xl mx-auto mb-16">
            <p className="text-sm md:text-base text-zinc-500 leading-relaxed">
              Precision vision for prediction markets.
              <br className="hidden md:block" />
              Multi-agent intelligence with mathematical rigor.
            </p>
          </div>

          {/* Key metrics - clean, SpaceX-style */}
          <div className="grid grid-cols-3 gap-8 md:gap-16 max-w-2xl mx-auto mb-16">
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-light text-foreground tracking-tight">68%</p>
              <p className="text-xs md:text-sm text-zinc-500 uppercase tracking-wider mt-2">Win Rate</p>
            </div>
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-light text-foreground tracking-tight">19</p>
              <p className="text-xs md:text-sm text-zinc-500 uppercase tracking-wider mt-2">Techniques</p>
            </div>
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-light text-foreground tracking-tight">90%</p>
              <p className="text-xs md:text-sm text-zinc-500 uppercase tracking-wider mt-2">Coverage</p>
            </div>
          </div>

          {/* CTAs - minimal, purposeful */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/engine-dashboard">
              <Button
                size="lg"
                className="px-8 h-14 text-base bg-white text-black hover:bg-zinc-200 rounded-none font-medium tracking-wide"
              >
                VIEW DASHBOARD
                <ArrowRight className="ml-3 h-4 w-4" />
              </Button>
            </Link>
            <Link href="#technology">
              <Button
                size="lg"
                variant="outline"
                className="px-8 h-14 text-base border-zinc-700 hover:bg-zinc-900 rounded-none font-medium tracking-wide"
              >
                HOW IT WORKS
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
