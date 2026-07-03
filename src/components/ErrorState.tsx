import React from "react";
import { AlertCircle, RotateCcw } from "lucide-react";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryText?: string;
}

export default function ErrorState({
  title = "Something went wrong",
  message = "An error occurred while running predictions. Please verify input formats and try again.",
  onRetry,
  retryText = "Try Again",
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 border border-red-500/20 rounded-xl bg-red-50/50 dark:bg-red-950/10 text-center max-w-md mx-auto my-8">
      <div className="p-3 bg-red-100 dark:bg-red-950/30 rounded-full text-red-500 mb-4">
        <AlertCircle className="h-6 w-6 animate-pulse" />
      </div>
      <h3 className="text-base font-bold text-red-950 dark:text-red-300 mb-1">{title}</h3>
      <p className="text-xs text-red-700/80 dark:text-red-400/60 mb-6 leading-relaxed">
        {message}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-red-600 hover:bg-red-500 text-white rounded-lg shadow-md transition-all cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{retryText}</span>
        </button>
      )}
    </div>
  );
}
