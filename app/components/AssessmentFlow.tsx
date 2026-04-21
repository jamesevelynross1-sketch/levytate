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

export default function AssessmentFlow({ matName }: AssessmentFlowProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [values, setValues] = useState<AssessmentValues>({});
  const [isGenerated, setIsGenerated] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const totalSteps = assessmentSteps.length;
  const activeStep = assessmentSteps[currentStep];
  const progressPercent = useMemo(
    () => Math.round(((currentStep + 1) / totalSteps) * 100),
    [currentStep, totalSteps]
  );
  const isReviewStep = activeStep.id === "review-submit";
  const requiredFieldsFilled = activeStep.fields.every((field) => {
    const value = values[field.id];
    return typeof value === "string" && value.trim().length > 0;
  });
  const canContinue = isReviewStep || requiredFieldsFilled;

  const closeModal = () => {
    setIsOpen(false);
    setCurrentStep(0);
    setValues({});
    setIsGenerated(false);
    setLastSavedAt(null);
  };

  const onNext = () => {
    if (!canContinue) return;
    if (currentStep < totalSteps - 1) {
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
    setLastSavedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  MAT Levy Assessment
                </p>
                <h4 className="mt-1 text-xl font-semibold text-slate-900">{matName}</h4>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-md border border-slate-200 px-2.5 py-1 text-sm text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
            </div>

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
              <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                {assessmentSteps
                  .filter((step) => step.id !== "review-submit")
                  .map((step) => (
                    <div key={step.id}>
                      <p className="text-sm font-semibold text-slate-800">{step.title}</p>
                      <ul className="mt-1 space-y-1">
                        {step.fields.map((field) => (
                          <li key={field.id} className="text-sm text-slate-600">
                            {field.label}: {values[field.id] || "Not provided"}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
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
              <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                <p className="text-sm font-medium text-blue-900">
                  Recommendations generated (placeholder).
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  TODO: Connect this action to backend recommendation logic.
                </p>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between">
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
                <button
                  type="button"
                  onClick={() => setIsGenerated(true)}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Generate Recommendations
                </button>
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
            {lastSavedAt && (
              <p className="mt-2 text-xs text-slate-500">Progress saved at {lastSavedAt}.</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
