"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

type StrategyPriority =
  | "Immediate Actions (0–3 months)"
  | "Strategic Actions (3–12 months)"
  | "Structural Improvements (12+ months)";

type ImpactScore = "High" | "Medium" | "Low";
type ConfidenceLevel = "High" | "Medium" | "Low";
type EffortLevel = "Low" | "Medium" | "High";
type ActionOwner = "CFO" | "HR" | "Ops";
type ScenarioMode = "Conservative" | "Balanced" | "Aggressive";

type StrategyAction = {
  id: string;
  title: string;
  whyItMatters: string;
  estimatedImpact: string;
  impactUtilisationDelta: number;
  impactFundingRiskReduction: number;
  impactAdditionalStarts: number;
  consequenceOfInaction: string;
  impactScore: ImpactScore;
  confidenceLevel: ConfidenceLevel;
  quickRoi: string;
  effort: EffortLevel;
  owner: ActionOwner;
  timeline: string;
  tier: StrategyPriority;
};

type ReportPayload = {
  title: string;
  trustName: string;
  generatedDate: string;
  overallScore: number;
  ratingLabel: string;
  scenario: ScenarioMode;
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
  recommendedFirstAction?: StrategyAction | null;
  nextPriorityActions?: StrategyAction[];
  sectionScores: Array<{
    sectionId: string;
    sectionTitle: string;
    score: number;
    maxScore: number;
  }>;
  summaryInputs: Array<{
    sectionTitle: string;
    items: Array<{
      label: string;
      value: string;
    }>;
  }>;
  strategyActions: StrategyAction[];
};

function getRatingBadgeClass(rating: string): string {
  if (rating === "Under-utilised") {
    return "border border-rose-200 bg-rose-100 text-rose-700";
  }
  if (rating === "Optimising") {
    return "border border-amber-200 bg-amber-100 text-amber-700";
  }
  return "border border-emerald-200 bg-emerald-100 text-emerald-700";
}

function getTierBadgeClass(tier: StrategyPriority): string {
  if (tier === "Immediate Actions (0–3 months)") {
    return "border border-rose-200 bg-rose-100 text-rose-700";
  }
  if (tier === "Strategic Actions (3–12 months)") {
    return "border border-blue-200 bg-blue-100 text-blue-700";
  }
  return "border border-violet-200 bg-violet-100 text-violet-700";
}

function groupStrategyActions(actions: StrategyAction[]) {
  return {
    "Immediate Actions (0–3 months)": actions.filter(
      (action) => action.tier === "Immediate Actions (0–3 months)"
    ),
    "Strategic Actions (3–12 months)": actions.filter(
      (action) => action.tier === "Strategic Actions (3–12 months)"
    ),
    "Structural Improvements (12+ months)": actions.filter(
      (action) => action.tier === "Structural Improvements (12+ months)"
    ),
  } satisfies Record<StrategyPriority, StrategyAction[]>;
}

export default function AssessmentReportPage() {
  const searchParams = useSearchParams();
  const reportKey = searchParams.get("reportKey");

  const [report, setReport] = useState<ReportPayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!reportKey) {
      setIsLoading(false);
      return;
    }

    try {
      const raw = localStorage.getItem(reportKey);
      console.info("[AssessmentReport] read attempt", {
        reportKey,
        found: Boolean(raw),
      });

      if (!raw) {
        setReport(null);
        setIsLoading(false);
        return;
      }

      const parsed = JSON.parse(raw) as ReportPayload;
      setReport(parsed);
    } catch (error) {
      console.error("[AssessmentReport] failed to parse report payload", {
        reportKey,
        error,
      });
      setReport(null);
    } finally {
      setIsLoading(false);
    }
  }, [reportKey]);

  const groupedActions = useMemo(() => {
    return groupStrategyActions(report?.strategyActions ?? []);
  }, [report]);

  const nextPriorityActions = report?.nextPriorityActions ?? [];
  const recommendedFirstAction = report?.recommendedFirstAction ?? null;

  if (isLoading) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
        <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm text-slate-600">Loading report...</p>
        </div>
      </main>
    );
  }

  if (!report) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
        <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-semibold text-slate-900">Report unavailable</h1>
          <p className="mt-3 text-base text-slate-700">
            No report data was found for this print session. Please return to the
            assessment and try “Print / Save as PDF” again.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 print:bg-white print:px-0 print:py-0">
      <div className="mx-auto max-w-5xl space-y-6 print:max-w-none print:space-y-0">
        <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm print:rounded-none print:border-0 print:shadow-none">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
            Levy Platform MATs
          </p>
          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
                MAT Levy Assessment Report
              </h1>
              <p className="mt-2 text-base text-slate-700">{report.trustName}</p>
              <p className="mt-1 text-sm text-slate-500">
                Generated: {report.generatedDate}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Overall Score
                </p>
                <p className="mt-1 text-2xl font-semibold text-slate-900">
                  {report.overallScore}
                  <span className="text-base text-slate-400">/100</span>
                </p>
              </div>
              <span
                className={`inline-flex rounded-full px-3 py-1.5 text-sm font-semibold ${getRatingBadgeClass(
                  report.ratingLabel
                )}`}
              >
                {report.ratingLabel}
              </span>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm font-semibold text-slate-900">Executive Summary</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              This report summarises current levy performance, delivery risk, and
              the highest-priority actions to strengthen apprenticeship strategy
              across the trust. It is designed to support real-time decision-making
              between finance, HR/L&amp;D, and operational leadership.
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Scenario selected: <span className="font-medium">{report.scenario}</span>.
              Projected opportunity includes{" "}
              <span className="font-medium">
                {report.projectedImpact.utilisationIncrease}
              </span>{" "}
              utilisation uplift,{" "}
              <span className="font-medium">
                {report.projectedImpact.fundingRiskReduction}
              </span>{" "}
              funding protected, and{" "}
              <span className="font-medium">
                {report.projectedImpact.additionalStarts}
              </span>{" "}
              additional starts.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm print:break-before-page print:rounded-none print:border-0 print:shadow-none">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
            Strategy Document
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
            Levy Strategy Plan
          </h2>

          {recommendedFirstAction && (
            <div className="mt-6 rounded-xl border-2 border-blue-300 bg-blue-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                Start Here
              </p>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">
                {recommendedFirstAction.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                {recommendedFirstAction.whyItMatters}
              </p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <p className="text-sm text-slate-700">
                  <span className="font-medium text-slate-900">Quick ROI:</span>{" "}
                  {recommendedFirstAction.quickRoi}
                </p>
                <p className="text-sm text-slate-700">
                  <span className="font-medium text-slate-900">Owner:</span>{" "}
                  {recommendedFirstAction.owner}
                </p>
                <p className="text-sm text-slate-700 sm:col-span-2">
                  <span className="font-medium text-slate-900">Why this first:</span>{" "}
                  {recommendedFirstAction.consequenceOfInaction}
                </p>
              </div>
            </div>
          )}

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-rose-100 bg-rose-50/70 p-5">
              <p className="text-sm font-semibold text-slate-900">Risk Exposure</p>
              <div className="mt-3 space-y-2 text-sm text-slate-700">
                <p>
                  <span className="font-medium text-slate-900">
                    Funding at risk (3–6 months):
                  </span>{" "}
                  {report.riskExposure.fundingAtRisk}
                </p>
                <p>
                  <span className="font-medium text-slate-900">
                    Missed opportunity value:
                  </span>{" "}
                  {report.riskExposure.missedOpportunityValue}
                </p>
                <p>
                  <span className="font-medium text-slate-900">Delivery risk:</span>{" "}
                  {report.riskExposure.deliveryRisk}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-5">
              <p className="text-sm font-semibold text-slate-900">If you do nothing</p>
              <div className="mt-3 space-y-2 text-sm text-slate-700">
                <p>
                  <span className="font-medium text-slate-900">
                    Utilisation outlook:
                  </span>{" "}
                  {report.doNothingScenario.utilisationOutlook}
                </p>
                <p>
                  <span className="font-medium text-slate-900">
                    Estimated £ lost:
                  </span>{" "}
                  {report.doNothingScenario.estimatedLoss}
                </p>
                <p>
                  <span className="font-medium text-slate-900">Pipeline impact:</span>{" "}
                  {report.doNothingScenario.pipelineImpact}
                </p>
              </div>
            </div>
          </div>

          {nextPriorityActions.length > 0 && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-semibold text-slate-900">Next Priority Actions</p>
              <p className="mt-1 text-sm text-slate-600">
                After the recommended first move, these are the next actions to
                prioritise.
              </p>
              <div className="mt-4 space-y-3">
                {nextPriorityActions.map((action) => (
                  <article
                    key={action.id}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="text-base font-semibold text-slate-900">
                      {action.title}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      {action.whyItMatters}
                    </p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      <p className="text-sm text-slate-700">
                        <span className="font-medium text-slate-900">
                          Estimated impact:
                        </span>{" "}
                        £{action.impactFundingRiskReduction.toLocaleString()} protected/generated
                      </p>
                      <p className="text-sm text-slate-700">
                        <span className="font-medium text-slate-900">Quick ROI:</span>{" "}
                        {action.quickRoi}
                      </p>
                      <p className="text-sm text-slate-700 sm:col-span-2">
                        <span className="font-medium text-slate-900">
                          Consequence of inaction:
                        </span>{" "}
                        {action.consequenceOfInaction}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm print:break-before-page print:rounded-none print:border-0 print:shadow-none">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
            Strategy Plan
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
            Full Action Plan
          </h2>

          <div className="mt-6 space-y-6">
            {(Object.keys(groupedActions) as StrategyPriority[]).map((tier) => {
              const items = groupedActions[tier];
              if (!items.length) return null;

              return (
                <section key={tier} className="break-inside-avoid">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-slate-900">{tier}</h3>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getTierBadgeClass(
                        tier
                      )}`}
                    >
                      {items.length} actions
                    </span>
                  </div>

                  <div className="space-y-3">
                    {items.map((action) => (
                      <article
                        key={action.id}
                        className="break-inside-avoid rounded-xl border border-slate-200 bg-slate-50 p-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-base font-semibold text-slate-900">
                              {action.title}
                            </p>
                            <p className="mt-2 text-sm leading-6 text-slate-700">
                              {action.whyItMatters}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700">
                              {action.impactScore} impact
                            </span>
                            <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700">
                              {action.confidenceLevel} confidence
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                          <p>
                            <span className="font-medium text-slate-900">
                              Estimated impact:
                            </span>{" "}
                            {action.estimatedImpact}
                          </p>
                          <p>
                            <span className="font-medium text-slate-900">Quick ROI:</span>{" "}
                            {action.quickRoi}
                          </p>
                          <p>
                            <span className="font-medium text-slate-900">Effort:</span>{" "}
                            {action.effort}
                          </p>
                          <p>
                            <span className="font-medium text-slate-900">Owner:</span>{" "}
                            {action.owner}
                          </p>
                          <p>
                            <span className="font-medium text-slate-900">Timeline:</span>{" "}
                            {action.timeline}
                          </p>
                          <p className="sm:col-span-2">
                            <span className="font-medium text-slate-900">
                              Consequence of inaction:
                            </span>{" "}
                            {action.consequenceOfInaction}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm print:break-before-page print:rounded-none print:border-0 print:shadow-none">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
            Detailed Inputs
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
            Assessment Detail
          </h2>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-900">Section Scores</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {report.sectionScores.map((section) => (
                <li
                  key={section.sectionId}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
                >
                  <span className="font-medium text-slate-900">
                    {section.sectionTitle}:
                  </span>{" "}
                  {section.score}/{section.maxScore}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {report.summaryInputs.map((section) => (
              <div
                key={section.sectionTitle}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <p className="text-sm font-semibold text-slate-900">
                  {section.sectionTitle}
                </p>
                <ul className="mt-2 space-y-1.5">
                  {section.items.map((item) => (
                    <li key={`${section.sectionTitle}-${item.label}`} className="text-sm text-slate-700">
                      <span className="font-medium text-slate-900">{item.label}:</span>{" "}
                      {item.value}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-slate-500">
            TODO: Add branded PDF styling and persisted backend report generation in
            a future version.
          </p>
        </section>
      </div>
    </main>
  );
}