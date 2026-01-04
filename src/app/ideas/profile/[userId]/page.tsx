"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { IdeaPost, IdeaPostSkeleton } from "@/components/ideas/IdeaPost";
import { mockIdeas } from "@/lib/ideas/mockIdeas";
import {
  BadgeCheck,
  Calendar,
  TrendingUp,
  Target,
  UserPlus,
  UserMinus,
} from "lucide-react";
import { cn } from "@/lib/utils";

type ProfileTab = "posts" | "predictions" | "positions";

export default function UserProfilePage() {
  const params = useParams();
  const userId = params.userId as string;
  const [activeTab, setActiveTab] = useState<ProfileTab>("posts");
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLoading] = useState(false);

  // Mock user data based on userId
  const user = {
    id: userId,
    username: `user_${userId}`,
    displayName: `User ${userId}`,
    bio: "Prediction market enthusiast. Making forecasts about the future.",
    isVerified: true,
    joinedAt: new Date("2024-03-01"),
    stats: {
      posts: 56,
      predictions: 203,
      calibrationScore: 82,
      followers: 1245,
      following: 156,
    },
  };

  // Get user's posts
  const userPosts = mockIdeas.filter(
    (post) => post.author.id === userId
  );

  const tabs: { value: ProfileTab; label: string }[] = [
    { value: "posts", label: "Posts" },
    { value: "predictions", label: "Predictions" },
    { value: "positions", label: "Positions" },
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="p-6 bg-card border-border/30">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <Avatar className="h-20 w-20 shrink-0">
            <AvatarFallback className="bg-primary/10 text-primary text-2xl">
              {user.username.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-bold text-foreground">
                    {user.displayName}
                  </h1>
                  {user.isVerified && (
                    <BadgeCheck className="h-5 w-5 text-primary shrink-0" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground">@{user.username}</p>
              </div>

              <Button
                onClick={() => setIsFollowing(!isFollowing)}
                variant={isFollowing ? "outline" : "default"}
                className={cn(
                  "gap-2",
                  isFollowing
                    ? ""
                    : "bg-white text-black hover:bg-white/90"
                )}
              >
                {isFollowing ? (
                  <>
                    <UserMinus className="h-4 w-4" />
                    Unfollow
                  </>
                ) : (
                  <>
                    <UserPlus className="h-4 w-4" />
                    Follow
                  </>
                )}
              </Button>
            </div>

            <p className="mt-3 text-sm text-muted-foreground">{user.bio}</p>

            <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>
                  Joined{" "}
                  {user.joinedAt.toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Target className="h-4 w-4" />
                <span>{user.stats.calibrationScore}% calibration</span>
              </div>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-6 mt-4">
              <button className="text-sm hover:underline">
                <span className="font-semibold text-foreground">
                  {user.stats.followers.toLocaleString()}
                </span>{" "}
                <span className="text-muted-foreground">followers</span>
              </button>
              <button className="text-sm hover:underline">
                <span className="font-semibold text-foreground">
                  {user.stats.following}
                </span>{" "}
                <span className="text-muted-foreground">following</span>
              </button>
              <div className="text-sm">
                <span className="font-semibold text-foreground">
                  {user.stats.predictions}
                </span>{" "}
                <span className="text-muted-foreground">predictions</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-4 bg-card border-border/30">
          <div className="text-2xl font-bold text-foreground">
            {user.stats.posts}
          </div>
          <div className="text-xs text-muted-foreground">Posts</div>
        </Card>
        <Card className="p-4 bg-card border-border/30">
          <div className="text-2xl font-bold text-foreground">
            {user.stats.predictions}
          </div>
          <div className="text-xs text-muted-foreground">Predictions</div>
        </Card>
        <Card className="p-4 bg-card border-border/30">
          <div className="flex items-center gap-1">
            <TrendingUp className="h-5 w-5 text-emerald-400" />
            <span className="text-2xl font-bold text-foreground">
              {user.stats.calibrationScore}%
            </span>
          </div>
          <div className="text-xs text-muted-foreground">Calibration</div>
        </Card>
        <Card className="p-4 bg-card border-border/30">
          <div className="text-2xl font-bold text-foreground">
            {user.stats.followers.toLocaleString()}
          </div>
          <div className="text-xs text-muted-foreground">Followers</div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-border/30 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={cn(
              "px-4 py-3 text-sm font-medium transition-colors relative whitespace-nowrap",
              activeTab === tab.value
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {tab.label}
            {activeTab === tab.value && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <IdeaPostSkeleton key={i} />
          ))}
        </div>
      ) : activeTab === "posts" ? (
        <div className="space-y-4">
          {userPosts.length > 0 ? (
            userPosts.map((post) => <IdeaPost key={post.id} post={post} />)
          ) : (
            <Card className="p-12 bg-card border-border/30 text-center">
              <p className="text-muted-foreground">
                This user hasn&apos;t posted yet
              </p>
            </Card>
          )}
        </div>
      ) : activeTab === "predictions" ? (
        <Card className="p-12 bg-card border-border/30 text-center">
          <Target className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Predictions coming soon
          </h3>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            Track prediction accuracy and calibration over time.
          </p>
        </Card>
      ) : (
        <Card className="p-12 bg-card border-border/30 text-center">
          <TrendingUp className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Positions coming soon
          </h3>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            View user&apos;s current market positions.
          </p>
        </Card>
      )}
    </div>
  );
}
