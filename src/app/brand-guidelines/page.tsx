"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Printer, Download, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

// Color swatch component
function ColorSwatch({
  name,
  hex,
  rgb,
  usage
}: {
  name: string;
  hex: string;
  rgb: string;
  usage: string;
}) {
  return (
    <div className="flex items-center gap-4 p-3 bg-card/50 rounded-lg border border-border/50">
      <div
        className="w-12 h-12 rounded-lg border border-border/50 flex-shrink-0"
        style={{ backgroundColor: hex }}
      />
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-foreground text-sm">{name}</p>
        <p className="text-xs text-muted-foreground font-mono">{hex}</p>
        <p className="text-xs text-muted-foreground">{rgb}</p>
      </div>
      <p className="text-xs text-muted-foreground max-w-32 text-right hidden sm:block">{usage}</p>
    </div>
  );
}

export default function BrandGuidelinesPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="no-print">
        <Navbar />
      </div>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 no-print">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Brand Guidelines</h1>
            <p className="text-muted-foreground">Official brand standards for Manshur</p>
          </div>
          <Button onClick={handlePrint} variant="outline" className="gap-2">
            <Printer className="h-4 w-4" />
            Print
          </Button>
        </div>

        {/* Print Header */}
        <div className="hidden print:block mb-8">
          <h1 className="text-3xl font-bold mb-2">MANSHUR Brand Guidelines</h1>
          <p className="text-gray-600">Official brand standards and usage rules</p>
        </div>

        {/* Brand Overview */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">Brand Overview</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-foreground mb-2">Company Name</h3>
              <p className="text-muted-foreground mb-4">
                <span className="text-foreground font-medium">Manshur</span> (منشور in Arabic)
              </p>

              <h3 className="font-semibold text-foreground mb-2">Tagline</h3>
              <p className="text-muted-foreground mb-4">
                &quot;See the future clearly&quot;
              </p>

              <h3 className="font-semibold text-foreground mb-2">Description</h3>
              <p className="text-muted-foreground">
                The first prediction market platform for MENA. Manshur enables users to
                trade on real-world event outcomes, aggregating collective intelligence
                to produce accurate probability forecasts.
              </p>
            </div>
            <div className="bg-card/50 rounded-xl p-6 border border-border/50 flex items-center justify-center">
              <div className="text-center">
                <svg viewBox="0 0 60 50" className="h-16 w-20 mx-auto mb-3">
                  <path d="M5 45L22 10L39 45H5Z" fill="white" stroke="white" strokeWidth="1"/>
                  <path d="M11 40L22 18L33 40H11Z" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5"/>
                  <rect x="36" y="15" width="20" height="5" fill="#EF4444" rx="0.5"/>
                  <rect x="38" y="21" width="18" height="5" fill="#F97316" rx="0.5"/>
                  <rect x="39" y="27" width="17" height="5" fill="#EAB308" rx="0.5"/>
                  <rect x="38" y="33" width="18" height="5" fill="#22C55E" rx="0.5"/>
                  <rect x="36" y="39" width="20" height="5" fill="#3B82F6" rx="0.5"/>
                </svg>
                <p className="text-xl font-bold tracking-wider text-foreground">MANSHUR</p>
                <p className="text-xs text-muted-foreground mt-1">See the future clearly</p>
              </div>
            </div>
          </div>
        </section>

        {/* Logo Usage */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">Logo Usage</h2>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl p-6 flex items-center justify-center">
              <svg viewBox="0 0 200 50" className="h-12 w-48">
                <path d="M5 40L20 10L35 40H5Z" fill="#000000"/>
                <rect x="32" y="14" width="14" height="4" fill="#EF4444"/>
                <rect x="34" y="19" width="12" height="4" fill="#F97316"/>
                <rect x="35" y="24" width="11" height="4" fill="#EAB308"/>
                <rect x="34" y="29" width="12" height="4" fill="#22C55E"/>
                <rect x="32" y="34" width="14" height="4" fill="#3B82F6"/>
                <text x="55" y="32" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="700" fill="#000000" letterSpacing="2">MANSHUR</text>
              </svg>
            </div>
            <div className="bg-black rounded-xl p-6 flex items-center justify-center border border-border">
              <svg viewBox="0 0 200 50" className="h-12 w-48">
                <path d="M5 40L20 10L35 40H5Z" fill="#FFFFFF"/>
                <rect x="32" y="14" width="14" height="4" fill="#EF4444"/>
                <rect x="34" y="19" width="12" height="4" fill="#F97316"/>
                <rect x="35" y="24" width="11" height="4" fill="#EAB308"/>
                <rect x="34" y="29" width="12" height="4" fill="#22C55E"/>
                <rect x="32" y="34" width="14" height="4" fill="#3B82F6"/>
                <text x="55" y="32" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="700" fill="#FFFFFF" letterSpacing="2">MANSHUR</text>
              </svg>
            </div>
          </div>
          <p className="text-sm text-muted-foreground text-center mb-6">
            Dark logo for light backgrounds (left) • Light logo for dark backgrounds (right)
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card/50 rounded-xl p-6 border border-border/50">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Check className="h-5 w-5 text-[#10B981]" />
                Do
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-0.5">•</span>
                  Use official logo files from the press kit
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-0.5">•</span>
                  Maintain minimum clear space (height of &quot;M&quot; on all sides)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-0.5">•</span>
                  Use dark logo on light backgrounds
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-0.5">•</span>
                  Use light logo on dark backgrounds
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-0.5">•</span>
                  Keep minimum size of 120px wide (digital) or 1 inch (print)
                </li>
              </ul>
            </div>
            <div className="bg-card/50 rounded-xl p-6 border border-border/50">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <X className="h-5 w-5 text-[#F43F5E]" />
                Don&apos;t
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-[#F43F5E] mt-0.5">•</span>
                  Stretch, rotate, or distort the logo
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F43F5E] mt-0.5">•</span>
                  Change the logo colors
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F43F5E] mt-0.5">•</span>
                  Add shadows, gradients, or effects
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F43F5E] mt-0.5">•</span>
                  Place logo on busy or patterned backgrounds
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F43F5E] mt-0.5">•</span>
                  Recreate logo in different fonts
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Color Palette */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">Color Palette</h2>

          <h3 className="font-semibold text-foreground mb-3">Primary Colors</h3>
          <div className="grid md:grid-cols-2 gap-3 mb-6">
            <ColorSwatch name="Background" hex="#09090B" rgb="RGB(9, 9, 11)" usage="Primary background" />
            <ColorSwatch name="Foreground" hex="#FFFFFF" rgb="RGB(255, 255, 255)" usage="Primary text" />
            <ColorSwatch name="YES / Positive" hex="#10B981" rgb="RGB(16, 185, 129)" usage="YES buttons, positive indicators" />
            <ColorSwatch name="NO / Negative" hex="#F43F5E" rgb="RGB(244, 63, 94)" usage="NO buttons, negative indicators" />
          </div>

          <h3 className="font-semibold text-foreground mb-3">Rainbow Gradient (Logo)</h3>
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {[
              { name: "Red", hex: "#EF4444" },
              { name: "Orange", hex: "#F97316" },
              { name: "Yellow", hex: "#EAB308" },
              { name: "Green", hex: "#22C55E" },
              { name: "Blue", hex: "#3B82F6" },
              { name: "Purple", hex: "#A855F7" },
            ].map((color) => (
              <div key={color.name} className="text-center flex-shrink-0">
                <div
                  className="w-16 h-16 rounded-lg mb-2 border border-border/50"
                  style={{ backgroundColor: color.hex }}
                />
                <p className="text-xs text-muted-foreground">{color.name}</p>
                <p className="text-xs font-mono text-muted-foreground">{color.hex}</p>
              </div>
            ))}
          </div>

          <h3 className="font-semibold text-foreground mb-3">Secondary Colors</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <ColorSwatch name="Cards" hex="#111111" rgb="RGB(17, 17, 17)" usage="Card backgrounds" />
            <ColorSwatch name="Borders" hex="#262626" rgb="RGB(38, 38, 38)" usage="Subtle borders" />
            <ColorSwatch name="Muted Text" hex="#A1A1AA" rgb="RGB(161, 161, 170)" usage="Secondary text" />
            <ColorSwatch name="Subtle" hex="#71717A" rgb="RGB(113, 113, 122)" usage="Tertiary text" />
          </div>
        </section>

        {/* Typography */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">Typography</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card/50 rounded-xl p-6 border border-border/50">
              <h3 className="font-semibold text-foreground mb-4">Primary Font: Inter</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-2xl font-bold text-foreground">Headings Bold (700)</p>
                  <p className="text-xs text-muted-foreground">Used for page titles and section headers</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-foreground">Buttons Semi-Bold (600)</p>
                  <p className="text-xs text-muted-foreground">Used for buttons and emphasis</p>
                </div>
                <div>
                  <p className="text-base text-foreground">Body Regular (400)</p>
                  <p className="text-xs text-muted-foreground">Used for body text and descriptions</p>
                </div>
              </div>
            </div>
            <div className="bg-card/50 rounded-xl p-6 border border-border/50">
              <h3 className="font-semibold text-foreground mb-4">Monospace: JetBrains Mono</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-2xl font-mono text-foreground">$1,234,567</p>
                  <p className="text-xs text-muted-foreground">Used for prices and volumes</p>
                </div>
                <div>
                  <p className="text-lg font-mono text-foreground">65¢ / 35¢</p>
                  <p className="text-xs text-muted-foreground">Used for contract prices</p>
                </div>
                <div>
                  <p className="text-base font-mono text-foreground">78.5%</p>
                  <p className="text-xs text-muted-foreground">Used for percentages and probabilities</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Voice & Tone */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">Voice & Tone</h2>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              { trait: "Professional", desc: "Trustworthy and expert, but accessible to all users" },
              { trait: "Confident", desc: "Assured in our technology, but never arrogant" },
              { trait: "Clear", desc: "Avoid jargon; explain complex concepts simply" },
              { trait: "Forward-looking", desc: "Focus on possibilities and the future" },
            ].map((item) => (
              <div key={item.trait} className="bg-card/50 rounded-lg p-4 border border-border/50">
                <p className="font-semibold text-foreground mb-1">{item.trait}</p>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Download Section */}
        <section className="bg-card/30 rounded-xl p-8 border border-border/50 text-center no-print">
          <h2 className="text-xl font-bold text-foreground mb-2">Download Brand Assets</h2>
          <p className="text-muted-foreground mb-6">
            Get the complete press kit with logos, guidelines, and media resources.
          </p>
          <a
            href="/press-kit/logos/manshur-logo-light.svg"
            download
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-white/90 transition-colors"
          >
            <Download className="h-4 w-4" />
            Download Logo (SVG)
          </a>
          <p className="text-sm text-muted-foreground mt-4">
            Visit <a href="/press" className="text-white hover:underline">/press</a> for the complete press kit.
          </p>
        </section>

        {/* Legal */}
        <section className="mt-12 text-center">
          <p className="text-xs text-muted-foreground">
            © 2025 6265Lab. All rights reserved. Manshur and the Manshur logo are trademarks of 6265Lab.
          </p>
        </section>
      </main>

      <div className="no-print">
        <Footer />
      </div>

      {/* Print styles */}
      <style jsx global>{`
        @media print {
          .no-print {
            display: none !important;
          }

          body {
            background: white !important;
            color: black !important;
          }

          .text-foreground {
            color: black !important;
          }

          .text-muted-foreground {
            color: #666 !important;
          }

          .bg-card\\/50, .bg-card\\/30 {
            background: #f5f5f5 !important;
          }

          @page {
            margin: 1in;
          }
        }
      `}</style>
    </div>
  );
}
