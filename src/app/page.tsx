"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Landmark, ArrowRight, TrendingUp, Users, ShieldAlert, Award, FileSpreadsheet, Activity, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import datasetData from "@/data/dataset_sample.json";

// Import Recharts components dynamically with SSR disabled to prevent hydration errors
const ResponsiveContainer = dynamic(
  () => import("recharts").then((m) => m.ResponsiveContainer),
  { ssr: false }
);
const PieChart = dynamic(
  () => import("recharts").then((m) => m.PieChart),
  { ssr: false }
);
const Pie = dynamic(
  () => import("recharts").then((m) => m.Pie),
  { ssr: false }
);
const Cell = dynamic(
  () => import("recharts").then((m) => m.Cell),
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

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(mounted => true);
  }, []);

  const stats = datasetData.stats;

  // Pie chart data for Approvals vs Rejections
  const approvalPieData = [
    { name: "Approved", value: stats.approved_count },
    { name: "Rejected", value: stats.rejected_count },
  ];
  const COLORS = ["#10b981", "#ef4444"]; // Emerald and Red

  // Bar chart data for CIBIL distributions
  const cibilBarData = [
    { name: "Poor (300-500)", count: stats.cibil_distribution["300-500"] },
    { name: "Fair (500-700)", count: stats.cibil_distribution["500-700"] },
    { name: "Excellent (700-900)", count: stats.cibil_distribution["700-900"] },
  ];

  // Formatting currency
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative py-12 md:py-20 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Glow backdrop decoration */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] md:h-[500px] md:w-[500px] bg-primary/20 rounded-full blur-[80px] md:blur-[120px] -z-10 animate-pulse" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl space-y-6"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full border border-primary/30 bg-primary/10 text-primary">
            <Award className="h-3.5 w-3.5" />
            Next-Generation Loan Risk Assessment
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-foreground">
            Loan Risk Decisioning <br />
            <span className="bg-gradient-to-r from-primary via-indigo-500 to-purple-500 bg-clip-text text-transparent">
              Driven by Analytics
            </span>
          </h1>

          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Evaluate financial risk instantly using 6 machine learning models mapped directly from Jupyter notebooks to the browser with zero execution latency.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/predict"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 font-semibold text-sm bg-primary text-primary-foreground hover:opacity-95 rounded-xl shadow-lg shadow-primary/20 transition-all cursor-pointer group"
            >
              <span>Run Loan Predictor</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/workspace"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 font-semibold text-sm border border-border bg-card hover:bg-secondary text-foreground rounded-xl shadow-sm transition-all cursor-pointer"
            >
              <span>Compare ML Models</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* KPI Cards Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            title: "Total Records Evaluated",
            val: stats.total_records.toLocaleString(),
            desc: "Original loan approval dataset",
            icon: Users,
            color: "text-blue-500 bg-blue-500/10",
          },
          {
            title: "Overall Approval Rate",
            val: `${((stats.approved_count / stats.total_records) * 100).toFixed(1)}%`,
            desc: `${stats.approved_count.toLocaleString()} approved loans`,
            icon: TrendingUp,
            color: "text-emerald-500 bg-emerald-500/10",
          },
          {
            title: "Average Annual Income",
            val: formatCurrency(stats.avg_income),
            desc: "Annual applicant average",
            icon: Activity,
            color: "text-purple-500 bg-purple-500/10",
          },
          {
            title: "Average Loan Request",
            val: formatCurrency(stats.avg_loan_amount),
            desc: "Average principal amount requested",
            icon: Landmark,
            color: "text-indigo-500 bg-indigo-500/10",
          },
        ].map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 bg-card border border-border rounded-2xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group relative overflow-hidden"
            >
              {/* Subtle glass glow on hover */}
              <div className="absolute top-0 right-0 h-16 w-16 bg-primary/5 rounded-bl-full translate-x-4 -translate-y-4 group-hover:scale-150 transition-transform duration-300" />
              
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {kpi.title}
                </span>
                <span className={`p-2.5 rounded-xl ${kpi.color} shrink-0`}>
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-black text-foreground mb-1">
                  {kpi.val}
                </h3>
                <span className="text-[11px] text-muted-foreground">{kpi.desc}</span>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Interactive visualizer section */}
      {mounted && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Approval Distribution */}
          <div className="p-6 bg-card border border-border rounded-2xl shadow-sm flex flex-col justify-between h-[360px]">
            <div>
              <h3 className="text-base font-bold text-foreground mb-1">Approval Distribution</h3>
              <p className="text-xs text-muted-foreground">Ratio of Approved vs Rejected applications</p>
            </div>
            <div className="flex-1 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={approvalPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {approvalPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: any) => value?.toLocaleString() ?? ""} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-2 font-medium text-xs text-muted-foreground mr-8">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-emerald-500" />
                  <span>Approved ({((stats.approved_count / stats.total_records) * 100).toFixed(1)}%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <span>Rejected ({((stats.rejected_count / stats.total_records) * 100).toFixed(1)}%)</span>
                </div>
              </div>
            </div>
          </div>

          {/* CIBIL Score Distribution */}
          <div className="p-6 bg-card border border-border rounded-2xl shadow-sm flex flex-col justify-between h-[360px]">
            <div>
              <h3 className="text-base font-bold text-foreground mb-1">Applicant Credit Scores</h3>
              <p className="text-xs text-muted-foreground">Distribution of CIBIL scores across the dataset</p>
            </div>
            <div className="flex-1 w-full pt-4">
              <ResponsiveContainer width="100%" height="90%">
                <BarChart data={cibilBarData}>
                  <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip cursor={{ fill: "transparent" }} />
                  <Bar dataKey="count" fill="url(#barGradient)" radius={[6, 6, 0, 0]}>
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#a78bfa" />
                      </linearGradient>
                    </defs>
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>
      )}

      {/* Feature cards highlighting workspace features */}
      <section className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">Interactive Workspaces</h2>
          <p className="text-xs text-muted-foreground">
            Explore advanced components built directly from our Python data science foundations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Loan Risk Predictor",
              desc: "Simulate loans and test approval chances. Choose and configure 6 different ML algorithms client-side.",
              href: "/predict",
              linkText: "Test Predictions",
              icon: Landmark,
            },
            {
              title: "Model Evaluator Workspace",
              desc: "Compare evaluation metrics: accuracies, precisions, recalls, F1 scores, and confusion matrix layouts.",
              href: "/workspace",
              linkText: "Evaluate Models",
              icon: Activity,
            },
            {
              title: "Jupyter Docs",
              desc: "Trace data preparation, scaling, encoding, and training workflows from cell-0 to model serialization.",
              href: "/docs",
              linkText: "Read ML Pipeline",
              icon: FileSpreadsheet,
            },
          ].map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div
                key={index}
                className="p-6 bg-card border border-border rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <span className="p-2.5 rounded-xl bg-primary/10 text-primary inline-flex">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
                <div className="pt-6">
                  <Link
                    href={feat.href}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:gap-2 transition-all"
                  >
                    <span>{feat.linkText}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
