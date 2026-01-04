"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <h1 className="text-3xl font-bold text-foreground mb-2">Terms of Service</h1>
          <p className="text-muted-foreground mb-8">Last updated: December 12, 2025</p>

          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing or using MANSHUR (&quot;the Platform&quot;), operated by 6265 Labs, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">2. Eligibility</h2>
              <p className="text-muted-foreground leading-relaxed">
                You must be at least 18 years old and reside in a jurisdiction where prediction market trading is legal to use MANSHUR. By using our platform, you represent and warrant that you meet these eligibility requirements.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">3. Account Registration</h2>
              <p className="text-muted-foreground leading-relaxed">
                To access certain features, you must create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account. You agree to provide accurate, current, and complete information during registration.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">4. Trading Rules</h2>
              <div className="text-muted-foreground leading-relaxed space-y-3">
                <p>When trading on MANSHUR, you agree to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Trade only with funds you can afford to lose</li>
                  <li>Not engage in market manipulation or fraudulent activities</li>
                  <li>Not use automated trading systems without prior authorization</li>
                  <li>Comply with all applicable laws and regulations</li>
                  <li>Not share inside information or trade on non-public information</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">5. Market Resolution</h2>
              <p className="text-muted-foreground leading-relaxed">
                MANSHUR determines market outcomes based on publicly verifiable information from reputable sources. Our resolution decisions are final. In cases of ambiguity, we may void markets and return funds to traders.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">6. Fees and Payments</h2>
              <p className="text-muted-foreground leading-relaxed">
                MANSHUR charges zero trading fees. Deposits and withdrawals may be subject to third-party processing fees. All transactions are in USD or USD-equivalent stablecoins.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">7. Intellectual Property</h2>
              <p className="text-muted-foreground leading-relaxed">
                All content, features, and functionality on MANSHUR are owned by 6265 Labs and are protected by international copyright, trademark, and other intellectual property laws.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">8. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                MANSHUR and 6265 Labs shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the platform, including but not limited to trading losses.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">9. Termination</h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to suspend or terminate your account at any time for violations of these terms or for any other reason at our sole discretion. Upon termination, your right to use the platform ceases immediately.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">10. Governing Law</h2>
              <p className="text-muted-foreground leading-relaxed">
                These terms are governed by the laws of the United Arab Emirates. MANSHUR is designed to operate under the regulatory framework of the UAE General Commercial Gaming Regulatory Authority (GCGRA). Any disputes shall be resolved in the courts of the UAE.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">11. Contact</h2>
              <p className="text-muted-foreground leading-relaxed">
                For questions about these Terms of Service, please contact us at{" "}
                <a href="mailto:legal@manshur.com" className="text-white hover:underline">
                  legal@manshur.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
