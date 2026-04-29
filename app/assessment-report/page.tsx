"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

type StrategyAction = {
  id: string;
  title: string;
  whyItMatters: string;
  impactFundingRiskReduction: number;
  consequenceOfInaction: string;
};

type ReportPayload = {
  title: string;
  trustName: string;
  generatedDate: string;
  overallScore: number;
  ratingLabel: string;
  topPriorityActions: StrategyAction[];
};

function AssessmentReportPageContent() {
  const searchParams = useSearchParams();
  const reportKey = searchParams.get("reportKey");

  const [report, setReport] = useState<ReportPayload | null>(null);

  useEffect(() => {
    if (!reportKey) return;

    const stored = localStorage.getItem(reportKey);
    if (!stored) return;

    try {
      const parsed = JSON.parse(stored);
      setReport(parsed);
    } catch (err) {
      console.error("Failed to parse report", err);
    }
  }, [reportKey]);

  if (!report) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-600 text-sm">Loading report...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-5xl space-y-6">

        {/* HEADER */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-[#49a386] font-semibold">
            Levy Strategy Report
          </p>
          <h1 className="mt-1 text-2xl font-semibold">
            {report.trustName}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Generated {report.generatedDate}
          </p>
        </section>

        {/* SCORE */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Overall Score</p>
            <p className="text-4xl font-semibold">
              {report.overallScore}
              <span className="text-xl text-slate-400">/100</span>
            </p>
          </div>
          <span className="px-4 py-2 rounded-full text-sm font-semibold bg-[#49a386]/10 text-[#175f7b]">
            {report.ratingLabel}
          </span>
        </section>

        {/* TOP ACTIONS */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Top 3 Priority Actions</h2>

          <div className="space-y-4">
            {(report.topPriorityActions || []).map((action) => (
              <div
                key={action.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <p className="font-semibold">{action.title}</p>
                <p className="text-sm text-slate-600 mt-1">
                  {action.whyItMatters}
                </p>
                <p className="text-sm mt-2">
                  <span className="font-medium">Impact:</span>{" "}
                  £{action.impactFundingRiskReduction?.toLocaleString() || "0"}
                </p>
                <p className="text-sm mt-1 text-slate-600">
                  <span className="font-medium">Risk if ignored:</span>{" "}
                  {action.consequenceOfInaction}
                </p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}

/**
 * ✅ FIX: Wrap in Suspense for Next.js production build
 */
export default function AssessmentReportPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center bg-slate-50">
          <p className="text-slate-600 text-sm">Loading report...</p>
        </main>
      }
    >
      <AssessmentReportPageContent />
    </Suspense>
  );
}