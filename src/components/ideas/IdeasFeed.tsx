"use client";

import { useState } from "react";
import { IdeaPost, IdeaPostSkeleton } from "./IdeaPost";
import { CategoryFilter } from "./CategoryFilter";
import { IdeaPost as IdeaPostType, IdeaCategory } from "@/lib/ideas/types";
import { mockIdeas } from "@/lib/ideas/mockIdeas";
import { FileQuestion } from "lucide-react";

interface IdeasFeedProps {
  initialCategory?: IdeaCategory;
}

export function IdeasFeed({ initialCategory = "trending" }: IdeasFeedProps) {
  const [activeCategory, setActiveCategory] = useState<IdeaCategory>(initialCategory);
  const [loading] = useState(false);

  // Filter ideas based on category
  const filteredIdeas = mockIdeas.filter((idea) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "trending") {
      // Show ideas with high engagement
      return idea.engagement.likes > 50 || idea.engagement.comments > 20;
    }
    if (activeCategory === "new") {
      // Show ideas from last 24 hours
      const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
      return idea.createdAt.getTime() > oneDayAgo;
    }
    // Filter by tag
    return idea.tags?.some(
      (tag) => tag.toLowerCase() === activeCategory.toLowerCase()
    );
  });

  // Sort by recency for "new", by engagement otherwise
  const sortedIdeas = [...filteredIdeas].sort((a, b) => {
    if (activeCategory === "new") {
      return b.createdAt.getTime() - a.createdAt.getTime();
    }
    // Sort by engagement score
    const scoreA = a.engagement.likes * 2 + a.engagement.comments * 3;
    const scoreB = b.engagement.likes * 2 + b.engagement.comments * 3;
    return scoreB - scoreA;
  });

  return (
    <div>
      {/* Category Filter */}
      <div className="border-b border-border/30">
        <CategoryFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </div>

      {/* Feed */}
      <div className="space-y-4 p-4">
        {loading ? (
          // Loading skeletons
          <>
            <IdeaPostSkeleton />
            <IdeaPostSkeleton />
            <IdeaPostSkeleton />
          </>
        ) : sortedIdeas.length > 0 ? (
          sortedIdeas.map((idea) => (
            <IdeaPost key={idea.id} post={idea} />
          ))
        ) : (
          // Empty state
          <div className="text-center py-16">
            <FileQuestion className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No ideas found
            </h3>
            <p className="text-muted-foreground max-w-sm mx-auto">
              There are no ideas in this category yet. Be the first to share your prediction!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
