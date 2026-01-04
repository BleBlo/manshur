"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-emerald-500/5 pointer-events-none" />

      <div className="relative text-center max-w-4xl mx-auto px-4">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Now Live in UAE
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight">
          See What the World Actually Believes
        </h1>

        {/* Subheading */}
        <p className="mt-4 text-xl md:text-2xl text-primary font-medium">
          Collective Intelligence Through Forecasts Backed by Real Stakes
        </p>

        {/* Description */}
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          When predictions cost money, honesty follows. We capture not just what people predict,
          but why they believe it.
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-white text-black hover:bg-white/90 h-12 px-8 text-base font-semibold">
            <Link href="/markets">
              Explore Markets
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-12 px-8 text-base border-border/50 hover:bg-white/5">
            <Link href="/about">
              <PlayCircle className="mr-2 h-5 w-5" />
              How It Works
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-foreground">100+</p>
            <p className="text-sm text-muted-foreground mt-1">Active Markets</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-foreground">7</p>
            <p className="text-sm text-muted-foreground mt-1">Categories</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-foreground">1st</p>
            <p className="text-sm text-muted-foreground mt-1">MENA Intelligence Platform</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-emerald-400">∞</p>
            <p className="text-sm text-muted-foreground mt-1">Insights Generated</p>
          </div>
        </div>
      </div>
    </section>
  );
}
