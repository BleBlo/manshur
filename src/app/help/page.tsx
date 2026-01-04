"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Search,
  ChevronDown,
  ChevronUp,
  BookOpen,
  CreditCard,
  TrendingUp,
  Shield,
  Settings,
  HelpCircle,
  Brain,
  Lightbulb,
  FileText,
  Trophy,
} from "lucide-react";
import { helpCategories, helpArticles } from "@/lib/help-articles";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  CreditCard,
  TrendingUp,
  Shield,
  Settings,
};

const faqs = [
  {
    question: "Is trading on MANSHUR legal?",
    answer: "MANSHUR is designed for regulation under the UAE General Commercial Gaming Regulatory Authority (GCGRA) framework. We are building the first compliant prediction market for the MENA region. Please check your local laws before trading.",
  },
  {
    question: "What is the minimum deposit?",
    answer: "The minimum deposit is $10 for card payments and $50 for bank transfers. Crypto deposits have no minimum. There is no maximum deposit limit for verified accounts.",
  },
  {
    question: "How long do withdrawals take?",
    answer: "Crypto withdrawals are processed within 1 hour. Bank transfers take 2-5 business days. Card withdrawals take 3-5 business days. Large withdrawals over $10,000 may require additional verification.",
  },
  {
    question: "Are there any trading fees?",
    answer: "MANSHUR charges zero trading fees. We make money from the spread in our market making operations. What you see is what you get. No hidden fees, ever.",
  },
  {
    question: "How are market outcomes determined?",
    answer: "Market outcomes are determined based on publicly verifiable information from reputable sources. Our resolution team follows strict criteria outlined in each market's rules. Results are typically published within 24 hours of the resolution date.",
  },
  {
    question: "Can I cancel a trade?",
    answer: "Once a trade is executed, it cannot be cancelled. However, you can always sell your position back to the market at the current price. Limit orders that haven't been filled can be cancelled at any time.",
  },
  {
    question: "What happens when my prediction is correct?",
    answer: "When a market resolves in your favor, your YES shares pay out $1.00 each. The returns are automatically credited to your cash balance and can be withdrawn or used for new positions immediately.",
  },
  {
    question: "Can I trade on my mobile device?",
    answer: "Yes! MANSHUR is fully responsive and works great on mobile browsers. Native iOS and Android apps are coming in Q1 2026 with features like push notifications and biometric authentication.",
  },
  {
    question: "What is Forecaster IQ and how is it calculated?",
    answer: "Forecaster IQ is your intelligence score on MANSHUR. It's calculated based on your prediction accuracy, the quality and impact of your intelligence briefs, and how often other forecasters find your reasoning valuable. Higher IQ means your insights carry more weight in the community.",
  },
  {
    question: "What are Intelligence Briefs?",
    answer: "Intelligence Briefs are the reasoning you share behind your predictions. When you make a forecast, you can explain your thesis: the data, news, or analysis that drives your decision. Quality briefs earn upvotes and boost your Forecaster IQ. The best briefs get featured and help the entire community make better predictions.",
  },
  {
    question: "How does Intelligence Capture™ work?",
    answer: "When you make a prediction, you can optionally share your reasoning by selecting tags (like 'Data Analysis', 'News/Events', or 'Domain Expertise') and writing a brief explanation. This intelligence is aggregated to show community sentiment and reasoning patterns, helping everyone understand not just what people predict, but why.",
  },
  {
    question: "What are Intelligence Rankings?",
    answer: "Intelligence Rankings showcase the top forecasters based on their Forecaster IQ scores. The rankings consider prediction accuracy, intelligence brief quality, and community engagement. Top-ranked forecasters get featured badges and early access to new features.",
  },
  {
    question: "How do I verify my identity (KYC)?",
    answer: "Identity verification requires a government-issued ID and proof of address. The process takes 5-10 minutes and is usually approved within 24 hours. Verified accounts have higher withdrawal limits and access to all features.",
  },
  {
    question: "Is my money safe on MANSHUR?",
    answer: "Yes. Customer funds are held in segregated accounts at regulated financial institutions. We use bank-grade encryption and are audited regularly. MANSHUR is fully insured against cyber risks.",
  },
  {
    question: "What countries can use MANSHUR?",
    answer: "MANSHUR is available in most countries worldwide. However, residents of the United States, France, and a few other jurisdictions cannot access the platform due to local regulations. See our Terms of Service for the full list.",
  },
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Filter articles based on search
  const filteredArticles = searchQuery
    ? Object.values(helpArticles).filter(
        (article) =>
          article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          article.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        {/* Hero */}
        <section className="bg-card/30 py-10 sm:py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">How can we help?</h1>
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for help articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 bg-card border-border/30 text-base sm:text-lg"
              />
            </div>

            {/* Search Results */}
            {searchQuery && (
              <div className="max-w-xl mx-auto mt-4 text-left">
                {filteredArticles.length > 0 ? (
                  <Card className="p-2 border-border/30 bg-card divide-y divide-border/30">
                    {filteredArticles.slice(0, 6).map((article) => (
                      <Link
                        key={article.slug}
                        href={`/help/${article.categorySlug}/${article.slug}`}
                        className="block p-3 hover:bg-white/5 transition-colors rounded"
                      >
                        <p className="text-xs text-muted-foreground mb-1">
                          {article.category}
                        </p>
                        <p className="font-medium text-foreground">{article.title}</p>
                      </Link>
                    ))}
                    {filteredArticles.length > 6 && (
                      <p className="p-3 text-sm text-muted-foreground text-center">
                        +{filteredArticles.length - 6} more results
                      </p>
                    )}
                  </Card>
                ) : (
                  <Card className="p-4 border-border/30 bg-card text-center">
                    <p className="text-muted-foreground">
                      No articles found for &quot;{searchQuery}&quot;
                    </p>
                  </Card>
                )}
              </div>
            )}
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          {/* Categories */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-6">Browse by Topic</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {helpCategories.map((category) => {
                const IconComponent = iconMap[category.icon] || BookOpen;
                return (
                  <Card
                    key={category.id}
                    id={category.id}
                    className="p-6 border-border/30 bg-card hover:border-border/50 transition-colors"
                  >
                    <IconComponent className="h-8 w-8 text-white mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {category.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {category.description}
                    </p>
                    <ul className="space-y-2">
                      {category.articles.slice(0, 3).map((article) => (
                        <li key={article.slug}>
                          <Link
                            href={`/help/${category.id}/${article.slug}`}
                            className="text-sm text-muted-foreground hover:text-white transition-colors"
                          >
                            {article.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    {category.articles.length > 3 && (
                      <p className="mt-4 text-sm text-muted-foreground">
                        <Link
                          href={`/help/${category.id}/${category.articles[3].slug}`}
                          className="font-medium text-white hover:underline"
                        >
                          View all {category.articles.length} articles →
                        </Link>
                      </p>
                    )}
                  </Card>
                );
              })}
            </div>
          </section>

          {/* Intelligence System */}
          <section id="intelligence" className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-6">How Our Intelligence System Works</h2>
            <Card className="p-6 border-border/30 bg-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Brain className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Collective Intelligence</h3>
                  <p className="text-sm text-muted-foreground">What makes MANSHUR different from other prediction markets</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-1.5 rounded bg-white/5 shrink-0">
                      <Lightbulb className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">Intelligence Capture™</h4>
                      <p className="text-sm text-muted-foreground">
                        Share your reasoning with every trade. Select from tags like Data Analysis, News/Events, Domain Expertise, or Contrarian View. The more you share, the more IQ points you earn.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-1.5 rounded bg-white/5 shrink-0">
                      <FileText className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">Intelligence Briefs</h4>
                      <p className="text-sm text-muted-foreground">
                        Write detailed reasoning for your predictions. Quality briefs get upvoted by the community and featured on market pages, helping everyone make better decisions.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-1.5 rounded bg-white/5 shrink-0">
                      <Brain className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">Forecaster IQ</h4>
                      <p className="text-sm text-muted-foreground">
                        Your IQ score reflects prediction accuracy + reasoning quality. Levels: Novice (0-100), Analyst (101-300), Expert (301-600), Master (601-900), Grandmaster (901+).
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-1.5 rounded bg-white/5 shrink-0">
                      <Trophy className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">Intelligence Rankings</h4>
                      <p className="text-sm text-muted-foreground">
                        Compete for the top spots on our leaderboard. Higher ranks unlock badges, early feature access, and recognition as one of MANSHUR's top minds.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm text-foreground">
                  <strong>Why this matters:</strong> Traditional prediction markets only tell you what people think. MANSHUR tells you why. This collective intelligence helps everyone make better predictions and creates a knowledge base that grows with every forecast.
                </p>
              </div>
            </Card>
          </section>

          {/* Popular Articles */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-6">Popular Articles</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "what-are-prediction-markets",
                "yes-no-shares",
                "first-trade",
                "placing-trade",
                "resolution-process",
                "fees",
              ].map((slug) => {
                const article = helpArticles[slug];
                if (!article) return null;
                return (
                  <Link key={slug} href={`/help/${article.categorySlug}/${article.slug}`}>
                    <Card className="p-5 border-border/30 bg-card hover:border-border/50 transition-colors h-full">
                      <p className="text-xs text-muted-foreground mb-2">
                        {article.category}
                      </p>
                      <h3 className="font-semibold text-foreground mb-2">
                        {article.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {article.description}
                      </p>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* FAQs */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <Card key={index} className="border-border/30 bg-card overflow-hidden">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full p-4 flex items-center justify-between text-left"
                  >
                    <span className="font-medium text-foreground">{faq.question}</span>
                    {expandedFaq === index ? (
                      <ChevronUp className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    )}
                  </button>
                  {expandedFaq === index && (
                    <div className="px-4 pb-4">
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </section>

          {/* Still Need Help */}
          <section className="mt-16 text-center">
            <Card className="p-8 border-border/30 bg-card">
              <HelpCircle className="h-12 w-12 text-white mx-auto mb-4" />
              <h2 className="text-xl font-bold text-foreground mb-2">Still need help?</h2>
              <p className="text-muted-foreground mb-6">
                Our support team is available 24/7 to assist you.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-black font-medium hover:bg-white/90 transition-colors"
              >
                Contact Support
              </Link>
            </Card>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
