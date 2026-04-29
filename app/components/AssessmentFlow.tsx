"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type AssessmentFlowProps = {
  matName: string;
};

type InputType = "text" | "select" | "multi";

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

type AssessmentValues = Record<string, string | string[]>;

type StrategyAction = {
  id: string;
  title: string;
  whyItMatters: string;
  impactFundingRiskReduction: number;
  consequenceOfInaction: string;
  owner: "CFO" | "HR" | "Ops";
  timeline: string;
  effort: "Low" | "Medium" | "High";
};

const assessmentSteps: AssessmentStep[] = [
  {
    id: "trust-context",
    title: "Trust Context",
    description: "Quickly understand scale, pressure, and operating complexity.",
    fields: [
      {
        id: "trustSize",
        label: "Trust size",
        type: "select",
        options: ["1–5 schools", "6–15 schools", "16–30 schools", "31+ schools"],
      },
      {
        id: "region",
        label: "Region",
        type: "select",
        options: ["North", "Midlands", "South", "National / multi-region"],
      },
      {
        id: "workforcePressure",
        label: "Current workforce pressure",
        type: "select",
        options: ["Low", "Moderate", "High", "Critical"],
      },
    ],
  },
  {
    id: "levy-position",
    title: "Levy Position",
    description: "Identify funding risk and visibility.",
    fields: [
      {
        id: "levyUtilisation",
        label: "Current levy utilisation",
        type: "select",
        options: ["Below 50%", "50–70%", "70–85%", "85%+"],
      },
      {
        id: "levyVisibility",
        label: "How clear is your levy position?",
        type: "select",
        options: [
          "We know the exact position",
          "We broadly know",
          "It is unclear",
          "No live visibility",
        ],
      },
      {
        id: "fundingRisk",
        label: "Funding risk",
        type: "select",
        options: [
          "No concern",
          "Some underspend",
          "Significant underspend",
          "Funds expiring soon",
        ],
      },
    ],
  },
  {
    id: "workforce-priorities",
    title: "Workforce Priorities",
    description: "Select the areas where apprenticeships could make the biggest impact.",
    fields: [
      {
        id: "priorityAreas",
        label: "Priority workforce areas",
        type: "multi",
        options: [
          "Teaching assistants",
          "SEND support",
          "Central operations",
          "Finance / procurement",
          "Digital / data / AI",
          "Leadership and management",
          "Estates / facilities",
          "Early careers",
        ],
      },
      {
        id: "primaryOutcome",
        label: "Main outcome you want",
        type: "select",
        options: [
          "Increase levy utilisation",
          "Reduce workforce gaps",
          "Improve capability in priority roles",
          "Reduce commercial training spend",
          "Improve provider quality and consistency",
        ],
      },
    ],
  },
  {
    id: "delivery-readiness",
    title: "Delivery Readiness",
    description: "Understand how quickly the trust can move from strategy into action.",
    fields: [
      {
        id: "startReadiness",
        label: "How ready are you to launch new starts?",
        type: "select",
        options: ["Ready now", "Within 3 months", "3–6 months", "Not yet clear"],
      },
      {
        id: "internalOwnership",
        label: "Internal ownership",
        type: "select",
        options: ["Clear owner", "Shared ownership", "Unclear ownership", "No owner"],
      },
      {
        id: "schoolEngagement",
        label: "School engagement",
        type: "select",
        options: ["Strong", "Mixed", "Low", "Not started"],
      },
    ],
  },
  {
    id: "provider-position",
    title: "Provider Position",
    description: "Assess provider fit, consistency, and matching needs.",
    fields: [
      {
        id: "providerModel",
        label: "Current provider model",
        type: "select",
        options: [
          "One main provider",
          "Several providers",
          "Fragmented provider model",
          "No clear model",
        ],
      },
      {
        id: "providerSatisfaction",
        label: "Provider satisfaction",
        type: "select",
        options: ["Strong", "Mixed", "Poor", "Unknown"],
      },
      {
        id: "providerPriority",
        label: "Most important provider factor",
        type: "select",
        options: [
          "Quality",
          "Flexibility",
          "Education experience",
          "Reporting",
          "Specialist standards",
          "Speed to launch",
        ],
      },
    ],
  },
  {
    id: "review-submit",
    title: "Review & Generate",
    description: "Generate an AI-supported strategy draft from the diagnostic.",
    fields: [],
  },
];

function getValue(values: AssessmentValues, id: string): string {
  const value = values[id];
  if (Array.isArray(value)) return value.join(", ");
  return value ?? "";
}

function getArrayValue(values: AssessmentValues, id: string): string[] {
  const value = values[id];
  return Array.isArray(value) ? value : [];
}

function calculateScore(values: AssessmentValues) {
  let score = 50;

  const utilisation = getValue(values, "levyUtilisation");
  if (utilisation === "85%+") score += 18;
  if (utilisation === "70–85%") score += 10;
  if (utilisation === "50–70%") score += 2;
  if (utilisation === "Below 50%") score -= 8;

  const visibility = getValue(values, "levyVisibility");
  if (visibility === "We know the exact position") score += 8;
  if (visibility === "No live visibility") score -= 10;

  const fundingRisk = getValue(values, "fundingRisk");
  if (fundingRisk === "Funds expiring soon") score -= 12;
  if (fundingRisk === "Significant underspend") score -= 8;

  const ownership = getValue(values, "internalOwnership");
  if (ownership === "Clear owner") score += 8;
  if (ownership === "No owner") score -= 10;

  const providerModel = getValue(values, "providerModel");
  if (providerModel === "Fragmented provider model") score -= 8;
  if (providerModel === "No clear model") score -= 10;

  return Math.max(20, Math.min(95, score));
}

function getRating(score: number) {
  if (score < 60) return "Under-utilised";
  if (score < 80) return "Optimising";
  return "High performing";
}

function buildActions(values: AssessmentValues): StrategyAction[] {
  const actions: StrategyAction[] = [];
  const priorityAreas = getArrayValue(values, "priorityAreas");
  const fundingRisk = getValue(values, "fundingRisk");
  const utilisation = getValue(values, "levyUtilisation");
  const ownership = getValue(values, "internalOwnership");
  const providerModel = getValue(values, "providerModel");
  const providerSatisfaction = getValue(values, "providerSatisfaction");

  if (
    utilisation === "Below 50%" ||
    utilisation === "50–70%" ||
    fundingRisk === "Funds expiring soon" ||
    fundingRisk === "Significant underspend"
  ) {
    actions.push({
      id: "levy-recovery-plan",
      title: "Create a 90-day levy recovery plan",
      whyItMatters:
        "The trust has visible funding exposure or under-utilisation. A short, focused plan can convert unused levy into planned starts quickly.",
      impactFundingRiskReduction: 180000,
      consequenceOfInaction:
        "Funding continues to expire or remain underused, reducing the trust’s ability to fund workforce development.",
      owner: "CFO",
      timeline: "0–3 months",
      effort: "Medium",
    });
  }

  if (priorityAreas.includes("SEND support") || priorityAreas.includes("Teaching assistants")) {
    actions.push({
      id: "education-support-pathway",
      title: "Build a teaching support and SEND apprenticeship pathway",
      whyItMatters:
        "Teaching support and SEND capability are high-impact workforce areas for MATs and can be developed through structured apprenticeship pathways.",
      impactFundingRiskReduction: 95000,
      consequenceOfInaction:
        "SEND and support-role pressures remain reactive, with limited structured development for key school-based roles.",
      owner: "HR",
      timeline: "3–12 months",
      effort: "Medium",
    });
  }

  if (priorityAreas.includes("Digital / data / AI")) {
    actions.push({
      id: "digital-data-pathway",
      title: "Launch a digital, data and AI capability pathway",
      whyItMatters:
        "Digital and data capability can strengthen reporting, MIS, automation, operational insight and central service efficiency.",
      impactFundingRiskReduction: 120000,
      consequenceOfInaction:
        "Digital capability remains fragmented and the trust misses opportunities to improve efficiency through workforce upskilling.",
      owner: "Ops",
      timeline: "3–12 months",
      effort: "Medium",
    });
  }

  if (priorityAreas.includes("Finance / procurement")) {
    actions.push({
      id: "procurement-business-services",
      title: "Develop procurement and business services capability",
      whyItMatters:
        "Central services teams can use apprenticeships to improve procurement, finance administration and operational capability.",
      impactFundingRiskReduction: 80000,
      consequenceOfInaction:
        "Commercial and procurement capability remains dependent on external recruitment or unstructured development.",
      owner: "CFO",
      timeline: "3–12 months",
      effort: "Medium",
    });
  }

  if (priorityAreas.includes("Leadership and management")) {
    actions.push({
      id: "leadership-progression",
      title: "Create a leadership progression route",
      whyItMatters:
        "MATs need clear internal development routes for middle leaders, central teams and operational managers.",
      impactFundingRiskReduction: 70000,
      consequenceOfInaction:
        "Leadership gaps continue to be solved reactively rather than through structured internal progression.",
      owner: "HR",
      timeline: "3–12 months",
      effort: "Medium",
    });
  }

  if (ownership === "Unclear ownership" || ownership === "No owner") {
    actions.push({
      id: "governance-owner",
      title: "Create a single levy strategy owner",
      whyItMatters:
        "Without clear ownership, levy decisions become fragmented between finance, HR, schools and providers.",
      impactFundingRiskReduction: 60000,
      consequenceOfInaction:
        "The trust continues to lack a clear decision route for levy utilisation, provider selection and workforce planning.",
      owner: "Ops",
      timeline: "0–3 months",
      effort: "Low",
    });
  }

  if (
    providerModel === "Fragmented provider model" ||
    providerModel === "No clear model" ||
    providerSatisfaction === "Mixed" ||
    providerSatisfaction === "Poor"
  ) {
    actions.push({
      id: "provider-rationalisation",
      title: "Review and rationalise provider strategy",
      whyItMatters:
        "Provider fragmentation makes it harder to assure quality, compare delivery performance and build consistent trust-wide pathways.",
      impactFundingRiskReduction: 90000,
      consequenceOfInaction:
        "Provider inconsistency continues to create quality, reporting and implementation risk.",
      owner: "Ops",
      timeline: "0–6 months",
      effort: "High",
    });
  }

  if (!actions.length) {
    actions.push({
      id: "quarterly-optimisation",
      title: "Run quarterly levy optimisation reviews",
      whyItMatters:
        "The trust appears to have a relatively stable position, but regular optimisation can still improve utilisation and strategic alignment.",
      impactFundingRiskReduction: 30000,
      consequenceOfInaction:
        "Small pockets of underuse may continue and opportunities for strategic development could be missed.",
      owner: "CFO",
      timeline: "Quarterly",
      effort: "Low",
    });
  }

  return actions.sort((a, b) => b.impactFundingRiskReduction - a.impactFundingRiskReduction);
}

function buildProviderHref(values: AssessmentValues) {
  const priorities = getArrayValue(values, "priorityAreas");

  if (priorities.includes("SEND support") || priorities.includes("Teaching assistants")) {
    return "/providers?theme=SEND%20capability";
  }

  if (priorities.includes("Digital / data / AI")) {
    return "/providers?theme=Digital%20skills";
  }

  if (priorities.includes("Leadership and management")) {
    return "/providers?theme=Leadership%20pipeline";
  }

  if (priorities.includes("Finance / procurement")) {
    return "/providers?theme=Procurement%20%26%20business%20services";
  }

  return "/providers";
}

export default function AssessmentFlow({ matName }: AssessmentFlowProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [values, setValues] = useState<AssessmentValues>({});
  const [isGenerated, setIsGenerated] = useState(false);
  const [selectedActionIds, setSelectedActionIds] = useState<string[]>([]);

  const activeStep = assessmentSteps[currentStep];
  const isReviewStep = activeStep.id === "review-submit";
  const progressPercent = Math.round(((currentStep + 1) / assessmentSteps.length) * 100);

  const score = useMemo(() => calculateScore(values), [values]);
  const rating = getRating(score);
  const actions = useMemo(() => buildActions(values), [values]);
  const selectedActions = actions.filter((action) => selectedActionIds.includes(action.id));
  const providerHref = buildProviderHref(values);

  const requiredFieldsFilled = activeStep.fields.every((field) => {
    const value = values[field.id];
    if (field.type === "multi") return Array.isArray(value) && value.length > 0;
    return typeof value === "string" && value.trim().length > 0;
  });

  const canContinue = isReviewStep || requiredFieldsFilled;

  const updateValue = (id: string, value: string) => {
    setValues((prev) => ({ ...prev, [id]: value }));
  };

  const toggleMultiValue = (id: string, option: string) => {
    setValues((prev) => {
      const current = Array.isArray(prev[id]) ? (prev[id] as string[]) : [];
      const next = current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option];

      return { ...prev, [id]: next };
    });
  };

  const generateStrategy = () => {
    setSelectedActionIds(actions.map((action) => action.id));
    setIsGenerated(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setCurrentStep(0);
    setValues({});
    setIsGenerated(false);
    setSelectedActionIds([]);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-lg bg-[#175f7b] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#124c63]"
      >
        Start Assessment
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-3 sm:p-4">
          <div className="flex h-[min(92vh,900px)] w-full max-w-3xl flex-col rounded-3xl border border-slate-200 bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5 sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                  Levytate Strategy Diagnostic
                </p>
                <h4 className="mt-1 text-xl font-semibold text-slate-900">{matName}</h4>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-xl border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              <div className="mb-6">
                <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
                  <span>
                    Step {currentStep + 1} of {assessmentSteps.length}
                  </span>
                  <span>{progressPercent}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-[#49a386] transition-all"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <div className="mb-5">
                <h5 className="text-xl font-semibold text-slate-900">{activeStep.title}</h5>
                <p className="mt-1 text-sm leading-6 text-slate-600">{activeStep.description}</p>
              </div>

              {!isReviewStep && (
                <div className="space-y-5">
                  {activeStep.fields.map((field) => (
                    <div key={field.id}>
                      <p className="mb-2 text-sm font-semibold text-slate-800">{field.label}</p>

                      {field.type === "select" && (
                        <div className="grid gap-2 sm:grid-cols-2">
                          {field.options?.map((option) => {
                            const isSelected = values[field.id] === option;

                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => updateValue(field.id, option)}
                                className={`rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${
                                  isSelected
                                    ? "border-[#49a386] bg-[#49a386]/10 text-[#175f7b]"
                                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                                }`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {field.type === "multi" && (
                        <div className="grid gap-2 sm:grid-cols-2">
                          {field.options?.map((option) => {
                            const selected = getArrayValue(values, field.id).includes(option);

                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => toggleMultiValue(field.id, option)}
                                className={`rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${
                                  selected
                                    ? "border-[#49a386] bg-[#49a386]/10 text-[#175f7b]"
                                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                                }`}
                              >
                                {selected ? "✓ " : ""}
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {field.type === "text" && (
                        <input
                          value={getValue(values, field.id)}
                          onChange={(event) => updateValue(field.id, event.target.value)}
                          placeholder={field.placeholder}
                          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-[#175f7b] focus:ring-2"
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}

              {isReviewStep && (
                <div className="space-y-5">
                  <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-[#49a386]/5 to-slate-50 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                      Diagnostic Score
                    </p>
                    <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <p className="text-5xl font-semibold tracking-tight text-slate-900">
                          {score}
                          <span className="text-2xl text-slate-400">/100</span>
                        </p>
                        <p className="mt-2 text-sm text-slate-600">
                          Rating: <span className="font-semibold">{rating}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={generateStrategy}
                        className="rounded-2xl bg-[#175f7b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#124c63]"
                      >
                        Generate AI Strategy Draft
                      </button>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white p-5">
                    <p className="text-sm font-semibold text-slate-900">Diagnostic Inputs</p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {assessmentSteps
                        .filter((step) => step.id !== "review-submit")
                        .flatMap((step) => step.fields)
                        .map((field) => (
                          <div
                            key={field.id}
                            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                          >
                            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                              {field.label}
                            </p>
                            <p className="mt-1 text-sm font-medium text-slate-800">
                              {getValue(values, field.id) || "Not provided"}
                            </p>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              )}

              {isGenerated && (
                <div className="mt-6 space-y-5">
                  <div className="rounded-3xl border border-[#49a386]/20 bg-gradient-to-br from-white via-[#49a386]/5 to-slate-50 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                      AI-supported strategy draft
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-slate-900">
                      Executive Diagnosis
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-700">
                      The trust is currently rated as <strong>{rating.toLowerCase()}</strong>.
                      The diagnostic indicates that the highest strategic value sits in{" "}
                      <strong>{getValue(values, "priorityAreas")}</strong>, with the main
                      outcome focused on <strong>{getValue(values, "primaryOutcome")}</strong>.
                      The strategy should prioritise quick conversion of levy opportunity,
                      clearer ownership, and provider alignment.
                    </p>
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                      Board-ready summary
                    </p>
                    <p className="mt-3 text-sm leading-6 text-slate-700">
                      Levytate recommends a focused levy strategy sprint that moves the trust from
                      diagnosis into delivery. The priority is to convert available levy into
                      structured workforce pathways, reduce provider and ownership risk, and create
                      a practical implementation plan that can be reviewed by finance, HR and
                      operational leaders.
                    </p>
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                      Recommended Actions
                    </p>
                    <div className="mt-4 space-y-3">
                      {actions.map((action) => {
                        const selected = selectedActionIds.includes(action.id);

                        return (
                          <article
                            key={action.id}
                            className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="font-semibold text-slate-900">{action.title}</p>
                                <p className="mt-2 text-sm leading-6 text-slate-700">
                                  {action.whyItMatters}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  setSelectedActionIds((prev) =>
                                    prev.includes(action.id)
                                      ? prev.filter((id) => id !== action.id)
                                      : [...prev, action.id]
                                  )
                                }
                                className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                                  selected
                                    ? "bg-[#175f7b] text-white"
                                    : "border border-slate-200 bg-white text-slate-700"
                                }`}
                              >
                                {selected ? "Selected" : "Select"}
                              </button>
                            </div>

                            <div className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
                              <p>
                                <span className="font-medium">Owner:</span> {action.owner}
                              </p>
                              <p>
                                <span className="font-medium">Timeline:</span> {action.timeline}
                              </p>
                              <p>
                                <span className="font-medium">Effort:</span> {action.effort}
                              </p>
                            </div>

                            <p className="mt-3 text-sm text-slate-700">
                              <span className="font-medium">Value protected:</span>{" "}
                              £{action.impactFundingRiskReduction.toLocaleString()}
                            </p>
                          </article>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                      Provider Matching
                    </p>
                    <p className="mt-3 text-sm leading-6 text-slate-700">
                      Provider matching should prioritise organisations that can support the
                      selected workforce priorities, demonstrate implementation readiness, and
                      evidence delivery fit for MAT environments.
                    </p>
                    <Link
                      href={providerHref}
                      className="mt-4 inline-flex rounded-2xl bg-[#175f7b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#124c63]"
                    >
                      Find Matching Providers
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div className="sticky bottom-0 z-10 border-t border-slate-200 bg-white px-5 py-4 sm:px-6">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
                  disabled={currentStep === 0}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 disabled:opacity-40"
                >
                  Back
                </button>

                {!isReviewStep && (
                  <button
                    type="button"
                    onClick={() => setCurrentStep((prev) => Math.min(assessmentSteps.length - 1, prev + 1))}
                    disabled={!canContinue}
                    className="rounded-xl bg-[#175f7b] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#124c63] disabled:opacity-40"
                  >
                    Next
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}