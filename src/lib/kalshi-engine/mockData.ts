/**
 * Mock market data for development/demo mode
 * Format matches Kalshi API structure
 */

export interface MockMarket {
  market_id: string;
  market_title: string;
  market_category: string;
  yes_price: number;
  no_price: number;
  volume_24h: number;
  volume: number;
  open_interest: number;
  close_time: string;
  time_remaining: string;
  outcomes?: { name: string; price: number }[];
}

// Helper to calculate time remaining
function getTimeRemaining(months: number): string {
  if (months >= 12) {
    const years = Math.floor(months / 12);
    const remaining = months % 12;
    return remaining > 0 ? `${years}y ${remaining}mo` : `${years}y`;
  }
  return `${months}mo`;
}

// Mock markets matching the user's website design
export const MOCK_MARKETS: MockMarket[] = [
  // Sports
  {
    market_id: "FIFA-WC-2026",
    market_title: "FIFA World Cup 2026 Winner",
    market_category: "Sports",
    yes_price: 0.23,
    no_price: 0.77,
    volume_24h: 45700000,
    volume: 125000000,
    open_interest: 8500000,
    close_time: "2026-07-19T23:59:59Z",
    time_remaining: "7mo",
    outcomes: [
      { name: "Brazil", price: 0.23 },
      { name: "France", price: 0.18 },
      { name: "Argentina", price: 0.16 },
      { name: "England", price: 0.12 },
      { name: "Germany", price: 0.09 },
    ],
  },
  // Politics
  {
    market_id: "DEM-NOM-2028",
    market_title: "Democratic nominee 2028",
    market_category: "Politics",
    yes_price: 0.34,
    no_price: 0.66,
    volume_24h: 12300000,
    volume: 89000000,
    open_interest: 5200000,
    close_time: "2028-08-20T23:59:59Z",
    time_remaining: "32mo",
    outcomes: [
      { name: "Gavin Newsom", price: 0.34 },
      { name: "Pete Buttigieg", price: 0.21 },
      { name: "Alexandria Ocasio-Cortez", price: 0.15 },
      { name: "Gretchen Whitmer", price: 0.12 },
    ],
  },
  {
    market_id: "GOP-NOM-2028",
    market_title: "Republican nominee 2028",
    market_category: "Politics",
    yes_price: 0.41,
    no_price: 0.59,
    volume_24h: 18500000,
    volume: 102000000,
    open_interest: 6800000,
    close_time: "2028-08-20T23:59:59Z",
    time_remaining: "32mo",
    outcomes: [
      { name: "Ron DeSantis", price: 0.41 },
      { name: "Vivek Ramaswamy", price: 0.19 },
      { name: "Nikki Haley", price: 0.14 },
      { name: "J.D. Vance", price: 0.11 },
    ],
  },
  // Economics
  {
    market_id: "FED-DEC-2025",
    market_title: "Fed funds rate December 2025",
    market_category: "Economics",
    yes_price: 0.45,
    no_price: 0.55,
    volume_24h: 8900000,
    volume: 45000000,
    open_interest: 3200000,
    close_time: "2025-12-18T20:00:00Z",
    time_remaining: "3d",
    outcomes: [
      { name: "4.25-4.50%", price: 0.45 },
      { name: "4.00-4.25%", price: 0.32 },
      { name: "4.50-4.75%", price: 0.15 },
      { name: "3.75-4.00%", price: 0.08 },
    ],
  },
  {
    market_id: "SPX-2025-EOY",
    market_title: "S&P 500 end of year 2025",
    market_category: "Economics",
    yes_price: 0.52,
    no_price: 0.48,
    volume_24h: 15200000,
    volume: 78000000,
    open_interest: 4100000,
    close_time: "2025-12-31T23:59:59Z",
    time_remaining: "16d",
    outcomes: [
      { name: "Above 6,000", price: 0.52 },
      { name: "5,500-6,000", price: 0.28 },
      { name: "5,000-5,500", price: 0.14 },
      { name: "Below 5,000", price: 0.06 },
    ],
  },
  {
    market_id: "CPI-JAN-2026",
    market_title: "CPI Inflation January 2026",
    market_category: "Economics",
    yes_price: 0.38,
    no_price: 0.62,
    volume_24h: 5600000,
    volume: 32000000,
    open_interest: 2100000,
    close_time: "2026-02-12T14:30:00Z",
    time_remaining: "2mo",
    outcomes: [
      { name: "2.5-3.0%", price: 0.38 },
      { name: "3.0-3.5%", price: 0.31 },
      { name: "2.0-2.5%", price: 0.21 },
      { name: "Above 3.5%", price: 0.10 },
    ],
  },
  // Crypto
  {
    market_id: "BTC-100K-2026",
    market_title: "Bitcoin above $100k by end of 2026",
    market_category: "Crypto",
    yes_price: 0.67,
    no_price: 0.33,
    volume_24h: 22100000,
    volume: 156000000,
    open_interest: 9800000,
    close_time: "2026-12-31T23:59:59Z",
    time_remaining: "12mo",
    outcomes: [
      { name: "Yes", price: 0.67 },
      { name: "No", price: 0.33 },
    ],
  },
  {
    market_id: "ETH-10K-2026",
    market_title: "Ethereum above $10k by end of 2026",
    market_category: "Crypto",
    yes_price: 0.31,
    no_price: 0.69,
    volume_24h: 9800000,
    volume: 67000000,
    open_interest: 4500000,
    close_time: "2026-12-31T23:59:59Z",
    time_remaining: "12mo",
    outcomes: [
      { name: "Yes", price: 0.31 },
      { name: "No", price: 0.69 },
    ],
  },
  // Tech
  {
    market_id: "AAPL-Q4-2025",
    market_title: "Apple Q4 2025 earnings beat",
    market_category: "Tech",
    yes_price: 0.58,
    no_price: 0.42,
    volume_24h: 7200000,
    volume: 38000000,
    open_interest: 2800000,
    close_time: "2026-01-30T21:00:00Z",
    time_remaining: "45d",
    outcomes: [
      { name: "Beat estimates", price: 0.58 },
      { name: "Miss estimates", price: 0.42 },
    ],
  },
  {
    market_id: "NVDA-Q4-2025",
    market_title: "NVIDIA Q4 2025 earnings beat",
    market_category: "Tech",
    yes_price: 0.72,
    no_price: 0.28,
    volume_24h: 11400000,
    volume: 52000000,
    open_interest: 3600000,
    close_time: "2026-02-19T21:00:00Z",
    time_remaining: "65d",
    outcomes: [
      { name: "Beat estimates", price: 0.72 },
      { name: "Miss estimates", price: 0.28 },
    ],
  },
  {
    market_id: "AGI-2030",
    market_title: "AGI achieved by 2030",
    market_category: "Tech",
    yes_price: 0.24,
    no_price: 0.76,
    volume_24h: 3200000,
    volume: 28000000,
    open_interest: 1900000,
    close_time: "2030-12-31T23:59:59Z",
    time_remaining: "60mo",
    outcomes: [
      { name: "Yes", price: 0.24 },
      { name: "No", price: 0.76 },
    ],
  },
  // World
  {
    market_id: "UKRAINE-CEASEFIRE-2025",
    market_title: "Ukraine-Russia ceasefire by mid-2025",
    market_category: "World",
    yes_price: 0.42,
    no_price: 0.58,
    volume_24h: 6700000,
    volume: 41000000,
    open_interest: 2900000,
    close_time: "2025-06-30T23:59:59Z",
    time_remaining: "6mo",
    outcomes: [
      { name: "Yes", price: 0.42 },
      { name: "No", price: 0.58 },
    ],
  },
  {
    market_id: "CHINA-TAIWAN-2026",
    market_title: "China military action on Taiwan by 2026",
    market_category: "World",
    yes_price: 0.08,
    no_price: 0.92,
    volume_24h: 4100000,
    volume: 29000000,
    open_interest: 2100000,
    close_time: "2026-12-31T23:59:59Z",
    time_remaining: "12mo",
    outcomes: [
      { name: "Yes", price: 0.08 },
      { name: "No", price: 0.92 },
    ],
  },
  // More Sports
  {
    market_id: "NBA-CHAMP-2025",
    market_title: "NBA Championship 2025",
    market_category: "Sports",
    yes_price: 0.28,
    no_price: 0.72,
    volume_24h: 19800000,
    volume: 87000000,
    open_interest: 5400000,
    close_time: "2025-06-20T23:59:59Z",
    time_remaining: "6mo",
    outcomes: [
      { name: "Boston Celtics", price: 0.28 },
      { name: "Oklahoma City Thunder", price: 0.22 },
      { name: "Denver Nuggets", price: 0.15 },
      { name: "Cleveland Cavaliers", price: 0.12 },
      { name: "Phoenix Suns", price: 0.08 },
    ],
  },
  {
    market_id: "SUPERBOWL-LIX",
    market_title: "Super Bowl LIX Winner",
    market_category: "Sports",
    yes_price: 0.19,
    no_price: 0.81,
    volume_24h: 31200000,
    volume: 142000000,
    open_interest: 8100000,
    close_time: "2025-02-09T23:59:59Z",
    time_remaining: "55d",
    outcomes: [
      { name: "Kansas City Chiefs", price: 0.19 },
      { name: "Detroit Lions", price: 0.16 },
      { name: "Buffalo Bills", price: 0.14 },
      { name: "Philadelphia Eagles", price: 0.12 },
      { name: "Baltimore Ravens", price: 0.10 },
    ],
  },
  // More Politics
  {
    market_id: "SCOTUS-TERM-2025",
    market_title: "Supreme Court Justice retires 2025",
    market_category: "Politics",
    yes_price: 0.35,
    no_price: 0.65,
    volume_24h: 4500000,
    volume: 26000000,
    open_interest: 1800000,
    close_time: "2025-12-31T23:59:59Z",
    time_remaining: "16d",
    outcomes: [
      { name: "Yes", price: 0.35 },
      { name: "No", price: 0.65 },
    ],
  },
  {
    market_id: "TRUMP-APPROVAL-JAN",
    market_title: "Trump approval rating January 2025",
    market_category: "Politics",
    yes_price: 0.48,
    no_price: 0.52,
    volume_24h: 8200000,
    volume: 44000000,
    open_interest: 3100000,
    close_time: "2025-01-31T23:59:59Z",
    time_remaining: "46d",
    outcomes: [
      { name: "Above 45%", price: 0.48 },
      { name: "40-45%", price: 0.32 },
      { name: "Below 40%", price: 0.20 },
    ],
  },
  // More Economics
  {
    market_id: "RECESSION-2025",
    market_title: "US Recession in 2025",
    market_category: "Economics",
    yes_price: 0.22,
    no_price: 0.78,
    volume_24h: 14600000,
    volume: 91000000,
    open_interest: 5900000,
    close_time: "2025-12-31T23:59:59Z",
    time_remaining: "16d",
    outcomes: [
      { name: "Yes", price: 0.22 },
      { name: "No", price: 0.78 },
    ],
  },
  {
    market_id: "UNEMPLOYMENT-JAN",
    market_title: "Unemployment rate January 2025",
    market_category: "Economics",
    yes_price: 0.41,
    no_price: 0.59,
    volume_24h: 6100000,
    volume: 35000000,
    open_interest: 2400000,
    close_time: "2025-02-07T14:30:00Z",
    time_remaining: "53d",
    outcomes: [
      { name: "4.0-4.2%", price: 0.41 },
      { name: "4.2-4.4%", price: 0.28 },
      { name: "Below 4.0%", price: 0.18 },
      { name: "Above 4.4%", price: 0.13 },
    ],
  },
  // More Crypto
  {
    market_id: "BTC-ETF-FLOWS-DEC",
    market_title: "Bitcoin ETF net inflows December",
    market_category: "Crypto",
    yes_price: 0.71,
    no_price: 0.29,
    volume_24h: 8400000,
    volume: 48000000,
    open_interest: 3300000,
    close_time: "2025-01-02T23:59:59Z",
    time_remaining: "18d",
    outcomes: [
      { name: "Above $2B", price: 0.71 },
      { name: "$1B-$2B", price: 0.19 },
      { name: "Below $1B", price: 0.10 },
    ],
  },
  {
    market_id: "SOL-200-2025",
    market_title: "Solana above $200 by March 2025",
    market_category: "Crypto",
    yes_price: 0.55,
    no_price: 0.45,
    volume_24h: 5200000,
    volume: 31000000,
    open_interest: 2200000,
    close_time: "2025-03-31T23:59:59Z",
    time_remaining: "3mo",
    outcomes: [
      { name: "Yes", price: 0.55 },
      { name: "No", price: 0.45 },
    ],
  },
];

// Helper to format volume as dollar amounts
export function formatVolume(volume: number): string {
  if (volume >= 1_000_000_000) {
    return `$${(volume / 1_000_000_000).toFixed(1)}B`;
  }
  if (volume >= 1_000_000) {
    return `$${(volume / 1_000_000).toFixed(1)}M`;
  }
  if (volume >= 1_000) {
    return `$${(volume / 1_000).toFixed(1)}K`;
  }
  return `$${volume}`;
}

// Get markets by category
export function getMockMarketsByCategory(category?: string): MockMarket[] {
  if (!category || category === "all") {
    return MOCK_MARKETS;
  }
  return MOCK_MARKETS.filter(
    (m) => m.market_category.toLowerCase() === category.toLowerCase()
  );
}

// Get trending markets (sorted by volume)
export function getTrendingMockMarkets(): MockMarket[] {
  return [...MOCK_MARKETS].sort((a, b) => b.volume_24h - a.volume_24h);
}

// Get new markets (sorted by close_time, furthest first = newest)
export function getNewMockMarkets(): MockMarket[] {
  return [...MOCK_MARKETS].sort(
    (a, b) => new Date(b.close_time).getTime() - new Date(a.close_time).getTime()
  );
}
