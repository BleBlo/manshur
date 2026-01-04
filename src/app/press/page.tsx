"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { ManshurLogo } from "@/components/layout/Navbar";
import {
  Download,
  Mail,
  ExternalLink,
  FileText,
  Image,
  Palette,
  User,
  Newspaper,
  Share2,
} from "lucide-react";

const pressReleases = [
  {
    date: "2025-12-10",
    title: "MANSHUR Announces Beta Launch of AI-Powered Prediction Market Platform",
    excerpt: "6265Lab unveils MANSHUR, an innovative prediction market platform featuring proprietary reasoning capture technology and AI-driven market insights.",
  },
  {
    date: "2025-11-15",
    title: "6265Lab Founder Files Third Provisional Patent for Multi-Agent Trading Systems",
    excerpt: "Saif Khalfan Almazrouei's latest patent covers novel approaches to AI-powered market making and collective intelligence aggregation.",
  },
  {
    date: "2025-10-20",
    title: "MANSHUR Selected for Abu Dhabi Hub71 Accelerator Program",
    excerpt: "The prediction market startup joins Abu Dhabi's flagship tech accelerator, receiving mentorship and resources for MENA expansion.",
  },
  {
    date: "2025-09-01",
    title: "6265Lab Announces MANSHUR: A New Approach to Prediction Markets",
    excerpt: "Former ADIA technologist launches startup to bring institutional-grade forecasting tools to retail traders worldwide.",
  },
];

const mediaFeatures = [
  {
    outlet: "Wired Middle East",
    title: "The UW-Madison Student Building Abu Dhabi's Answer to Polymarket",
    date: "2025-11-28",
    url: "#",
  },
  {
    outlet: "TechCrunch",
    title: "Prediction Markets Heat Up as MANSHUR Brings AI to Forecasting",
    date: "2025-11-10",
    url: "#",
  },
  {
    outlet: "The National (UAE)",
    title: "Emirati Founder's Prediction Market Startup Pursues GCGRA License",
    date: "2025-10-25",
    url: "#",
  },
  {
    outlet: "Startup MGZN",
    title: "How 6265Lab is Rethinking Prediction Markets with AI",
    date: "2025-10-15",
    url: "#",
  },
  {
    outlet: "Hub71 Blog",
    title: "Meet MANSHUR: Prediction Markets Powered by Collective Intelligence",
    date: "2025-10-01",
    url: "#",
  },
];

const pressKitAssets = [
  {
    category: "Logos",
    icon: Image,
    items: [
      { name: "Logo (Light/Dark BG)", file: "/press-kit/logos/manshur-logo-light.svg" },
      { name: "Logo (Dark/Light BG)", file: "/press-kit/logos/manshur-logo-dark.svg" },
      { name: "Icon Only", file: "/press-kit/logos/manshur-icon-only.svg" },
      { name: "Wordmark", file: "/press-kit/logos/manshur-wordmark.svg" },
      { name: "Logo with Tagline", file: "/press-kit/logos/manshur-logo-with-tagline.svg" },
    ],
  },
  {
    category: "Documents",
    icon: FileText,
    items: [
      { name: "Fact Sheet", file: "/press-kit/fact-sheet/manshur-fact-sheet.txt" },
      { name: "Founder Bio", file: "/press-kit/executive-bios/saif-khalfan-almazrouei-bio.txt" },
      { name: "Press Release Template", file: "/press-kit/press-releases/2025-12-launch-announcement.txt" },
      { name: "README", file: "/press-kit/README.txt" },
    ],
  },
  {
    category: "Screenshots",
    icon: Image,
    items: [
      { name: "Homepage", file: "/press-kit/screenshots/manshur-homepage.svg" },
      { name: "Markets Page", file: "/press-kit/screenshots/manshur-markets.svg" },
      { name: "Trading Interface", file: "/press-kit/screenshots/manshur-trading.svg" },
      { name: "Portfolio", file: "/press-kit/screenshots/manshur-portfolio.svg" },
      { name: "Leaderboard", file: "/press-kit/screenshots/manshur-leaderboard.svg" },
    ],
  },
  {
    category: "Social Media",
    icon: Share2,
    items: [
      { name: "Twitter/X Banner", file: "/press-kit/social-media/manshur-twitter-banner.svg" },
      { name: "LinkedIn Banner", file: "/press-kit/social-media/manshur-linkedin-banner.svg" },
      { name: "OG Image", file: "/press-kit/social-media/manshur-og-image.svg" },
    ],
  },
];

export default function PressPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-12">
          <div className="mb-12">
            <h1 className="text-3xl font-bold text-foreground mb-4">Press & Media</h1>
            <p className="text-muted-foreground">
              News, press releases, and media resources from MANSHUR.
            </p>
          </div>

          {/* Press Contact */}
          <Card className="p-6 mb-12 border-border/30 bg-card">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-foreground mb-2">Media Inquiries</h2>
                <p className="text-muted-foreground">
                  For press inquiries, interviews, or media requests, please contact our communications team.
                </p>
              </div>
              <a
                href="mailto:saif6265@outlook.com"
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-black font-medium hover:bg-white/90 transition-colors whitespace-nowrap"
              >
                <Mail className="h-4 w-4" />
                saif6265@outlook.com
              </a>
            </div>
          </Card>

          {/* Press Kit Section - NEW */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Press Kit</h2>

            {/* Main Download Card */}
            <Card className="p-8 border-border/30 bg-card mb-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Download Complete Press Kit</h3>
                  <p className="text-muted-foreground mb-6">
                    Get all our official logos, brand guidelines, screenshots, fact sheets, and media resources in one package.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="/press-kit/logos/manshur-logo-light.svg"
                      download
                      className="flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-black font-medium hover:bg-white/90 transition-colors"
                    >
                      <Download className="h-4 w-4" />
                      Download Logo (SVG)
                    </a>
                    <a
                      href="/brand-guidelines"
                      className="flex items-center gap-2 px-6 py-3 rounded-lg border border-border/50 text-foreground font-medium hover:bg-white/10 transition-colors"
                    >
                      <Palette className="h-4 w-4" />
                      Brand Guidelines
                    </a>
                  </div>
                </div>
                <div className="flex items-center justify-center p-8 bg-black rounded-xl border border-border/30">
                  <div className="text-center">
                    <ManshurLogo className="h-20 w-24 mx-auto mb-4" />
                    <span className="text-2xl font-bold tracking-wider text-white">MANSHUR</span>
                    <p className="text-sm text-muted-foreground mt-1">See the future clearly</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick Downloads Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {pressKitAssets.map((category) => (
                <Card key={category.category} className="p-5 border-border/30 bg-card">
                  <div className="flex items-center gap-2 mb-4">
                    <category.icon className="h-5 w-5 text-muted-foreground" />
                    <h4 className="font-semibold text-foreground">{category.category}</h4>
                  </div>
                  <ul className="space-y-2">
                    {category.items.map((item) => (
                      <li key={item.name}>
                        <a
                          href={item.file}
                          download
                          className="flex items-center justify-between text-sm text-muted-foreground hover:text-foreground transition-colors group"
                        >
                          <span>{item.name}</span>
                          <Download className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </section>

          {/* Press Releases */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Press Releases</h2>
            <div className="space-y-4">
              {pressReleases.map((release, index) => (
                <Card
                  key={index}
                  className="p-6 border-border/30 bg-card hover:border-border/50 transition-colors cursor-pointer"
                >
                  <p className="text-sm text-muted-foreground mb-2">
                    {new Date(release.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{release.title}</h3>
                  <p className="text-muted-foreground">{release.excerpt}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* Media Coverage */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Media Coverage</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {mediaFeatures.map((feature, index) => (
                <Card
                  key={index}
                  className="p-6 border-border/30 bg-card hover:border-border/50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-white mb-1">{feature.outlet}</p>
                      <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {new Date(feature.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <a
                      href={feature.url}
                      className="text-muted-foreground hover:text-white transition-colors"
                    >
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* Company Facts */}
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Company Facts</h2>
            <Card className="p-6 border-border/30 bg-card">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Company Name</p>
                    <p className="font-medium text-foreground">6265Lab</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Product</p>
                    <p className="font-medium text-foreground">MANSHUR Prediction Markets</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Founded</p>
                    <p className="font-medium text-foreground">2025</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Founder</p>
                    <p className="font-medium text-foreground">Saif Khalfan Almazrouei</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Headquarters</p>
                    <p className="font-medium text-foreground">Abu Dhabi, UAE (Planned)</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Target Regulator</p>
                    <p className="font-medium text-foreground">UAE General Commercial Gaming Regulatory Authority (GCGRA)</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Stage</p>
                    <p className="font-medium text-foreground">Beta / Seeking Investment</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Patents</p>
                    <p className="font-medium text-foreground">3 Provisional Patents Filed</p>
                  </div>
                </div>
              </div>
            </Card>
          </section>

          {/* Quick Links */}
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Quick Links</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              <a
                href="/brand-guidelines"
                className="flex items-center gap-3 p-4 rounded-lg border border-border/30 bg-card hover:border-border/50 transition-colors"
              >
                <Palette className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium text-foreground">Brand Guidelines</span>
              </a>
              <a
                href="/one-pager"
                className="flex items-center gap-3 p-4 rounded-lg border border-border/30 bg-card hover:border-border/50 transition-colors"
              >
                <FileText className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium text-foreground">One-Pager</span>
              </a>
              <a
                href="/about"
                className="flex items-center gap-3 p-4 rounded-lg border border-border/30 bg-card hover:border-border/50 transition-colors"
              >
                <User className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium text-foreground">About / Team</span>
              </a>
              <a
                href="/press-kit/fact-sheet/manshur-fact-sheet.txt"
                download
                className="flex items-center gap-3 p-4 rounded-lg border border-border/30 bg-card hover:border-border/50 transition-colors"
              >
                <Newspaper className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium text-foreground">Fact Sheet</span>
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
