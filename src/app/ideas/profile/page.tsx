"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { IdeaPost, IdeaPostSkeleton } from "@/components/ideas/IdeaPost";
import { mockIdeas } from "@/lib/ideas/mockIdeas";
import {
  BadgeCheck,
  Calendar,
  TrendingUp,
  Target,
  Edit2,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

type ProfileTab = "posts" | "predictions" | "positions";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("posts");
  const [isLoading] = useState(false);

  // Mock user data
  const user = {
    id: "current-user",
    username: "YourUsername",
    displayName: "Your Display Name",
    bio: "Prediction market enthusiast. Focused on tech and crypto markets.",
    joinedAt: new Date("2024-01-15"),
    stats: {
      posts: 42,
      predictions: 128,
      calibrationScore: 78,
      followers: 156,
      following: 89,
    },
  };

  // Get user's posts (for demo, use a subset of mock posts)
  const userPosts = mockIdeas.slice(0, 5);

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
                  <BadgeCheck className="h-5 w-5 text-primary shrink-0" />
                </div>
                <p className="text-sm text-muted-foreground">@{user.username}</p>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Edit2 className="h-4 w-4" />
                  Edit Profile
                </Button>
                <Button variant="ghost" size="icon" className="shrink-0">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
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
                  {user.stats.followers}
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
            {user.stats.followers}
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
              <p className="text-muted-foreground">No posts yet</p>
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
            Track your prediction accuracy and calibration over time.
          </p>
        </Card>
      ) : (
        <Card className="p-12 bg-card border-border/30 text-center">
          <TrendingUp className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Positions coming soon
          </h3>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            View all your current market positions in one place.
          </p>
        </Card>
      )}
    </div>
  );
}
