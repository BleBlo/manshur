"use client";

import { Brain, Target, FileText, Award, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface IntelligenceScoreProps {
  score: number;
  accuracy: number;
  briefsWritten: number;
  rank: number;
  rankChange?: number;
  compact?: boolean;
}

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string | number;
  subtext?: string;
  className?: string;
}

function StatCard({ icon: Icon, label, value, subtext, className }: StatCardProps) {
  return (
    <Card className={cn("p-4 bg-card border-border/30", className)}>
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="text-2xl font-bold text-foreground">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
          {subtext && (
            <p className="text-xs text-emerald-400 mt-0.5">{subtext}</p>
          )}
        </div>
      </div>
    </Card>
  );
}

export function IntelligenceScore({
  score,
  accuracy,
  briefsWritten,
  rank,
  rankChange,
  compact = false,
}: IntelligenceScoreProps) {
  const stats = [
    {
      icon: Brain,
      label: "Intelligence Score",
      value: score,
      subtext: `Top ${Math.round((rank / 1000) * 100)}%`,
    },
    {
      icon: Target,
      label: "Accuracy",
      value: `${accuracy}%`,
      subtext: accuracy > 65 ? "Above average" : undefined,
    },
    {
      icon: FileText,
      label: "Intelligence Briefs",
      value: briefsWritten,
    },
    {
      icon: Award,
      label: "Forecaster Rank",
      value: `#${rank}`,
      subtext: rankChange ? `${rankChange > 0 ? "↑" : "↓"} ${Math.abs(rankChange)} spots` : undefined,
    },
  ];

  if (compact) {
    return (
      <div className="flex items-center gap-4 p-3 rounded-lg bg-white/5 border border-border/30">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          <span className="font-bold text-foreground">{score}</span>
          <span className="text-xs text-muted-foreground">IQ</span>
        </div>
        <div className="h-4 w-px bg-border/30" />
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-emerald-400" />
          <span className="text-sm text-foreground">{accuracy}%</span>
        </div>
        <div className="h-4 w-px bg-border/30" />
        <div className="flex items-center gap-2">
          <Award className="h-4 w-4 text-amber-400" />
          <span className="text-sm text-foreground">#{rank}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}
