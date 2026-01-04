import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  EngineHero,
  TechniqueGrid,
  HowItWorks,
  ResultsSection,
  CTASection,
  LiveMarkets,
} from "@/components/kalshi-engine";

export const metadata: Metadata = {
  title: "Optic Engine | MANSHUR",
  description:
    "Multi-agent prediction intelligence. 19 research-backed AI techniques for prediction market trading with 90% coverage guarantees.",
};

export default function KalshiEnginePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero - Brand identity & value proposition */}
        <EngineHero />

        {/* Main Content - Clean sections with consistent styling */}
        <div className="container mx-auto px-4">
          {/* Live Markets - Real Kalshi data */}
          <LiveMarkets />

          {/* Technology - 19 Techniques in 4 pillars */}
          <TechniqueGrid />

          {/* Architecture - How it works pipeline */}
          <HowItWorks />

          {/* Results - Performance & Calibration combined */}
          <ResultsSection />

          {/* CTA - Get started */}
          <CTASection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
