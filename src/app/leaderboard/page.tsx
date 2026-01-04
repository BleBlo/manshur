"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Trophy,
  Medal,
  Target,
  TrendingUp,
  ChevronDown,
  Star,
  Zap,
  Flame,
  FileText,
  Crown,
  Brain,
  Lightbulb,
  Award,
  ThumbsUp,
} from "lucide-react";
import { mockLeaderboard } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { ForecasterIQBadge } from "@/components/intelligence/ForecasterIQBadge";

const timeFilters = ["All Time", "This Month", "This Week"];
const categoryFilters = ["All Categories", "Economics", "Politics", "Sports", "Crypto", "Tech"];

// User intelligence stats
const userStats = {
  intelligenceScore: 847,
  accuracy: 68.4,
  calibration: 0.112,
  iqPoints: 3450,
  briefsWritten: 34,
  briefsUpvoted: 12,
  predictions: 89,
  rank: 127,
  weeklyChange: 23,
};

// Achievement badges with Lucide icons
const userBadges = [
  { id: "1", name: "First Trade", icon: "Target" },
  { id: "2", name: "10 Win Streak", icon: "TrendingUp" },
  { id: "3", name: "Intelligence Writer", icon: "FileText" },
  { id: "4", name: "Top 10%", icon: "Star" },
];

// Top reasoning this week mock data
const topReasoningPosts = [
  {
    id: "1",
    market: "Fed rate cut January 2026",
    thesis: "December CPI came in hot. The Fed has been clear they want to see more progress on inflation before cutting further.",
    author: { username: "MacroMind_DC", score: 892, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MacroMind" },
    wasCorrect: true,
    upvotes: 47,
    side: "no" as const,
  },
  {
    id: "2",
    market: "Bitcoin $150k by 2025",
    thesis: "On-chain metrics show accumulation patterns similar to pre-2021 bull run. ETF inflows averaging $500M/day.",
    author: { username: "btc_maximalist_2012", score: 756, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=btc_maximalist" },
    wasCorrect: null,
    upvotes: 34,
    side: "yes" as const,
  },
  {
    id: "3",
    market: "Chiefs Super Bowl LX",
    thesis: "Three-peat incoming. Best QB, best coach, and a favorable schedule. Defense has improved significantly.",
    author: { username: "FantasyKingMVP", score: 823, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=FantasyKing" },
    wasCorrect: null,
    upvotes: 28,
    side: "yes" as const,
  },
];

// Calibration data points
const calibrationData = [
  { confidence: 10, actual: 12 },
  { confidence: 20, actual: 18 },
  { confidence: 30, actual: 28 },
  { confidence: 40, actual: 38 },
  { confidence: 50, actual: 48 },
  { confidence: 60, actual: 62 },
  { confidence: 70, actual: 74 },
  { confidence: 80, actual: 85 },
  { confidence: 90, actual: 92 },
];

export default function LeaderboardPage() {
  const [timeFilter, setTimeFilter] = useState("All Time");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Brain className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Intelligence Rankings</h1>
            </div>
            <p className="text-muted-foreground">
              The smartest minds in prediction markets, ranked by forecasting intelligence.
            </p>
          </div>

          {/* How Intelligence Score Works */}
          <Card className="p-4 sm:p-6 mb-6 bg-primary/5 border-primary/20">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-primary" />
              How Intelligence Score Works
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              Unlike other platforms that rank by profit, we measure true forecasting intelligence:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div className="flex items-start gap-2">
                <Target className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-foreground">Accuracy</span>
                  <p className="text-xs text-muted-foreground">How often predictions are correct</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <TrendingUp className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-foreground">Calibration</span>
                  <p className="text-xs text-muted-foreground">Confidence matches outcomes</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <FileText className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-foreground">Reasoning</span>
                  <p className="text-xs text-muted-foreground">Quality of intelligence briefs</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Flame className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-foreground">Consistency</span>
                  <p className="text-xs text-muted-foreground">Performance across categories</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="flex flex-wrap gap-2">
              {timeFilters.map((filter) => (
                <Button
                  key={filter}
                  variant={timeFilter === filter ? "default" : "outline"}
                  size="sm"
                  className="flex-1 sm:flex-initial"
                  onClick={() => setTimeFilter(filter)}
                >
                  {filter}
                </Button>
              ))}
            </div>

            <div className="flex-1" />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2 w-full sm:w-auto">
                  <span className="truncate">{categoryFilter}</span>
                  <ChevronDown className="h-4 w-4 shrink-0" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {categoryFilters.map((cat) => (
                  <DropdownMenuItem
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                  >
                    {cat}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Leaderboard */}
            <div className="lg:col-span-2 space-y-6">
              {/* Mobile Card View */}
              <div className="space-y-3 md:hidden">
                {mockLeaderboard.map((entry) => (
                  <Card
                    key={entry.user.id}
                    className={cn(
                      "p-4",
                      entry.rank === userStats.rank ? "bg-primary/5 border-primary/30" : ""
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {/* Rank */}
                      <div className="shrink-0">
                        {entry.rank === 1 && (
                          <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center">
                            <Crown className="h-4 w-4 text-yellow-500" />
                          </div>
                        )}
                        {entry.rank === 2 && (
                          <div className="w-8 h-8 rounded-full bg-slate-400/20 flex items-center justify-center">
                            <Medal className="h-4 w-4 text-slate-400" />
                          </div>
                        )}
                        {entry.rank === 3 && (
                          <div className="w-8 h-8 rounded-full bg-amber-600/20 flex items-center justify-center">
                            <Medal className="h-4 w-4 text-amber-600" />
                          </div>
                        )}
                        {entry.rank > 3 && (
                          <div className="w-8 h-8 flex items-center justify-center">
                            <span className="text-muted-foreground font-mono text-sm">
                              #{entry.rank}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Avatar */}
                      <Avatar className="h-10 w-10 shrink-0">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {entry.user.username.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-foreground truncate">
                            {entry.user.username}
                          </span>
                          {entry.rank === userStats.rank && (
                            <Badge variant="secondary" className="text-xs shrink-0">YOU</Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                          <span>{entry.trades.toLocaleString()} predictions</span>
                          <span>{entry.xp.toLocaleString()} IQ</span>
                        </div>
                      </div>

                      {/* Score */}
                      <div className="text-right shrink-0">
                        <span className="font-mono font-bold text-primary text-lg">
                          {Math.round(entry.accuracy * 12)}
                        </span>
                        <p className="text-xs text-muted-foreground">Score</p>
                      </div>
                    </div>
                  </Card>
                ))}

                {/* User's row on mobile */}
                <Card className="p-4 bg-primary/5 border-primary/30 border-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 flex items-center justify-center shrink-0">
                      <span className="text-muted-foreground font-mono text-sm">
                        #{userStats.rank}
                      </span>
                    </div>
                    <Avatar className="h-10 w-10 shrink-0">
                      <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                        YO
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">you</span>
                        <Badge className="bg-primary/10 text-primary border-0 text-xs">
                          <Star className="h-3 w-3 mr-1" />
                          YOU
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                        <span>{userStats.predictions} predictions</span>
                        <span>{userStats.iqPoints.toLocaleString()} IQ</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-mono font-bold text-lg">
                        {userStats.intelligenceScore}
                      </span>
                      <p className="text-xs text-muted-foreground">Score</p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Desktop Table View */}
              <Card className="overflow-hidden hidden md:block">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-secondary/30">
                      <tr className="text-left text-sm text-muted-foreground">
                        <th className="p-4 font-medium">Rank</th>
                        <th className="p-4 font-medium">Forecaster</th>
                        <th className="p-4 font-medium text-right">Intelligence Score</th>
                        <th className="p-4 font-medium text-right">Predictions</th>
                        <th className="p-4 font-medium text-right">Calibration</th>
                        <th className="p-4 font-medium text-right">IQ Points</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockLeaderboard.map((entry) => (
                        <tr
                          key={entry.user.id}
                          className={cn(
                            "border-t border-border/50 transition-colors",
                            entry.rank === userStats.rank
                              ? "bg-primary/5"
                              : "hover:bg-secondary/30"
                          )}
                        >
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              {entry.rank === 1 && (
                                <div className="w-7 h-7 rounded-full bg-yellow-500/20 flex items-center justify-center">
                                  <Crown className="h-4 w-4 text-yellow-500" />
                                </div>
                              )}
                              {entry.rank === 2 && (
                                <div className="w-7 h-7 rounded-full bg-slate-400/20 flex items-center justify-center">
                                  <Medal className="h-4 w-4 text-slate-400" />
                                </div>
                              )}
                              {entry.rank === 3 && (
                                <div className="w-7 h-7 rounded-full bg-amber-600/20 flex items-center justify-center">
                                  <Medal className="h-4 w-4 text-amber-600" />
                                </div>
                              )}
                              {entry.rank > 3 && (
                                <span className="text-muted-foreground w-7 text-center font-mono">
                                  {entry.rank}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                  {entry.user.username.slice(0, 2).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <span className="font-medium">
                                {entry.user.username}
                              </span>
                              {entry.rank === userStats.rank && (
                                <Badge variant="secondary" className="text-xs">
                                  YOU
                                </Badge>
                              )}
                            </div>
                          </td>
                          <td className="p-4 text-right">
                            <span className="font-mono font-semibold text-primary">
                              {Math.round(entry.accuracy * 12)}
                            </span>
                          </td>
                          <td className="p-4 text-right font-mono">
                            {entry.trades.toLocaleString()}
                          </td>
                          <td className="p-4 text-right font-mono">
                            {entry.calibration.toFixed(3)}
                          </td>
                          <td className="p-4 text-right font-mono font-semibold">
                            {entry.xp.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                      {/* User's row if not in top 10 */}
                      <tr className="border-t-2 border-primary/30 bg-primary/5">
                        <td className="p-4">
                          <span className="text-muted-foreground">
                            {userStats.rank}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                                YO
                              </AvatarFallback>
                            </Avatar>
                            <span className="font-medium">you</span>
                            <Badge className="bg-primary/10 text-primary border-0 text-xs">
                              <Star className="h-3 w-3 mr-1" />
                              YOU
                            </Badge>
                          </div>
                        </td>
                        <td className="p-4 text-right">
                          <span className="font-mono font-semibold text-primary">
                            {userStats.intelligenceScore}
                          </span>
                        </td>
                        <td className="p-4 text-right font-mono">
                          {userStats.predictions}
                        </td>
                        <td className="p-4 text-right font-mono">
                          {userStats.calibration.toFixed(3)}
                        </td>
                        <td className="p-4 text-right font-mono font-semibold">
                          {userStats.iqPoints.toLocaleString()}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Card>

              {/* Top Intelligence Briefs This Week */}
              <Card className="p-4 sm:p-6">
                <h2 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Top Intelligence Briefs This Week
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                  The most valuable reasoning shared by our community
                </p>

                <div className="space-y-4">
                  {topReasoningPosts.map((post) => (
                    <div
                      key={post.id}
                      className={cn(
                        "p-4 rounded-lg border",
                        post.wasCorrect === true
                          ? "bg-emerald-500/5 border-emerald-500/20"
                          : "bg-white/5 border-border/30"
                      )}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <Avatar className="h-7 w-7 shrink-0">
                            <AvatarFallback className="bg-primary/10 text-primary text-xs">
                              {post.author.username.slice(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium text-sm truncate">
                            {post.author.username}
                          </span>
                          <ForecasterIQBadge score={post.author.score} size="sm" />
                        </div>
                        <Badge
                          className={cn(
                            "shrink-0",
                            post.side === "yes"
                              ? "bg-emerald-500/20 text-emerald-400"
                              : "bg-rose-500/20 text-rose-400"
                          )}
                        >
                          {post.side.toUpperCase()}
                        </Badge>
                      </div>

                      <p className="text-xs text-muted-foreground mb-2">{post.market}</p>
                      <p className="text-sm text-foreground">{post.thesis}</p>

                      <div className="flex items-center justify-between mt-3 text-xs">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <ThumbsUp className="h-3 w-3" />
                          {post.upvotes} upvotes
                        </div>
                        {post.wasCorrect === true && (
                          <Badge className="bg-emerald-500/20 text-emerald-400 text-xs">
                            Correct prediction
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Your Stats Sidebar */}
            <div className="space-y-6">
              {/* Stats Cards */}
              <Card className="p-6">
                <h2 className="font-semibold text-foreground mb-4">Your Intelligence Stats</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 rounded-lg bg-secondary/30">
                    <Brain className="h-5 w-5 mx-auto mb-2 text-primary" />
                    <p className="text-2xl font-bold text-foreground">
                      {userStats.intelligenceScore}
                    </p>
                    <p className="text-xs text-muted-foreground">Intelligence Score</p>
                    <p className="text-xs text-emerald-500">Top 12%</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-secondary/30">
                    <Trophy className="h-5 w-5 mx-auto mb-2 text-amber-500" />
                    <p className="text-2xl font-bold text-foreground">
                      #{userStats.rank}
                    </p>
                    <p className="text-xs text-muted-foreground">Forecaster Rank</p>
                    <p className="text-xs text-emerald-500">↑ {userStats.weeklyChange} spots</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-secondary/30">
                    <Lightbulb className="h-5 w-5 mx-auto mb-2 text-primary" />
                    <p className="text-2xl font-bold text-foreground">
                      +{userStats.briefsUpvoted}
                    </p>
                    <p className="text-xs text-muted-foreground">Reasoning Impact</p>
                    <p className="text-xs text-muted-foreground">{userStats.briefsWritten} briefs</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-secondary/30">
                    <Zap className="h-5 w-5 mx-auto mb-2 text-primary" />
                    <p className="text-2xl font-bold text-foreground">
                      {userStats.iqPoints.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">IQ Points</p>
                  </div>
                </div>
              </Card>

              {/* Calibration Chart */}
              <Card className="p-6">
                <h2 className="font-semibold text-foreground mb-4">
                  Calibration Chart
                </h2>
                <div className="relative h-48 bg-secondary/30 rounded-lg overflow-hidden">
                  {/* Grid */}
                  <div className="absolute inset-0 p-4">
                    {/* Diagonal perfect calibration line */}
                    <svg className="absolute inset-0 w-full h-full">
                      <line
                        x1="10%"
                        y1="90%"
                        x2="90%"
                        y2="10%"
                        stroke="#6366F1"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                        opacity="0.3"
                      />
                      {/* User's calibration line */}
                      <polyline
                        points={calibrationData
                          .map(
                            (d, i) =>
                              `${10 + (i * 80) / 8}%,${90 - d.actual * 0.8}%`
                          )
                          .join(" ")}
                        fill="none"
                        stroke="#6366F1"
                        strokeWidth="2"
                      />
                      {/* Data points */}
                      {calibrationData.map((d, i) => (
                        <circle
                          key={i}
                          cx={`${10 + (i * 80) / 8}%`}
                          cy={`${90 - d.actual * 0.8}%`}
                          r="4"
                          fill="#6366F1"
                        />
                      ))}
                    </svg>
                  </div>
                  {/* Labels */}
                  <div className="absolute bottom-2 left-0 right-0 text-center">
                    <span className="text-xs text-muted-foreground">
                      Your stated confidence
                    </span>
                  </div>
                  <div className="absolute top-2 left-2">
                    <span className="text-xs text-muted-foreground">
                      Actual %
                    </span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  The closer your line is to the diagonal, the better calibrated
                  you are. You&apos;re slightly overconfident at high probabilities.
                </p>
              </Card>

              {/* Badges */}
              <Card className="p-6">
                <h2 className="font-semibold text-foreground mb-4">
                  Badges Earned
                </h2>
                <div className="flex flex-wrap gap-2">
                  {userBadges.map((badge) => {
                    const IconMap: Record<string, React.ReactNode> = {
                      Target: <Target className="h-3 w-3" />,
                      TrendingUp: <TrendingUp className="h-3 w-3" />,
                      FileText: <FileText className="h-3 w-3" />,
                      Star: <Star className="h-3 w-3" />,
                    };
                    return (
                      <Badge
                        key={badge.id}
                        variant="secondary"
                        className="gap-1.5 py-1.5 px-3"
                      >
                        {IconMap[badge.icon]}
                        {badge.name}
                      </Badge>
                    );
                  })}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
