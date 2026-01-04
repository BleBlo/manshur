"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Shield } from "lucide-react";

export default function AMLPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="h-8 w-8 text-emerald-500" />
            <h1 className="text-3xl font-bold text-foreground">AML Policy</h1>
          </div>
          <p className="text-muted-foreground mb-8">Anti-Money Laundering & Counter-Terrorist Financing Policy</p>
          <p className="text-muted-foreground mb-8 text-sm">Last updated: December 12, 2025</p>

          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">1. Purpose</h2>
              <p className="text-muted-foreground leading-relaxed">
                6265 Labs is committed to preventing money laundering, terrorist financing, and other financial crimes. This policy outlines our procedures to comply with applicable anti-money laundering (AML) laws and regulations.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">2. Regulatory Framework</h2>
              <p className="text-muted-foreground leading-relaxed">
                MANSHUR is designed to operate under the regulatory framework of the UAE General Commercial Gaming Regulatory Authority (GCGRA). Our platform is built to comply with GCGRA AML regulations, UAE Central Bank requirements, FATF recommendations, and applicable international standards.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">3. Customer Due Diligence (CDD)</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>We conduct thorough customer due diligence including:</p>
                <div>
                  <h3 className="text-white font-medium mb-2">Identity Verification</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Government-issued photo ID</li>
                    <li>Proof of address</li>
                    <li>Selfie verification</li>
                    <li>Source of funds documentation (for high-value accounts)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-white font-medium mb-2">Enhanced Due Diligence (EDD)</h3>
                  <p>Additional verification for:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Politically Exposed Persons (PEPs)</li>
                    <li>High-risk jurisdictions</li>
                    <li>Unusual transaction patterns</li>
                    <li>Large deposits or withdrawals</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">4. Transaction Monitoring</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                We employ automated systems to monitor transactions for suspicious activity, including:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-muted-foreground">
                <li>Large or unusual deposits/withdrawals</li>
                <li>Rapid movement of funds</li>
                <li>Transactions inconsistent with user profile</li>
                <li>Structuring to avoid thresholds</li>
                <li>Connections to sanctioned parties</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">5. Sanctions Compliance</h2>
              <p className="text-muted-foreground leading-relaxed">
                We screen all users against sanctions lists including OFAC, UN, EU, and UAE sanctions. Users from sanctioned countries or on sanctions lists are prohibited from using MANSHUR.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">6. Suspicious Activity Reporting</h2>
              <p className="text-muted-foreground leading-relaxed">
                We file Suspicious Activity Reports (SARs) with relevant authorities when we detect potentially suspicious activity. We are prohibited from informing users if a SAR has been filed.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">7. Record Keeping</h2>
              <p className="text-muted-foreground leading-relaxed">
                We maintain records of all customer identification, transactions, and compliance activities for a minimum of 5 years after account closure or transaction completion.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">8. Staff Training</h2>
              <p className="text-muted-foreground leading-relaxed">
                All employees receive regular AML training covering identification of suspicious activity, reporting procedures, and regulatory updates.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">9. Prohibited Activities</h2>
              <div className="text-muted-foreground leading-relaxed">
                <p className="mb-3">The following are strictly prohibited on MANSHUR:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Using the platform for money laundering</li>
                  <li>Funding accounts with proceeds of crime</li>
                  <li>Operating accounts on behalf of sanctioned parties</li>
                  <li>Providing false identity documents</li>
                  <li>Circumventing deposit/withdrawal limits</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">10. Compliance Officer</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our designated Money Laundering Reporting Officer (MLRO) oversees AML compliance. For compliance inquiries, contact{" "}
                <a href="mailto:compliance@manshur.com" className="text-white hover:underline">
                  compliance@manshur.com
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
