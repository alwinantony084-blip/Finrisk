import React from "react";
import Link from "next/link";
import { Landmark, Cpu } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/60 dark:bg-card/40 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          {/* Logo & Brief Description */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-center md:justify-start gap-2 font-bold text-lg text-foreground">
              <span className="p-1 rounded bg-primary text-white">
                <Landmark className="h-4 w-4" />
              </span>
              <span>FinRisk.AI</span>
            </div>
            <p className="text-xs text-muted-foreground max-w-xs mx-auto md:mx-0">
              Modern machine learning platform for loan risk assessment, powered by scikit-learn models.
            </p>
          </div>

          {/* Quick links */}
          <div className="flex justify-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/predict" className="hover:text-foreground transition-colors">
              Predictor
            </Link>
            <Link href="/workspace" className="hover:text-foreground transition-colors">
              Workspace
            </Link>
            <Link href="/dataset" className="hover:text-foreground transition-colors">
              Dataset
            </Link>
            <Link href="/docs" className="hover:text-foreground transition-colors">
              Docs
            </Link>
          </div>

          {/* Metadata & Tech stack tags */}
          <div className="flex flex-col md:items-end gap-2 text-xs text-muted-foreground">
            <div className="flex items-center justify-center md:justify-end gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-primary" />
              <span>Pure TypeScript Inference Engine</span>
            </div>
            <div>
              &copy; {new Date().getFullYear()} FinRisk.AI. Built for loan risk evaluation.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
