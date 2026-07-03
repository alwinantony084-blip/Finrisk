import React from "react";

interface LoadingSkeletonProps {
  type?: "card" | "table" | "form" | "chart";
}

export default function LoadingSkeleton({ type = "card" }: LoadingSkeletonProps) {
  if (type === "table") {
    return (
      <div className="w-full space-y-4 animate-pulse">
        <div className="h-10 bg-muted rounded-lg w-full" />
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex gap-4 items-center">
              <div className="h-6 bg-muted rounded-md flex-1" />
              <div className="h-6 bg-muted rounded-md w-24" />
              <div className="h-6 bg-muted rounded-md w-20" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "form") {
    return (
      <div className="space-y-6 w-full animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-4 bg-muted rounded w-24" />
              <div className="h-10 bg-muted rounded-lg w-full" />
            </div>
          ))}
        </div>
        <div className="h-12 bg-muted rounded-lg w-full mt-4" />
      </div>
    );
  }

  if (type === "chart") {
    return (
      <div className="w-full h-64 bg-card border border-border rounded-xl p-4 flex flex-col justify-between animate-pulse">
        <div className="flex justify-between items-center">
          <div className="h-4 bg-muted rounded w-32" />
          <div className="h-4 bg-muted rounded w-20" />
        </div>
        <div className="flex items-end gap-3 h-40 pt-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="bg-muted rounded-t w-full"
              style={{ height: `${Math.random() * 80 + 20}%` }}
            />
          ))}
        </div>
        <div className="h-3 bg-muted rounded w-full mt-2" />
      </div>
    );
  }

  return (
    <div className="p-6 bg-card border border-border rounded-xl space-y-4 animate-pulse shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 bg-muted rounded-lg" />
        <div className="space-y-2">
          <div className="h-4 bg-muted rounded w-24" />
          <div className="h-3 bg-muted rounded w-16" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-muted rounded w-full" />
        <div className="h-3 bg-muted rounded w-5/6" />
      </div>
    </div>
  );
}
