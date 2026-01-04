"use client";

import { useState, Suspense, useMemo, useCallback } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { CategoryNav } from "@/components/layout/CategoryNav";
import { Footer } from "@/components/layout/Footer";
import { MarketGrid } from "@/components/markets/MarketGrid";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, SlidersHorizontal, ArrowUpDown, X, Check, BarChart3, Clock, Sparkles } from "lucide-react";
import { mockMarkets } from "@/lib/mockData";

type VolumeFilter = "all" | "high" | "medium" | "low";
type StatusFilter = "all" | "open" | "closed" | "resolved";
type SortOption = "volume" | "newest" | "ending" | "probability";

const VOLUME_OPTIONS: { value: VolumeFilter; label: string; description?: string }[] = [
  { value: "all", label: "All Volumes" },
  { value: "high", label: "High Volume", description: "$10M+" },
  { value: "medium", label: "Medium", description: "$1M-$10M" },
  { value: "low", label: "Low Volume", description: "<$1M" },
];

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All Status" },
  { value: "open", label: "Open" },
  { value: "closed", label: "Closed" },
  { value: "resolved", label: "Resolved" },
];

const SORT_OPTIONS: { value: SortOption; label: string; icon: React.ReactNode }[] = [
  { value: "volume", label: "Highest Volume", icon: <BarChart3 className="h-4 w-4" /> },
  { value: "newest", label: "Newest First", icon: <Sparkles className="h-4 w-4" /> },
  { value: "ending", label: "Ending Soon", icon: <Clock className="h-4 w-4" /> },
  { value: "probability", label: "Highest Probability", icon: <ArrowUpDown className="h-4 w-4" /> },
];

function MarketsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // Get initial values from URL or defaults
  const categoryParam = searchParams.get("category") || "all";
  const initialVolume = (searchParams.get("volume") as VolumeFilter) || "all";
  const initialStatus = (searchParams.get("status") as StatusFilter) || "all";
  const initialSort = (searchParams.get("sort") as SortOption) || "volume";

  const [volumeFilter, setVolumeFilter] = useState<VolumeFilter>(initialVolume);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(initialStatus);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);

  // Update URL when filters change
  const updateURL = useCallback((newParams: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(newParams).forEach(([key, value]) => {
      if (value === "all" || value === "volume") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    // Keep category if present
    if (categoryParam && categoryParam !== "all") {
      params.set("category", categoryParam);
    }

    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
  }, [searchParams, categoryParam, pathname, router]);

  const handleVolumeChange = (value: VolumeFilter) => {
    setVolumeFilter(value);
    updateURL({ volume: value, status: statusFilter, sort: sortBy });
  };

  const handleStatusChange = (value: StatusFilter) => {
    setStatusFilter(value);
    updateURL({ volume: volumeFilter, status: value, sort: sortBy });
  };

  const handleSortChange = (value: SortOption) => {
    setSortBy(value);
    updateURL({ volume: volumeFilter, status: statusFilter, sort: value });
  };

  const clearFilters = () => {
    setVolumeFilter("all");
    setStatusFilter("all");
    setSortBy("volume");
    const params = new URLSearchParams();
    if (categoryParam && categoryParam !== "all") {
      params.set("category", categoryParam);
    }
    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
  };

  // Check if any filters are active
  const hasActiveFilters = volumeFilter !== "all" || statusFilter !== "all" || sortBy !== "volume";
  const activeFilterCount = [
    volumeFilter !== "all",
    statusFilter !== "all",
    sortBy !== "volume",
  ].filter(Boolean).length;

  // Filter and sort markets
  const filteredMarkets = useMemo(() => {
    let markets = [...mockMarkets];

    // Filter by category
    if (categoryParam && categoryParam !== "all" && categoryParam !== "trending" && categoryParam !== "new") {
      markets = markets.filter((m) => m.category === categoryParam);
    }

    // Special filters
    if (categoryParam === "new") {
      markets = markets.filter((m) => m.isNew);
    }

    // Filter by volume
    if (volumeFilter === "high") {
      markets = markets.filter((m) => m.volume >= 10000000);
    } else if (volumeFilter === "medium") {
      markets = markets.filter((m) => m.volume >= 1000000 && m.volume < 10000000);
    } else if (volumeFilter === "low") {
      markets = markets.filter((m) => m.volume < 1000000);
    }

    // Filter by status
    if (statusFilter !== "all") {
      markets = markets.filter((m) => m.status === statusFilter);
    }

    // Sort
    switch (sortBy) {
      case "volume":
        markets.sort((a, b) => b.volume - a.volume);
        break;
      case "newest":
        markets.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case "ending":
        markets.sort((a, b) => new Date(a.resolutionDate).getTime() - new Date(b.resolutionDate).getTime());
        break;
      case "probability":
        markets.sort((a, b) => {
          const aProb = Math.max(...a.outcomes.map(o => o.probability));
          const bProb = Math.max(...b.outcomes.map(o => o.probability));
          return bProb - aProb;
        });
        break;
    }

    return markets;
  }, [categoryParam, volumeFilter, statusFilter, sortBy]);

  // Get display title based on category
  const getCategoryTitle = () => {
    const titles: Record<string, string> = {
      all: "All Markets",
      trending: "Trending Markets",
      new: "New Markets",
      politics: "Politics",
      economics: "Economics",
      crypto: "Crypto",
      sports: "Sports",
      tech: "Technology",
      entertainment: "Entertainment",
      world: "World Events",
    };
    return titles[categoryParam] || "All Markets";
  };

  // Get current labels for buttons
  const currentVolumeLabel = VOLUME_OPTIONS.find(o => o.value === volumeFilter)?.label || "Volume";
  const currentStatusLabel = STATUS_OPTIONS.find(o => o.value === statusFilter)?.label || "Status";
  const currentSortLabel = SORT_OPTIONS.find(o => o.value === sortBy)?.label || "Sort";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <CategoryNav activeCategory={categoryParam} />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-6">
          {/* Header Row - Title + Count on left, Filters on right */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            {/* Title and Count */}
            <div>
              <h1 className="text-xl font-semibold text-foreground">
                {getCategoryTitle()}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                {filteredMarkets.length} market{filteredMarkets.length !== 1 ? "s" : ""} found
                {hasActiveFilters && (
                  <span className="ml-2">
                    · <span className="text-primary">{activeFilterCount} filter{activeFilterCount !== 1 ? "s" : ""} active</span>
                  </span>
                )}
              </p>
            </div>

            {/* Filters Group */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Volume Filter */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className={`gap-2 ${volumeFilter !== "all" ? "border-primary/50 bg-primary/5" : ""}`}
                  >
                    <BarChart3 className="h-4 w-4" />
                    {currentVolumeLabel}
                    <ChevronDown className="h-3 w-3 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  {VOLUME_OPTIONS.map((option) => (
                    <DropdownMenuItem
                      key={option.value}
                      onClick={() => handleVolumeChange(option.value)}
                      className="flex items-center justify-between"
                    >
                      <span>
                        {option.label}
                        {option.description && (
                          <span className="text-muted-foreground ml-1 text-xs">
                            {option.description}
                          </span>
                        )}
                      </span>
                      {volumeFilter === option.value && (
                        <Check className="h-4 w-4 text-primary" />
                      )}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Status Filter */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className={`gap-2 ${statusFilter !== "all" ? "border-primary/50 bg-primary/5" : ""}`}
                  >
                    <SlidersHorizontal className="h-4 w-4" />
                    {currentStatusLabel}
                    <ChevronDown className="h-3 w-3 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-40">
                  {STATUS_OPTIONS.map((option) => (
                    <DropdownMenuItem
                      key={option.value}
                      onClick={() => handleStatusChange(option.value)}
                      className="flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2">
                        {option.value === "open" && <span className="w-2 h-2 rounded-full bg-emerald-500" />}
                        {option.value === "closed" && <span className="w-2 h-2 rounded-full bg-amber-500" />}
                        {option.value === "resolved" && <span className="w-2 h-2 rounded-full bg-blue-500" />}
                        {option.label}
                      </span>
                      {statusFilter === option.value && (
                        <Check className="h-4 w-4 text-primary" />
                      )}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Sort */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className={`gap-2 ${sortBy !== "volume" ? "border-primary/50 bg-primary/5" : ""}`}
                  >
                    <ArrowUpDown className="h-4 w-4" />
                    {currentSortLabel}
                    <ChevronDown className="h-3 w-3 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  {SORT_OPTIONS.map((option) => (
                    <DropdownMenuItem
                      key={option.value}
                      onClick={() => handleSortChange(option.value)}
                      className="flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2">
                        {option.icon}
                        {option.label}
                      </span>
                      {sortBy === option.value && (
                        <Check className="h-4 w-4 text-primary" />
                      )}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="gap-1 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3 w-3" />
                  Clear
                </Button>
              )}
            </div>
          </div>

          {/* Active Filter Pills */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mb-4">
              {volumeFilter !== "all" && (
                <Badge
                  variant="secondary"
                  className="gap-1 cursor-pointer hover:bg-secondary/80"
                  onClick={() => handleVolumeChange("all")}
                >
                  Volume: {currentVolumeLabel}
                  <X className="h-3 w-3" />
                </Badge>
              )}
              {statusFilter !== "all" && (
                <Badge
                  variant="secondary"
                  className="gap-1 cursor-pointer hover:bg-secondary/80"
                  onClick={() => handleStatusChange("all")}
                >
                  Status: {currentStatusLabel}
                  <X className="h-3 w-3" />
                </Badge>
              )}
              {sortBy !== "volume" && (
                <Badge
                  variant="secondary"
                  className="gap-1 cursor-pointer hover:bg-secondary/80"
                  onClick={() => handleSortChange("volume")}
                >
                  Sort: {currentSortLabel}
                  <X className="h-3 w-3" />
                </Badge>
              )}
            </div>
          )}

          {/* Markets Grid */}
          {filteredMarkets.length > 0 ? (
            <MarketGrid markets={filteredMarkets} />
          ) : (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary mb-4">
                <SlidersHorizontal className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">No markets found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your filters to see more results.
              </p>
              <Button variant="outline" onClick={clearFilters}>
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function MarketsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="h-8 w-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading markets...</p>
          </div>
        </main>
        <Footer />
      </div>
    }>
      <MarketsContent />
    </Suspense>
  );
}
