"use client";

import { Clock, Check, X, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { IdeaStatus } from "@/lib/ideas/types";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: IdeaStatus;
  className?: string;
}

const statusConfig: Record<
  IdeaStatus,
  {
    label: string;
    icon: React.ElementType;
    className: string;
  }
> = {
  pending_review: {
    label: "Pending review",
    icon: Clock,
    className: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  },
  live: {
    label: "Live",
    icon: Check,
    className: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  },
  rejected: {
    label: "Rejected",
    icon: X,
    className: "bg-rose-500/20 text-rose-400 border-rose-500/30",
  },
  resolved: {
    label: "Resolved",
    icon: CheckCircle,
    className: "bg-zinc-500/20 text-zinc-400 border-zinc-500/30",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 text-xs font-medium",
        config.className,
        className
      )}
    >
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}
