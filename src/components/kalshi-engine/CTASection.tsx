"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section id="cta" className="py-24 border-t border-zinc-900">
      {/* Main CTA - SpaceX style: bold, minimal */}
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500 mb-4">
          Get Started
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mb-6">
          See the Engine in Action
        </h2>
        <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto mb-12">
          Watch live predictions, explore our calibration data, or schedule a demo
          to discuss integration with your trading infrastructure.
        </p>

        {/* Primary CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link href="/engine-dashboard">
            <Button
              size="lg"
              className="px-8 h-14 text-base bg-white text-black hover:bg-zinc-200 rounded-none font-medium tracking-wide min-w-[200px]"
            >
              OPEN DASHBOARD
              <ArrowRight className="ml-3 h-4 w-4" />
            </Button>
          </Link>
          <a href="mailto:saif6265@outlook.com">
            <Button
              size="lg"
              variant="outline"
              className="px-8 h-14 text-base border-zinc-700 hover:bg-zinc-900 rounded-none font-medium tracking-wide min-w-[200px]"
            >
              REQUEST DEMO
            </Button>
          </a>
        </div>

        {/* Credibility stats - SpaceX style */}
        <div className="grid grid-cols-3 gap-px bg-zinc-800 border border-zinc-800 max-w-xl mx-auto mb-16">
          <div className="bg-background py-6 px-4 text-center">
            <p className="text-2xl md:text-3xl font-light text-foreground">3</p>
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider mt-1">Patents Filed</p>
          </div>
          <div className="bg-background py-6 px-4 text-center">
            <p className="text-2xl md:text-3xl font-light text-foreground">15</p>
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider mt-1">Academic Papers</p>
          </div>
          <div className="bg-background py-6 px-4 text-center">
            <p className="text-2xl md:text-3xl font-light text-foreground">68%</p>
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider mt-1">Win Rate</p>
          </div>
        </div>
      </div>

      {/* Secondary Resources - Clean grid */}
      <div className="grid md:grid-cols-3 gap-px bg-zinc-800 border border-zinc-800 max-w-4xl mx-auto">
        <a
          href="#"
          className="bg-background p-8 hover:bg-zinc-950 transition-colors group"
        >
          <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Documentation</p>
          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-white transition-colors">
            Technical Whitepaper
          </h3>
          <p className="text-sm text-zinc-500 leading-relaxed">
            Deep dive into our 19 techniques with academic citations and empirical results.
          </p>
        </a>

        <Link
          href="/api-docs"
          className="bg-background p-8 hover:bg-zinc-950 transition-colors group"
        >
          <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Integration</p>
          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-white transition-colors">
            API Reference
          </h3>
          <p className="text-sm text-zinc-500 leading-relaxed">
            REST API documentation for integrating predictions into your systems.
          </p>
        </Link>

        <a
          href="mailto:saif6265@outlook.com"
          className="bg-background p-8 hover:bg-zinc-950 transition-colors group"
        >
          <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Contact</p>
          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-white transition-colors">
            Talk to Founder
          </h3>
          <p className="text-sm text-zinc-500 leading-relaxed">
            Questions about the technology? Reach out directly to discuss.
          </p>
        </a>
      </div>

      {/* Footer */}
      <div className="mt-16 text-center">
        <p className="text-xs text-zinc-600">
          A 6265labs product &middot; Patent-pending technology &middot; Built in Abu Dhabi
        </p>
      </div>
    </section>
  );
}
