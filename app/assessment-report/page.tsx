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
  riskExposure: {
    fundingAtRisk: string;
    missedOpportunityValue: string;
    deliveryRisk: string;
  };
  doNothingScenario: {
    utilisationOutlook: string;
    estimatedLoss: string;
    pipelineImpact: string;
  };
  topPriorityActions: Array<{
    id: string;
    title: string;
    whyItMatters: string;
    impactFundingRiskReduction: number;
    consequenceOfInaction: string;
  }>;
  recommendedFirstAction: {
    id: string;
    title: string;
    whyItMatters: string;
  } | null;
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
    id: string;
    title: string;
    whyItMatters: string;
    estimatedImpact: string;
    impactScore: "High" | "Medium" | "Low";
    confidenceLevel: "High" | "Medium" | "Low";
    quickRoi: string;
    consequenceOfInaction: string;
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
    <main className="mx-auto max-w-[210mm] bg-slate-50 p-6 text-slate-800 print:max-w-none print:bg-white print:p-[12mm]">
      <section
        className="rounded-2xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-6 print:break-inside-avoid"
        style={{ breakInside: "avoid", pageBreakInside: "avoid" }}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">1. Executive Summary</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">{report.title}</h1>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 print:grid-cols-2">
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
        {report.recommendedFirstAction && (
          <div
            className="mt-4 rounded-xl border-2 border-blue-300 bg-blue-50 p-4 print:break-inside-avoid"
            style={{ breakInside: "avoid", pageBreakInside: "avoid" }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">Recommended First Action - Start Here</p>
            <p className="mt-1 text-base font-semibold text-slate-900">{report.recommendedFirstAction.title}</p>
            <p className="mt-1 text-sm text-slate-700">{report.recommendedFirstAction.whyItMatters}</p>
          </div>
        )}

        <div
          className="mt-4 rounded-xl border border-slate-200 bg-white p-4 print:break-inside-avoid"
          style={{ breakInside: "avoid", pageBreakInside: "avoid" }}
        >
          <p className="text-sm font-semibold text-slate-900">Top 3 Priority Actions</p>
          <div className="mt-3 space-y-3">
            {report.topPriorityActions.map((action) => (
              <article
                key={action.id}
                className="rounded-lg border border-slate-200 bg-slate-50 p-3"
                style={{ breakInside: "avoid", pageBreakInside: "avoid" }}
              >
                <p className="text-sm font-semibold text-slate-900">{action.title}</p>
                <p className="mt-1 text-sm text-slate-700">{action.whyItMatters}</p>
                <p className="mt-1 text-sm text-slate-700">
                  <span className="font-medium">Estimated financial impact:</span> £
                  {action.impactFundingRiskReduction.toLocaleString()} protected/generated
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  <span className="font-medium">Consequence of inaction:</span> {action.consequenceOfInaction}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 print:grid-cols-2">
          <div
            className="rounded-xl border border-rose-100 bg-rose-50/70 p-4"
            style={{ breakInside: "avoid", pageBreakInside: "avoid" }}
          >
            <p className="text-sm font-semibold text-slate-900">Risk Exposure</p>
            <p className="mt-2 text-sm text-slate-700">
              <span className="font-medium">Funding at risk (3-6 months):</span> {report.riskExposure.fundingAtRisk}
            </p>
            <p className="mt-1 text-sm text-slate-700">
              <span className="font-medium">Missed opportunity value:</span> {report.riskExposure.missedOpportunityValue}
            </p>
            <p className="mt-1 text-sm text-slate-700">
              <span className="font-medium">Delivery risk:</span> {report.riskExposure.deliveryRisk}
            </p>
          </div>
          <div
            className="rounded-xl border border-amber-100 bg-amber-50/70 p-4"
            style={{ breakInside: "avoid", pageBreakInside: "avoid" }}
          >
            <p className="text-sm font-semibold text-slate-900">If you do nothing</p>
            <p className="mt-2 text-sm text-slate-700">
              <span className="font-medium">Utilisation outlook:</span> {report.doNothingScenario.utilisationOutlook}
            </p>
            <p className="mt-1 text-sm text-slate-700">
              <span className="font-medium">Estimated £ lost:</span> {report.doNothingScenario.estimatedLoss}
            </p>
            <p className="mt-1 text-sm text-slate-700">
              <span className="font-medium">Pipeline impact:</span> {report.doNothingScenario.pipelineImpact}
            </p>
          </div>
        </div>

      </section>

      <section
        className="mt-4 break-before-page rounded-2xl border border-slate-200 bg-white p-5 print:break-before-page"
        style={{ breakBefore: "page", pageBreakBefore: "always" }}
      >
        <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">2. Strategy Plan</h2>
        <div
          className="mt-3 rounded-xl border border-blue-100 bg-blue-50/40 p-4"
          style={{ breakInside: "avoid", pageBreakInside: "avoid" }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Projected Impact</p>
          <p className="mt-1 text-sm text-slate-700">Scenario: {report.scenario}</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-3 print:grid-cols-3">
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
        </div>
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
              <div className="grid gap-3 sm:grid-cols-2 print:grid-cols-2">
                {items.map((item) => (
                  <article
                    key={`${tier}-${item.id}`}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-3 print:break-inside-avoid"
                    style={{ breakInside: "avoid", pageBreakInside: "avoid" }}
                  >
                    <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
                    <p className="mt-1 text-sm text-slate-700">{item.whyItMatters}</p>
                    <div className="mt-2 space-y-1 text-sm text-slate-700">
                      <p><span className="font-medium">Estimated impact:</span> {item.estimatedImpact}</p>
                      <p><span className="font-medium">Impact score:</span> {item.impactScore}</p>
                      <p><span className="font-medium">Confidence:</span> {item.confidenceLevel}</p>
                      <p><span className="font-medium">Quick ROI:</span> {item.quickRoi}</p>
                      <p><span className="font-medium">Consequence of inaction:</span> {item.consequenceOfInaction}</p>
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

      <section
        className="mt-4 break-before-page rounded-2xl border border-slate-200 bg-white p-5 print:break-before-page print:break-inside-avoid"
        style={{ breakBefore: "page", pageBreakBefore: "always", breakInside: "avoid", pageBreakInside: "avoid" }}
      >
        <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">3. Detailed Inputs & Section Scores</h2>
        <div className="mt-3">
          <h3 className="text-sm font-semibold text-slate-900">Section Scores</h3>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2 print:grid-cols-2">
            {report.sectionScores.map((item) => (
              <li key={item.sectionId} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
                <span className="font-medium text-slate-800">{item.sectionTitle}:</span> {item.score}/
                {item.maxScore}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4">
          <h3 className="text-sm font-semibold text-slate-900">Summary Inputs</h3>
          <div className="mt-2 grid gap-3 sm:grid-cols-2 print:grid-cols-2">
            {report.summaryInputs.map((group) => (
              <article
                key={group.sectionTitle}
                className="rounded-lg border border-slate-200 bg-slate-50 p-3 print:break-inside-avoid"
                style={{ breakInside: "avoid", pageBreakInside: "avoid" }}
              >
                <h4 className="text-sm font-semibold text-slate-900">{group.sectionTitle}</h4>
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
        </div>
      </section>

      <section
        className="mt-4 break-before-page rounded-2xl border border-slate-200 bg-white p-5 print:break-before-page"
        style={{ breakBefore: "page", pageBreakBefore: "always" }}
      >
        <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">4. Full Recommendations</h2>
        <p className="mt-1 text-sm text-slate-600">
          Full rule-based action catalogue for reference and follow-up planning.
        </p>
        <div className="mt-3 space-y-3">
          {report.strategyActions.map((action) => (
            <article
              key={`full-${action.id}`}
              className="rounded-lg border border-slate-200 bg-slate-50 p-3 print:break-inside-avoid"
              style={{ breakInside: "avoid", pageBreakInside: "avoid" }}
            >
              <p className="text-sm font-semibold text-slate-900">{action.title}</p>
              <p className="mt-1 text-sm text-slate-700">{action.whyItMatters}</p>
              <p className="mt-1 text-sm text-slate-700">
                <span className="font-medium">Tier:</span> {action.tier} |{" "}
                <span className="font-medium">Owner:</span> {action.owner}
              </p>
            </article>
          ))}
        </div>
      </section>

      <p className="mt-4 text-xs text-slate-500 print:mt-2">
        TODO: Add branded PDF styles (logo, corporate typography, and official cover page) once final brand system is approved.
      </p>
    </main>
  );
}
