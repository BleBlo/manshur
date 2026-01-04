"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { IdeaPost, IdeaPostSkeleton } from "@/components/ideas/IdeaPost";
import { mockIdeas } from "@/lib/ideas/mockIdeas";
import { Bookmark } from "lucide-react";

export default function BookmarksPage() {
  const [isLoading] = useState(false);

  // Filter posts that are bookmarked
  const bookmarkedPosts = mockIdeas.filter(
    (post) => post.userInteraction.bookmarked
  );

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-foreground">Bookmarks</h1>
        {[1, 2, 3].map((i) => (
          <IdeaPostSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (bookmarkedPosts.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-foreground">Bookmarks</h1>
        <Card className="p-12 bg-card border-border/30 text-center">
          <Bookmark className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No bookmarks yet
          </h3>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            Save posts for later by clicking the bookmark icon. Your saved posts
            will appear here for easy access.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Bookmarks</h1>
        <span className="text-sm text-muted-foreground">
          {bookmarkedPosts.length} saved posts
        </span>
      </div>

      <div className="space-y-4">
        {bookmarkedPosts.map((post) => (
          <IdeaPost key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
