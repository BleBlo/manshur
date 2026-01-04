"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Clock,
  Target,
  AlertCircle,
} from "lucide-react";
import { engineAPI } from "@/lib/kalshi-engine/api";
import type { Prediction } from "@/lib/kalshi-engine/types";

interface DisplayPrediction {
  id: string;
  market: string;
  category: string;
  marketPrice: number;
  predictedProb: number;
  edge: number;
  action: "BUY_YES" | "BUY_NO" | "HOLD" | "ABSTAIN";
  confidence: number;
  timestamp: string;
}

function formatTimeAgo(timestamp: string): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins} min ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} hr ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
}

export function LivePredictions() {
  const [predictions, setPredictions] = useState<DisplayPrediction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPredictions = async () => {
      try {
        const data = await engineAPI.getPredictions(20);
        
        // Filter out predictions for past-dated markets and fake BTC 2024
        const now = new Date();
        const activePredictions = data.filter((p: Prediction) => {
          // Filter out past-dated markets (like BTC end of 2024)
          if (p.market_title && (
            p.market_title.includes("end of 2024") ||
            p.market_title.includes("by 2024") ||
            (p.market_title.includes("2024") && now.getFullYear() > 2024)
          )) {
            return false;
          }
          // Only show predictions with actionable signals (not HOLD/ABSTAIN)
          return p.action === "BUY_YES" || p.action === "BUY_NO";
        });
        
        const displayPredictions: DisplayPrediction[] = activePredictions.map((p: Prediction) => ({
          id: p.prediction_id,
          market: p.market_title,
          category: p.market_category,
          marketPrice: p.market_price,
          predictedProb: p.predicted_probability,
          edge: p.edge,
          action: p.action,
          confidence: p.confidence,
          timestamp: formatTimeAgo(p.timestamp),
        }));
        
        setPredictions(displayPredictions);
      } catch (error) {
        console.error("Failed to fetch predictions:", error);
        setPredictions([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPredictions();
    
    // Refresh every 30 seconds
    const interval = setInterval(fetchPredictions, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="live-predictions">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10">
            <Activity className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              Live Predictions
            </h2>
            <p className="text-sm text-muted-foreground">
              Real-time AI analysis of prediction markets
            </p>
          </div>
        </div>
        <Badge
          variant="outline"
          className="border-emerald-500/30 text-emerald-400"
        >
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
          Updating
        </Badge>
      </div>

      {/* Predictions List */}
      <div className="space-y-3">
        {isLoading ? (
          // Loading skeleton
          Array.from({ length: 5 }).map((_, i) => (
            <Card
              key={i}
              className="p-4 border-border/30 bg-card animate-pulse"
            >
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-lg bg-muted" />
                <div className="flex-1">
                  <div className="h-4 w-3/4 bg-muted rounded mb-2" />
                  <div className="h-3 w-1/2 bg-muted rounded" />
                </div>
              </div>
            </Card>
          ))
        ) : (
          predictions.map((prediction) => (
            <PredictionCard key={prediction.id} prediction={prediction} />
          ))
        )}
      </div>
    </div>
  );
}

function PredictionCard({ prediction }: { prediction: DisplayPrediction }) {
  const actionColors = {
    BUY_YES: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    BUY_NO: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    HOLD: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    ABSTAIN: "bg-gray-500/10 text-gray-400 border-gray-500/20",
  };

  const actionIcons = {
    BUY_YES: TrendingUp,
    BUY_NO: TrendingDown,
    HOLD: Target,
    ABSTAIN: AlertCircle,
  };

  const ActionIcon = actionIcons[prediction.action];

  return (
    <Card className="p-4 border-border/30 bg-card hover:border-border/50 transition-colors">
      <div className="flex items-start gap-4">
        {/* Action Icon */}
        <div
          className={`p-2.5 rounded-lg ${actionColors[prediction.action].split(" ")[0]}`}
        >
          <ActionIcon
            className={`h-5 w-5 ${actionColors[prediction.action].split(" ")[1]}`}
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h4 className="font-medium text-foreground text-sm line-clamp-1">
                {prediction.market}
              </h4>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                  {prediction.category}
                </Badge>
                <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {prediction.timestamp}
                </span>
              </div>
            </div>
            <Badge variant="outline" className={actionColors[prediction.action]}>
              {prediction.action.replace("_", " ")}
            </Badge>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mt-3 pt-3 border-t border-border/30">
            <div>
              <p className="text-[10px] text-muted-foreground">Market</p>
              <p className="text-sm font-mono text-foreground">
                {(prediction.marketPrice * 100).toFixed(0)}%
              </p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground">Predicted</p>
              <p className="text-sm font-mono text-foreground">
                {(prediction.predictedProb * 100).toFixed(0)}%
              </p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground">Edge</p>
              <p
                className={`text-sm font-mono ${
                  prediction.edge > 0 ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {prediction.edge > 0 ? "+" : ""}
                {prediction.edge}%
              </p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground">Confidence</p>
              <p className="text-sm font-mono text-foreground">
                {(prediction.confidence * 100).toFixed(0)}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
