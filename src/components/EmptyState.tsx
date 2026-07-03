import React from "react";
import { Inbox, RefreshCw } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
  onReset?: () => void;
  resetText?: string;
}

export default function EmptyState({
  title = "No results found",
  description = "Try adjusting your search filters or clear inputs to see options.",
  onReset,
  resetText = "Reset Filters",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 border border-dashed border-border rounded-xl bg-card/40 dark:bg-card/20 text-center max-w-md mx-auto my-8">
      <div className="p-3 bg-secondary rounded-full text-muted-foreground mb-4">
        <Inbox className="h-6 w-6" />
      </div>
      <h3 className="text-base font-bold text-foreground mb-1">{title}</h3>
      <p className="text-xs text-muted-foreground mb-6 leading-relaxed">{description}</p>
      {onReset && (
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 rounded-lg shadow transition-all cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>{resetText}</span>
        </button>
      )}
    </div>
  );
}
