"use client";

import { useMemo, useState } from "react";

type AssessmentFlowProps = {
  matName: string;
};

type InputType = "text" | "number" | "select";

type AssessmentField = {
  id: string;
  label: string;
  type: InputType;
  placeholder?: string;
  options?: string[];
};

type AssessmentStep = {
  id: string;
  title: string;
  description: string;
  fields: AssessmentField[];
};

type AssessmentValues = Record<string, string>;
type SectionScores = Record<string, number>;
type RecommendationPriority = "High" | "Medium" | "Low";

type Recommendation = {
  title: string;
  explanation: string;
  priority: RecommendationPriority;
};

const sectionMaxScores: Record<string, number> = {
  "organisation-profile": 15,
  "levy-position": 25,
  "apprenticeship-activity": 20,
  "workforce-planning": 15,
  "provider-performance": 15,
  "strategic-priorities": 10,
};

const scoreableStepIds = Object.keys(sectionMaxScores);

const assessmentSteps: AssessmentStep[] = [
  {
    id: "organisation-profile",
    title: "Organisation Profile",
    description: "Capture key organisational details for baseline benchmarking.",
    fields: [
      { id: "orgName", label: "Organisation Name", type: "text", placeholder: "Enter MAT name" },
      { id: "region", label: "Region", type: "select", options: ["North", "Midlands", "South"] },
      { id: "totalSchools", label: "Total Schools", type: "number", placeholder: "e.g. 32" },
    ],
  },
  {
    id: "levy-position",
    title: "Levy Position",
    description: "Understand current levy balance and overall utilisation position.",
    fields: [
      { id: "levyFunds", label: "Current Levy Funds (£)", type: "number", placeholder: "e.g. 2400000" },
      {
        id: "utilisationBand",
        label: "Current Utilisation Band",
        type: "select",
        options: ["<50%", "50-70%", "70-85%", "85%+"],
      },
      { id: "annualSpend", label: "Annual Levy Spend (£)", type: "number", placeholder: "e.g. 1800000" },
    ],
  },
  {
    id: "apprenticeship-activity",
    title: "Apprenticeship Activity",
    description: "Capture current participation and pipeline activity levels.",
    fields: [
      { id: "activeApprentices", label: "Active Apprentices", type: "number", placeholder: "e.g. 430" },
      { id: "newStartsQuarter", label: "New Starts (This Quarter)", type: "number", placeholder: "e.g. 68" },
      {
        id: "priorityStandard",
        label: "Primary Apprenticeship Standard",
        type: "text",
        placeholder: "e.g. Teaching Assistant L3",
      },
    ],
  },
  {
    id: "workforce-planning",
    title: "Workforce Planning",
    description: "Assess staffing demand and workforce planning readiness.",
    fields: [
      { id: "criticalVacancies", label: "Critical Vacancies", type: "number", placeholder: "e.g. 27" },
      {
        id: "planningHorizon",
        label: "Planning Horizon",
        type: "select",
        options: ["0-6 months", "6-12 months", "12-24 months"],
      },
      {
        id: "priorityRoles",
        label: "Priority Roles",
        type: "text",
        placeholder: "e.g. SEND support, data managers",
      },
    ],
  },
  {
    id: "provider-performance",
    title: "Provider Performance",
    description: "Review delivery quality and confidence in provider outcomes.",
    fields: [
      { id: "providerCount", label: "Active Providers", type: "number", placeholder: "e.g. 6" },
      {
        id: "providerRating",
        label: "Overall Provider Rating",
        type: "select",
        options: ["Requires improvement", "Satisfactory", "Strong", "Excellent"],
      },
      {
        id: "performanceNotes",
        label: "Performance Notes",
        type: "text",
        placeholder: "Optional notes",
      },
    ],
  },
  {
    id: "strategic-priorities",
    title: "Strategic Priorities",
    description: "Define strategic focus areas for recommendation generation.",
    fields: [
      {
        id: "priorityTheme",
        label: "Primary Strategic Theme",
        type: "select",
        options: ["Retention", "Leadership pipeline", "Digital skills", "SEND capability"],
      },
      {
        id: "targetOutcome",
        label: "Target Outcome",
        type: "text",
        placeholder: "e.g. Increase utilisation above 90%",
      },
      { id: "timeframeMonths", label: "Target Timeframe (Months)", type: "number", placeholder: "e.g. 12" },
    ],
  },
  {
    id: "review-submit",
    title: "Review & Submit",
    description: "Review submitted details before generating recommendations.",
    fields: [],
  },
];

function parseNumber(value?: string): number {
  const parsed = Number(value ?? "0");
  return Number.isFinite(parsed) ? parsed : 0;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function clampScore(value: number, max: number): number {
  return Math.max(0, Math.min(max, value));
}

function scoreSection(stepId: string, values: AssessmentValues): number {
  const max = sectionMaxScores[stepId] ?? 0;
  let score = 0;

  if (stepId === "organisation-profile") {
    const schools = parseNumber(values.totalSchools);
    if (schools <= 20) score += 12;
    else if (schools <= 40) score += 10;
    else score += 8;
    if (values.region) score += 3;
  }

  if (stepId === "levy-position") {
    const utilisationBand = values.utilisationBand;
    if (utilisationBand === "85%+") score += 16;
    else if (utilisationBand === "70-85%") score += 12;
    else if (utilisationBand === "50-70%") score += 7;
    else score += 3;

    const levyFunds = parseNumber(values.levyFunds);
    const annualSpend = parseNumber(values.annualSpend);
    const spendRatio = levyFunds > 0 ? annualSpend / levyFunds : 0;

    if (spendRatio >= 0.9) score += 9;
    else if (spendRatio >= 0.7) score += 6;
    else if (spendRatio >= 0.5) score += 3;
  }

  if (stepId === "apprenticeship-activity") {
    const schools = parseNumber(values.totalSchools);
    const activeApprentices = parseNumber(values.activeApprentices);
    const newStartsQuarter = parseNumber(values.newStartsQuarter);
    const perSchool = schools > 0 ? activeApprentices / schools : 0;

    if (perSchool >= 10) score += 12;
    else if (perSchool >= 6) score += 8;
    else if (perSchool >= 3) score += 5;
    else score += 2;

    if (newStartsQuarter >= 60) score += 8;
    else if (newStartsQuarter >= 30) score += 5;
    else if (newStartsQuarter > 0) score += 3;
  }

  if (stepId === "workforce-planning") {
    const vacancies = parseNumber(values.criticalVacancies);
    if (vacancies <= 10) score += 7;
    else if (vacancies <= 25) score += 5;
    else score += 3;

    if (values.planningHorizon === "12-24 months") score += 8;
    else if (values.planningHorizon === "6-12 months") score += 6;
    else if (values.planningHorizon === "0-6 months") score += 4;
  }

  if (stepId === "provider-performance") {
    if (values.providerRating === "Excellent") score += 9;
    else if (values.providerRating === "Strong") score += 7;
    else if (values.providerRating === "Satisfactory") score += 5;
    else score += 2;

    const providerCount = parseNumber(values.providerCount);
    if (providerCount <= 4) score += 6;
    else if (providerCount <= 6) score += 4;
    else if (providerCount <= 8) score += 3;
    else score += 1;
  }

  if (stepId === "strategic-priorities") {
    const timeframe = parseNumber(values.timeframeMonths);
    if (timeframe > 0 && timeframe <= 12) score += 5;
    else if (timeframe <= 24) score += 3;
    else if (timeframe > 24) score += 2;

    if (values.priorityTheme) score += 3;
    if ((values.targetOutcome ?? "").trim().length >= 12) score += 2;
  }

  return clampScore(score, max);
}

function getRatingLabel(overallScore: number): string {
  if (overallScore < 60) return "Under-utilised";
  if (overallScore < 80) return "Optimising";
  return "High performing";
}

function getRatingBadgeClass(rating: string): string {
  if (rating === "Under-utilised") return "bg-rose-100 text-rose-700 border border-rose-200";
  if (rating === "Optimising") return "bg-amber-100 text-amber-700 border border-amber-200";
  return "bg-emerald-100 text-emerald-700 border border-emerald-200";
}

function getPriorityBadgeClass(priority: RecommendationPriority): string {
  if (priority === "High") return "bg-rose-100 text-rose-700 border border-rose-200";
  if (priority === "Medium") return "bg-amber-100 text-amber-700 border border-amber-200";
  return "bg-slate-100 text-slate-700 border border-slate-200";
}

function generateRecommendations(values: AssessmentValues): Recommendation[] {
  const recommendations: Recommendation[] = [];
  const utilisationBand = values.utilisationBand;
  const providerCount = parseNumber(values.providerCount);
  const providerRating = values.providerRating;
  const levyFunds = parseNumber(values.levyFunds);
  const annualSpend = parseNumber(values.annualSpend);
  const schools = parseNumber(values.totalSchools);
  const activeApprentices = parseNumber(values.activeApprentices);

  if (utilisationBand === "<50%" || utilisationBand === "50-70%") {
    recommendations.push({
      title: "Increase apprenticeship uptake in central roles",
      explanation:
        "Current levy utilisation suggests spare capacity. Focus on hard-to-fill central service and support roles first.",
      priority: "High",
    });
  }

  if (levyFunds > 0 && annualSpend / levyFunds < 0.7) {
    recommendations.push({
      title: "Prioritise starts before expiry deadlines",
      explanation:
        "A lower spend-to-funds ratio indicates a risk of levy expiry. Bring forward planned starts for upcoming cohorts.",
      priority: "High",
    });
  }

  if (providerCount >= 7) {
    recommendations.push({
      title: "Consolidate provider strategy",
      explanation:
        "Provider usage appears fragmented. Rationalising to a smaller high-performing panel can improve consistency and oversight.",
      priority: "Medium",
    });
  }

  if (providerRating === "Requires improvement") {
    recommendations.push({
      title: "Launch provider quality improvement plan",
      explanation:
        "Current provider performance needs attention. Introduce quarterly quality reviews and explicit outcome targets.",
      priority: "High",
    });
  }

  if (schools > 0 && activeApprentices / schools < 5) {
    recommendations.push({
      title: "Expand apprenticeship activity across schools",
      explanation:
        "Activity per school is low. Set local participation targets with school leaders and monitor monthly pipeline health.",
      priority: "Medium",
    });
  }

  if (recommendations.length === 0) {
    recommendations.push({
      title: "Maintain current delivery cadence",
      explanation:
        "Assessment results are strong. Continue current strategy and focus on incremental optimisation opportunities.",
      priority: "Low",
    });
  }

  return recommendations;
}

export default function AssessmentFlow({ matName }: AssessmentFlowProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [values, setValues] = useState<AssessmentValues>({});
  const [sectionScores, setSectionScores] = useState<SectionScores>({});
  const [isGenerated, setIsGenerated] = useState(false);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isDownloadingReport, setIsDownloadingReport] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const totalSteps = assessmentSteps.length;
  const activeStep = assessmentSteps[currentStep];
  const progressPercent = useMemo(
    () => Math.round(((currentStep + 1) / totalSteps) * 100),
    [currentStep, totalSteps]
  );
  const isReviewStep = activeStep.id === "review-submit";
  const overallScore = useMemo(() => {
    return scoreableStepIds.reduce((sum, stepId) => sum + (sectionScores[stepId] ?? 0), 0);
  }, [sectionScores]);
  const ratingLabel = getRatingLabel(overallScore);
  const requiredFieldsFilled = activeStep.fields.every((field) => {
    const value = values[field.id];
    return typeof value === "string" && value.trim().length > 0;
  });
  const canContinue = isReviewStep || requiredFieldsFilled;

  const closeModal = () => {
    setIsOpen(false);
    setCurrentStep(0);
    setValues({});
    setSectionScores({});
    setIsGenerated(false);
    setRecommendations([]);
    setIsDownloadingReport(false);
    setLastSavedAt(null);
  };

  const onNext = () => {
    if (!canContinue) return;
    if (currentStep < totalSteps - 1) {
      if (!isReviewStep) {
        setSectionScores((prev) => ({
          ...prev,
          [activeStep.id]: scoreSection(activeStep.id, values),
        }));
      }
      setCurrentStep((prev) => prev + 1);
      setLastSavedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      return;
    }
  };

  const onBack = () => {
    if (currentStep === 0) return;
    setCurrentStep((prev) => prev - 1);
  };

  const onSaveProgress = () => {
    if (!isReviewStep) {
      setSectionScores((prev) => ({
        ...prev,
        [activeStep.id]: scoreSection(activeStep.id, values),
      }));
    }
    setLastSavedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
  };

  const onDownloadReport = () => {
    setIsDownloadingReport(true);

    const printableRecommendations =
      recommendations.length > 0 ? recommendations : generateRecommendations(values);
    const groupedRecommendations: Record<RecommendationPriority, Recommendation[]> = {
      High: printableRecommendations.filter((item) => item.priority === "High"),
      Medium: printableRecommendations.filter((item) => item.priority === "Medium"),
      Low: printableRecommendations.filter((item) => item.priority === "Low"),
    };
    const filledSteps = assessmentSteps.filter((step) => step.id !== "review-submit");
    const generatedDate = new Date().toLocaleString();

    const sectionScoresHtml = filledSteps
      .map((step) => {
        const score = sectionScores[step.id] ?? 0;
        const max = sectionMaxScores[step.id] ?? 0;
        return `<li><strong>${escapeHtml(step.title)}:</strong> ${score}/${max}</li>`;
      })
      .join("");

    const keyInputsHtml = filledSteps
      .map((step) => {
        const fieldsHtml = step.fields
          .map(
            (field) =>
              `<li><strong>${escapeHtml(field.label)}:</strong> ${escapeHtml(values[field.id] || "Not provided")}</li>`
          )
          .join("");
        return `<section class="card"><h3>${escapeHtml(step.title)}</h3><ul>${fieldsHtml}</ul></section>`;
      })
      .join("");

    const recommendationsHtml = (Object.keys(groupedRecommendations) as RecommendationPriority[])
      .map((priority) => {
        const items = groupedRecommendations[priority];
        if (items.length === 0) return "";
        const cards = items
          .map(
            (item) => `<article class="card">
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.explanation)}</p>
            </article>`
          )
          .join("");
        return `<section class="priority-group">
          <div class="row">
            <h3>${escapeHtml(priority)} Priority</h3>
            <span class="pill">${items.length}</span>
          </div>
          <div class="grid">${cards}</div>
        </section>`;
      })
      .join("");

    const reportWindow = window.open("", "_blank", "noopener,noreferrer");
    if (!reportWindow) {
      setIsDownloadingReport(false);
      return;
    }

    // TODO: Replace print-window export with true PDF generation service.
    reportWindow.document.write(`<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>MAT Levy Assessment Report</title>
    <style>
      body { font-family: Inter, Arial, sans-serif; margin: 0; padding: 28px; color: #0f172a; background: #f8fafc; }
      h1 { margin: 0; font-size: 30px; line-height: 1.2; }
      h2 { margin: 0 0 12px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em; color: #475569; }
      h3 { margin: 0; font-size: 15px; line-height: 1.4; }
      p, li { font-size: 13px; line-height: 1.65; color: #334155; margin: 0; }
      .wrap { max-width: 920px; margin: 0 auto; }
      .hero { background: linear-gradient(135deg, #ffffff, #eff6ff); border: 1px solid #dbeafe; border-radius: 14px; padding: 20px; }
      .meta-grid { margin-top: 14px; display: grid; gap: 10px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .meta-item { border: 1px solid #e2e8f0; border-radius: 10px; background: #ffffff; padding: 10px 12px; }
      .meta-label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #64748b; }
      .meta-value { margin-top: 3px; font-size: 16px; font-weight: 600; color: #0f172a; }
      .score { font-size: 40px; font-weight: 700; color: #0f172a; line-height: 1.1; }
      .rating { display: inline-block; margin-top: 4px; padding: 6px 10px; background: #e2e8f0; border-radius: 999px; font-weight: 600; font-size: 12px; }
      .section { margin-top: 16px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 16px; }
      .grid { display: grid; gap: 10px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .card { border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px; background: #fff; }
      .row { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; }
      .pill { padding: 3px 8px; border-radius: 999px; font-size: 12px; font-weight: 600; background: #f1f5f9; }
      .priority-group + .priority-group { margin-top: 14px; }
      ul { margin: 8px 0 0; padding-left: 18px; }
      @media print {
        body { background: #fff; padding: 10px; }
        .section, .hero, .card, .meta-item, .priority-group { break-inside: avoid; page-break-inside: avoid; }
      }
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="hero">
        <h2>Report Summary</h2>
        <h1>MAT Levy Assessment Report</h1>
        <div class="meta-grid">
          <div class="meta-item">
            <p class="meta-label">Trust Name</p>
            <p class="meta-value">${escapeHtml(matName)}</p>
          </div>
          <div class="meta-item">
            <p class="meta-label">Generated Date</p>
            <p class="meta-value">${escapeHtml(generatedDate)}</p>
          </div>
          <div class="meta-item">
            <p class="meta-label">Overall Score</p>
            <p class="score">${overallScore}<span style="font-size:20px;color:#64748b;">/100</span></p>
          </div>
          <div class="meta-item">
            <p class="meta-label">Rating</p>
            <p class="rating">${escapeHtml(ratingLabel)}</p>
          </div>
        </div>
      </div>

      <section class="section">
        <h2>Section Scores</h2>
        <ul>${sectionScoresHtml}</ul>
      </section>

      <section class="section">
        <h2>Key Inputs</h2>
        <div class="grid">${keyInputsHtml}</div>
      </section>

      <section class="section">
        <h2>Recommendations</h2>
        ${recommendationsHtml}
      </section>
    </div>
  </body>
</html>`);
    reportWindow.document.close();
    reportWindow.focus();
    setTimeout(() => {
      reportWindow.print();
      setIsDownloadingReport(false);
    }, 250);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
      >
        Start Assessment
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-3 sm:p-4">
          <div className="flex h-[min(92vh,860px)] w-full max-w-2xl flex-col rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  MAT Levy Assessment
                </p>
                <h4 className="mt-1 text-xl font-semibold text-slate-900">{matName}</h4>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="shrink-0 rounded-md border border-slate-200 px-2.5 py-1 text-sm text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6">
              <div className="mb-5">
                <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
                  <span>
                    Step {currentStep + 1} of {totalSteps}
                  </span>
                  <span>{progressPercent}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-blue-600 transition-all"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-slate-900">{activeStep.title}</h5>
                <p className="mt-1 text-sm text-slate-600">{activeStep.description}</p>
              </div>

              {isReviewStep ? (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-blue-50/30 to-slate-50 p-5 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Report Summary
                    </p>
                    <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                          Assessment Score
                        </p>
                        <p className="mt-1 text-5xl font-semibold tracking-tight text-slate-900">
                          {overallScore}
                          <span className="text-2xl text-slate-400">/100</span>
                        </p>
                      </div>
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${getRatingBadgeClass(ratingLabel)}`}
                      >
                        {ratingLabel}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-sm font-semibold text-slate-800">Section Scores</p>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {assessmentSteps
                        .filter((step) => step.id !== "review-submit")
                        .map((step) => (
                          <li
                            key={`${step.id}-score`}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
                          >
                            <span className="font-medium text-slate-800">{step.title}:</span>{" "}
                            {sectionScores[step.id] ?? 0}/{sectionMaxScores[step.id] ?? 0}
                          </li>
                        ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="mb-3 text-sm font-semibold text-slate-800">Assessment Inputs</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                    {assessmentSteps
                      .filter((step) => step.id !== "review-submit")
                      .map((step) => (
                        <div key={step.id} className="rounded-lg border border-slate-200 bg-white p-3">
                          <p className="text-sm font-semibold text-slate-800">{step.title}</p>
                          <ul className="mt-1 space-y-1">
                            {step.fields.map((field) => (
                              <li key={field.id} className="text-sm text-slate-600">
                                <span className="font-medium text-slate-700">{field.label}:</span>{" "}
                                {values[field.id] || "Not provided"}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {activeStep.fields.map((field) => (
                    <label key={field.id} className="block">
                      <span className="mb-1 block text-sm font-medium text-slate-700">
                        {field.label}
                      </span>
                      {field.type === "select" ? (
                        <select
                          value={values[field.id] ?? ""}
                          onChange={(event) =>
                            setValues((prev) => ({
                              ...prev,
                              [field.id]: event.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none ring-blue-500 focus:ring-2"
                        >
                          <option value="">Select an option</option>
                          {field.options?.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={field.type}
                          value={values[field.id] ?? ""}
                          placeholder={field.placeholder}
                          onChange={(event) =>
                            setValues((prev) => ({
                              ...prev,
                              [field.id]: event.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none ring-blue-500 focus:ring-2"
                        />
                      )}
                    </label>
                  ))}
                </div>
              )}

              {isGenerated && (
                <div className="mt-6 rounded-2xl border border-blue-100 bg-gradient-to-b from-blue-50/60 to-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                    Recommendation Report
                  </p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">Recommendations</p>
                  <div className="mt-4 space-y-3">
                  {recommendations.map((item) => (
                    <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-base font-semibold text-slate-900">{item.title}</p>
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${getPriorityBadgeClass(item.priority)}`}
                        >
                          {item.priority}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{item.explanation}</p>
                    </div>
                  ))}
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    TODO: Replace local rules with backend recommendation service when available.
                  </p>
                </div>
              )}
            </div>

            <div className="sticky bottom-0 z-10 border-t border-slate-200 bg-white px-4 py-4 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onBack}
                    disabled={currentStep === 0}
                    className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={onSaveProgress}
                    className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Save Progress
                  </button>
                </div>
                {isReviewStep ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onDownloadReport}
                      disabled={isDownloadingReport}
                      className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isDownloadingReport ? "Preparing..." : "Print / Save as PDF"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRecommendations(generateRecommendations(values));
                        setIsGenerated(true);
                      }}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Generate Recommendations
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={onNext}
                    disabled={!canContinue}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>
                )}
              </div>
              {lastSavedAt && <p className="mt-2 text-xs text-slate-500">Progress saved at {lastSavedAt}.</p>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
