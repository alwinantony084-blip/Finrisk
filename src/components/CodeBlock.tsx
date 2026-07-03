"use client";

import React, { useState } from "react";
import { Copy, Check, Terminal } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export default function CodeBlock({ code, language = "python", title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  return (
    <div className="rounded-xl border border-border bg-slate-900 text-slate-100 shadow-lg overflow-hidden font-mono text-xs my-4 max-w-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-950/80 border-b border-slate-800 text-slate-400">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-primary" />
          <span>{title || `${language}`}</span>
        </div>
        <button
          onClick={copyToClipboard}
          className="p-1 rounded hover:bg-slate-800 hover:text-slate-200 transition-colors focus:outline-none cursor-pointer flex items-center gap-1.5 text-[10px] font-sans"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-500" />
              <span className="text-emerald-500 font-semibold">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code body */}
      <pre className="p-4 overflow-x-auto whitespace-pre leading-relaxed text-left text-slate-200 select-text max-h-[400px]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
