"use client";

import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import {
  Brain,
  Shield,
  FileText,
  Globe,
  GraduationCap,
  Building2,
  Mail,
  Linkedin,
  Users,
  Lightbulb,
  Scale,
} from "lucide-react";

const values = [
  {
    icon: Brain,
    title: "Collective Intelligence",
    description:
      "The best predictions emerge when diverse minds share not just their forecasts, but their reasoning.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description:
      "Transparent markets, fair resolution, and regulatory compliance are non-negotiable.",
  },
  {
    icon: FileText,
    title: "Knowledge Capture",
    description:
      "Every trade generates intelligence. Every prediction contributes to collective wisdom.",
  },
  {
    icon: Users,
    title: "Accessibility",
    description:
      "Anyone should be able to contribute their intelligence and learn from others.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        {/* Hero */}
        <section className="bg-card/30 py-10 sm:py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="flex justify-center mb-6">
              <div className="p-3 rounded-xl bg-primary/10">
                <Brain className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
              The Prediction Market Powered by Collective Intelligence
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              MANSHUR captures not just predictions, but the reasoning behind them.
              We&apos;re building the world&apos;s first intelligence network where every trade generates knowledge.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          {/* Leadership */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-6">Leadership</h2>
            <p className="text-muted-foreground mb-8">
              The minds building the future of collective intelligence
            </p>

            {/* Founder */}
            <Card className="p-6 md:p-8 border-border/30 bg-card mb-6">
              <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                {/* Photo */}
                <div className="flex-shrink-0 mx-auto md:mx-0">
                  <div className="relative w-48 h-60 md:w-56 md:h-72 rounded-xl overflow-hidden border border-border/50">
                    <Image
                      src="/images/team/saif-founder.png"
                      alt="Saif Khalfan Almazrouei - Founder & CEO"
                      fill
                      className="object-cover object-top"
                      priority
                    />
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl md:text-2xl font-bold text-foreground mb-1">
                    Saif Khalfan Almazrouei
                  </h3>
                  <p className="text-white font-medium mb-4">Founder & CEO</p>

                  <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border/50 text-sm text-muted-foreground">
                      <Globe className="w-3.5 h-3.5" />
                      UAE National
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border/50 text-sm text-muted-foreground">
                      <GraduationCap className="w-3.5 h-3.5" />
                      UW-Madison &apos;26
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border/50 text-sm text-muted-foreground">
                      <FileText className="w-3.5 h-3.5" />
                      3 Patents Filed
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border/50 text-sm text-muted-foreground">
                      <Building2 className="w-3.5 h-3.5" />
                      ADIA Alumni
                    </span>
                  </div>

                  <div className="space-y-3 text-muted-foreground">
                    <p>
                      UAE National and triple-major student at the University of Wisconsin-Madison
                      (Computer Science, Data Science, Information Science), graduating December 2026.
                    </p>
                    <p>
                      During my internship at Abu Dhabi Investment Authority, I developed AI-powered
                      research tools including the PRISM system that achieved 96% reduction in data
                      processing time.
                    </p>
                    <p>
                      Holder of three provisional patents in AI-powered trading systems and multi-agent
                      architectures. Building MANSHUR to bring institutional-grade prediction markets
                      to the MENA region.
                    </p>
                  </div>

                  <div className="flex justify-center md:justify-start gap-3 mt-6">
                    <a
                      href="mailto:saif6265@outlook.com"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border/50 text-muted-foreground hover:text-white hover:bg-white/5 transition-colors text-sm"
                    >
                      <Mail className="w-4 h-4" />
                      Contact
                    </a>
                    <a
                      href="https://linkedin.com/in/saif-almazrouei"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border/50 text-muted-foreground hover:text-white hover:bg-white/5 transition-colors text-sm"
                    >
                      <Linkedin className="w-4 h-4" />
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </Card>

            {/* Advisor */}
            <Card className="p-6 border-border/30 bg-card">
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                {/* Photo */}
                <div className="flex-shrink-0">
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-border/50">
                    <Image
                      src="/images/team/abdulla-alzaabi.png"
                      alt="Abdulla Mohamed Albakr - Strategic Advisor"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Info */}
                <div className="text-center sm:text-left flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                    <h4 className="text-lg font-semibold text-foreground">
                      Abdulla Mohamed Albakr
                    </h4>
                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded text-xs text-muted-foreground border border-border/50">
                      Strategic Advisor
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Economics & Real Estate student at Wisconsin School of Business (#1 Real Estate program).
                    UAE Government Scholar with focus on economic policy and sustainable investment.
                  </p>
                  <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full border border-border/50 text-xs text-muted-foreground">
                      <Globe className="w-3 h-3" />
                      UAE National
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full border border-border/50 text-xs text-muted-foreground">
                      <GraduationCap className="w-3 h-3" />
                      WSB 28
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full border border-border/50 text-xs text-muted-foreground">
                      <Building2 className="w-3 h-3" />
                      UAE Government Scholar
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </section>

          {/* Our Story */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10">
                <Lightbulb className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Our Story</h2>
            </div>

            <Card className="p-6 border-border/30 bg-card">
              <div className="space-y-4 text-muted-foreground">
                <p>
                  MANSHUR was founded in 2024 by Saif Khalfan Almazrouei, driven by a simple belief:
                  the best predictions come from collective intelligence, from diverse minds sharing not
                  just their forecasts, but their reasoning.
                </p>
                <p>
                  Traditional forecasting is broken. Experts have incentives to be provocative, not
                  accurate. Polls capture stated preferences, not revealed ones. AI models hallucinate.
                  And prediction markets? They tell you <em>what</em> people think, but not <em>why</em>.
                </p>
                <p>
                  MANSHUR changes this. Our Intelligence Capture™ system collects the reasoning behind
                  every prediction: the data analysis, news insights, domain expertise, and contrarian views
                  that drive forecasts. This creates a living knowledge network that gets smarter
                  with every prediction.
                </p>
                <p>
                  Drawing on experience building AI-powered financial tools at Abu Dhabi Investment
                  Authority and research in multi-agent AI systems, MANSHUR combines cutting-edge
                  technology with deep market understanding. Based in Abu Dhabi and pursuing GCGRA
                  Internet Gaming licensing, we&apos;re building the first regulated prediction market
                  in the MENA region.
                </p>
              </div>
            </Card>
          </section>

          {/* Philosophy Section */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10">
                <Scale className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Why Financial Stakes?</h2>
            </div>

            <Card className="p-6 border-border/30 bg-card">
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Talk is cheap. When predictions cost nothing, people say what sounds smart, not what
                  they actually believe. Polls capture stated preferences. Social media rewards hot takes.
                  AI models sound confident while hallucinating.
                </p>
                <p className="text-foreground font-medium">
                  Financial stakes change everything.
                </p>
                <p>
                  When someone puts real money behind a prediction, they&apos;re revealing what they
                  actually believe. They&apos;ve done the research. They&apos;ve weighed the evidence.
                  They have skin in the game.
                </p>
                <p>
                  This is the same principle behind why stock prices contain information: real stakes
                  create real signals. MANSHUR captures those signals, plus the reasoning behind them,
                  to build something that doesn&apos;t exist anywhere else:{" "}
                  <span className="text-primary font-medium">
                    a structured map of what the world actually believes about the future.
                  </span>
                </p>
                <p>
                  The money isn&apos;t the product. The money is the truth mechanism.
                  What we&apos;re building is collective intelligence infrastructure.
                </p>
              </div>
            </Card>
          </section>

          {/* Values */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-6">Our Values</h2>
            <p className="text-muted-foreground mb-8">
              The principles that guide everything we build
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {values.map((value) => (
                <Card
                  key={value.title}
                  className="p-6 border-border/30 bg-card hover:border-border/50 transition-colors"
                >
                  <value.icon className="h-8 w-8 text-white mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* Stats */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-6">Intelligence Network</h2>
            <p className="text-muted-foreground mb-8">
              Building the future of collective forecasting
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="p-6 border-border/30 bg-card text-center">
                <p className="text-3xl md:text-4xl font-bold font-mono text-foreground">100+</p>
                <p className="text-sm text-muted-foreground">Markets</p>
              </Card>
              <Card className="p-6 border-border/30 bg-card text-center">
                <p className="text-3xl md:text-4xl font-bold font-mono text-foreground">7</p>
                <p className="text-sm text-muted-foreground">Categories</p>
              </Card>
              <Card className="p-6 border-border/30 bg-card text-center">
                <p className="text-3xl md:text-4xl font-bold font-mono text-foreground">1st</p>
                <p className="text-sm text-muted-foreground">MENA Platform</p>
              </Card>
              <Card className="p-6 border-border/30 bg-card text-center">
                <p className="text-3xl md:text-4xl font-bold font-mono text-foreground">∞</p>
                <p className="text-sm text-muted-foreground">Insights</p>
              </Card>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center">
            <Card className="p-8 border-border/30 bg-card">
              <h2 className="text-xl font-bold text-foreground mb-2">Get in Touch</h2>
              <p className="text-muted-foreground mb-6">
                Interested in investing, partnering, or learning more about MANSHUR?
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="mailto:saif6265@outlook.com"
                  className="px-6 py-3 rounded-lg bg-white text-black font-medium hover:bg-white/90 transition-colors"
                >
                  Contact Founder
                </a>
                <Link
                  href="/careers"
                  className="px-6 py-3 rounded-lg border border-border/50 text-foreground font-medium hover:bg-white/10 transition-colors"
                >
                  Join the Team
                </Link>
              </div>
              <p className="text-sm text-muted-foreground mt-6">
                A 6265labs product
              </p>
            </Card>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
