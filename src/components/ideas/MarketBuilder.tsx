"use client";

import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Image, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface MarketBuilderProps {
  onExpand?: () => void;
  onSubmit?: (data: MarketBuilderData) => void;
}

export interface MarketBuilderData {
  title: string;
  description: string;
  category: string;
  resolutionCriteria: string;
  endDate: string;
}

export function MarketBuilder({ onExpand, onSubmit }: MarketBuilderProps) {
  const [title, setTitle] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [resolutionCriteria, setResolutionCriteria] = useState("");
  const [endDate, setEndDate] = useState("");

  const maxChars = 280;
  const charCount = title.length;

  const handleExpand = () => {
    setIsExpanded(true);
    onExpand?.();
  };

  const handleCollapse = () => {
    setIsExpanded(false);
  };

  const handleSubmit = () => {
    if (!title.trim()) return;

    onSubmit?.({
      title,
      description,
      category,
      resolutionCriteria,
      endDate,
    });

    // Reset form
    setTitle("");
    setDescription("");
    setCategory("");
    setResolutionCriteria("");
    setEndDate("");
    setIsExpanded(false);
  };

  const categories = [
    "Politics",
    "Sports",
    "Crypto",
    "Economics",
    "Tech",
    "Culture",
    "Climate",
    "Health",
    "World",
  ];

  if (!isExpanded) {
    return (
      <Card className="p-4 bg-card border-border/30">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 shrink-0">
            <AvatarFallback className="bg-primary/10 text-primary text-sm">
              YO
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onClick={handleExpand}
              placeholder="Your market title..."
              maxLength={maxChars}
              className="bg-white/5 border-border/30 h-11 focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground"
            >
              <Image className="h-5 w-5" />
            </Button>
            <Button
              onClick={handleExpand}
              disabled={!title.trim()}
              className="bg-primary text-primary-foreground hover:bg-primary/90 gap-1"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  // Expanded form
  return (
    <Card className="p-4 sm:p-6 bg-card border-border/30">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Propose a Market</h3>
        <button
          onClick={handleCollapse}
          className="p-2 rounded-full hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="space-y-4">
        {/* Title */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Market Question
          </label>
          <div className="relative">
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Will [something] happen by [date]?"
              maxLength={maxChars}
              className="bg-white/5 border-border/30 h-11 pr-16"
            />
            <span
              className={cn(
                "absolute right-3 top-1/2 -translate-y-1/2 text-xs",
                charCount > maxChars * 0.9
                  ? "text-rose-400"
                  : "text-muted-foreground"
              )}
            >
              {charCount}/{maxChars}
            </span>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Description <span className="text-muted-foreground">(optional)</span>
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add context or your thesis for this market..."
            rows={3}
            className="w-full p-3 rounded-lg border border-border/30 bg-white/5 resize-none focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground text-foreground"
          />
        </div>

        {/* Category */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Category</label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                  category === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Resolution Criteria */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Resolution Criteria
          </label>
          <textarea
            value={resolutionCriteria}
            onChange={(e) => setResolutionCriteria(e.target.value)}
            placeholder="How will this market be resolved? What sources will be used?"
            rows={2}
            className="w-full p-3 rounded-lg border border-border/30 bg-white/5 resize-none focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground text-foreground"
          />
        </div>

        {/* End Date */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Resolution Date
          </label>
          <Input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="bg-white/5 border-border/30 h-11"
          />
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button
            variant="ghost"
            onClick={handleCollapse}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!title.trim()}
            className="bg-white text-black hover:bg-white/90"
          >
            Submit for Review
          </Button>
        </div>
      </div>
    </Card>
  );
}
