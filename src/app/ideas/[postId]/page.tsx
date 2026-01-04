"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/ideas/StatusBadge";
import { PositionIndicator } from "@/components/ideas/PositionIndicator";
import { PostActions } from "@/components/ideas/PostActions";
import { mockIdeas } from "@/lib/ideas/mockIdeas";
import {
  ArrowLeft,
  BadgeCheck,
  ExternalLink,
  MoreHorizontal,
  Send,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Comment {
  id: string;
  author: {
    id: string;
    username: string;
    isVerified: boolean;
  };
  content: string;
  createdAt: Date;
  likes: number;
}

// Mock comments
const mockComments: Comment[] = [
  {
    id: "c1",
    author: { id: "u1", username: "CryptoAnalyst", isVerified: true },
    content:
      "Great analysis! I agree with your thesis here. The market seems underpriced given recent developments.",
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
    likes: 12,
  },
  {
    id: "c2",
    author: { id: "u2", username: "MarketWatcher", isVerified: false },
    content:
      "Interesting take. What's your confidence level on this prediction?",
    createdAt: new Date(Date.now() - 1000 * 60 * 60),
    likes: 5,
  },
  {
    id: "c3",
    author: { id: "u3", username: "DataDriven", isVerified: true },
    content:
      "I've been tracking this market closely. The volume has been picking up significantly.",
    createdAt: new Date(Date.now() - 1000 * 60 * 90),
    likes: 8,
  },
];

function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return `${diffSecs}s ago`;
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const postId = params.postId as string;
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState<Comment[]>(mockComments);

  // Find the post
  const post = mockIdeas.find((p) => p.id === postId);

  const handleSubmitComment = () => {
    if (!commentText.trim()) return;

    const newComment: Comment = {
      id: `c${Date.now()}`,
      author: { id: "current-user", username: "YourUsername", isVerified: false },
      content: commentText,
      createdAt: new Date(),
      likes: 0,
    };

    setComments([newComment, ...comments]);
    setCommentText("");
  };

  if (!post) {
    return (
      <div className="space-y-6">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="gap-2 -ml-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <Card className="p-12 bg-card border-border/30 text-center">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Post not found
          </h3>
          <p className="text-sm text-muted-foreground">
            This post may have been deleted or doesn&apos;t exist.
          </p>
          <Button onClick={() => router.push("/ideas")} className="mt-4">
            Go to Ideas
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Button
        variant="ghost"
        onClick={() => router.back()}
        className="gap-2 -ml-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      {/* Main Post */}
      <Card className="p-4 sm:p-6 bg-card border-border/30">
        {/* Header */}
        <div className="flex items-start gap-3">
          <Avatar className="h-12 w-12 shrink-0">
            <AvatarFallback className="bg-primary/10 text-primary">
              {post.author.username.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            {/* Author info */}
            <div className="flex items-center gap-2 flex-wrap">
              <Link
                href={`/ideas/profile/${post.author.id}`}
                className="font-semibold text-foreground hover:underline"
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
            </div>
            <span className="text-sm text-muted-foreground">
              {formatRelativeTime(post.createdAt)}
            </span>
          </div>

          <button className="p-2 rounded-full hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors shrink-0">
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="mt-4">
          <h2 className="text-xl font-semibold text-foreground mb-3">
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
          </h2>

          <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
            {post.content}
          </p>
        </div>

        {/* Media */}
        {post.media && (
          <div className="mt-4 rounded-xl overflow-hidden border border-border/30">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.media.url}
              alt=""
              className="w-full max-h-96 object-cover"
            />
          </div>
        )}

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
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
          <div className="mt-4">
            <PositionIndicator position={post.position} />
          </div>
        )}

        {/* Status & Link to market */}
        <div className="flex items-center gap-3 mt-4">
          <StatusBadge status={post.status} />
          {post.relatedMarketSlug && post.status === "live" && (
            <Link
              href={`/markets/${post.relatedMarketSlug}`}
              className="flex items-center gap-1 text-sm text-primary hover:underline"
            >
              <ExternalLink className="h-4 w-4" />
              Trade this market
            </Link>
          )}
        </div>

        {/* Engagement stats */}
        <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border/30 text-sm text-muted-foreground">
          <span>
            <strong className="text-foreground">
              {post.engagement.likes}
            </strong>{" "}
            likes
          </span>
          <span>
            <strong className="text-foreground">
              {post.engagement.comments}
            </strong>{" "}
            comments
          </span>
          <span>
            <strong className="text-foreground">
              {post.engagement.bookmarks}
            </strong>{" "}
            bookmarks
          </span>
        </div>

        {/* Actions */}
        <div className="mt-4 pt-4 border-t border-border/30">
          <PostActions
            engagement={post.engagement}
            userInteraction={post.userInteraction}
          />
        </div>
      </Card>

      {/* Comment Input */}
      <Card className="p-4 bg-card border-border/30">
        <div className="flex items-start gap-3">
          <Avatar className="h-10 w-10 shrink-0">
            <AvatarFallback className="bg-primary/10 text-primary text-sm">
              YO
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <Input
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              className="bg-white/5 border-border/30 h-11"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmitComment();
                }
              }}
            />
          </div>
          <Button
            onClick={handleSubmitComment}
            disabled={!commentText.trim()}
            size="icon"
            className="h-11 w-11 bg-white text-black hover:bg-white/90 shrink-0"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </Card>

      {/* Comments */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">
          Comments ({comments.length})
        </h3>

        {comments.length === 0 ? (
          <Card className="p-8 bg-card border-border/30 text-center">
            <p className="text-muted-foreground">
              No comments yet. Be the first to comment!
            </p>
          </Card>
        ) : (
          comments.map((comment) => (
            <Card
              key={comment.id}
              className="p-4 bg-card border-border/30"
            >
              <div className="flex items-start gap-3">
                <Avatar className="h-9 w-9 shrink-0">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs">
                    {comment.author.username.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link
                      href={`/ideas/profile/${comment.author.id}`}
                      className="font-medium text-foreground hover:underline text-sm"
                    >
                      {comment.author.username}
                    </Link>
                    {comment.author.isVerified && (
                      <BadgeCheck className="h-3.5 w-3.5 text-primary shrink-0" />
                    )}
                    <span className="text-xs text-muted-foreground">
                      {formatRelativeTime(comment.createdAt)}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {comment.content}
                  </p>

                  <div className="flex items-center gap-4 mt-2">
                    <button className="text-xs text-muted-foreground hover:text-foreground">
                      Like ({comment.likes})
                    </button>
                    <button className="text-xs text-muted-foreground hover:text-foreground">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
