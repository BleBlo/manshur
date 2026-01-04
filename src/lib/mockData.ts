import { Market, LeaderboardEntry, NewsItem } from "./types";
import { economicsMarkets } from "./markets/economics";
import { politicsMarkets } from "./markets/politics";
import { sportsMarkets } from "./markets/sports";
import { cryptoMarkets } from "./markets/crypto";
import { techMarkets } from "./markets/tech";
import { worldMarkets } from "./markets/world";
import { entertainmentMarkets } from "./markets/entertainment";

// Combine all markets from different categories
export const mockMarkets: Market[] = [
  ...economicsMarkets,
  ...politicsMarkets,
  ...sportsMarkets,
  ...cryptoMarkets,
  ...techMarkets,
  ...worldMarkets,
  ...entertainmentMarkets,
];

// Get featured markets
export const featuredMarkets = mockMarkets.filter((m) => m.isFeatured);

// Get new markets
export const newMarkets = mockMarkets.filter((m) => m.isNew);

// Get markets by category
export const getMarketsByCategory = (category: string): Market[] => {
  if (category === "all" || category === "trending") {
    return mockMarkets;
  }
  return mockMarkets.filter((m) => m.category === category);
};

// Get trending markets (highest volume)
export const trendingMarkets = [...mockMarkets]
  .sort((a, b) => b.volume - a.volume)
  .slice(0, 20);

export const mockLeaderboard: LeaderboardEntry[] = [
  {
    rank: 1,
    user: { id: "1", username: "SuperforecasterX", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SuperforecasterX" },
    accuracy: 76.2,
    trades: 1247,
    calibration: 0.089,
    xp: 45230,
    iqPoints: 45230,
    intelligenceScore: 92,
    briefsWritten: 87,
  },
  {
    rank: 2,
    user: { id: "2", username: "BayesianBrain_", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=BayesianBrain" },
    accuracy: 74.8,
    trades: 892,
    calibration: 0.092,
    xp: 38450,
    iqPoints: 38450,
    intelligenceScore: 89,
    briefsWritten: 62,
  },
  {
    rank: 3,
    user: { id: "3", username: "QuantQueen2023", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=QuantQueen" },
    accuracy: 73.1,
    trades: 2103,
    calibration: 0.095,
    xp: 52100,
    iqPoints: 52100,
    intelligenceScore: 87,
    briefsWritten: 124,
  },
  {
    rank: 4,
    user: { id: "4", username: "SignalNotNoise", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SignalNotNoise" },
    accuracy: 72.4,
    trades: 567,
    calibration: 0.101,
    xp: 28900,
    iqPoints: 28900,
    intelligenceScore: 84,
    briefsWritten: 45,
  },
  {
    rank: 5,
    user: { id: "5", username: "ProbabilityPro_", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ProbabilityPro" },
    accuracy: 71.9,
    trades: 1456,
    calibration: 0.103,
    xp: 41200,
    iqPoints: 41200,
    intelligenceScore: 82,
    briefsWritten: 78,
  },
  {
    rank: 6,
    user: { id: "6", username: "DataDrivenAlpha", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=DataDriven" },
    accuracy: 70.5,
    trades: 983,
    calibration: 0.108,
    xp: 32100,
    iqPoints: 32100,
    intelligenceScore: 79,
    briefsWritten: 56,
  },
  {
    rank: 7,
    user: { id: "7", username: "FutureSight2025", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=FutureSight" },
    accuracy: 69.8,
    trades: 1678,
    calibration: 0.110,
    xp: 47800,
    iqPoints: 47800,
    intelligenceScore: 77,
    briefsWritten: 92,
  },
  {
    rank: 8,
    user: { id: "8", username: "OddsMasterGM", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=OddsMaster" },
    accuracy: 69.2,
    trades: 445,
    calibration: 0.112,
    xp: 19500,
    iqPoints: 19500,
    intelligenceScore: 75,
    briefsWritten: 28,
  },
  {
    rank: 9,
    user: { id: "9", username: "MacroMind_DC", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MacroMind" },
    accuracy: 68.7,
    trades: 1234,
    calibration: 0.115,
    xp: 35600,
    iqPoints: 35600,
    intelligenceScore: 73,
    briefsWritten: 67,
  },
  {
    rank: 10,
    user: { id: "10", username: "EdgeFinderPro", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=EdgeFinder" },
    accuracy: 68.1,
    trades: 789,
    calibration: 0.118,
    xp: 26400,
    iqPoints: 26400,
    intelligenceScore: 71,
    briefsWritten: 41,
  },
  {
    rank: 11,
    user: { id: "11", username: "AlphaHunterX", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AlphaHunter" },
    accuracy: 67.8,
    trades: 1567,
    calibration: 0.121,
    xp: 43200,
    iqPoints: 43200,
    intelligenceScore: 69,
    briefsWritten: 84,
  },
  {
    rank: 12,
    user: { id: "12", username: "VolatilityKing_", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=VolatilityKing" },
    accuracy: 67.3,
    trades: 2341,
    calibration: 0.124,
    xp: 58900,
    iqPoints: 58900,
    intelligenceScore: 68,
    briefsWritten: 112,
  },
  {
    rank: 13,
    user: { id: "13", username: "TrendSpotter99", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=TrendSpotter" },
    accuracy: 66.9,
    trades: 876,
    calibration: 0.127,
    xp: 29800,
    iqPoints: 29800,
    intelligenceScore: 66,
    briefsWritten: 38,
  },
  {
    rank: 14,
    user: { id: "14", username: "MetaTrader_PhD", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MetaTrader" },
    accuracy: 66.5,
    trades: 1123,
    calibration: 0.130,
    xp: 37600,
    iqPoints: 37600,
    intelligenceScore: 65,
    briefsWritten: 52,
  },
  {
    rank: 15,
    user: { id: "15", username: "PredictionMaster", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=PredictionMaster" },
    accuracy: 66.1,
    trades: 654,
    calibration: 0.133,
    xp: 24100,
    iqPoints: 24100,
    intelligenceScore: 63,
    briefsWritten: 31,
  },
];

export const mockNews: NewsItem[] = [
  {
    id: "1",
    title: "Fed holds rates, signals patience amid inflation concerns",
    source: "Reuters",
    url: "#",
    publishedAt: "2025-12-12T10:30:00Z",
  },
  {
    id: "2",
    title: "December CPI comes in hot at 3.2%, above expectations",
    source: "Bloomberg",
    url: "#",
    publishedAt: "2025-12-12T08:00:00Z",
  },
  {
    id: "3",
    title: "Bitcoin surges past $105k as institutional demand grows",
    source: "CoinDesk",
    url: "#",
    publishedAt: "2025-12-11T15:45:00Z",
  },
  {
    id: "4",
    title: "OpenAI announces major breakthrough in reasoning capabilities",
    source: "TechCrunch",
    url: "#",
    publishedAt: "2025-12-11T12:00:00Z",
  },
  {
    id: "5",
    title: "S&P 500 closes at record high amid tech rally",
    source: "CNBC",
    url: "#",
    publishedAt: "2025-12-10T21:00:00Z",
  },
  {
    id: "6",
    title: "World Cup 2026 preparations on track, FIFA confirms",
    source: "ESPN",
    url: "#",
    publishedAt: "2025-12-10T14:30:00Z",
  },
  {
    id: "7",
    title: "Ukraine peace talks show signs of progress",
    source: "BBC",
    url: "#",
    publishedAt: "2025-12-10T09:15:00Z",
  },
  {
    id: "8",
    title: "Tesla FSD v13 shows impressive autonomous driving results",
    source: "Electrek",
    url: "#",
    publishedAt: "2025-12-09T16:45:00Z",
  },
];

export const categoryIcons: Record<string, string> = {
  economics: "TrendingUp",
  politics: "Building2",
  sports: "Trophy",
  crypto: "Bitcoin",
  tech: "Cpu",
  world: "Globe",
  entertainment: "Film",
};

export const categoryLabels: Record<string, string> = {
  economics: "Economics",
  politics: "Politics",
  sports: "Sports",
  crypto: "Crypto",
  tech: "Tech",
  world: "World",
  entertainment: "Entertainment",
};

export const categoryDescriptions: Record<string, string> = {
  economics: "Forecast interest rates, stock markets, inflation, and global economic indicators",
  politics: "Predict elections, policy changes, and political outcomes worldwide",
  sports: "Forecast championships, MVPs, and major sporting events",
  crypto: "Predict cryptocurrency prices, adoption, and regulatory developments",
  tech: "Forecast AI breakthroughs, product launches, and tech industry trends",
  world: "Predict geopolitical events, climate, and global developments",
  entertainment: "Forecast awards shows, box office, and entertainment industry outcomes",
};

export function formatVolume(volume: number): string {
  if (volume >= 1_000_000) {
    return `$${(volume / 1_000_000).toFixed(1)}M`;
  }
  if (volume >= 1_000) {
    return `$${(volume / 1_000).toFixed(0)}K`;
  }
  return `$${volume}`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function getTimeUntil(dateString: string): string {
  const now = new Date();
  const target = new Date(dateString);
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) return "Resolved";

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  if (days > 30) {
    const months = Math.floor(days / 30);
    return `${months}mo`;
  }
  if (days > 0) {
    return `${days}d ${hours}h`;
  }
  return `${hours}h`;
}

// Statistics for display
export const platformStats = {
  totalMarkets: mockMarkets.length,
  totalVolume: mockMarkets.reduce((sum, m) => sum + m.volume, 0),
  totalForecasters: 127453,
  marketsResolved: 1247,
};
