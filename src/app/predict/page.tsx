"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Landmark, ArrowRight, CheckCircle2, XCircle, Info, Sparkles, HelpCircle, ShieldCheck, Scale, Library, HelpCircle as HelpIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import modelParams from "@/data/model_parameters.json";
import {
  scaleFeatures,
  predictLogisticRegression,
  predictDecisionTree,
  predictRandomForest,
  predictSVM,
  predictNaiveBayes,
  predictKNN,
} from "@/lib/model_inference";
import Breadcrumb from "@/components/Breadcrumb";
import LoadingSkeleton from "@/components/LoadingSkeleton";

// Import Recharts components dynamically with SSR disabled to prevent hydration errors
const ResponsiveContainer = dynamic(
  () => import("recharts").then((m) => m.ResponsiveContainer),
  { ssr: false }
);
const RadarChart = dynamic(
  () => import("recharts").then((m) => m.RadarChart),
  { ssr: false }
);
const PolarGrid = dynamic(
  () => import("recharts").then((m) => m.PolarGrid),
  { ssr: false }
);
const PolarAngleAxis = dynamic(
  () => import("recharts").then((m) => m.PolarAngleAxis),
  { ssr: false }
);
const Radar = dynamic(
  () => import("recharts").then((m) => m.Radar),
  { ssr: false }
);
const Tooltip = dynamic(
  () => import("recharts").then((m) => m.Tooltip),
  { ssr: false }
);

export default function PredictorPage() {
  const [mounted, setMounted] = useState(false);
  const [modelType, setModelType] = useState<string>("decision_tree");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    prediction: number;
    probability: number;
    decisionValue?: number;
  } | null>(null);

  // Form Inputs
  const [dependents, setDependents] = useState(0);
  const [education, setEducation] = useState(0); // 0: Graduate, 1: Not Graduate
  const [selfEmployed, setSelfEmployed] = useState(0); // 0: No, 1: Yes
  const [income, setIncome] = useState(5000000);
  const [loanAmount, setLoanAmount] = useState(15000000);
  const [loanTerm, setLoanTerm] = useState(10); // years (range 2 - 20)
  const [cibilScore, setCibilScore] = useState(600); // range 300 - 900
  const [residentialAsset, setResidentialAsset] = useState(5000000);
  const [commercialAsset, setCommercialAsset] = useState(4000000);
  const [luxuryAsset, setLuxuryAsset] = useState(12000000);
  const [bankAsset, setBankAsset] = useState(5000000);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    // Simulate small latency for loader feeling
    setTimeout(() => {
      // Assemble raw features array in exact order:
      // no_of_dependents, education, self_employed, income_annum, loan_amount, loan_term,
      // cibil_score, residential_assets_value, commercial_assets_value, luxury_assets_value, bank_asset_value
      const rawFeatures = [
        dependents,
        education,
        selfEmployed,
        income,
        loanAmount,
        loanTerm,
        cibilScore,
        residentialAsset,
        commercialAsset,
        luxuryAsset,
        bankAsset,
      ];

      // Run StandardScaler mapping
      const scaled = scaleFeatures(rawFeatures, modelParams.scaler);
      let predRes: { prediction: number; probability: number; decisionValue?: number } = { prediction: 0, probability: 0.5 };

      // Evaluate logic based on selected model
      switch (modelType) {
        case "logistic_regression":
          predRes = predictLogisticRegression(scaled, modelParams.logistic_regression);
          break;
        case "decision_tree":
          predRes = predictDecisionTree(scaled, modelParams.decision_tree);
          break;
        case "random_forest":
          predRes = predictRandomForest(scaled, modelParams.random_forest);
          break;
        case "svm":
          const svmRes = predictSVM(scaled, modelParams.svm_linear);
          predRes = {
            prediction: svmRes.prediction,
            probability: svmRes.probability,
            decisionValue: svmRes.decisionValue,
          };
          break;
        case "naive_bayes":
          predRes = predictNaiveBayes(scaled, modelParams.naive_bayes);
          break;
        case "knn":
          predRes = predictKNN(scaled, modelParams.knn);
          break;
      }

      setResult(predRes);
      setSubmitting(false);
    }, 1000);
  };

  // Pre-fill fields with safe default approved values for testing
  const setMockApproved = () => {
    setDependents(2);
    setEducation(0); // Graduate
    setSelfEmployed(0); // No
    setIncome(8000000);
    setLoanAmount(20000000);
    setLoanTerm(10);
    setCibilScore(780); // Great score
    setResidentialAsset(6000000);
    setCommercialAsset(5000000);
    setLuxuryAsset(15000000);
    setBankAsset(8000000);
  };

  // Pre-fill fields with safe default rejected values for testing
  const setMockRejected = () => {
    setDependents(1);
    setEducation(1); // Not Graduate
    setSelfEmployed(1); // Yes
    setIncome(2000000);
    setLoanAmount(28000000); // Too high loan vs income
    setLoanTerm(20);
    setCibilScore(380); // Awful score
    setResidentialAsset(1000000);
    setCommercialAsset(500000);
    setLuxuryAsset(2000000);
    setBankAsset(500000);
  };

  // Dynamic values for asset radar charts
  const getRadarData = () => {
    return [
      { name: "Res. Asset", val: residentialAsset / 100000 },
      { name: "Comm. Asset", val: commercialAsset / 100000 },
      { name: "Luxury Asset", val: luxuryAsset / 100000 },
      { name: "Bank Asset", val: bankAsset / 100000 },
      { name: "Loan Amt", val: loanAmount / 100000 },
    ];
  };

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ name: "Predictor" }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Form Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 bg-card border border-border rounded-2xl shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/40 pb-4">
              <div>
                <h2 className="text-xl font-bold text-foreground">Loan Application Form</h2>
                <p className="text-xs text-muted-foreground">Simulate loan application risk assessment</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={setMockApproved}
                  className="px-3 py-1.5 text-[10px] font-bold border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg hover:bg-emerald-500/20 transition-all cursor-pointer"
                >
                  Mock Approved
                </button>
                <button
                  onClick={setMockRejected}
                  className="px-3 py-1.5 text-[10px] font-bold border border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-500/20 transition-all cursor-pointer"
                >
                  Mock Rejected
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal details row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground">Dependents</label>
                  <select
                    value={dependents}
                    onChange={(e) => setDependents(Number(e.target.value))}
                    className="w-full h-10 px-3 border border-border rounded-lg bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    {[0, 1, 2, 3, 4, 5].map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground">Education</label>
                  <select
                    value={education}
                    onChange={(e) => setEducation(Number(e.target.value))}
                    className="w-full h-10 px-3 border border-border rounded-lg bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value={0}>Graduate</option>
                    <option value={1}>Not Graduate</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground">Self Employed</label>
                  <select
                    value={selfEmployed}
                    onChange={(e) => setSelfEmployed(Number(e.target.value))}
                    className="w-full h-10 px-3 border border-border rounded-lg bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value={0}>No</option>
                    <option value={1}>Yes</option>
                  </select>
                </div>
              </div>

              {/* Financial metrics row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground">Annual Income (₹)</label>
                  <input
                    type="number"
                    value={income}
                    onChange={(e) => setIncome(Number(e.target.value))}
                    className="w-full h-10 px-3 border border-border rounded-lg bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground">Loan Amount (₹)</label>
                  <input
                    type="number"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full h-10 px-3 border border-border rounded-lg bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground">Term (Years)</label>
                  <input
                    type="number"
                    min={2}
                    max={20}
                    value={loanTerm}
                    onChange={(e) => setLoanTerm(Number(e.target.value))}
                    className="w-full h-10 px-3 border border-border rounded-lg bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              {/* CIBIL Score slider */}
              <div className="space-y-2 p-4 bg-secondary/30 rounded-xl border border-border/40">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-muted-foreground">CIBIL Score</span>
                  <span className="text-primary font-bold text-sm bg-primary/10 px-2.5 py-0.5 rounded-full">
                    {cibilScore}
                  </span>
                </div>
                <input
                  type="range"
                  min={300}
                  max={900}
                  value={cibilScore}
                  onChange={(e) => setCibilScore(Number(e.target.value))}
                  className="w-full h-1.5 rounded-lg bg-border accent-primary cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground font-medium pt-1">
                  <span>Poor (300)</span>
                  <span>Fair (600)</span>
                  <span>Excellent (900)</span>
                </div>
              </div>

              {/* Asset Values Grid */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">Asset Valuations (₹)</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground">Residential Asset</label>
                    <input
                      type="number"
                      value={residentialAsset}
                      onChange={(e) => setResidentialAsset(Number(e.target.value))}
                      className="w-full h-10 px-3 border border-border rounded-lg bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground">Commercial Asset</label>
                    <input
                      type="number"
                      value={commercialAsset}
                      onChange={(e) => setCommercialAsset(Number(e.target.value))}
                      className="w-full h-10 px-3 border border-border rounded-lg bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground">Luxury Assets (Cars, Gold)</label>
                    <input
                      type="number"
                      value={luxuryAsset}
                      onChange={(e) => setLuxuryAsset(Number(e.target.value))}
                      className="w-full h-10 px-3 border border-border rounded-lg bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground">Bank Assets (Liquids, FDs)</label>
                    <input
                      type="number"
                      value={bankAsset}
                      onChange={(e) => setBankAsset(Number(e.target.value))}
                      className="w-full h-10 px-3 border border-border rounded-lg bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
              </div>

              {/* Model Choice & Submission */}
              <div className="border-t border-border/40 pt-6 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground uppercase tracking-wider">Select ML Model</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      { key: "decision_tree", name: "Decision Tree (96.7%)" },
                      { key: "random_forest", name: "Random Forest (95.8%)" },
                      { key: "naive_bayes", name: "Naive Bayes (93.7%)" },
                      { key: "svm", name: "Linear SVM (91.7%)" },
                      { key: "logistic_regression", name: "Logistic Reg. (90.5%)" },
                      { key: "knn", name: "KNN Classifier (89.2%)" },
                    ].map((model) => (
                      <button
                        key={model.key}
                        type="button"
                        onClick={() => setModelType(model.key)}
                        className={`px-3 py-2 text-xs font-semibold border rounded-lg hover:bg-secondary cursor-pointer transition-all ${
                          modelType === model.key
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border text-muted-foreground"
                        }`}
                      >
                        {model.name}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 h-12 bg-primary text-primary-foreground hover:opacity-95 disabled:opacity-50 font-bold rounded-xl shadow-lg shadow-primary/20 transition-all cursor-pointer"
                >
                  {submitting ? "Analyzing Risk Assessment..." : "Submit Application"}
                  {!submitting && <ArrowRight className="h-4 w-4" />}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Results Screen Column */}
        <div className="lg:col-span-5 space-y-6">
          <AnimatePresence mode="wait">
            {submitting ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="p-6 bg-card border border-border rounded-2xl shadow-sm text-center py-12">
                  <div className="animate-spin h-10 w-10 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
                  <h3 className="font-bold text-foreground">Processing Decision Engine...</h3>
                  <p className="text-xs text-muted-foreground mt-1">Executing standard scaling and vector inference</p>
                </div>
                <LoadingSkeleton type="chart" />
              </motion.div>
            ) : result ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Result header banner */}
                <div
                  className={`p-6 border rounded-2xl shadow-sm text-center relative overflow-hidden ${
                    result.prediction === 0
                      ? "border-emerald-500/20 bg-emerald-500/10"
                      : "border-red-500/20 bg-red-500/10"
                  }`}
                >
                  {result.prediction === 0 ? (
                    <>
                      <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-3" />
                      <h3 className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                        Loan Request Approved
                      </h3>
                      <p className="text-xs text-emerald-800/80 dark:text-emerald-400/60 mt-1 max-w-xs mx-auto">
                        Your request matches our safety metrics. CIBIL score and asset backing are optimal.
                      </p>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-12 w-12 text-red-500 mx-auto mb-3" />
                      <h3 className="text-xl font-extrabold text-red-600 dark:text-red-400">
                        Loan Request Rejected
                      </h3>
                      <p className="text-xs text-red-800/80 dark:text-red-400/60 mt-1 max-w-xs mx-auto">
                        Risk assessment bounds exceeded. Review CIBIL thresholds and asset allocations below.
                      </p>
                    </>
                  )}
                </div>

                {/* Score Dial & Analytics */}
                <div className="p-6 bg-card border border-border rounded-2xl shadow-sm space-y-4">
                  <h3 className="text-sm font-bold text-foreground">Decision Engine Outputs</h3>
                  <div className="flex justify-between items-center text-xs font-semibold text-muted-foreground border-b border-border/40 pb-3">
                    <span>Inference Model</span>
                    <span className="text-foreground capitalize">{modelType.replace("_", " ")}</span>
                  </div>
                  {/* Probability metrics */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold text-muted-foreground">
                      <span>Approval Confidence</span>
                      <span className="text-foreground font-bold">
                        {((1 - result.probability) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          result.prediction === 0 ? "bg-emerald-500" : "bg-red-500"
                        }`}
                        style={{ width: `${(1 - result.probability) * 100}%` }}
                      />
                    </div>
                  </div>

                  {result.decisionValue !== undefined && (
                    <div className="flex justify-between items-center text-xs font-semibold text-muted-foreground">
                      <span>SVM Decision Function Score</span>
                      <span
                        className={`font-bold ${
                          result.decisionValue >= 0 ? "text-red-500" : "text-emerald-500"
                        }`}
                      >
                        {result.decisionValue.toFixed(4)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Asset vs Loan chart */}
                {mounted && (
                  <div className="p-6 bg-card border border-border rounded-2xl shadow-sm space-y-4">
                    <div>
                      <h3 className="text-sm font-bold text-foreground">Assets vs Loan Amount</h3>
                      <p className="text-[10px] text-muted-foreground">Comparison in Lakhs (₹100,000s)</p>
                    </div>
                    <div className="h-56 w-full flex items-center justify-center">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={getRadarData()}>
                          <PolarGrid stroke="#64748b" opacity={0.3} />
                          <PolarAngleAxis dataKey="name" fontSize={9} stroke="#64748b" />
                          <Radar
                            name="Lakhs"
                            dataKey="val"
                            stroke="#6366f1"
                            fill="#818cf8"
                            fillOpacity={0.4}
                          />
                          <Tooltip />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-8 border border-dashed border-border bg-card/20 rounded-2xl text-center py-16 flex flex-col justify-center items-center h-full"
              >
                <div className="p-4 bg-secondary rounded-full text-muted-foreground mb-4">
                  <Landmark className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-1">Awaiting Submission</h3>
                <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
                  Fill in the details on the left and run predictions to see the algorithmic decision outputs here.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
