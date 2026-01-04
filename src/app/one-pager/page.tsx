/**
 * MANSHUR One-Pager - Leave-Behind Document for ADIA Demo
 *
 * BRAND IDENTITY:
 * - Logo: White triangle prism with rainbow light dispersion (Atari-style bars)
 * - Background: Pure black (#000000)
 * - Text: White (#FFFFFF)
 * - Rainbow: Red, Orange, Yellow, Green, Blue
 * - Trading: Emerald (YES), Rose (NO)
 * - Fonts: Inter + JetBrains Mono
 *
 * HOW TO USE:
 * 1. Access: http://localhost:3000/one-pager
 * 2. Print: Click the "Print / Save as PDF" button, or use Ctrl+P (Cmd+P on Mac)
 * 3. Save as PDF: In the print dialog, select "Save as PDF" as the destination
 *
 * PRINT SETTINGS RECOMMENDED:
 * - Paper size: A4 or Letter
 * - Margins: None or Minimum
 * - Background graphics: ON (required for dark theme)
 */

"use client";

import { Printer, Download } from "lucide-react";
import Image from "next/image";
import { ManshurLogo } from "@/components/layout/Navbar";

export default function OnePagerPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* Print Button - Hidden when printing */}
      <div className="no-print fixed top-6 right-6 z-50 flex gap-3">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-5 py-2.5 bg-white text-black rounded-lg hover:bg-white/90 transition-colors font-semibold shadow-lg"
        >
          <Printer className="h-4 w-4" />
          Print / Save as PDF
        </button>
      </div>

      {/* Screen Preview Label */}
      <div className="no-print fixed top-6 left-6 z-50">
        <span className="px-4 py-2 bg-[#111] text-[#A1A1AA] text-xs rounded-full border border-[#262626]">
          Preview Mode - Use Ctrl+P to print
        </span>
      </div>

      {/* Main Document - Dark Theme */}
      <div className="one-pager-document bg-black text-white">

        {/* Header with Logo */}
        <header className="flex items-center justify-between pb-3 mb-4 border-b-2 border-gradient">
          <div className="flex items-center gap-3">
            <ManshurLogo className="h-10 w-12" />
            <div>
              <h1 className="text-2xl font-bold tracking-wider">MANSHUR</h1>
              <p className="text-sm text-[#A1A1AA]">Powered by Collective Intelligence</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold rainbow-text-static">The First Intelligence-Driven</p>
            <p className="text-sm font-semibold rainbow-text-static">Prediction Market for MENA</p>
          </div>
        </header>

        {/* Row 1: What is Manshur + The Opportunity */}
        <div className="grid grid-cols-2 gap-5 mb-4">
          {/* What is Manshur */}
          <section>
            <h2 className="section-title">What is Manshur?</h2>
            <p className="text-sm text-[#A1A1AA] mb-3">
              The prediction market that captures not just predictions, but the reasoning behind them.
              We&apos;re building the world&apos;s first intelligence network where every trade generates knowledge.
            </p>
            <div className="bg-[#111] rounded-lg p-3 border border-[#262626]">
              <p className="text-xs font-semibold mb-2 text-white">How it works:</p>
              <ul className="text-xs space-y-1.5 text-[#A1A1AA]">
                <li className="flex items-start gap-2">
                  <span className="text-[#22C55E]">•</span>
                  <span className="text-white font-medium">Predict</span> - Buy YES or NO on real-world events
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#3B82F6]">•</span>
                  <span className="text-white font-medium">Reason</span> - Share your intelligence brief (why)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#EAB308]">•</span>
                  <span className="text-white font-medium">Resolve</span> - Win $1.00 per correct contract
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F97316]">•</span>
                  <span className="text-white font-medium">Learn</span> - See what made predictions succeed
                </li>
              </ul>
            </div>
          </section>

          {/* The Opportunity */}
          <section>
            <h2 className="section-title">The Opportunity</h2>
            <div className="space-y-2.5">
              <div className="flex items-start gap-3">
                <span className="text-[#22C55E] font-bold text-sm mt-0.5">✓</span>
                <p className="text-sm text-[#A1A1AA]"><span className="text-white font-medium">UAE legalized commercial gaming</span> (Sept 2023)</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#22C55E] font-bold text-sm mt-0.5">✓</span>
                <p className="text-sm text-[#A1A1AA]"><span className="text-white font-medium">First gaming licenses issued</span> (2024)</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#22C55E] font-bold text-sm mt-0.5">✓</span>
                <p className="text-sm text-[#A1A1AA]"><span className="text-white font-medium">Zero prediction market competitors</span> in MENA</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#22C55E] font-bold text-sm mt-0.5">✓</span>
                <p className="text-sm text-[#A1A1AA]"><span className="text-white font-medium">$5-8B projected</span> UAE gaming market</p>
              </div>
              <div className="mt-4 p-3 bg-[#111] border border-[#262626] rounded-lg rainbow-border-bottom">
                <p className="text-sm font-semibold text-center text-white">
                  First-mover advantage available NOW
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Row 2: What We've Built */}
        <section className="mb-4">
          <h2 className="section-title">What We&apos;ve Built</h2>
          <div className="grid grid-cols-2 gap-4">
            {/* Frontend Platform */}
            <div className="bg-[#111] rounded-lg p-4 border border-[#262626]">
              <h3 className="font-semibold text-sm mb-2 text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#22C55E]"></span>
                Manshur Platform
              </h3>
              <ul className="text-xs space-y-1.5 text-[#A1A1AA]">
                <li>• 18 fully-designed pages, production-ready</li>
                <li>• 100+ prediction markets across 7 categories</li>
                <li>• Complete trading interface with live calculations</li>
                <li>• Intelligence Capture™ system (our moat)</li>
                <li>• Forecaster IQ, Intelligence Rankings</li>
                <li>• Designed for UAE GCGRA compliance</li>
              </ul>
            </div>

            {/* Trading Engine */}
            <div className="bg-[#111] rounded-lg p-4 border border-[#262626]">
              <h3 className="font-semibold text-sm mb-2 text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#3B82F6]"></span>
                Multi-Agent Trading Engine
              </h3>
              <ul className="text-xs space-y-1.5 text-[#A1A1AA]">
                <li>• AI system running 24/7 on US markets (Kalshi)</li>
                <li>• Scanner, Believer, Skeptic agent architecture</li>
                <li>• 62 alpha features, multi-source research</li>
                <li>• Proof that core technology works</li>
                <li>• Transferable to Manshur platform</li>
                <li>• 3 provisional patents filed</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Row 3: Differentiator + Team */}
        <div className="grid grid-cols-2 gap-5 mb-4">
          {/* Our Differentiator */}
          <section>
            <h2 className="section-title">Our Differentiator: Intelligence Capture™</h2>
            <p className="text-sm text-[#A1A1AA] mb-3">
              We don&apos;t just record <em className="text-white">what</em> users predict. We capture <em className="text-white">why</em>. This creates a living knowledge network.
            </p>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {[
                { label: "Data Analysis", color: "#3B82F6" },
                { label: "News/Events", color: "#22C55E" },
                { label: "Domain Expertise", color: "#A855F7" },
                { label: "Contrarian", color: "#EF4444" },
              ].map((tag) => (
                <span
                  key={tag.label}
                  className="px-2.5 py-1 text-xs rounded text-white font-medium"
                  style={{ backgroundColor: `${tag.color}20`, border: `1px solid ${tag.color}40` }}
                >
                  {tag.label}
                </span>
              ))}
            </div>
            <ul className="text-xs space-y-1.5 text-[#A1A1AA]">
              <li>• Intelligence Briefs explain prediction reasoning</li>
              <li>• Forecaster IQ tracks accuracy + contribution</li>
              <li>• Intelligence Rankings showcase top minds</li>
              <li>• Community learns from successful predictions</li>
            </ul>
          </section>

          {/* The Team */}
          <section>
            <h2 className="section-title">The Team</h2>

            {/* Founder */}
            <div className="mb-4">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-lg bg-[#111] border border-[#262626] overflow-hidden flex-shrink-0 relative">
                  <Image
                    src="/images/team/saif-founder.png"
                    alt="Saif Khalfan Almazrouei"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="font-semibold text-sm text-white">Saif Khalfan Almazrouei</p>
                  <p className="text-xs text-[#10B981] font-medium mb-1">Founder & CEO</p>
                  <ul className="text-xs text-[#A1A1AA] space-y-0.5">
                    <li>• UAE National</li>
                    <li>• ADIA Intern - Built PRISM AI system</li>
                    <li>• UW-Madison: CS, Data Science, Info Science</li>
                    <li>• 3 Patents Filed</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Advisor */}
            <div>
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-lg bg-[#111] border border-[#262626] flex items-center justify-center text-[#A1A1AA] font-bold text-sm flex-shrink-0">
                  AA
                </div>
                <div>
                  <p className="font-semibold text-sm text-white">Abdulla Mohamed Albakr</p>
                  <p className="text-xs text-[#A1A1AA] font-medium">Strategic Advisor</p>
                  <p className="text-xs text-[#A1A1AA]">Economics & Real Estate, UW-Madison</p>
                  <p className="text-xs text-[#A1A1AA]">UAE Government Scholar</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Row 4: What We're Looking For */}
        <section className="mb-3">
          <h2 className="section-title">What We&apos;re Looking For</h2>
          <div className="grid grid-cols-4 gap-3">
            {[
              { title: "Introductions", desc: "Licensed UAE gaming operators", color: "#EF4444" },
              { title: "Guidance", desc: "GCGRA regulatory pathway", color: "#F97316" },
              { title: "Connections", desc: "Hub71, Mubadala, partners", color: "#22C55E" },
              { title: "Advice", desc: "UAE market expertise", color: "#3B82F6" },
            ].map((item) => (
              <div
                key={item.title}
                className="text-center p-3 bg-[#111] rounded-lg border border-[#262626]"
                style={{ borderTopColor: item.color, borderTopWidth: '2px' }}
              >
                <p className="text-xs font-semibold text-white mb-1">{item.title}</p>
                <p className="text-[10px] text-[#A1A1AA]">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer: Contact + Legal */}
        <footer className="pt-3 border-t border-[#262626]">
          <div className="flex justify-between items-end">
            {/* Contact */}
            <div>
              <p className="text-xs font-semibold text-white mb-1">Contact</p>
              <p className="text-xs text-[#A1A1AA]">
                <span className="text-white font-medium">Saif Khalfan Almazrouei</span>
              </p>
              <p className="text-xs text-[#A1A1AA]">saif6265@outlook.com</p>
              <p className="text-xs text-[#A1A1AA]">+971 50 199 9047 (UAE) · +1 312 366 6300 (US)</p>
            </div>

            {/* Tagline */}
            <div className="text-right">
              <p className="text-sm font-semibold text-white mb-1">
                Built for UAE. Powered by Collective Intelligence. Ready to Launch.
              </p>
              <p className="text-[9px] text-[#71717A] max-w-xs">
                This document is for informational purposes only. Manshur is currently in development
                and not yet licensed to operate. A 6265Lab product.
              </p>
            </div>
          </div>

          {/* Rainbow bar at bottom */}
          <div className="mt-3 h-1 rounded-full rainbow-gradient"></div>
        </footer>
      </div>

      {/* Styles */}
      <style jsx global>{`
        /* Document container */
        .one-pager-document {
          max-width: 800px;
          margin: 0 auto;
          padding: 24px 32px;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 14px;
          line-height: 1.4;
          min-height: 100vh;
        }

        /* Section titles with rainbow left border */
        .section-title {
          font-size: 11px;
          font-weight: 700;
          color: #FFFFFF;
          margin-bottom: 8px;
          text-transform: uppercase;
          letter-spacing: 0.75px;
          padding-left: 10px;
          border-left: 3px solid;
          border-image: linear-gradient(180deg, #EF4444, #F97316, #EAB308, #22C55E, #3B82F6) 1;
        }

        /* Rainbow gradient */
        .rainbow-gradient {
          background: linear-gradient(90deg, #EF4444 0%, #F97316 20%, #EAB308 40%, #22C55E 60%, #3B82F6 80%, #A855F7 100%);
        }

        /* Rainbow text for print */
        .rainbow-text-static {
          background: linear-gradient(90deg, #EF4444 0%, #F97316 25%, #22C55E 50%, #3B82F6 75%, #A855F7 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Header border gradient */
        .border-gradient {
          border-image: linear-gradient(90deg, #EF4444, #F97316, #EAB308, #22C55E, #3B82F6, #A855F7) 1;
        }

        /* Rainbow bottom border */
        .rainbow-border-bottom {
          border-bottom: 2px solid transparent;
          border-image: linear-gradient(90deg, #EF4444, #F97316, #EAB308, #22C55E, #3B82F6) 1;
        }

        /* JetBrains Mono for numbers */
        .font-mono {
          font-family: 'JetBrains Mono', 'SF Mono', 'Consolas', monospace;
        }

        /* Screen-only styles */
        @media screen {
          body {
            background: #000000;
            padding: 80px 20px 40px;
          }

          .one-pager-document {
            box-shadow:
              0 0 0 1px rgba(255,255,255,0.1),
              0 25px 50px -12px rgba(0, 0, 0, 0.8);
            border-radius: 12px;
          }
        }

        /* Print styles - keeps dark theme */
        @media print {
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
          }

          html, body {
            background: #000000 !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          .no-print {
            display: none !important;
          }

          .one-pager-document {
            max-width: 100% !important;
            padding: 8mm 10mm !important;
            margin: 0 !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            min-height: auto !important;
            background: #000000 !important;
            line-height: 1.35 !important;
          }

          /* Force backgrounds to print */
          .bg-black { background-color: #000000 !important; }
          .bg-\\[\\#111\\] { background-color: #111111 !important; }

          /* Force text colors */
          .text-white { color: #FFFFFF !important; }
          .text-\\[\\#A1A1AA\\] { color: #A1A1AA !important; }
          .text-\\[\\#10B981\\] { color: #10B981 !important; }
          .text-\\[\\#F43F5E\\] { color: #F43F5E !important; }
          .text-\\[\\#22C55E\\] { color: #22C55E !important; }
          .text-\\[\\#3B82F6\\] { color: #3B82F6 !important; }

          /* Page settings */
          @page {
            size: A4;
            margin: 0;
          }

          /* Prevent page breaks */
          section, .grid, footer, header {
            page-break-inside: avoid;
          }
        }
      `}</style>
    </>
  );
}
