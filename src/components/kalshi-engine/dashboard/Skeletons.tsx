"use client";

import { Card, CardHeader, CardContent } from "@/components/ui/card";

export function PortfolioSkeleton() {
  return (
    <Card className="bg-card border-border/30">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="h-6 w-24 skeleton rounded" />
          <div className="h-6 w-16 skeleton rounded" />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="h-4 w-20 skeleton rounded mb-2" />
          <div className="h-10 w-40 skeleton rounded" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-16 skeleton rounded-lg" />
          ))}
        </div>
        <div className="h-2 skeleton rounded-full" />
      </CardContent>
    </Card>
  );
}

export function ChartSkeleton() {
  return (
    <Card className="bg-card border-border/30">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="h-6 w-32 skeleton rounded" />
          <div className="h-8 w-24 skeleton rounded" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-48 skeleton rounded" />
      </CardContent>
    </Card>
  );
}

export function FeedSkeleton() {
  return (
    <Card className="bg-card border-border/30">
      <CardHeader>
        <div className="h-6 w-32 skeleton rounded" />
      </CardHeader>
      <CardContent className="space-y-3">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="h-16 skeleton rounded-lg" />
        ))}
      </CardContent>
    </Card>
  );
}

export function TableSkeleton() {
  return (
    <Card className="bg-card border-border/30">
      <CardHeader>
        <div className="h-6 w-40 skeleton rounded" />
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="h-8 skeleton rounded" />
          {[1, 2, 3].map(i => (
            <div key={i} className="h-12 skeleton rounded" />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
