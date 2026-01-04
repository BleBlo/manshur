"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { IdeaPost, IdeaPostSkeleton } from "@/components/ideas/IdeaPost";
import { mockIdeas } from "@/lib/ideas/mockIdeas";
import { MessageSquare } from "lucide-react";

export default function RepliesPage() {
  const [isLoading] = useState(false);

  // Filter posts that have replies (for demo, we'll show posts with comments > 0)
  const postsWithReplies = mockIdeas.filter(
    (post) => post.engagement.comments > 0
  );

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-foreground">Replies</h1>
        {[1, 2, 3].map((i) => (
          <IdeaPostSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (postsWithReplies.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-foreground">Replies</h1>
        <Card className="p-12 bg-card border-border/30 text-center">
          <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No replies yet
          </h3>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            When someone replies to your posts, they&apos;ll appear here. Start
            engaging with the community to get conversations going!
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Replies</h1>
        <span className="text-sm text-muted-foreground">
          {postsWithReplies.length} posts with replies
        </span>
      </div>

      <div className="space-y-4">
        {postsWithReplies.map((post) => (
          <IdeaPost key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
