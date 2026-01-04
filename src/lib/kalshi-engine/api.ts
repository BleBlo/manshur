/**
 * Optic Engine API Client
 */

const API_URL = process.env.NEXT_PUBLIC_ENGINE_API_URL || "http://localhost:8000";

interface FetchOptions extends RequestInit {
  timeout?: number;
}

async function fetchAPI<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  // Default timeout: 30s for most requests, allows time for Kalshi API calls
  const { timeout = 30000, ...fetchOptions } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...fetchOptions,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...fetchOptions.headers,
      },
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
}

export const engineAPI = {
  // Health
  health: () => fetchAPI<{ status: string }>("/api/health"),

  // Engine
  getStatus: () => fetchAPI<any>("/api/engine/status"),
  getOverview: () => fetchAPI<any>("/api/engine/overview"),

  // Portfolio
  getPortfolio: () => fetchAPI<any>("/api/portfolio"),
  getPositions: () => fetchAPI<any[]>("/api/portfolio/positions"),
  getTrades: (limit = 50) => fetchAPI<any[]>(`/api/portfolio/trades?limit=${limit}`),
  getEquityCurve: (days = 30) => fetchAPI<any[]>(`/api/portfolio/equity-curve?days=${days}`),

  // Predictions
  getPredictions: (limit = 20) => fetchAPI<any[]>(`/api/predictions?limit=${limit}`),

  // Techniques
  getTechniques: () => fetchAPI<any>("/api/techniques"),

  // Calibration
  getCalibration: () => fetchAPI<any>("/api/calibration"),

  // Markets
  getMarkets: (limit = 50, category?: string, filter?: string, fetchAll = false) => {
    const params = new URLSearchParams();
    params.append("limit", String(limit));
    if (category) params.append("category", category);
    if (filter) params.append("filter", filter);
    if (fetchAll) params.append("fetch_all", "true");
    return fetchAPI<any[]>(`/api/markets?${params.toString()}`);
  },
  getMarketsByCategory: () => fetchAPI<Record<string, any[]>>("/api/markets/categories"),
  getMarket: (ticker: string) => fetchAPI<any>(`/api/markets/${ticker}`),

  // Refresh prices
  refreshPrices: () => fetchAPI<any>("/api/portfolio/refresh-prices", { method: "POST" }),
};
