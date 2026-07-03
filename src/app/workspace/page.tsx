"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { BarChart3, Scale, Layers, ChevronRight, Landmark, Activity, HelpCircle, FileSpreadsheet } from "lucide-react";
import { motion } from "framer-motion";
import Breadcrumb from "@/components/Breadcrumb";
import Sidebar from "@/components/Sidebar";

// Import Recharts dynamically
const ResponsiveContainer = dynamic(
  () => import("recharts").then((m) => m.ResponsiveContainer),
  { ssr: false }
);
const BarChart = dynamic(
  () => import("recharts").then((m) => m.BarChart),
  { ssr: false }
);
const Bar = dynamic(
  () => import("recharts").then((m) => m.Bar),
  { ssr: false }
);
const XAxis = dynamic(
  () => import("recharts").then((m) => m.XAxis),
  { ssr: false }
);
const YAxis = dynamic(
  () => import("recharts").then((m) => m.YAxis),
  { ssr: false }
);
const Tooltip = dynamic(
  () => import("recharts").then((m) => m.Tooltip),
  { ssr: false }
);

interface ModelMetric {
  key: string;
  name: string;
  accuracy: number;
  precision0: number;
  precision1: number;
  recall0: number;
  recall1: number;
  f1_0: number;
  f1_1: number;
  tp: number;
  fn: number;
  fp: number;
  tn: number;
}

export default function WorkspacePage() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("metrics");

  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    { name: "Predictor", href: "/predict", icon: Landmark },
    { name: "Workspace", href: "/workspace", icon: BarChart3 },
    { name: "Dataset Explorer", href: "/dataset", icon: FileSpreadsheet },
    { name: "Jupyter Docs", href: "/docs", icon: HelpCircle },
  ];

  // Raw metrics extracted from Jupyter Notebook outputs
  const modelMetrics: ModelMetric[] = [
    {
      key: "decision_tree",
      name: "Decision Tree Classifier",
      accuracy: 0.9672,
      precision0: 0.96,
      precision1: 0.99,
      recall0: 0.99,
      recall1: 0.92,
      f1_0: 0.97,
      f1_1: 0.95,
      tp: 533,
      fn: 3,
      fp: 25,
      tn: 293,
    },
    {
      key: "random_forest",
      name: "Random Forest Classifier",
      accuracy: 0.9578,
      precision0: 0.99,
      precision1: 0.91,
      recall0: 0.94,
      recall1: 0.99,
      f1_0: 0.97,
      f1_1: 0.95,
      tp: 504,
      fn: 32,
      fp: 4,
      tn: 314,
    },
    {
      key: "naive_bayes",
      name: "Gaussian Naive Bayes",
      accuracy: 0.9368,
      precision0: 0.96,
      precision1: 0.90,
      recall0: 0.94,
      recall1: 0.94,
      f1_0: 0.95,
      f1_1: 0.92,
      tp: 502,
      fn: 34,
      fp: 20,
      tn: 298,
    },
    {
      key: "svm",
      name: "Support Vector Machine",
      accuracy: 0.9169,
      precision0: 0.94,
      precision1: 0.88,
      recall0: 0.92,
      recall1: 0.91,
      f1_0: 0.93,
      f1_1: 0.89,
      tp: 495,
      fn: 41,
      fp: 30,
      tn: 288,
    },
    {
      key: "logistic_regression",
      name: "Logistic Regression",
      accuracy: 0.9052,
      precision0: 0.92,
      precision1: 0.88,
      recall0: 0.93,
      recall1: 0.86,
      f1_0: 0.92,
      f1_1: 0.87,
      tp: 498,
      fn: 38,
      fp: 43,
      tn: 275,
    },
    {
      key: "knn",
      name: "K-Nearest Neighbors",
      accuracy: 0.8923,
      precision0: 0.93,
      precision1: 0.84,
      recall0: 0.90,
      recall1: 0.88,
      f1_0: 0.91,
      f1_1: 0.86,
      tp: 483,
      fn: 53,
      fp: 39,
      tn: 279,
    },
  ];

  // Recharts accuracy data format
  const accuracyChartData = modelMetrics.map((m) => ({
    name: m.name.replace("Classifier", "").trim(),
    Accuracy: parseFloat((m.accuracy * 100).toFixed(1)),
  }));

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ name: "Workspace" }]} />

      <div className="flex flex-col md:flex-row gap-8">
        <Sidebar items={navItems} title="FinRisk Navigator" />

        {/* Dashboard Content */}
        <div className="flex-1 space-y-6">
          <div className="border-b border-border/40 pb-4">
            <h1 className="text-2xl font-black text-foreground">Model Evaluation Workspace</h1>
            <p className="text-xs text-muted-foreground">
              Compare accuracy ratings, classification reports, and confusion matrices
            </p>
          </div>

          {/* Mini tabs */}
          <div className="flex gap-2 border-b border-border/40 pb-px">
            <button
              onClick={() => setActiveTab("metrics")}
              className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === "metrics"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Performance Comparison
            </button>
            <button
              onClick={() => setActiveTab("confusion")}
              className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === "confusion"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Confusion Matrices
            </button>
          </div>

          {/* Performance Comparison Panel */}
          {activeTab === "metrics" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Recharts Bar Chart */}
              {mounted && (
                <div className="p-6 bg-card border border-border rounded-2xl shadow-sm space-y-4">
                  <h3 className="text-sm font-bold text-foreground">Overall Accuracy Rating (%)</h3>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={accuracyChartData}>
                        <XAxis dataKey="name" stroke="#64748b" fontSize={9} tickLine={false} />
                        <YAxis domain={[80, 100]} stroke="#64748b" fontSize={9} tickLine={false} />
                        <Tooltip formatter={(val) => `${val}%`} />
                        <Bar dataKey="Accuracy" fill="url(#purpleGrad)" radius={[4, 4, 0, 0]}>
                          <defs>
                            <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#4f46e5" />
                              <stop offset="100%" stopColor="#a78bfa" />
                            </linearGradient>
                          </defs>
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {/* Numerical stats grid table */}
              <div className="overflow-x-auto border border-border rounded-2xl shadow-sm bg-card">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-secondary/40 border-b border-border text-muted-foreground font-bold">
                      <th className="p-4">Model Algorithm</th>
                      <th className="p-4">Accuracy</th>
                      <th className="p-4">Precision (Approved)</th>
                      <th className="p-4">Recall (Approved)</th>
                      <th className="p-4">Precision (Rejected)</th>
                      <th className="p-4">Recall (Rejected)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {modelMetrics.map((model) => (
                      <tr key={model.key} className="hover:bg-secondary/20 transition-colors">
                        <td className="p-4 font-bold text-foreground">{model.name}</td>
                        <td className="p-4 font-semibold text-primary">
                          {(model.accuracy * 100).toFixed(2)}%
                        </td>
                        <td className="p-4 text-muted-foreground">{(model.precision0 * 100).toFixed(0)}%</td>
                        <td className="p-4 text-muted-foreground">{(model.recall0 * 100).toFixed(0)}%</td>
                        <td className="p-4 text-muted-foreground">{(model.precision1 * 100).toFixed(0)}%</td>
                        <td className="p-4 text-muted-foreground">{(model.recall1 * 100).toFixed(0)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* Confusion Matrices Panel */}
          {activeTab === "confusion" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {modelMetrics.map((model) => (
                <div
                  key={model.key}
                  className="p-6 bg-card border border-border rounded-2xl shadow-sm space-y-4"
                >
                  <div>
                    <h4 className="text-sm font-bold text-foreground">{model.name}</h4>
                    <p className="text-[10px] text-muted-foreground">Test partition classifications</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-center text-xs font-semibold">
                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 rounded-xl">
                      <span className="block text-lg font-black">{model.tp}</span>
                      <span className="text-[9px] uppercase tracking-wider text-muted-foreground block pt-1">
                        True Positive
                      </span>
                    </div>
                    <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-700 dark:text-red-400 rounded-xl">
                      <span className="block text-lg font-black">{model.fn}</span>
                      <span className="text-[9px] uppercase tracking-wider text-muted-foreground block pt-1">
                        False Negative
                      </span>
                    </div>
                    <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-700 dark:text-red-400 rounded-xl">
                      <span className="block text-lg font-black">{model.fp}</span>
                      <span className="text-[9px] uppercase tracking-wider text-muted-foreground block pt-1">
                        False Positive
                      </span>
                    </div>
                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 rounded-xl">
                      <span className="block text-lg font-black">{model.tn}</span>
                      <span className="text-[9px] uppercase tracking-wider text-muted-foreground block pt-1">
                        True Negative
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
