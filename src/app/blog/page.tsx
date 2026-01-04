"use client";

import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";

const featuredPost = {
  slug: "prediction-markets-explained",
  title: "Prediction Markets Explained: How Crowds Beat Experts",
  excerpt: "A deep dive into why prediction markets consistently outperform traditional forecasting methods, and how you can use them to make better decisions.",
  category: "Education",
  date: "2025-12-10",
  readTime: "8 min read",
  image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
  author: "Sarah Chen",
};

const posts = [
  {
    slug: "2024-election-postmortem",
    title: "2024 Election Postmortem: What the Markets Got Right",
    excerpt: "An analysis of prediction market accuracy during the 2024 US elections and key lessons for future political trading.",
    category: "Analysis",
    date: "2025-12-08",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=800&q=80",
    author: "Marcus Williams",
  },
  {
    slug: "fed-rate-predictions",
    title: "Trading Fed Rate Decisions: A Strategy Guide",
    excerpt: "How to interpret and trade Federal Reserve interest rate markets using economic indicators and Fed communications.",
    category: "Strategy",
    date: "2025-12-05",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&q=80",
    author: "James Liu",
  },
  {
    slug: "crypto-market-dynamics",
    title: "Bitcoin Price Prediction Markets: What Drives Them",
    excerpt: "Understanding the unique dynamics of cryptocurrency prediction markets including volatility patterns and correlation analysis.",
    category: "Crypto",
    date: "2025-12-03",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800&q=80",
    author: "Alex Patel",
  },
  {
    slug: "calibration-guide",
    title: "Improve Your Calibration: A Trader's Guide",
    excerpt: "Practical techniques for becoming a better forecaster and improving your win rate through systematic calibration training.",
    category: "Education",
    date: "2025-11-28",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    author: "Sarah Chen",
  },
  {
    slug: "forecasting-vs-gambling",
    title: "Forecasting vs Gambling: Why Stakes Create Truth",
    excerpt: "Understanding why financially-backed predictions produce more accurate forecasts than polls, experts, or casual opinions.",
    category: "Education",
    date: "2025-11-25",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1461896836934-28e4b76c30b0?w=800&q=80",
    author: "Omar Hassan",
  },
  {
    slug: "market-making-basics",
    title: "Introduction to Market Making on MANSHUR",
    excerpt: "How liquidity providers earn returns by facilitating trades and managing inventory risk in prediction markets.",
    category: "Advanced",
    date: "2025-11-20",
    readTime: "15 min read",
    image: "https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=800&q=80",
    author: "James Liu",
  },
  {
    slug: "ai-forecasting-revolution",
    title: "How AI is Revolutionizing Forecasting",
    excerpt: "The intersection of artificial intelligence and prediction markets: what traders need to know about algorithmic forecasting.",
    category: "Analysis",
    date: "2025-11-15",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    author: "Sarah Chen",
  },
  {
    slug: "geopolitical-risk-trading",
    title: "Trading Geopolitical Risk: A Framework",
    excerpt: "How to analyze and trade markets affected by geopolitical events using a systematic risk assessment framework.",
    category: "Strategy",
    date: "2025-11-10",
    readTime: "11 min read",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80",
    author: "Elena Rodriguez",
  },
  {
    slug: "portfolio-construction",
    title: "Building a Diversified Prediction Market Portfolio",
    excerpt: "Strategies for constructing a well-balanced portfolio across different market categories and time horizons.",
    category: "Strategy",
    date: "2025-11-05",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    author: "Marcus Williams",
  },
  {
    slug: "regulatory-landscape",
    title: "The Global Regulatory Landscape for Prediction Markets",
    excerpt: "Understanding how different jurisdictions regulate prediction markets and what this means for the industry's future.",
    category: "Analysis",
    date: "2025-10-30",
    readTime: "14 min read",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
    author: "Elena Rodriguez",
  },
  {
    slug: "ethereum-price-analysis",
    title: "Ethereum Price Markets: Technical Analysis Deep Dive",
    excerpt: "A comprehensive technical analysis of Ethereum price prediction markets with key levels and trading strategies.",
    category: "Crypto",
    date: "2025-10-25",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=800&q=80",
    author: "Alex Patel",
  },
  {
    slug: "behavioral-biases",
    title: "Overcoming Behavioral Biases in Trading",
    excerpt: "Common psychological traps that affect prediction market traders and evidence-based strategies to overcome them.",
    category: "Education",
    date: "2025-10-20",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    author: "Sarah Chen",
  },
];

const categories = ["All", "Education", "Analysis", "Strategy", "Crypto", "Advanced"];

export default function BlogPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-12">
          <div className="mb-12">
            <h1 className="text-3xl font-bold text-foreground mb-4">MANSHUR Blog</h1>
            <p className="text-muted-foreground">
              Insights on prediction markets, trading strategies, and forecasting.
            </p>
          </div>

          {/* Categories */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  category === "All"
                    ? "bg-white text-black"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Featured Post */}
          <Card className="mb-12 overflow-hidden border-border/30 bg-card">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="aspect-video md:aspect-auto relative overflow-hidden">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col justify-center">
                <Badge className="w-fit mb-4 bg-white/10 text-white border-0">
                  {featuredPost.category}
                </Badge>
                <h2 className="text-2xl font-bold text-foreground mb-3">
                  {featuredPost.title}
                </h2>
                <p className="text-muted-foreground mb-4">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(featuredPost.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {featuredPost.readTime}
                  </span>
                </div>
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="flex items-center gap-2 text-white font-medium hover:underline"
                >
                  Read More <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Card>

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Card
                key={post.slug}
                className="overflow-hidden border-border/30 bg-card hover:border-border/50 transition-colors"
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <Badge className="mb-3 bg-white/10 text-white border-0 text-xs">
                    {post.category}
                  </Badge>
                  <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="px-6 py-3 rounded-lg border border-border/30 text-foreground font-medium hover:bg-white/10 transition-colors">
              Load More Posts
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
