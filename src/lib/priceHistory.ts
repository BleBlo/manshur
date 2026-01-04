import { PricePoint } from "./types";

// Seeded random number generator for consistent results per market
function seededRandom(seed: number): () => number {
  return function() {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
}

// Generate a hash from a string (market slug) for seeding
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

export type TimeRange = "1D" | "1W" | "1M" | "ALL";

interface PriceHistoryOptions {
  currentPrice: number;
  volatility: "low" | "medium" | "high";
  trend: "up" | "down" | "sideways" | "volatile";
  marketSlug: string;
}

// Generate realistic price history based on market characteristics
export function generatePriceHistory(
  options: PriceHistoryOptions,
  range: TimeRange = "1M"
): PricePoint[] {
  const { currentPrice, volatility, trend, marketSlug } = options;
  const random = seededRandom(hashString(marketSlug + range));

  // Determine number of data points based on range
  const pointsMap: Record<TimeRange, number> = {
    "1D": 24,    // Hourly for 1 day
    "1W": 42,    // 6 points per day for 1 week
    "1M": 30,    // Daily for 1 month
    "ALL": 90,   // Every 2-3 days for 6 months
  };

  const numPoints = pointsMap[range];
  const now = new Date();

  // Time intervals in milliseconds
  const intervalMap: Record<TimeRange, number> = {
    "1D": 60 * 60 * 1000,           // 1 hour
    "1W": 4 * 60 * 60 * 1000,       // 4 hours
    "1M": 24 * 60 * 60 * 1000,      // 1 day
    "ALL": 2 * 24 * 60 * 60 * 1000, // 2 days
  };

  const interval = intervalMap[range];

  // Volatility multipliers
  const volatilityMap: Record<string, number> = {
    low: 0.02,
    medium: 0.05,
    high: 0.10,
  };

  const vol = volatilityMap[volatility];

  // Generate price path working backwards from current price
  const points: PricePoint[] = [];
  let price = currentPrice;

  // Trend bias
  const trendBias: Record<string, number> = {
    up: -0.002,      // Working backwards, so up trend means prices were lower
    down: 0.002,     // Down trend means prices were higher
    sideways: 0,
    volatile: 0,
  };

  const bias = trendBias[trend];

  for (let i = 0; i < numPoints; i++) {
    const timestamp = new Date(now.getTime() - (numPoints - 1 - i) * interval);

    // Calculate volume with realistic patterns (higher at market open/close)
    const hourOfDay = timestamp.getHours();
    const volumeMultiplier =
      (hourOfDay >= 9 && hourOfDay <= 11) || (hourOfDay >= 14 && hourOfDay <= 16)
        ? 1.5 + random() * 0.5
        : 0.5 + random() * 0.5;

    const baseVolume = 10000 + random() * 50000;
    const volume = Math.floor(baseVolume * volumeMultiplier);

    points.push({
      timestamp: timestamp.toISOString(),
      price: Math.max(1, Math.min(99, Math.round(price))),
      volume,
    });

    // Calculate next price (working forwards now since we push in order)
    if (i < numPoints - 1) {
      // Random walk with trend bias
      const change = (random() - 0.5) * 2 * vol * price;
      const trendChange = bias * price;

      // Add some momentum (prices tend to continue in same direction briefly)
      const momentum = i > 0 && points.length > 1
        ? (points[points.length - 1].price - (points[points.length - 2]?.price || price)) * 0.1
        : 0;

      price = price + change + trendChange + momentum;

      // Add occasional jumps for volatile markets
      if (trend === "volatile" && random() > 0.9) {
        price += (random() - 0.5) * vol * price * 3;
      }

      // Keep price in valid range
      price = Math.max(1, Math.min(99, price));
    }
  }

  // Ensure last point matches current price
  if (points.length > 0) {
    points[points.length - 1].price = currentPrice;
  }

  return points;
}

// Convert price points to SVG path
export function pricePointsToPath(
  points: PricePoint[],
  width: number,
  height: number,
  padding: number = 0
): { linePath: string; areaPath: string } {
  if (points.length === 0) return { linePath: "", areaPath: "" };

  const prices = points.map(p => p.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceRange = maxPrice - minPrice || 1;

  const effectiveWidth = width - padding * 2;
  const effectiveHeight = height - padding * 2;

  const xStep = effectiveWidth / (points.length - 1 || 1);

  const pathPoints = points.map((point, i) => {
    const x = padding + i * xStep;
    const y = padding + effectiveHeight - ((point.price - minPrice) / priceRange) * effectiveHeight;
    return { x, y };
  });

  // Create smooth curve using quadratic bezier
  let linePath = `M ${pathPoints[0].x} ${pathPoints[0].y}`;

  for (let i = 1; i < pathPoints.length; i++) {
    const prev = pathPoints[i - 1];
    const curr = pathPoints[i];
    const cpX = (prev.x + curr.x) / 2;
    linePath += ` Q ${prev.x + (curr.x - prev.x) * 0.5} ${prev.y}, ${cpX} ${(prev.y + curr.y) / 2}`;
  }

  // Add final point
  if (pathPoints.length > 1) {
    const last = pathPoints[pathPoints.length - 1];
    linePath += ` L ${last.x} ${last.y}`;
  }

  // Area path (extends line to bottom)
  const areaPath = linePath + ` L ${pathPoints[pathPoints.length - 1].x} ${height} L ${pathPoints[0].x} ${height} Z`;

  return { linePath, areaPath };
}

// Determine chart color based on price change - uses brand colors
export function getChartColor(points: PricePoint[]): {
  stroke: string;
  gradientStart: string;
  gradientEnd: string;
} {
  if (points.length < 2) {
    // Default: Blue from rainbow palette
    return {
      stroke: "#3B82F6",
      gradientStart: "rgba(59, 130, 246, 0.3)",
      gradientEnd: "rgba(59, 130, 246, 0)",
    };
  }

  const firstPrice = points[0].price;
  const lastPrice = points[points.length - 1].price;
  const change = lastPrice - firstPrice;

  if (change > 2) {
    // Significant up - Brand YES color (#10B981)
    return {
      stroke: "#10B981",
      gradientStart: "rgba(16, 185, 129, 0.3)",
      gradientEnd: "rgba(16, 185, 129, 0)",
    };
  } else if (change < -2) {
    // Significant down - Brand NO color (#F43F5E)
    return {
      stroke: "#F43F5E",
      gradientStart: "rgba(244, 63, 94, 0.3)",
      gradientEnd: "rgba(244, 63, 94, 0)",
    };
  } else {
    // Sideways - Blue from rainbow palette (#3B82F6)
    return {
      stroke: "#3B82F6",
      gradientStart: "rgba(59, 130, 246, 0.3)",
      gradientEnd: "rgba(59, 130, 246, 0)",
    };
  }
}

// Market-specific configurations based on category and characteristics
export function getMarketChartConfig(marketSlug: string, category: string): {
  volatility: "low" | "medium" | "high";
  trend: "up" | "down" | "sideways" | "volatile";
} {
  // Create deterministic but varied configurations
  const hash = hashString(marketSlug);

  // Category-based volatility tendencies
  const categoryVolatility: Record<string, "low" | "medium" | "high"> = {
    economics: "low",
    politics: "medium",
    sports: "medium",
    crypto: "high",
    tech: "medium",
    world: "medium",
    entertainment: "low",
  };

  const baseVolatility = categoryVolatility[category] || "medium";

  // Add some variation
  const volVariation = hash % 3;
  const volatilities: ("low" | "medium" | "high")[] = ["low", "medium", "high"];
  const volIndex = volatilities.indexOf(baseVolatility);
  const adjustedVolIndex = Math.max(0, Math.min(2, volIndex + (volVariation - 1)));

  // Determine trend based on hash
  const trends: ("up" | "down" | "sideways" | "volatile")[] = ["up", "down", "sideways", "volatile"];
  const trendIndex = (hash >> 4) % 4;

  return {
    volatility: volatilities[adjustedVolIndex],
    trend: trends[trendIndex],
  };
}

// Format price change for display
export function formatPriceChange(points: PricePoint[]): {
  value: string;
  percent: string;
  isPositive: boolean;
} {
  if (points.length < 2) {
    return { value: "0", percent: "0%", isPositive: true };
  }

  const firstPrice = points[0].price;
  const lastPrice = points[points.length - 1].price;
  const change = lastPrice - firstPrice;
  const percentChange = (change / firstPrice) * 100;

  return {
    value: `${change >= 0 ? "+" : ""}${change.toFixed(0)}`,
    percent: `${change >= 0 ? "+" : ""}${percentChange.toFixed(1)}%`,
    isPositive: change >= 0,
  };
}
