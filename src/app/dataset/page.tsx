"use client";

import React, { useState, useEffect } from "react";
import { Landmark, FileSpreadsheet, Search, RefreshCw, ChevronLeft, ChevronRight, BarChart3, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";
import datasetData from "@/data/dataset_sample.json";
import Breadcrumb from "@/components/Breadcrumb";
import Sidebar from "@/components/Sidebar";
import EmptyState from "@/components/EmptyState";

interface LoanRecord {
  loan_id: number;
  no_of_dependents: number;
  education: string;
  self_employed: string;
  income_annum: number;
  loan_amount: number;
  loan_term: number;
  cibil_score: number;
  residential_assets_value: number;
  commercial_assets_value: number;
  luxury_assets_value: number;
  bank_asset_value: number;
  loan_status: string;
}

export default function DatasetPage() {
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    { name: "Predictor", href: "/predict", icon: Landmark },
    { name: "Workspace", href: "/workspace", icon: BarChart3 },
    { name: "Dataset Explorer", href: "/dataset", icon: FileSpreadsheet },
    { name: "Jupyter Docs", href: "/docs", icon: HelpCircle },
  ];

  const rawSample: LoanRecord[] = datasetData.sample;

  // Filter based on search query
  const filteredRecords = rawSample.filter((rec) => {
    const q = searchQuery.toLowerCase();
    return (
      rec.loan_id.toString().includes(q) ||
      rec.loan_status.toLowerCase().includes(q) ||
      rec.education.toLowerCase().includes(q) ||
      rec.cibil_score.toString().includes(q)
    );
  });

  // Paginated records
  const totalPages = Math.ceil(filteredRecords.length / recordsPerPage);
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = filteredRecords.slice(indexOfFirstRecord, indexOfLastRecord);

  // Format currencies
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ name: "Dataset Explorer" }]} />

      <div className="flex flex-col md:flex-row gap-8">
        <Sidebar items={navItems} title="FinRisk Navigator" />

        {/* Dataset content */}
        <div className="flex-1 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/40 pb-4">
            <div>
              <h1 className="text-2xl font-black text-foreground">Dataset Explorer</h1>
              <p className="text-xs text-muted-foreground">
                Browse, search, and analyze records from the training dataset
              </p>
            </div>
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-muted-foreground">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                placeholder="Search ID, CIBIL, or Status..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1); // Reset page to 1 on search
                }}
                className="w-full h-10 pl-9 pr-4 border border-border rounded-lg bg-card text-xs focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          {/* Grid visual statistics cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Graduates", val: "50.1%", desc: "Of total applicants" },
              { label: "Self Employed", val: "50.3%", desc: "Business owners" },
              { label: "Average CIBIL", val: "600", desc: "Fair credit standard" },
              { label: "Approval Ratio", val: "62.2%", desc: "Higher risk bounds" },
            ].map((card, index) => (
              <div key={index} className="p-4 bg-card border border-border rounded-xl shadow-sm">
                <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">
                  {card.label}
                </span>
                <h4 className="text-lg font-extrabold text-foreground mt-1">{card.val}</h4>
                <p className="text-[9px] text-muted-foreground pt-0.5">{card.desc}</p>
              </div>
            ))}
          </div>

          {/* Data Sample Table */}
          {filteredRecords.length === 0 ? (
            <EmptyState
              title="No records match your query"
              description="Verify the keywords. Search by ID (e.g. 15), Status (Approved/Rejected), or Education."
              onReset={() => {
                setSearchQuery("");
                setCurrentPage(1);
              }}
            />
          ) : (
            <div className="space-y-4">
              <div className="overflow-x-auto border border-border rounded-2xl shadow-sm bg-card">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-secondary/40 border-b border-border text-muted-foreground font-bold">
                      <th className="p-3">Loan ID</th>
                      <th className="p-3">CIBIL</th>
                      <th className="p-3">Dependents</th>
                      <th className="p-3">Education</th>
                      <th className="p-3">Income (Annum)</th>
                      <th className="p-3">Loan Amount</th>
                      <th className="p-3">Term</th>
                      <th className="p-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {currentRecords.map((rec) => (
                      <tr key={rec.loan_id} className="hover:bg-secondary/20 transition-colors">
                        <td className="p-3 font-bold text-foreground">#{rec.loan_id}</td>
                        <td className="p-3 font-semibold text-foreground">{rec.cibil_score}</td>
                        <td className="p-3 text-muted-foreground">{rec.no_of_dependents}</td>
                        <td className="p-3 text-muted-foreground">{rec.education}</td>
                        <td className="p-3 text-muted-foreground">{formatCurrency(rec.income_annum)}</td>
                        <td className="p-3 text-muted-foreground">{formatCurrency(rec.loan_amount)}</td>
                        <td className="p-3 text-muted-foreground">{rec.loan_term} Years</td>
                        <td className="p-3 text-right">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              rec.loan_status === "Approved"
                                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                : "bg-red-500/10 text-red-600 dark:text-red-400"
                            }`}
                          >
                            {rec.loan_status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between border-t border-border/40 pt-4 text-xs">
                  <span className="text-muted-foreground">
                    Showing Page <strong className="text-foreground">{currentPage}</strong> of{" "}
                    <strong className="text-foreground">{totalPages}</strong>
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="p-1.5 border border-border bg-card hover:bg-secondary rounded-lg text-muted-foreground disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="p-1.5 border border-border bg-card hover:bg-secondary rounded-lg text-muted-foreground disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
