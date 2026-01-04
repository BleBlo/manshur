"use client";

import { useState } from "react";
import { MessageCircle, Heart, Bookmark, Share2 } from "lucide-react";
import { IdeaEngagement, IdeaUserInteraction } from "@/lib/ideas/types";
import { cn } from "@/lib/utils";

interface PostActionsProps {
  engagement: IdeaEngagement;
  userInteraction: IdeaUserInteraction;
  onComment?: () => void;
  onLike?: () => void;
  onBookmark?: () => void;
  onShare?: () => void;
}

export function PostActions({
  engagement,
  userInteraction,
  onComment,
  onLike,
  onBookmark,
  onShare,
}: PostActionsProps) {
  const [liked, setLiked] = useState(userInteraction.liked);
  const [bookmarked, setBookmarked] = useState(userInteraction.bookmarked);
  const [likeCount, setLikeCount] = useState(engagement.likes);
  const [bookmarkCount, setBookmarkCount] = useState(engagement.bookmarks);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
    onLike?.();
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
    setBookmarkCount((prev) => (bookmarked ? prev - 1 : prev + 1));
    onBookmark?.();
  };

  return (
    <div className="flex items-center gap-1 -ml-2">
      {/* Comment */}
      <button
        onClick={onComment}
        className="flex items-center gap-1.5 px-3 py-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors group"
      >
        <MessageCircle className="h-4 w-4 group-hover:text-primary" />
        <span className="text-sm">{engagement.comments}</span>
      </button>

      {/* Like */}
      <button
        onClick={handleLike}
        className={cn(
          "flex items-center gap-1.5 px-3 py-2 rounded-full transition-colors group",
          liked
            ? "text-rose-400"
            : "text-muted-foreground hover:text-rose-400 hover:bg-rose-500/10"
        )}
      >
        <Heart
          className={cn("h-4 w-4 transition-transform", liked && "fill-current scale-110")}
        />
        <span className="text-sm">{likeCount}</span>
      </button>

      {/* Bookmark */}
      <button
        onClick={handleBookmark}
        className={cn(
          "flex items-center gap-1.5 px-3 py-2 rounded-full transition-colors group",
          bookmarked
            ? "text-amber-400"
            : "text-muted-foreground hover:text-amber-400 hover:bg-amber-500/10"
        )}
      >
        <Bookmark
          className={cn("h-4 w-4", bookmarked && "fill-current")}
        />
        <span className="text-sm">{bookmarkCount}</span>
      </button>

      {/* Share */}
      <button
        onClick={onShare}
        className="flex items-center gap-1.5 px-3 py-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors group"
      >
        <Share2 className="h-4 w-4" />
      </button>
    </div>
  );
}
