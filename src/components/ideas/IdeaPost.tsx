"use client";

import { useState } from "react";
import Link from "next/link";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { BadgeCheck, MoreHorizontal, ExternalLink } from "lucide-react";
import { IdeaPost as IdeaPostType } from "@/lib/ideas/types";
import { StatusBadge } from "./StatusBadge";
import { PositionIndicator } from "./PositionIndicator";
import { PostActions } from "./PostActions";
import { cn } from "@/lib/utils";

interface IdeaPostProps {
  post: IdeaPostType;
  onComment?: () => void;
}

function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return `${diffSecs}s`;
  if (diffMins < 60) return `${diffMins}m`;
  if (diffHours < 24) return `${diffHours}h`;
  if (diffDays < 7) return `${diffDays}d`;
  return date.toLocaleDateString();
}

export function IdeaPost({ post, onComment }: IdeaPostProps) {
  const [expanded, setExpanded] = useState(false);
  const shouldTruncate = post.content.length > 280;
  const displayContent = shouldTruncate && !expanded
    ? post.content.slice(0, 280) + "..."
    : post.content;

  return (
    <Card className="p-4 sm:p-5 bg-card border-border/30 hover:border-border/50 transition-colors">
      {/* Header */}
      <div className="flex items-start gap-3">
        <Avatar className="h-10 w-10 sm:h-11 sm:w-11 shrink-0">
          <AvatarFallback className="bg-primary/10 text-primary text-sm">
            {post.author.username.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          {/* Author info */}
          <div className="flex items-center gap-2 flex-wrap">
            <Link
              href={`/ideas/profile/${post.author.id}`}
              className="font-semibold text-foreground hover:underline truncate"
            >
              {post.author.username}
            </Link>
            {post.author.isVerified && (
              <BadgeCheck className="h-4 w-4 text-primary shrink-0" />
            )}
            {post.author.calibrationScore && (
              <span className="text-xs text-muted-foreground">
                {post.author.calibrationScore}% calibration
              </span>
            )}
            <span className="text-muted-foreground">·</span>
            <span className="text-sm text-muted-foreground">
              {formatRelativeTime(post.createdAt)}
            </span>
          </div>

          {/* Market Title */}
          <h3 className="text-lg font-semibold text-foreground mt-2 leading-snug">
            {post.relatedMarketSlug ? (
              <Link
                href={`/markets/${post.relatedMarketSlug}`}
                className="hover:text-primary transition-colors"
              >
                {post.marketTitle}
              </Link>
            ) : (
              post.marketTitle
            )}
          </h3>

          {/* Content */}
          <p className="text-muted-foreground mt-2 whitespace-pre-wrap text-sm sm:text-base leading-relaxed">
            {displayContent}
          </p>
          {shouldTruncate && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-primary text-sm font-medium hover:underline mt-1"
            >
              {expanded ? "Show less" : "Show more"}
            </button>
          )}

          {/* Media */}
          {post.media && (
            <div className="mt-3 rounded-xl overflow-hidden border border-border/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.media.url}
                alt=""
                className="w-full max-h-80 object-cover"
              />
            </div>
          )}

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {post.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="bg-white/5 text-muted-foreground hover:bg-white/10 cursor-pointer"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Position */}
          {post.position && (
            <div className="mt-3">
              <PositionIndicator position={post.position} />
            </div>
          )}

          {/* Status & Link to market */}
          <div className="flex items-center gap-3 mt-3">
            <StatusBadge status={post.status} />
            {post.relatedMarketSlug && post.status === "live" && (
              <Link
                href={`/markets/${post.relatedMarketSlug}`}
                className="flex items-center gap-1 text-xs text-primary hover:underline"
              >
                <ExternalLink className="h-3 w-3" />
                Trade this market
              </Link>
            )}
          </div>

          {/* Actions */}
          <div className="mt-3 -mb-1">
            <PostActions
              engagement={post.engagement}
              userInteraction={post.userInteraction}
              onComment={onComment}
            />
          </div>
        </div>

        {/* More menu */}
        <button className="p-2 rounded-full hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors shrink-0">
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </div>
    </Card>
  );
}

// Loading skeleton
export function IdeaPostSkeleton() {
  return (
    <Card className="p-4 sm:p-5 bg-card border-border/30">
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-white/5 animate-pulse shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-2">
            <div className="h-4 w-24 bg-white/5 rounded animate-pulse" />
            <div className="h-4 w-12 bg-white/5 rounded animate-pulse" />
          </div>
          <div className="h-6 w-3/4 bg-white/5 rounded animate-pulse" />
          <div className="space-y-2">
            <div className="h-4 w-full bg-white/5 rounded animate-pulse" />
            <div className="h-4 w-5/6 bg-white/5 rounded animate-pulse" />
            <div className="h-4 w-2/3 bg-white/5 rounded animate-pulse" />
          </div>
          <div className="flex gap-2">
            <div className="h-6 w-16 bg-white/5 rounded animate-pulse" />
            <div className="h-6 w-16 bg-white/5 rounded animate-pulse" />
          </div>
        </div>
      </div>
    </Card>
  );
}
