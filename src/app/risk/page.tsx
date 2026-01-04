"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AlertTriangle } from "lucide-react";

export default function RiskPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="h-8 w-8 text-yellow-500" />
            <h1 className="text-3xl font-bold text-foreground">Risk Disclosure</h1>
          </div>
          <p className="text-muted-foreground mb-8">Last updated: December 12, 2025</p>

          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mb-8">
            <p className="text-yellow-400 font-medium">
              Trading prediction markets involves substantial risk of loss and is not suitable for all investors. Please read this disclosure carefully before trading.
            </p>
          </div>

          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">1. General Risk Warning</h2>
              <p className="text-muted-foreground leading-relaxed">
                Prediction markets are speculative instruments. You should only trade with money you can afford to lose entirely. Past performance is not indicative of future results. The value of your positions can go to zero.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">2. Types of Risks</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-white font-medium mb-2">Market Risk</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Markets can move against your position at any time. Events may resolve differently than expected, resulting in total loss of your investment.
                  </p>
                </div>
                <div>
                  <h3 className="text-white font-medium mb-2">Liquidity Risk</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    You may not be able to exit positions at desired prices due to lack of buyers or sellers. Illiquid markets may have wide bid-ask spreads.
                  </p>
                </div>
                <div>
                  <h3 className="text-white font-medium mb-2">Resolution Risk</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Market outcomes are determined by MANSHUR based on publicly available information. Resolution decisions are final and may differ from your interpretation.
                  </p>
                </div>
                <div>
                  <h3 className="text-white font-medium mb-2">Operational Risk</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Technical failures, system outages, or cyber attacks could affect your ability to trade or access your funds.
                  </p>
                </div>
                <div>
                  <h3 className="text-white font-medium mb-2">Regulatory Risk</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Changes in laws or regulations could affect the availability of our services in your jurisdiction or the tax treatment of your gains.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">3. No Investment Advice</h2>
              <p className="text-muted-foreground leading-relaxed">
                Nothing on MANSHUR constitutes investment, legal, tax, or financial advice. We do not recommend any particular trades or strategies. You are solely responsible for your trading decisions.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">4. Probability Estimates</h2>
              <p className="text-muted-foreground leading-relaxed">
                Market prices reflect the collective opinion of traders and should not be interpreted as objective probabilities. Markets can be wrong. High-probability outcomes can fail to occur.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">5. Leverage and Concentration</h2>
              <p className="text-muted-foreground leading-relaxed">
                Concentrating your portfolio in a small number of markets or outcomes increases risk. We recommend diversifying across multiple markets and maintaining appropriate position sizes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">6. Emotional and Psychological Risks</h2>
              <p className="text-muted-foreground leading-relaxed">
                Trading can be emotionally challenging. Fear, greed, and overconfidence can lead to poor decisions. If you feel trading is affecting your mental health or relationships, please seek help.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">7. Tax Implications</h2>
              <p className="text-muted-foreground leading-relaxed">
                Trading gains may be taxable in your jurisdiction. You are responsible for reporting and paying any applicable taxes. We recommend consulting a tax professional.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">8. Acknowledgment</h2>
              <p className="text-muted-foreground leading-relaxed">
                By using MANSHUR, you acknowledge that you have read, understood, and accept these risks. You confirm that trading prediction markets is legal in your jurisdiction and that you are making your own independent trading decisions.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
