/**
 * Trading Engine Types
 */

export interface EngineStatus {
  is_running: boolean;
  mode: "paper" | "live";
  uptime_seconds: number;
  last_scan: string | null;
  markets_analyzed: number;
  predictions_today: number;
  trades_today: number;
  session_id: string;
  version: string;
}

export interface PortfolioStatus {
  initial_capital: number;
  cash: number;
  total_value: number;
  total_pnl: number;
  total_pnl_pct: number;
  realized_pnl: number;
  unrealized_pnl: number;
  positions_count: number;
  total_trades: number;
  winning_trades: number;
  losing_trades: number;
  win_rate: number;
  max_drawdown: number;
  current_exposure: number;
  is_halted: boolean;
}

export interface Position {
  position_id: string;
  market_id: string;
  market_title: string;
  side: "yes" | "no";
  contracts: number;
  entry_price: number;
  current_price: number;
  unrealized_pnl: number;
  predicted_probability: number;
  confidence_lower: number;
  confidence_upper: number;
  entry_time: string;
  close_time?: string;  // Market resolution time
}

export interface Trade {
  trade_id: string;
  market_id: string;
  market_title: string;
  side: "yes" | "no";
  contracts: number;
  entry_price: number;
  exit_price: number;
  pnl: number;
  outcome: "WIN" | "LOSS" | "PENDING";
  predicted_probability: number;
  was_correct: boolean;
  entry_time: string;
  exit_time: string | null;
}

export interface Prediction {
  prediction_id: string;
  market_id: string;
  market_title: string;
  market_category: string;
  market_price: number;
  predicted_probability: number;
  confidence: number;
  confidence_lower: number;
  confidence_upper: number;
  edge: number;
  action: "BUY_YES" | "BUY_NO" | "HOLD" | "ABSTAIN";
  reasoning: string;
  techniques_used: string[];
  timestamp: string;
}

export interface Technique {
  id: number;
  name: string;
  category: string;
  description: string;
  research_paper: string | null;
  expected_improvement: string | null;
  is_active: boolean;
}

export interface CalibrationBucket {
  bucket_range: string;
  predicted_avg: number;
  actual_avg: number;
  count: number;
  calibration_error: number;
}

export interface CalibrationMetrics {
  brier_score: number;
  ece: number;
  accuracy: number;
  total_predictions: number;
  buckets: CalibrationBucket[];
}

export interface Market {
  market_id: string;
  market_title: string;
  market_category: string;
  yes_price: number;
  no_price: number;
  mid_price: number;
  volume: number;
  volume_24h: number;
  open_interest: number;
  close_time: string;
  expiration_time: string;
  status: string;
  result: string | null;
  last_price: number;
}

/**
 * Parse a Kalshi market ticker to extract meaningful display information
 * Examples:
 *   KXBTC-25DEC1717-B88000 -> { asset: "BTC", strike: 88000, direction: "above", date: "Dec 17" }
 *   KXBTCD-25DEC17-T97000 -> { asset: "BTC", strike: 97000, direction: "below", date: "Dec 17" }
 *   NASDAQ100Y-25DEC17-B21500 -> { asset: "NDX", strike: 21500, direction: "above", date: "Dec 17" }
 */
export interface ParsedMarket {
  asset: string;
  strike: number | null;
  direction: "above" | "below" | "range" | null;
  date: string | null;       // Short date: "Dec 17"
  fullDate: string | null;   // Full date: "Dec 17, 2025"
  displayName: string;       // Full display: "BTC above $88,000 (Dec 17, 2025)"
  shortName: string;         // Compact: "BTC ≥ $88K · Dec 17"
}

const ASSET_MAP: Record<string, string> = {
  "KXBTC": "BTC",
  "KXBTCD": "BTC",
  "NASDAQ100Y": "NDX",
  "NASDAQ100": "NDX",
  "INX": "SPX",
  "INXD": "SPX",
  "SPY": "SPY",
  "KXETH": "ETH",
  "KXETHD": "ETH",
  "DJI": "DOW",
  "DJID": "DOW",
  "KXFED": "Fed Rate",
  "FED": "Fed Rate",
};

// Month name mappings
const MONTH_NAMES: Record<string, string> = {
  "JAN": "Jan", "FEB": "Feb", "MAR": "Mar", "APR": "Apr",
  "MAY": "May", "JUN": "Jun", "JUL": "Jul", "AUG": "Aug",
  "SEP": "Sep", "OCT": "Oct", "NOV": "Nov", "DEC": "Dec",
};

/**
 * Extract a cleaner display name from the full market title
 * Shortens verbose titles while keeping key information
 */
function extractSmartTitle(title: string): { short: string; medium: string } {
  // Fed rate markets: "Will the upper bound of the federal funds rate be above X% following the Fed's DATE meeting?"
  const fedMatch = title.match(/federal funds rate be (above|below|at) ([\d.]+)%.*?(\w+ \d+, \d+)/i);
  if (fedMatch) {
    const direction = fedMatch[1].toLowerCase();
    const rate = fedMatch[2];
    const date = fedMatch[3];
    // Parse date to shorter form: "Jun 17, 2026" -> "Jun '26"
    const dateMatch = date.match(/(\w+) \d+, (\d{4})/);
    const shortDate = dateMatch ? `${dateMatch[1]} '${dateMatch[2].slice(2)}` : date;

    const dirSymbol = direction === "above" ? ">" : direction === "below" ? "<" : "=";
    return {
      short: `Fed Rate ${dirSymbol} ${rate}% · ${shortDate}`,
      medium: `Fed funds rate ${direction} ${rate}% (${date})`,
    };
  }

  // Bitcoin price markets
  const btcMatch = title.match(/Bitcoin.*?(above|below|at|reach|exceed)\s*\$?([\d,]+)/i);
  if (btcMatch) {
    const direction = btcMatch[1].toLowerCase();
    const price = btcMatch[2].replace(/,/g, "");
    const priceNum = parseInt(price);
    const priceK = priceNum >= 1000 ? `${(priceNum / 1000).toFixed(0)}K` : price;
    const dirSymbol = ["above", "reach", "exceed"].includes(direction) ? "≥" : "<";
    return {
      short: `BTC ${dirSymbol} $${priceK}`,
      medium: `Bitcoin ${direction} $${parseInt(price).toLocaleString()}`,
    };
  }

  // Ethereum price markets
  const ethMatch = title.match(/Ethereum.*?(above|below|at|reach)\s*\$?([\d,]+)/i);
  if (ethMatch) {
    const direction = ethMatch[1].toLowerCase();
    const price = ethMatch[2].replace(/,/g, "");
    const priceNum = parseInt(price);
    const priceK = priceNum >= 1000 ? `${(priceNum / 1000).toFixed(0)}K` : price;
    const dirSymbol = direction === "above" || direction === "reach" ? "≥" : "<";
    return {
      short: `ETH ${dirSymbol} $${priceK}`,
      medium: `Ethereum ${direction} $${parseInt(price).toLocaleString()}`,
    };
  }

  // S&P 500 / SPX markets
  const spxMatch = title.match(/S&P\s*500.*?(above|below|at|close)\s*([\d,]+)/i);
  if (spxMatch) {
    const direction = spxMatch[1].toLowerCase();
    const price = spxMatch[2].replace(/,/g, "");
    const dirSymbol = direction === "above" || direction === "close" ? "≥" : "<";
    return {
      short: `SPX ${dirSymbol} ${parseInt(price).toLocaleString()}`,
      medium: `S&P 500 ${direction} ${parseInt(price).toLocaleString()}`,
    };
  }

  // NASDAQ markets
  const ndxMatch = title.match(/NASDAQ.*?(above|below|at|close)\s*([\d,]+)/i);
  if (ndxMatch) {
    const direction = ndxMatch[1].toLowerCase();
    const price = ndxMatch[2].replace(/,/g, "");
    const dirSymbol = direction === "above" || direction === "close" ? "≥" : "<";
    return {
      short: `NDX ${dirSymbol} ${parseInt(price).toLocaleString()}`,
      medium: `NASDAQ ${direction} ${parseInt(price).toLocaleString()}`,
    };
  }

  // Generic fallback - truncate intelligently
  // Remove common verbose phrases
  let cleaned = title
    .replace(/Will the /gi, "")
    .replace(/Will /gi, "")
    .replace(/ be /gi, " ")
    .replace(/following the /gi, "")
    .replace(/'s meeting\??/gi, "")
    .replace(/\?$/g, "")
    .trim();

  // If still too long, truncate at a sensible point
  if (cleaned.length > 50) {
    const words = cleaned.split(" ");
    cleaned = words.slice(0, 6).join(" ");
    if (words.length > 6) cleaned += "...";
  }

  return {
    short: cleaned.length > 30 ? cleaned.slice(0, 27) + "..." : cleaned,
    medium: cleaned,
  };
}

export function parseMarketTicker(ticker: string, title?: string): ParsedMarket {
  // First, try to extract smart display names from the title (most reliable)
  if (title && title.length > 10) {
    const smartTitle = extractSmartTitle(title);

    // Still try to parse the ticker for additional info
    const tickerInfo = parseTickerOnly(ticker);

    return {
      asset: tickerInfo.asset,
      strike: tickerInfo.strike,
      direction: tickerInfo.direction,
      date: tickerInfo.date,
      fullDate: tickerInfo.fullDate,
      displayName: smartTitle.medium,
      shortName: smartTitle.short,
    };
  }

  // Fall back to ticker-only parsing
  return parseTickerOnly(ticker);
}

function parseTickerOnly(ticker: string): ParsedMarket {
  const fallback: ParsedMarket = {
    asset: ticker,
    strike: null,
    direction: null,
    date: null,
    fullDate: null,
    displayName: ticker,
    shortName: ticker.slice(0, 25),
  };

  if (!ticker) return fallback;

  // Parse ticker format: ASSET-DATEINFO-DIRECTION+STRIKE
  // Examples:
  //   KXBTC-25DEC1717-B88000 (BTC above 88000)
  //   NASDAQ100Y-25DEC17-T21500 (NDX below 21500)
  //   KXFED-26JUN-T3.75 (Fed rate above 3.75%)
  const parts = ticker.split("-");
  if (parts.length < 2) return fallback;

  const assetPart = parts[0];
  const datePart = parts[1];
  const strikePart = parts.length > 2 ? parts[2] : null;

  // Get asset name
  let asset = ASSET_MAP[assetPart] || assetPart;

  // Handle daily contracts (ending in D)
  if (assetPart.endsWith("D") && !ASSET_MAP[assetPart]) {
    const baseAsset = assetPart.slice(0, -1);
    asset = ASSET_MAP[baseAsset] || baseAsset;
  }

  // Parse date - multiple formats supported
  let date: string | null = null;
  let fullDate: string | null = null;

  // Format 1: 25DEC17 or 25DEC1717 (year prefix + month + day)
  const dateMatch1 = datePart?.match(/(\d{2})([A-Z]{3})(\d{2,4})/);
  // Format 2: 26JUN or 26SEP (just year prefix + month, no day - for Fed meetings)
  const dateMatch2 = datePart?.match(/^(\d{2})([A-Z]{3})$/);

  if (dateMatch1) {
    const yearPrefix = dateMatch1[1];
    const month = dateMatch1[2];
    const dayOrTime = dateMatch1[3];

    const day = dayOrTime.slice(0, 2);
    const year = `20${yearPrefix}`;

    const monthFormatted = MONTH_NAMES[month] || month.charAt(0) + month.slice(1).toLowerCase();
    date = `${monthFormatted} ${parseInt(day)}`;
    fullDate = `${monthFormatted} ${parseInt(day)}, ${year}`;
  } else if (dateMatch2) {
    const yearPrefix = dateMatch2[1];
    const month = dateMatch2[2];
    const year = `20${yearPrefix}`;

    const monthFormatted = MONTH_NAMES[month] || month.charAt(0) + month.slice(1).toLowerCase();
    date = `${monthFormatted} '${yearPrefix}`;
    fullDate = `${monthFormatted} ${year}`;
  }

  // Parse strike and direction
  let strike: number | null = null;
  let direction: "above" | "below" | "range" | null = null;

  if (strikePart) {
    const dirChar = strikePart.charAt(0);
    const strikeStr = strikePart.slice(1);

    // B = "above/at or above", T = "below/at or below" (threshold)
    if (dirChar === "B") {
      direction = "above";
    } else if (dirChar === "T") {
      direction = "above"; // T typically means "above this threshold" in Fed markets
    }

    // Parse strike - can be integer (88000) or decimal (3.75)
    const strikeNum = parseFloat(strikeStr);
    if (!isNaN(strikeNum)) {
      strike = strikeNum;
    }
  }

  // Format strike compactly based on magnitude
  const formatStrikeCompact = (s: number): string => {
    if (s < 10) {
      // Likely a percentage (Fed rate): 3.75 -> "3.75%"
      return `${s}%`;
    } else if (s >= 1000) {
      const k = s / 1000;
      return k % 1 === 0 ? `$${k}K` : `$${k.toFixed(1)}K`;
    }
    return `$${s}`;
  };

  // Build display names
  let shortName = asset;
  let displayName = ticker;

  if (strike !== null) {
    const compactStrike = formatStrikeCompact(strike);
    const isRate = strike < 10; // Likely Fed rate

    if (isRate) {
      // Fed rate format
      const dirSymbol = direction === "above" ? ">" : "<";
      shortName = date ? `${asset} ${dirSymbol} ${strike}% · ${date}` : `${asset} ${dirSymbol} ${strike}%`;
      displayName = `${asset} ${direction === "above" ? "above" : "below"} ${strike}%`;
    } else {
      // Price format
      const formattedStrike = strike.toLocaleString();
      if (direction === "above") {
        shortName = date ? `${asset} ≥ ${compactStrike} · ${date}` : `${asset} ≥ ${compactStrike}`;
        displayName = `${asset} above $${formattedStrike}`;
      } else if (direction === "below") {
        shortName = date ? `${asset} < ${compactStrike} · ${date}` : `${asset} < ${compactStrike}`;
        displayName = `${asset} below $${formattedStrike}`;
      } else {
        shortName = date ? `${asset} @ ${compactStrike} · ${date}` : `${asset} @ ${compactStrike}`;
        displayName = `${asset} at $${formattedStrike}`;
      }
    }

    if (fullDate && !displayName.includes(fullDate)) {
      displayName += ` (${fullDate})`;
    }
  } else if (date) {
    shortName = `${asset} · ${date}`;
  }

  return {
    asset,
    strike,
    direction,
    date,
    fullDate,
    displayName,
    shortName,
  };
}
