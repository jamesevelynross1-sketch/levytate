"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

type StrategyPriority = "Immediate Actions (0–3 months)" | "Strategic Actions (3–12 months)" | "Structural Improvements (12+ months)";

type ReportPayload = {
  title: string;
  trustName: string;
  generatedDate: string;
  overallScore: number;
  ratingLabel: string;
  scenario: "Conservative" | "Balanced" | "Aggressive";
  projectedImpact: {
    utilisationIncrease: string;
    fundingRiskReduction: string;
    additionalStarts: string;
  };
  sectionScores: Array<{
    sectionId: string;
    sectionTitle: string;
    score: number;
    maxScore: number;
  }>;
  summaryInputs: Array<{
    sectionTitle: string;
    items: Array<{ label: string; value: string }>;
  }>;
  strategyActions: Array<{
    title: string;
    whyItMatters: string;
    estimatedImpact: string;
    effort: "Low" | "Medium" | "High";
    owner: "CFO" | "HR" | "Ops";
    timeline: string;
    tier: StrategyPriority;
  }>;
};

export default function AssessmentReportPage() {
  const searchParams = useSearchParams();
  const reportKey = searchParams.get("reportKey");
  const [report, setReport] = useState<ReportPayload | null>(null);
  const [isReadyToPrint, setIsReadyToPrint] = useState(false);

  useEffect(() => {
    if (!reportKey) return;
    // TODO: Replace client storage lookup with backend report fetch by key.
    console.info("[AssessmentReport] attempting payload read", { reportKey });
    const stored = localStorage.getItem(reportKey) ?? sessionStorage.getItem(reportKey);
    if (!stored) {
      console.warn("[AssessmentReport] payload read missing", { reportKey });
      return;
    }
    try {
      const parsed = JSON.parse(stored) as ReportPayload;
      setReport(parsed);
      setIsReadyToPrint(true);
      localStorage.removeItem(reportKey);
      sessionStorage.removeItem(reportKey);
      console.info("[AssessmentReport] payload read success", { reportKey });
    } catch {
      console.error("[AssessmentReport] payload read failed (invalid JSON)", { reportKey });
      setReport(null);
    }
  }, [reportKey]);

  useEffect(() => {
    if (!isReadyToPrint || !report) return;
    const rafId = window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        window.print();
      }, 150);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [isReadyToPrint, report]);

  const groupedActions = useMemo(() => {
    if (!report) {
      return {
        "Immediate Actions (0–3 months)": [],
        "Strategic Actions (3–12 months)": [],
        "Structural Improvements (12+ months)": [],
      } as Record<StrategyPriority, ReportPayload["strategyActions"]>;
    }
    return {
      "Immediate Actions (0–3 months)": report.strategyActions.filter(
        (item) => item.tier === "Immediate Actions (0–3 months)"
      ),
      "Strategic Actions (3–12 months)": report.strategyActions.filter(
        (item) => item.tier === "Strategic Actions (3–12 months)"
      ),
      "Structural Improvements (12+ months)": report.strategyActions.filter(
        (item) => item.tier === "Structural Improvements (12+ months)"
      ),
    };
  }, [report]);

  if (!report) {
    return (
      <main className="mx-auto max-w-3xl p-6 text-slate-700">
        <h1 className="text-xl font-semibold text-slate-900">Report unavailable</h1>
        <p className="mt-2 text-sm">
          No report data was found for this print session. Please return to the assessment and try
          “Print / Save as PDF” again.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl bg-slate-50 p-6 text-slate-800 print:max-w-none print:bg-white print:p-4">
      <section className="rounded-2xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-6 print:break-inside-avoid">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Report Summary</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">{report.title}</h1>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <p className="text-xs uppercase tracking-wide text-slate-500">Trust Name</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{report.trustName}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <p className="text-xs uppercase tracking-wide text-slate-500">Generated Date</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{report.generatedDate}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <p className="text-xs uppercase tracking-wide text-slate-500">Overall Score</p>
            <p className="mt-1 text-4xl font-semibold tracking-tight text-slate-900">
              {report.overallScore}
              <span className="text-xl text-slate-400">/100</span>
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <p className="text-xs uppercase tracking-wide text-slate-500">Rating</p>
            <p className="mt-2 inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-800">
              {report.ratingLabel}
            </p>
          </div>
        </div>
      </section>

      <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 print:break-inside-avoid">
        <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Section Scores</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {report.sectionScores.map((item) => (
            <li key={item.sectionId} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
              <span className="font-medium text-slate-800">{item.sectionTitle}:</span> {item.score}/
              {item.maxScore}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-4 rounded-2xl border border-blue-100 bg-blue-50/40 p-5 print:break-inside-avoid">
        <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Projected Impact</h2>
        <p className="mt-1 text-sm text-slate-700">Scenario: {report.scenario}</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-blue-100 bg-white p-3">
            <p className="text-xs uppercase tracking-wide text-slate-500">Levy Utilisation</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{report.projectedImpact.utilisationIncrease}</p>
          </div>
          <div className="rounded-lg border border-blue-100 bg-white p-3">
            <p className="text-xs uppercase tracking-wide text-slate-500">Funding at Risk Reduced</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{report.projectedImpact.fundingRiskReduction}</p>
          </div>
          <div className="rounded-lg border border-blue-100 bg-white p-3">
            <p className="text-xs uppercase tracking-wide text-slate-500">Additional Starts</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{report.projectedImpact.additionalStarts}</p>
          </div>
        </div>
      </section>

      <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Summary Inputs</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {report.summaryInputs.map((group) => (
            <article key={group.sectionTitle} className="rounded-lg border border-slate-200 bg-slate-50 p-3 print:break-inside-avoid">
              <h3 className="text-sm font-semibold text-slate-900">{group.sectionTitle}</h3>
              <ul className="mt-2 space-y-1 text-sm">
                {group.items.map((item) => (
                  <li key={`${group.sectionTitle}-${item.label}`}>
                    <span className="font-medium text-slate-700">{item.label}:</span> {item.value}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Levy Strategy Plan</h2>
        {(Object.keys(groupedActions) as StrategyPriority[]).map((tier) => {
          const items = groupedActions[tier];
          if (!items.length) return null;
          return (
            <div key={tier} className="mt-4">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-base font-semibold text-slate-900">{tier}</h3>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                  {items.length}
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {items.map((item) => (
                  <article key={`${tier}-${item.title}`} className="rounded-lg border border-slate-200 bg-slate-50 p-3 print:break-inside-avoid">
                    <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
                    <p className="mt-1 text-sm text-slate-700">{item.whyItMatters}</p>
                    <div className="mt-2 space-y-1 text-sm text-slate-700">
                      <p><span className="font-medium">Estimated impact:</span> {item.estimatedImpact}</p>
                      <p><span className="font-medium">Effort:</span> {item.effort}</p>
                      <p><span className="font-medium">Owner:</span> {item.owner}</p>
                      <p><span className="font-medium">Timeline:</span> {item.timeline}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}
