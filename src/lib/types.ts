export interface Outcome {
  id: string;
  name: string;
  probability: number;
  yesPrice: number;
  noPrice: number;
}

export interface Market {
  id: string;
  slug: string;
  question: string;
  description: string;
  category: MarketCategory;
  outcomes: Outcome[];
  volume: number;
  resolutionDate: string;
  status: "open" | "closed" | "resolved";
  image?: string; // Path to market image in /public/images/markets/
  icon?: string; // Lucide icon name fallback
  isNew?: boolean;
  isFeatured?: boolean;
  createdAt: string;
  resolutionSource?: string;
  intelligenceBriefs?: number; // Number of intelligence briefs shared on this market
}

export type MarketCategory =
  | "economics"
  | "politics"
  | "sports"
  | "crypto"
  | "tech"
  | "world"
  | "entertainment";

export interface Trade {
  id: string;
  marketId: string;
  outcomeId: string;
  side: "yes" | "no";
  amount: number;
  price: number;
  shares: number;
  userId: string;
  timestamp: string;
  reasoning?: TradeReasoning;
}

export interface TradeReasoning {
  quickTags: ReasoningTag[];
  thesis?: string;
  confidence?: number;
  sources?: string[];
}

export type ReasoningTag =
  | "data"
  | "news"
  | "gut"
  | "momentum"
  | "contrarian"
  | "technical"
  | "fundamental";

export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  balance: number;
  portfolioValue: number;
  stats: UserStats;
  level: number;
  xp: number; // Legacy - use iqPoints
  iqPoints: number; // Forecaster IQ Points
  intelligenceScore?: number; // Overall intelligence score
  badges: Badge[];
}

export interface UserStats {
  totalTrades: number;
  accuracy: number;
  calibration: number;
  rank: number;
  winStreak: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: string;
}

export interface Position {
  marketId: string;
  outcomeId: string;
  side: "yes" | "no";
  shares: number;
  avgCost: number;
  currentPrice: number;
  unrealizedPnL: number;
  unrealizedPnLPercent: number;
}

export interface LeaderboardEntry {
  rank: number;
  user: {
    id: string;
    username: string;
    avatar?: string;
  };
  accuracy: number;
  trades: number;
  calibration: number;
  xp: number; // Legacy - use iqPoints
  iqPoints: number; // Forecaster IQ Points
  intelligenceScore: number; // Overall intelligence score
  briefsWritten?: number; // Number of intelligence briefs written
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  url: string;
  publishedAt: string;
}

export interface PricePoint {
  timestamp: string;
  price: number;
  volume?: number;
}
