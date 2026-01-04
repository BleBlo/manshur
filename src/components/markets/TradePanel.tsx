"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  ChevronDown,
  ChevronUp,
  BarChart3,
  Newspaper,
  Brain,
  TrendingUp,
  RefreshCcw,
  Sparkles,
} from "lucide-react";
import { Outcome, ReasoningTag } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TradePanelProps {
  outcomes: Outcome[];
  selectedOutcome?: Outcome;
  onSelectOutcome?: (outcome: Outcome) => void;
  userCalibration?: number;
  userRank?: number;
}

const quickAmounts = [5, 10, 25, 50, 100];

const reasoningTags: { id: ReasoningTag; label: string; icon: React.ReactNode }[] = [
  { id: "data", label: "Data Analysis", icon: <BarChart3 className="h-3 w-3" /> },
  { id: "news", label: "News/Events", icon: <Newspaper className="h-3 w-3" /> },
  { id: "gut", label: "Domain Expertise", icon: <Brain className="h-3 w-3" /> },
  { id: "momentum", label: "Momentum", icon: <TrendingUp className="h-3 w-3" /> },
  { id: "contrarian", label: "Contrarian", icon: <RefreshCcw className="h-3 w-3" /> },
];

export function TradePanel({
  outcomes,
  selectedOutcome: propSelectedOutcome,
  onSelectOutcome,
  userCalibration = 68,
  userRank = 127,
}: TradePanelProps) {
  const [selectedOutcome, setSelectedOutcome] = useState<Outcome | null>(
    propSelectedOutcome || outcomes[0] || null
  );
  const [side, setSide] = useState<"yes" | "no">("yes");
  const [amount, setAmount] = useState<string>("25");
  const [showReasoning, setShowReasoning] = useState(false);
  const [selectedTags, setSelectedTags] = useState<ReasoningTag[]>([]);
  const [thesis, setThesis] = useState("");

  const numAmount = parseFloat(amount) || 0;
  const price = selectedOutcome
    ? side === "yes"
      ? selectedOutcome.yesPrice
      : selectedOutcome.noPrice
    : 0;
  const shares = price > 0 ? Math.floor((numAmount * 100) / price) : 0;
  const potentialPayout = shares;
  const potentialProfit = potentialPayout - numAmount;

  const handleTagToggle = (tag: ReasoningTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleOutcomeSelect = (outcome: Outcome) => {
    setSelectedOutcome(outcome);
    onSelectOutcome?.(outcome);
  };

  return (
    <Card className="bg-card border-border/30 lg:sticky lg:top-36">
      <div className="p-4 border-b border-border/30">
        <h3 className="font-semibold text-foreground">Make a Prediction</h3>
      </div>

      <div className="p-4 space-y-4">
        {/* Outcome selector */}
        {outcomes.length > 1 && (
          <div className="space-y-2">
            <label className="text-xs text-muted-foreground font-medium">
              Select Outcome
            </label>
            <div className="space-y-1.5">
              {outcomes.map((outcome) => (
                <button
                  key={outcome.id}
                  onClick={() => handleOutcomeSelect(outcome)}
                  className={cn(
                    "w-full flex items-center justify-between p-2 rounded-lg text-sm transition-colors",
                    selectedOutcome?.id === outcome.id
                      ? "bg-white/10 border border-white/20"
                      : "bg-white/5 hover:bg-white/10"
                  )}
                >
                  <span className="font-medium">{outcome.name}</span>
                  <span className="font-mono">
                    {Math.round(outcome.probability * 100)}%
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Yes/No Toggle */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant={side === "yes" ? "default" : "outline"}
            className={cn(
              "font-semibold h-12 sm:h-10",
              side === "yes"
                ? "bg-emerald-500 hover:bg-emerald-400 text-white border-0"
                : "text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/10 hover:border-emerald-500/50"
            )}
            onClick={() => setSide("yes")}
          >
            YES
            <span className="ml-1.5 font-mono text-xs opacity-80">
              ({selectedOutcome?.yesPrice || 0}¢)
            </span>
          </Button>
          <Button
            variant={side === "no" ? "default" : "outline"}
            className={cn(
              "font-semibold h-12 sm:h-10",
              side === "no"
                ? "bg-rose-500 hover:bg-rose-400 text-white border-0"
                : "text-rose-400 border-rose-500/30 hover:bg-rose-500/10 hover:border-rose-500/50"
            )}
            onClick={() => setSide("no")}
          >
            NO
            <span className="ml-1.5 font-mono text-xs opacity-80">
              ({selectedOutcome?.noPrice || 0}¢)
            </span>
          </Button>
        </div>

        {/* Amount Input */}
        <div className="space-y-2">
          <label className="text-xs text-muted-foreground font-medium">
            Position Size
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              $
            </span>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="pl-7 font-mono bg-white/5 border-border/30 h-12 sm:h-10 text-base"
              placeholder="0"
            />
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {quickAmounts.map((amt) => (
              <Button
                key={amt}
                variant="outline"
                size="sm"
                className="text-xs h-10 sm:h-8 border-border/30 hover:bg-white/10 px-1"
                onClick={() => setAmount(amt.toString())}
              >
                ${amt}
              </Button>
            ))}
          </div>
        </div>

        {/* Position Summary */}
        <div className="space-y-2 p-3 rounded-lg bg-white/5">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">You&apos;ll get</span>
            <span className="font-mono font-medium">
              ~{shares} shares @ {price}¢
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Potential return</span>
            <span
              className={cn(
                "font-mono font-semibold",
                side === "yes" ? "text-emerald-400" : "text-rose-400"
              )}
            >
              ${potentialPayout} if {side.toUpperCase()} is correct
            </span>
          </div>
          {potentialProfit > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Potential profit</span>
              <span className="font-mono font-semibold text-emerald-400">
                +${potentialProfit.toFixed(0)}
              </span>
            </div>
          )}
        </div>

        {/* Intelligence Capture™ - THE MOAT */}
        <div className="space-y-3 border-t border-border/30 pt-4">
          <button
            onClick={() => setShowReasoning(!showReasoning)}
            className="flex items-center justify-between w-full text-sm"
          >
            <span className="flex items-center gap-2 text-muted-foreground">
              <Sparkles className="h-4 w-4 text-primary" />
              Share Your Intelligence
              <Badge variant="secondary" className="text-[10px] h-4 bg-primary/20 text-primary border-0">
                +15 IQ
              </Badge>
            </span>
            {showReasoning ? (
              <ChevronUp className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            )}
          </button>

          {!showReasoning && (
            <div className="flex flex-wrap gap-1.5">
              {reasoningTags.map((tag) => (
                <Button
                  key={tag.id}
                  variant="outline"
                  size="sm"
                  className={cn(
                    "h-7 text-xs gap-1 border-border/30",
                    selectedTags.includes(tag.id)
                      ? "bg-white/10 border-white/30 text-white"
                      : "hover:bg-white/10"
                  )}
                  onClick={() => handleTagToggle(tag.id)}
                >
                  {tag.icon}
                  {tag.label}
                </Button>
              ))}
            </div>
          )}

          {showReasoning && (
            <div className="space-y-3 animate-in fade-in slide-in-from-top-2">
              <div className="flex flex-wrap gap-1.5">
                {reasoningTags.map((tag) => (
                  <Button
                    key={tag.id}
                    variant="outline"
                    size="sm"
                    className={cn(
                      "h-7 text-xs gap-1 border-border/30",
                      selectedTags.includes(tag.id)
                        ? "bg-white/10 border-white/30 text-white"
                        : "hover:bg-white/10"
                    )}
                    onClick={() => handleTagToggle(tag.id)}
                  >
                    {tag.icon}
                    {tag.label}
                  </Button>
                ))}
              </div>
              <textarea
                value={thesis}
                onChange={(e) => setThesis(e.target.value)}
                placeholder="What's your intelligence brief? What data, analysis, or insight drives this prediction?"
                className="w-full h-24 p-3 text-sm rounded-lg border border-border/30 bg-white/5 resize-none focus:outline-none focus:ring-1 focus:ring-white/30 placeholder:text-muted-foreground"
              />
              <p className="text-xs text-muted-foreground">
                Your reasoning helps the community and builds your Forecaster IQ.
                Top intelligence briefs get featured!
              </p>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <Button
          className={cn(
            "w-full h-14 sm:h-12 text-base font-semibold transition-all",
            side === "yes"
              ? "bg-emerald-500 hover:bg-emerald-400 hover:glow-yes"
              : "bg-rose-500 hover:bg-rose-400 hover:glow-no"
          )}
        >
          Predict {side.toUpperCase()} - ${numAmount}
        </Button>

        {/* User Stats */}
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
          <span>Calibration: {userCalibration}%</span>
          <span>Forecaster IQ: #{userRank.toLocaleString()}</span>
        </div>
      </div>
    </Card>
  );
}
