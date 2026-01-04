import { Navbar } from "@/components/layout/Navbar";
import { CategoryNav } from "@/components/layout/CategoryNav";
import { TrustBadges } from "@/components/layout/TrustBadges";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { WhyDifferentSection } from "@/components/home/WhyDifferentSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { FeaturedMarket } from "@/components/markets/FeaturedMarket";
import { MarketGrid } from "@/components/markets/MarketGrid";
import { mockMarkets, mockNews } from "@/lib/mockData";

export default function Home() {
  const featuredMarket = mockMarkets.find((m) => m.isFeatured) || mockMarkets[0];
  const trendingMarkets = mockMarkets.filter((m) => !m.isFeatured).slice(0, 4);
  const newMarkets = mockMarkets.filter((m) => m.isNew).slice(0, 4);
  const popularMarkets = [...mockMarkets]
    .sort((a, b) => b.volume - a.volume)
    .slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <div className="container mx-auto px-4">
          <HeroSection />
        </div>

        {/* Category Navigation */}
        <CategoryNav activeCategory="trending" />

        <div className="container mx-auto px-4 py-8 space-y-16">
          {/* Featured Market Hero */}
          <FeaturedMarket market={featuredMarket} news={mockNews} />

          {/* Trust Badges */}
          <TrustBadges />

          {/* Why Manshur is Different */}
          <WhyDifferentSection />

          {/* How Collective Intelligence Works */}
          <HowItWorksSection />

          {/* Trending Markets */}
          <MarketGrid
            markets={trendingMarkets}
            title="Trending Markets"
            showMore
            category="trending"
          />

          {/* New Markets */}
          {newMarkets.length > 0 && (
            <MarketGrid
              markets={newMarkets}
              title="New Markets"
              showMore
              category="new"
            />
          )}

          {/* Popular Markets - sorted by volume */}
          <MarketGrid
            markets={popularMarkets}
            title="Popular Markets"
            showMore
            viewAllHref="/markets?sort=volume"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
