"use client";

import { useState } from "react";
import {
  BarChart3,
  Newspaper,
  Calculator,
  Briefcase,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface ReasoningTag {
  id: string;
  label: string;
  icon: React.ElementType;
}

export const reasoningTags: ReasoningTag[] = [
  { id: "data", label: "Data Analysis", icon: BarChart3 },
  { id: "news", label: "News/Events", icon: Newspaper },
  { id: "model", label: "Model/Analysis", icon: Calculator },
  { id: "expertise", label: "Domain Expertise", icon: Briefcase },
  { id: "contrarian", label: "Contrarian View", icon: TrendingDown },
  { id: "momentum", label: "Momentum", icon: TrendingUp },
];

interface ReasoningTagsProps {
  selectedTags: string[];
  onTagsChange: (tags: string[]) => void;
  maxTags?: number;
  compact?: boolean;
}

export function ReasoningTags({
  selectedTags,
  onTagsChange,
  maxTags = 3,
  compact = false,
}: ReasoningTagsProps) {
  const toggleTag = (tagId: string) => {
    if (selectedTags.includes(tagId)) {
      onTagsChange(selectedTags.filter((t) => t !== tagId));
    } else if (selectedTags.length < maxTags) {
      onTagsChange([...selectedTags, tagId]);
    }
  };

  return (
    <div className={cn("flex flex-wrap gap-2", compact && "gap-1.5")}>
      {reasoningTags.map((tag) => {
        const isSelected = selectedTags.includes(tag.id);
        const Icon = tag.icon;

        return (
          <button
            key={tag.id}
            type="button"
            onClick={() => toggleTag(tag.id)}
            disabled={!isSelected && selectedTags.length >= maxTags}
            className={cn(
              "flex items-center gap-1.5 rounded-full border transition-colors",
              compact ? "px-2 py-1 text-xs" : "px-3 py-1.5 text-sm",
              isSelected
                ? "bg-primary/20 border-primary text-primary"
                : "bg-white/5 border-border/30 text-muted-foreground hover:bg-white/10 hover:text-foreground",
              !isSelected && selectedTags.length >= maxTags && "opacity-50 cursor-not-allowed"
            )}
          >
            <Icon className={compact ? "h-3 w-3" : "h-4 w-4"} />
            {tag.label}
          </button>
        );
      })}
    </div>
  );
}
