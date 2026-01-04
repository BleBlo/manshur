/**
 * Standalone Demo Data Generator
 * Generates realistic mock data for offline/demo mode
 * No backend API required
 */

import type {
  EngineStatus,
  PortfolioStatus,
  Position,
  Trade,
  Prediction,
} from "./types";
import { MOCK_MARKETS } from "./mockData";

// Seeded random for reproducible results
let seed = Date.now();
function seededRandom(): number {
  seed = (seed * 9301 + 49297) % 233280;
  return seed / 233280;
}

function randomBetween(min: number, max: number): number {
  return min + seededRandom() * (max - min);
}

function randomInt(min: number, max: number): number {
  return Math.floor(randomBetween(min, max + 1));
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(seededRandom() * arr.length)];
}

// Generate unique IDs
let idCounter = 0;
function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${++idCounter}`;
}

// Market names for realistic trades
const MARKET_SCENARIOS = [
  { title: "Fed holds rates January", category: "Economics" },
  { title: "BTC above $100K by Feb", category: "Crypto" },
  { title: "S&P 500 closes green this week", category: "Economics" },
  { title: "Tesla Q4 deliveries beat", category: "Tech" },
  { title: "NVIDIA earnings beat estimates", category: "Tech" },
  { title: "Oil above $75 by month end", category: "Commodities" },
  { title: "ETH above $4K by March", category: "Crypto" },
  { title: "Apple Q1 revenue beat", category: "Tech" },
  { title: "Unemployment below 4%", category: "Economics" },
  { title: "Trump approval above 45%", category: "Politics" },
  { title: "Ukraine ceasefire by Q2", category: "World" },
  { title: "Gold above $2100", category: "Commodities" },
  { title: "Chiefs win Super Bowl", category: "Sports" },
  { title: "Celtics win NBA Finals", category: "Sports" },
  { title: "CPI below 3%", category: "Economics" },
];

// Generate engine status
export function generateEngineStatus(): EngineStatus {
  const startTime = new Date(Date.now() - randomInt(3600, 86400) * 1000);
  const uptimeSeconds = Math.floor((Date.now() - startTime.getTime()) / 1000);

  return {
    is_running: true,
    mode: "paper",
    uptime_seconds: uptimeSeconds,
    last_scan: new Date(Date.now() - randomInt(30, 120) * 1000).toISOString(),
    markets_analyzed: randomInt(150, 350),
    predictions_today: randomInt(12, 45),
    trades_today: randomInt(3, 15),
    session_id: generateId("session"),
    version: "2.1.0",
  };
}

// Generate portfolio status
export function generatePortfolioStatus(
  initialCapital: number = 10000
): PortfolioStatus {
  const pnlPercent = randomBetween(-5, 15);
  const totalPnl = initialCapital * (pnlPercent / 100);
  const totalValue = initialCapital + totalPnl;
  const realizedPnl = totalPnl * randomBetween(0.4, 0.8);
  const unrealizedPnl = totalPnl - realizedPnl;
  const positionsCount = randomInt(2, 8);
  const totalTrades = randomInt(15, 45);
  const winningTrades = Math.round(totalTrades * randomBetween(0.55, 0.72));
  const losingTrades = totalTrades - winningTrades;
  const exposure = randomBetween(0.15, 0.45);

  return {
    initial_capital: initialCapital,
    cash: totalValue * (1 - exposure),
    total_value: totalValue,
    total_pnl: totalPnl,
    total_pnl_pct: pnlPercent,
    realized_pnl: realizedPnl,
    unrealized_pnl: unrealizedPnl,
    positions_count: positionsCount,
    total_trades: totalTrades,
    winning_trades: winningTrades,
    losing_trades: losingTrades,
    win_rate: (winningTrades / totalTrades) * 100,
    max_drawdown: randomBetween(2, 8),
    current_exposure: exposure * 100,
    is_halted: false,
  };
}

// Generate positions
export function generatePositions(count: number = 5): Position[] {
  const positions: Position[] = [];
  const usedMarkets = new Set<number>();

  for (let i = 0; i < count; i++) {
    let marketIdx: number;
    do {
      marketIdx = randomInt(0, MARKET_SCENARIOS.length - 1);
    } while (usedMarkets.has(marketIdx) && usedMarkets.size < MARKET_SCENARIOS.length);
    usedMarkets.add(marketIdx);

    const market = MARKET_SCENARIOS[marketIdx];
    const side = seededRandom() > 0.5 ? "yes" : "no";
    const entryPrice = randomBetween(0.25, 0.75);
    const currentPrice = entryPrice + randomBetween(-0.15, 0.2);
    const contracts = randomInt(10, 100);
    const predictedProb = randomBetween(0.4, 0.85);

    positions.push({
      position_id: generateId("pos"),
      market_id: `MKT-${marketIdx + 1000}`,
      market_title: market.title,
      side: side as "yes" | "no",
      contracts,
      entry_price: Math.max(0.01, Math.min(0.99, entryPrice)),
      current_price: Math.max(0.01, Math.min(0.99, currentPrice)),
      unrealized_pnl: (currentPrice - entryPrice) * contracts * (side === "yes" ? 1 : -1),
      predicted_probability: predictedProb,
      confidence_lower: predictedProb - randomBetween(0.05, 0.15),
      confidence_upper: predictedProb + randomBetween(0.05, 0.15),
      entry_time: new Date(Date.now() - randomInt(3600, 86400) * 1000).toISOString(),
    });
  }

  return positions;
}

// Generate trades
export function generateTrades(count: number = 10): Trade[] {
  const trades: Trade[] = [];
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const market = randomChoice(MARKET_SCENARIOS);
    const side = seededRandom() > 0.5 ? "yes" : "no";
    const entryPrice = randomBetween(0.3, 0.7);
    const isWin = seededRandom() > 0.35; // 65% win rate
    const exitPrice = isWin
      ? entryPrice + randomBetween(0.05, 0.25)
      : entryPrice - randomBetween(0.05, 0.2);
    const contracts = randomInt(10, 80);
    const pnl = (exitPrice - entryPrice) * contracts * (side === "yes" ? 1 : -1);
    const entryTime = new Date(now - (i + 1) * randomInt(1800, 7200) * 1000);
    const exitTime = new Date(entryTime.getTime() + randomInt(600, 3600) * 1000);

    trades.push({
      trade_id: generateId("trade"),
      market_id: `MKT-${randomInt(1000, 1999)}`,
      market_title: market.title,
      side: side as "yes" | "no",
      contracts,
      entry_price: Math.max(0.01, Math.min(0.99, entryPrice)),
      exit_price: Math.max(0.01, Math.min(0.99, exitPrice)),
      pnl: Math.round(pnl * 100) / 100,
      outcome: isWin ? "WIN" : "LOSS",
      predicted_probability: randomBetween(0.5, 0.85),
      was_correct: isWin,
      entry_time: entryTime.toISOString(),
      exit_time: exitTime.toISOString(),
    });
  }

  return trades;
}

// Generate predictions
export function generatePredictions(count: number = 8): Prediction[] {
  const predictions: Prediction[] = [];
  const now = Date.now();
  const techniques = [
    "Multi-Agent Debate",
    "Conformal Prediction",
    "Sentiment Analysis",
    "Market Microstructure",
    "Historical Patterns",
    "Ensemble Model",
  ];

  for (let i = 0; i < count; i++) {
    const market = randomChoice(MARKET_SCENARIOS);
    const mockMarket = MOCK_MARKETS[i % MOCK_MARKETS.length];
    const marketPrice = mockMarket?.yes_price || randomBetween(0.3, 0.7);
    const predictedProb = randomBetween(0.35, 0.85);
    const edge = (predictedProb - marketPrice) * 100;
    // UPDATED: Lowered min confidence from 0.6 to 0.25 to match backend calibration
    const confidence = randomBetween(0.25, 0.85);
    const confInterval = randomBetween(0.08, 0.18);

    let action: "BUY_YES" | "BUY_NO" | "HOLD" | "ABSTAIN";
    if (Math.abs(edge) < 3) {
      action = "HOLD";
    } else if (edge > 5) {
      action = "BUY_YES";
    } else if (edge < -5) {
      action = "BUY_NO";
    } else {
      action = "ABSTAIN";
    }

    const usedTechniques: string[] = [];
    const techCount = randomInt(2, 4);
    for (let t = 0; t < techCount; t++) {
      const tech = randomChoice(techniques);
      if (!usedTechniques.includes(tech)) {
        usedTechniques.push(tech);
      }
    }

    predictions.push({
      prediction_id: generateId("pred"),
      market_id: mockMarket?.market_id || `MKT-${randomInt(1000, 1999)}`,
      market_title: market.title,
      market_category: market.category,
      market_price: marketPrice,
      predicted_probability: predictedProb,
      confidence,
      confidence_lower: Math.max(0, predictedProb - confInterval),
      confidence_upper: Math.min(1, predictedProb + confInterval),
      edge: Math.round(edge * 10) / 10,
      action,
      reasoning: generateReasoning(market.title, action, edge),
      techniques_used: usedTechniques,
      timestamp: new Date(now - i * randomInt(300, 900) * 1000).toISOString(),
    });
  }

  return predictions;
}

// Generate reasoning text
function generateReasoning(
  market: string,
  action: string,
  edge: number
): string {
  const reasons = {
    BUY_YES: [
      `Strong bullish signals detected. Multi-agent consensus suggests underpriced YES contracts.`,
      `Historical patterns show ${Math.abs(edge).toFixed(1)}% edge. Market sentiment aligns with technical indicators.`,
      `Conformal prediction interval supports higher probability. Risk-adjusted opportunity identified.`,
    ],
    BUY_NO: [
      `Bearish divergence detected. Market appears overconfident in YES outcome.`,
      `Skeptic agent identified systematic overpricing. Historical accuracy supports contrarian position.`,
      `Technical indicators suggest reversion. ${Math.abs(edge).toFixed(1)}% edge on NO contracts.`,
    ],
    HOLD: [
      `Insufficient edge for position. Waiting for better entry point.`,
      `Market efficiently priced within confidence bounds. No actionable signal.`,
      `Mixed signals from ensemble. Maintaining current allocation.`,
    ],
    ABSTAIN: [
      `Edge below threshold. Risk-adjusted return insufficient for position sizing.`,
      `High uncertainty in conformal interval. Waiting for more data.`,
      `Agent disagreement above tolerance. Abstaining until consensus forms.`,
    ],
  };

  return randomChoice(reasons[action as keyof typeof reasons] || reasons.HOLD);
}

// Generate equity curve
export function generateEquityCurve(
  days: number = 30,
  initialCapital: number = 10000
): Array<{ timestamp: string; value: number; pnl: number }> {
  const curve: Array<{ timestamp: string; value: number; pnl: number }> = [];
  const now = Date.now();
  let value = initialCapital;

  // Generate hourly data points for realism
  const hoursPerDay = 8; // Market hours
  const totalPoints = days * hoursPerDay;

  for (let i = totalPoints; i >= 0; i--) {
    const timestamp = new Date(now - i * 3600 * 1000);

    // Simulate realistic P&L movements
    const dailyVolatility = 0.015; // 1.5% daily volatility
    const drift = 0.0003; // Slight upward drift (profitable system)
    const hourlyChange = randomBetween(-dailyVolatility / 4, dailyVolatility / 4) + drift;

    value = value * (1 + hourlyChange);

    // Occasional trades causing larger moves
    if (seededRandom() > 0.85) {
      const tradeImpact = randomBetween(-0.02, 0.035);
      value = value * (1 + tradeImpact);
    }

    // Ensure we don't go below 70% of initial capital (realistic drawdown limit)
    value = Math.max(value, initialCapital * 0.7);

    curve.push({
      timestamp: timestamp.toISOString(),
      value: Math.round(value * 100) / 100,
      pnl: Math.round((value - initialCapital) * 100) / 100,
    });
  }

  return curve;
}

// Generate complete dashboard data
export function generateDemoData(initialCapital: number = 10000) {
  // Reset seed for consistent data within a session
  seed = Math.floor(Date.now() / 60000); // Changes every minute

  const portfolio = generatePortfolioStatus(initialCapital);

  return {
    status: generateEngineStatus(),
    portfolio,
    positions: generatePositions(portfolio.positions_count),
    recent_trades: generateTrades(10),
    recent_predictions: generatePredictions(8),
    equity_curve: generateEquityCurve(30, initialCapital),
  };
}

// State management for demo mode
let demoState = generateDemoData();
let lastGeneratedTime = Date.now();

// Get current demo data (regenerates if stale)
export function getDemoData(forceRefresh: boolean = false) {
  const now = Date.now();
  // Regenerate every 5 minutes for fresh data
  if (forceRefresh || now - lastGeneratedTime > 300000) {
    demoState = generateDemoData();
    lastGeneratedTime = now;
  }
  return demoState;
}

// Trigger a new trade in demo mode
export function triggerDemoTrade() {
  const newTrade = generateTrades(1)[0];
  newTrade.outcome = "PENDING";
  newTrade.exit_time = null;
  newTrade.exit_price = newTrade.entry_price;
  newTrade.pnl = 0;

  demoState.recent_trades = [newTrade, ...demoState.recent_trades.slice(0, 9)];
  demoState.portfolio.total_trades += 1;

  return demoState;
}

// Trigger a win in demo mode
export function triggerDemoWin() {
  const pendingTrade = demoState.recent_trades.find((t) => t.outcome === "PENDING");
  if (pendingTrade) {
    pendingTrade.outcome = "WIN";
    pendingTrade.was_correct = true;
    pendingTrade.exit_price = pendingTrade.entry_price + randomBetween(0.08, 0.2);
    pendingTrade.pnl =
      (pendingTrade.exit_price - pendingTrade.entry_price) *
      pendingTrade.contracts *
      (pendingTrade.side === "yes" ? 1 : -1);
    pendingTrade.exit_time = new Date().toISOString();

    demoState.portfolio.winning_trades += 1;
    demoState.portfolio.realized_pnl += pendingTrade.pnl;
    demoState.portfolio.total_pnl += pendingTrade.pnl;
    demoState.portfolio.win_rate =
      (demoState.portfolio.winning_trades / demoState.portfolio.total_trades) * 100;
  }

  return demoState;
}

// Trigger a new prediction in demo mode
export function triggerDemoPrediction() {
  const newPrediction = generatePredictions(1)[0];
  demoState.recent_predictions = [
    newPrediction,
    ...demoState.recent_predictions.slice(0, 7),
  ];
  demoState.status.predictions_today += 1;

  return demoState;
}
