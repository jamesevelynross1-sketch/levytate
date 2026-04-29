"use client";

import Link from "next/link";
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

type StrategyPriority =
  | "Immediate Actions (0–3 months)"
  | "Strategic Actions (3–12 months)"
  | "Structural Improvements (12+ months)";

type EffortLevel = "Low" | "Medium" | "High";
type ActionOwner = "CFO" | "HR" | "Ops";
type ScenarioMode = "Conservative" | "Balanced" | "Aggressive";
type ExecutionStatus = "Not Started" | "In Progress" | "Complete";
type ImpactScore = "High" | "Medium" | "Low";
type ConfidenceLevel = "High" | "Medium" | "Low";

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

type ProjectedImpact = {
  utilisationIncrease: string;
  fundingRiskReduction: string;
  additionalStarts: string;
};

type RiskExposure = {
  fundingAtRisk: string;
  missedOpportunityValue: string;
  deliveryRisk: string;
};

type DoNothingScenario = {
  utilisationOutlook: string;
  estimatedLoss: string;
  pipelineImpact: string;
};

type AiStrategyDraft = {
  executiveDiagnosis: string;
  boardReadySummary: string;
  recommendedDeliveryModel: string[];
  strategicFocusAreas: string[];
  providerMatchRationale: string;
  providerHref: string;
};

const BRAND_PRIMARY = "#175f7b";
const BRAND_ACCENT = "#49a386";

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
      { id: "performanceNotes", label: "Performance Notes", type: "text", placeholder: "Optional notes" },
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
    description: "Review submitted details before generating the AI-supported strategy draft.",
    fields: [],
  },
];

function parseNumber(value?: string): number {
  const parsed = Number(value ?? "0");
  return Number.isFinite(parsed) ? parsed : 0;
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
    if (values.utilisationBand === "85%+") score += 16;
    else if (values.utilisationBand === "70-85%") score += 12;
    else if (values.utilisationBand === "50-70%") score += 7;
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

function getTierBadgeClass(tier: StrategyPriority): string {
  if (tier === "Immediate Actions (0–3 months)") return "bg-rose-100 text-rose-700 border border-rose-200";
  if (tier === "Strategic Actions (3–12 months)") return "bg-blue-100 text-blue-700 border border-blue-200";
  return "bg-violet-100 text-violet-700 border border-violet-200";
}

function buildStrategyActions(values: AssessmentValues): StrategyAction[] {
  const actions: StrategyAction[] = [];

  const utilisationBand = values.utilisationBand;
  const providerCount = parseNumber(values.providerCount);
  const providerRating = values.providerRating;
  const levyFunds = parseNumber(values.levyFunds);
  const annualSpend = parseNumber(values.annualSpend);
  const schools = parseNumber(values.totalSchools);
  const activeApprentices = parseNumber(values.activeApprentices);

  if (utilisationBand === "<50%" || utilisationBand === "50-70%") {
    actions.push({
      id: "increase-central-uptake",
      title: "Increase apprenticeship uptake in central roles",
      whyItMatters:
        "Levy utilisation is below target, leaving potential funding value unused in the trust’s existing operating model.",
      estimatedImpact: "Utilisation +6% to +10%; up to £140k protected from expiry",
      impactUtilisationDelta: 8,
      impactFundingRiskReduction: 140000,
      impactAdditionalStarts: 28,
      consequenceOfInaction: "Levy value continues to expire while central vacancies remain unresolved.",
      impactScore: "High",
      confidenceLevel: "High",
      quickRoi: "£90k-£140k protected within 90 days",
      effort: "Medium",
      owner: "CFO",
      timeline: "0-3 months",
      tier: "Immediate Actions (0–3 months)",
    });
  }

  if (levyFunds > 0 && annualSpend / levyFunds < 0.7) {
    actions.push({
      id: "prioritise-starts-before-expiry",
      title: "Prioritise starts before expiry deadlines",
      whyItMatters:
        "Spend trajectory indicates elevated funding-at-risk. Fast-tracking near-ready cohorts reduces avoidable levy loss.",
      estimatedImpact: "Funding at risk reduced by £80k-£220k",
      impactUtilisationDelta: 5,
      impactFundingRiskReduction: 180000,
      impactAdditionalStarts: 22,
      consequenceOfInaction: "Expected expiry exposure increases in the next funding cycle.",
      impactScore: "High",
      confidenceLevel: "High",
      quickRoi: "£80k-£220k protected within 90 days",
      effort: "Low",
      owner: "Ops",
      timeline: "0-3 months",
      tier: "Immediate Actions (0–3 months)",
    });
  }

  if (schools > 0 && activeApprentices / schools < 5) {
    actions.push({
      id: "target-low-activity-schools",
      title: "Target low-activity schools with focused start campaigns",
      whyItMatters:
        "Apprenticeship participation per school is below expected levels, limiting trust-wide levy conversion.",
      estimatedImpact: "+20 to +45 additional starts over 2 terms",
      impactUtilisationDelta: 4,
      impactFundingRiskReduction: 70000,
      impactAdditionalStarts: 34,
      consequenceOfInaction: "Low-activity schools continue to underuse levy and pipeline remains uneven.",
      impactScore: "Medium",
      confidenceLevel: "Medium",
      quickRoi: "20-45 starts added within 2 terms",
      effort: "Medium",
      owner: "HR",
      timeline: "3-12 months",
      tier: "Strategic Actions (3–12 months)",
    });
  }

  if (values.priorityTheme === "SEND capability") {
    actions.push({
      id: "expand-send-pathways",
      title: "Expand SEND-focused apprenticeship pathways",
      whyItMatters:
        "SEND capability has been identified as a strategic priority and requires a dedicated workforce pipeline plan.",
      estimatedImpact: "Improved SEND staffing resilience; utilisation +3% to +5%",
      impactUtilisationDelta: 4,
      impactFundingRiskReduction: 45000,
      impactAdditionalStarts: 18,
      consequenceOfInaction: "SEND workforce pressure persists and the capability gap widens.",
      impactScore: "Medium",
      confidenceLevel: "Medium",
      quickRoi: "Utilisation +3% to +5% over 2 quarters",
      effort: "High",
      owner: "HR",
      timeline: "3-12 months",
      tier: "Strategic Actions (3–12 months)",
    });
  }

  if (values.priorityTheme === "Digital skills") {
    actions.push({
      id: "build-digital-data-pathway",
      title: "Build a digital and data apprenticeship pathway",
      whyItMatters:
        "Digital capability is a clear strategic priority and can support reporting, MIS, automation, and central service efficiency.",
      estimatedImpact: "Digital capability uplift; utilisation +4% to +7%",
      impactUtilisationDelta: 5,
      impactFundingRiskReduction: 60000,
      impactAdditionalStarts: 20,
      consequenceOfInaction: "Digital capability remains fragmented and central teams continue relying on manual processes.",
      impactScore: "High",
      confidenceLevel: "Medium",
      quickRoi: "Operational efficiency gains within 2-3 quarters",
      effort: "Medium",
      owner: "Ops",
      timeline: "3-12 months",
      tier: "Strategic Actions (3–12 months)",
    });
  }

  if (providerCount >= 7) {
    actions.push({
      id: "consolidate-provider-strategy",
      title: "Consolidate provider strategy",
      whyItMatters:
        "The current provider footprint is fragmented, increasing governance overhead and reducing delivery consistency.",
      estimatedImpact: "Operational efficiency gains; quality stability across cohorts",
      impactUtilisationDelta: 3,
      impactFundingRiskReduction: 55000,
      impactAdditionalStarts: 14,
      consequenceOfInaction: "Provider fragmentation maintains avoidable quality and governance risk.",
      impactScore: "Medium",
      confidenceLevel: "Medium",
      quickRoi: "Efficiency gains realised across 12 months",
      effort: "High",
      owner: "Ops",
      timeline: "12+ months",
      tier: "Structural Improvements (12+ months)",
    });
  }

  if (providerRating === "Requires improvement") {
    actions.push({
      id: "redesign-provider-performance",
      title: "Redesign provider performance framework",
      whyItMatters:
        "Current provider quality indicators are below desired standard and require stronger oversight.",
      estimatedImpact: "Higher completion outcomes and reduced delivery risk",
      impactUtilisationDelta: 3,
      impactFundingRiskReduction: 40000,
      impactAdditionalStarts: 12,
      consequenceOfInaction: "Performance under-delivery compounds into completion and compliance risk.",
      impactScore: "Medium",
      confidenceLevel: "Low",
      quickRoi: "Risk reduction stabilises within 2-3 terms",
      effort: "High",
      owner: "Ops",
      timeline: "12+ months",
      tier: "Structural Improvements (12+ months)",
    });
  }

  if (values.priorityTheme === "Leadership pipeline") {
    actions.push({
      id: "develop-central-progression",
      title: "Develop central services progression pathways",
      whyItMatters:
        "Leadership pipeline focus requires sustained pathways from operational roles into advanced standards and management routes.",
      estimatedImpact: "Stronger internal progression; +2% to +4% utilisation uplift",
      impactUtilisationDelta: 3,
      impactFundingRiskReduction: 35000,
      impactAdditionalStarts: 16,
      consequenceOfInaction: "Leadership gaps continue to rely on reactive external hiring.",
      impactScore: "Medium",
      confidenceLevel: "Medium",
      quickRoi: "Progression gains visible within 2 terms",
      effort: "Medium",
      owner: "HR",
      timeline: "3-12 months",
      tier: "Strategic Actions (3–12 months)",
    });
  }

  if (actions.length === 0) {
    actions.push({
      id: "maintain-quarterly-recalibration",
      title: "Maintain current trajectory with quarterly recalibration",
      whyItMatters:
        "Current indicators are stable. Planned governance checkpoints will preserve performance while identifying incremental gains.",
      estimatedImpact: "Utilisation +1% to +2% over 12 months",
      impactUtilisationDelta: 2,
      impactFundingRiskReduction: 20000,
      impactAdditionalStarts: 10,
      consequenceOfInaction: "Incremental value leakage continues without active optimisation.",
      impactScore: "Low",
      confidenceLevel: "Low",
      quickRoi: "Steady +1% to +2% uplift over 12 months",
      effort: "Low",
      owner: "CFO",
      timeline: "3-12 months",
      tier: "Strategic Actions (3–12 months)",
    });
  }

  return actions;
}

function buildProjectedImpact(values: AssessmentValues, scenario: ScenarioMode): ProjectedImpact {
  const utilisationBand = values.utilisationBand;
  const levyFunds = parseNumber(values.levyFunds);
  const annualSpend = parseNumber(values.annualSpend);
  const fundingAtRisk = Math.max(0, levyFunds - annualSpend);
  const startsBase = Math.max(12, Math.round(parseNumber(values.newStartsQuarter) * 0.6));

  const baseUtilisationIncrease =
    utilisationBand === "<50%" ? 12 : utilisationBand === "50-70%" ? 8 : utilisationBand === "70-85%" ? 5 : 3;

  const multiplier = scenario === "Aggressive" ? 1.35 : scenario === "Conservative" ? 0.75 : 1;

  return {
    utilisationIncrease: `+${Math.max(1, Math.round(baseUtilisationIncrease * multiplier))}%`,
    fundingRiskReduction: `£${Math.round(fundingAtRisk * (0.18 * multiplier)).toLocaleString()}`,
    additionalStarts: Math.max(8, Math.round(startsBase * multiplier)).toLocaleString(),
  };
}

function buildRiskExposure(values: AssessmentValues): RiskExposure {
  const levyFunds = parseNumber(values.levyFunds);
  const annualSpend = parseNumber(values.annualSpend);
  const atRisk = Math.max(0, levyFunds - annualSpend);
  const missedOpportunity = Math.round(atRisk * 0.55 + parseNumber(values.criticalVacancies) * 1800);
  const providerRating = values.providerRating;
  const schools = parseNumber(values.totalSchools);
  const activeApprentices = parseNumber(values.activeApprentices);
  const perSchool = schools > 0 ? activeApprentices / schools : 0;

  const deliveryRisk =
    providerRating === "Requires improvement" || perSchool < 4
      ? "Elevated"
      : providerRating === "Satisfactory" || perSchool < 6
      ? "Moderate"
      : "Controlled";

  return {
    fundingAtRisk: `£${atRisk.toLocaleString()}`,
    missedOpportunityValue: `£${missedOpportunity.toLocaleString()}`,
    deliveryRisk,
  };
}

function buildDoNothingScenario(values: AssessmentValues): DoNothingScenario {
  const loss = Math.round(Math.max(0, parseNumber(values.levyFunds) - parseNumber(values.annualSpend)) * 0.35);
  const utilisationBand = values.utilisationBand;

  const utilisationOutlook =
    utilisationBand === "<50%"
      ? "below 50% with no material uplift expected"
      : utilisationBand === "50-70%"
      ? "around 60-70% with slow improvement"
      : utilisationBand === "70-85%"
      ? "around 75-85% with limited additional gains"
      : "near current level with optimisation risk";

  const pipelineImpact =
    parseNumber(values.newStartsQuarter) < 30
      ? "Pipeline remains constrained with continued shortfall in planned starts."
      : "Pipeline growth slows and momentum is likely to flatten across terms.";

  return {
    utilisationOutlook,
    estimatedLoss: `£${loss.toLocaleString()}`,
    pipelineImpact,
  };
}

function buildAiStrategyDraft(
  values: AssessmentValues,
  overallScore: number,
  ratingLabel: string,
  actions: StrategyAction[],
  risk: RiskExposure,
  doNothing: DoNothingScenario
): AiStrategyDraft {
  const theme = values.priorityTheme || "workforce capability";
  const roles = values.priorityRoles || "priority operational and support roles";
  const utilisation = values.utilisationBand || "current utilisation";
  const providerRating = values.providerRating || "current provider performance";
  const topAction = actions[0];

  const providerQuery = new URLSearchParams();

  if (theme === "SEND capability") providerQuery.set("theme", "SEND capability");
  if (theme === "Digital skills") providerQuery.set("theme", "Digital skills");
  if (theme === "Leadership pipeline") providerQuery.set("theme", "Leadership pipeline");

  const providerHref = `/providers${providerQuery.toString() ? `?${providerQuery.toString()}` : ""}`;

  return {
    executiveDiagnosis:
      `The trust is currently rated as ${ratingLabel.toLowerCase()}, with levy utilisation in the ${utilisation} band. ` +
      `The strongest opportunity is to convert unused levy into planned workforce development across ${roles}, while reducing funding exposure and improving provider alignment.`,

    boardReadySummary:
      `This assessment indicates that ${values.orgName || "the trust"} should prioritise a short, controlled levy strategy sprint focused on ${theme.toLowerCase()}. ` +
      `The immediate priority is ${topAction?.title.toLowerCase() || "improving levy utilisation"}, supported by a clearer provider route, tighter governance, and a measurable implementation plan. ` +
      `Without action, the model indicates ${doNothing.estimatedLoss} of potential value could remain exposed, with ${risk.deliveryRisk.toLowerCase()} delivery risk.`,

    recommendedDeliveryModel: [
      "Diagnose: confirm levy exposure, workforce gaps, and priority role groups with CFO, HR, and operational leads.",
      "Design: map priority roles to apprenticeship standards and agree a phased implementation plan.",
      "Deliver: shortlist providers, confirm cohort readiness, and launch the first priority starts within 0-3 months.",
      "Govern: review uptake, completion risk, and provider performance through a quarterly levy strategy board.",
    ],

    strategicFocusAreas: [
      `Primary theme: ${theme}`,
      `Priority roles: ${roles}`,
      `Provider position: ${providerRating}`,
      `Risk exposure: ${risk.fundingAtRisk} funding at risk`,
    ],

    providerMatchRationale:
      `Provider matching should prioritise organisations that can evidence delivery strength in ${theme.toLowerCase()}, support ${roles}, and demonstrate clear reporting, learner support, and implementation readiness.`,

    providerHref,
  };
}

export default function AssessmentFlow({ matName }: AssessmentFlowProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [values, setValues] = useState<AssessmentValues>({});
  const [sectionScores, setSectionScores] = useState<SectionScores>({});
  const [isGenerated, setIsGenerated] = useState(false);
  const [strategyActions, setStrategyActions] = useState<StrategyAction[]>([]);
  const [selectedActionIds, setSelectedActionIds] = useState<string[]>([]);
  const [isPlanCommitted, setIsPlanCommitted] = useState(false);
  const [actionStatuses, setActionStatuses] = useState<Record<string, ExecutionStatus>>({});
  const [scenario, setScenario] = useState<ScenarioMode>("Balanced");
  const [isDownloadingReport, setIsDownloadingReport] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const totalSteps = assessmentSteps.length;
  const activeStep = assessmentSteps[currentStep];
  const isReviewStep = activeStep.id === "review-submit";

  const progressPercent = useMemo(() => Math.round(((currentStep + 1) / totalSteps) * 100), [currentStep, totalSteps]);

  const overallScore = useMemo(() => {
    return scoreableStepIds.reduce((sum, stepId) => sum + (sectionScores[stepId] ?? 0), 0);
  }, [sectionScores]);

  const ratingLabel = getRatingLabel(overallScore);

  const requiredFieldsFilled = activeStep.fields.every((field) => {
    const value = values[field.id];
    return typeof value === "string" && value.trim().length > 0;
  });

  const canContinue = isReviewStep || requiredFieldsFilled;

  const projectedImpact = useMemo(() => buildProjectedImpact(values, scenario), [values, scenario]);
  const riskExposure = useMemo(() => buildRiskExposure(values), [values]);
  const doNothingScenario = useMemo(() => buildDoNothingScenario(values), [values]);

  const rankedPriorityActions = useMemo(() => {
    return [...strategyActions].sort((a, b) => {
      const aScore = a.impactFundingRiskReduction + a.impactUtilisationDelta * 10000 + a.impactAdditionalStarts * 1800;
      const bScore = b.impactFundingRiskReduction + b.impactUtilisationDelta * 10000 + b.impactAdditionalStarts * 1800;
      return bScore - aScore;
    });
  }, [strategyActions]);

  const recommendedFirstAction = rankedPriorityActions[0] ?? null;
  const nextPriorityActions = rankedPriorityActions.slice(1, 3);

  const selectedActions = useMemo(() => {
    return strategyActions.filter((action) => selectedActionIds.includes(action.id));
  }, [strategyActions, selectedActionIds]);

  const strategySummary = useMemo(() => {
    const utilisation = selectedActions.reduce((sum, action) => sum + action.impactUtilisationDelta, 0);
    const funding = selectedActions.reduce((sum, action) => sum + action.impactFundingRiskReduction, 0);
    const starts = selectedActions.reduce((sum, action) => sum + action.impactAdditionalStarts, 0);

    const effortWeights = selectedActions.map((action) =>
      action.effort === "Low" ? 1 : action.effort === "Medium" ? 2 : 3
    );

    const effortAverage = effortWeights.length ? effortWeights.reduce((sum, value) => sum + value, 0) / effortWeights.length : 0;
    const estimatedEffortLevel: EffortLevel = effortAverage < 1.7 ? "Low" : effortAverage < 2.4 ? "Medium" : "High";

    return {
      totalSelected: selectedActions.length,
      utilisationIncrease: `+${utilisation}%`,
      fundingRiskReduction: `£${funding.toLocaleString()}`,
      additionalStarts: starts.toLocaleString(),
      estimatedEffortLevel,
    };
  }, [selectedActions]);

  const groupedActions = useMemo(() => {
    return {
      "Immediate Actions (0–3 months)": strategyActions.filter((item) => item.tier === "Immediate Actions (0–3 months)"),
      "Strategic Actions (3–12 months)": strategyActions.filter((item) => item.tier === "Strategic Actions (3–12 months)"),
      "Structural Improvements (12+ months)": strategyActions.filter((item) => item.tier === "Structural Improvements (12+ months)"),
    } satisfies Record<StrategyPriority, StrategyAction[]>;
  }, [strategyActions]);

  const aiStrategyDraft = useMemo(() => {
    return buildAiStrategyDraft(values, overallScore, ratingLabel, rankedPriorityActions, riskExposure, doNothingScenario);
  }, [values, overallScore, ratingLabel, rankedPriorityActions, riskExposure, doNothingScenario]);

  const closeModal = () => {
    setIsOpen(false);
    setCurrentStep(0);
    setValues({});
    setSectionScores({});
    setIsGenerated(false);
    setStrategyActions([]);
    setSelectedActionIds([]);
    setIsPlanCommitted(false);
    setActionStatuses({});
    setScenario("Balanced");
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

  const onGenerateStrategyPlan = () => {
    const generatedActions = buildStrategyActions(values);
    setStrategyActions(generatedActions);
    setSelectedActionIds(generatedActions.map((action) => action.id));
    setIsPlanCommitted(false);
    setActionStatuses({});
    setIsGenerated(true);
  };

  const onDownloadReport = () => {
    setIsDownloadingReport(true);

    const printableActions = strategyActions.length > 0 ? strategyActions : buildStrategyActions(values);
    const topPriorityActions = [...printableActions]
      .sort((a, b) => {
        const aScore = a.impactFundingRiskReduction + a.impactUtilisationDelta * 10000 + a.impactAdditionalStarts * 1800;
        const bScore = b.impactFundingRiskReduction + b.impactUtilisationDelta * 10000 + b.impactAdditionalStarts * 1800;
        return bScore - aScore;
      })
      .slice(0, 3);

    const reportPayload = {
      title: "MAT Levy Assessment Report",
      trustName: matName,
      generatedDate: new Date().toLocaleString(),
      overallScore,
      ratingLabel,
      topPriorityActions,
    };

    const reportKey = `mat-levy-report-${Date.now()}`;

    try {
      localStorage.setItem(reportKey, JSON.stringify(reportPayload));
      window.open(`/assessment-report?reportKey=${encodeURIComponent(reportKey)}`, "_blank", "noopener,noreferrer");
    } catch (error) {
      console.error("[AssessmentReport] payload write failed", error);
    }

    setIsDownloadingReport(false);
  };

  const toggleActionSelection = (actionId: string) => {
    if (isPlanCommitted) return;

    setSelectedActionIds((prev) =>
      prev.includes(actionId) ? prev.filter((id) => id !== actionId) : [...prev, actionId]
    );
  };

  const onCommitPlan = () => {
    if (!selectedActions.length) return;

    setIsPlanCommitted(true);
    setActionStatuses(
      Object.fromEntries(selectedActions.map((action) => [action.id, "Not Started" as ExecutionStatus]))
    );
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
          <div className="flex h-[min(92vh,900px)] w-full max-w-3xl flex-col rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#175f7b]">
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
                    className="h-2 rounded-full bg-[#49a386] transition-all"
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
                  <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-[#49a386]/5 to-slate-50 p-5 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#175f7b]">
                      Report Summary
                    </p>
                    <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Assessment Score
                        </p>
                        <p className="mt-1 text-5xl font-semibold tracking-tight text-slate-900">
                          {overallScore}
                          <span className="text-2xl text-slate-400">/100</span>
                        </p>
                      </div>
                      <span className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${getRatingBadgeClass(ratingLabel)}`}>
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
                          <li key={`${step.id}-score`} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
                            <span className="font-medium text-slate-800">{step.title}:</span>{" "}
                            {sectionScores[step.id] ?? 0}/{sectionMaxScores[step.id] ?? 0}
                          </li>
                        ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-sm font-semibold text-slate-900">Scenario</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(["Conservative", "Balanced", "Aggressive"] as ScenarioMode[]).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setScenario(mode)}
                          className={`rounded-full px-3 py-1.5 text-sm font-medium ${
                            scenario === mode
                              ? "bg-[#175f7b] text-white"
                              : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#49a386]/20 bg-[#49a386]/5 p-4">
                    <p className="text-sm font-semibold text-slate-900">Projected Impact</p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-3">
                      <div className="rounded-lg border border-slate-200 bg-white p-3">
                        <p className="text-xs uppercase tracking-wide text-slate-500">Levy Utilisation</p>
                        <p className="mt-1 text-lg font-semibold text-slate-900">{projectedImpact.utilisationIncrease}</p>
                      </div>
                      <div className="rounded-lg border border-slate-200 bg-white p-3">
                        <p className="text-xs uppercase tracking-wide text-slate-500">Funding Risk Reduced</p>
                        <p className="mt-1 text-lg font-semibold text-slate-900">{projectedImpact.fundingRiskReduction}</p>
                      </div>
                      <div className="rounded-lg border border-slate-200 bg-white p-3">
                        <p className="text-xs uppercase tracking-wide text-slate-500">Additional Starts</p>
                        <p className="mt-1 text-lg font-semibold text-slate-900">{projectedImpact.additionalStarts}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {activeStep.fields.map((field) => (
                    <label key={field.id} className="block">
                      <span className="mb-1 block text-sm font-medium text-slate-700">{field.label}</span>
                      {field.type === "select" ? (
                        <select
                          value={values[field.id] ?? ""}
                          onChange={(event) =>
                            setValues((prev) => ({
                              ...prev,
                              [field.id]: event.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none ring-[#175f7b] focus:ring-2"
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
                          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none ring-[#175f7b] focus:ring-2"
                        />
                      )}
                    </label>
                  ))}
                </div>
              )}

              {isGenerated && (
                <div className="mt-6 space-y-5">
                  <div className="rounded-2xl border border-[#49a386]/20 bg-gradient-to-br from-white via-[#49a386]/5 to-slate-50 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#175f7b]">
                      AI-supported strategy draft
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-slate-900">
                      Executive Diagnosis
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-700">
                      {aiStrategyDraft.executiveDiagnosis}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#175f7b]">
                      Board-ready summary
                    </p>
                    <p className="mt-3 text-sm leading-6 text-slate-700">
                      {aiStrategyDraft.boardReadySummary}
                    </p>
                  </div>

                  {recommendedFirstAction && (
                    <div className="rounded-2xl border-2 border-[#49a386]/30 bg-[#49a386]/5 p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#175f7b]">
                        Start Here
                      </p>
                      <p className="mt-1 text-base font-semibold text-slate-900">
                        {recommendedFirstAction.title}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-700">
                        {recommendedFirstAction.whyItMatters}
                      </p>
                      <p className="mt-2 text-sm text-slate-700">
                        <span className="font-medium">Quick ROI:</span> {recommendedFirstAction.quickRoi}
                      </p>
                      <p className="mt-1 text-sm text-slate-700">
                        <span className="font-medium">Consequence of inaction:</span>{" "}
                        {recommendedFirstAction.consequenceOfInaction}
                      </p>
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-rose-100 bg-rose-50/70 p-4">
                      <p className="text-sm font-semibold text-slate-900">Risk Exposure</p>
                      <p className="mt-2 text-sm text-slate-700">
                        <span className="font-medium">Funding at risk:</span> {riskExposure.fundingAtRisk}
                      </p>
                      <p className="mt-1 text-sm text-slate-700">
                        <span className="font-medium">Missed opportunity:</span> {riskExposure.missedOpportunityValue}
                      </p>
                      <p className="mt-1 text-sm text-slate-700">
                        <span className="font-medium">Delivery risk:</span> {riskExposure.deliveryRisk}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-4">
                      <p className="text-sm font-semibold text-slate-900">If you do nothing</p>
                      <p className="mt-2 text-sm text-slate-700">
                        <span className="font-medium">Utilisation outlook:</span> {doNothingScenario.utilisationOutlook}
                      </p>
                      <p className="mt-1 text-sm text-slate-700">
                        <span className="font-medium">Estimated value exposed:</span> {doNothingScenario.estimatedLoss}
                      </p>
                      <p className="mt-1 text-sm text-slate-700">
                        <span className="font-medium">Pipeline impact:</span> {doNothingScenario.pipelineImpact}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#175f7b]">
                      Recommended delivery model
                    </p>
                    <div className="mt-4 space-y-3">
                      {aiStrategyDraft.recommendedDeliveryModel.map((item) => (
                        <div key={item} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#175f7b]">
                      Provider matching rationale
                    </p>
                    <p className="mt-3 text-sm leading-6 text-slate-700">
                      {aiStrategyDraft.providerMatchRationale}
                    </p>
                    <Link
                      href={aiStrategyDraft.providerHref}
                      className="mt-4 inline-flex rounded-xl bg-[#175f7b] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#124c63]"
                    >
                      Find Matching Providers
                    </Link>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="text-sm font-semibold text-slate-900">Strategy Summary</p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      <p className="text-sm text-slate-700">
                        <span className="font-medium">Selected actions:</span> {strategySummary.totalSelected}
                      </p>
                      <p className="text-sm text-slate-700">
                        <span className="font-medium">Estimated effort:</span> {strategySummary.estimatedEffortLevel}
                      </p>
                      <p className="text-sm text-slate-700">
                        <span className="font-medium">Combined utilisation uplift:</span> {strategySummary.utilisationIncrease}
                      </p>
                      <p className="text-sm text-slate-700">
                        <span className="font-medium">Funding risk reduced:</span> {strategySummary.fundingRiskReduction}
                      </p>
                      <p className="text-sm text-slate-700 sm:col-span-2">
                        <span className="font-medium">Additional starts:</span> {strategySummary.additionalStarts}
                      </p>
                    </div>
                  </div>

                  {!isPlanCommitted ? (
                    <div className="space-y-5">
                      {(Object.keys(groupedActions) as StrategyPriority[]).map((tier) => {
                        const items = groupedActions[tier];
                        if (!items.length) return null;

                        return (
                          <section key={tier}>
                            <div className="mb-2 flex items-center justify-between">
                              <p className="text-sm font-semibold text-slate-900">{tier}</p>
                              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${getTierBadgeClass(tier)}`}>
                                {items.length} actions
                              </span>
                            </div>
                            <div className="space-y-3">
                              {items.map((item) => (
                                <article key={`${tier}-${item.id}`} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                                  <div className="flex items-start justify-between gap-3">
                                    <p className="text-base font-semibold text-slate-900">{item.title}</p>
                                    <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
                                      <input
                                        type="checkbox"
                                        className="h-4 w-4 rounded border-slate-300 text-[#175f7b] focus:ring-[#175f7b]"
                                        checked={selectedActionIds.includes(item.id)}
                                        onChange={() => toggleActionSelection(item.id)}
                                      />
                                      Select
                                    </label>
                                  </div>
                                  <p className="mt-2 text-sm leading-6 text-slate-700">{item.whyItMatters}</p>
                                  <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                                    <p><span className="font-medium text-slate-800">Impact:</span> {item.estimatedImpact}</p>
                                    <p><span className="font-medium text-slate-800">Owner:</span> {item.owner}</p>
                                    <p><span className="font-medium text-slate-800">Timeline:</span> {item.timeline}</p>
                                    <p><span className="font-medium text-slate-800">Effort:</span> {item.effort}</p>
                                  </div>
                                </article>
                              ))}
                            </div>
                          </section>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                        <p className="text-sm font-semibold text-emerald-800">
                          Plan committed. Execution tracking is now active.
                        </p>
                      </div>
                      {selectedActions.map((item) => (
                        <article key={`execution-${item.id}`} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                          <p className="text-base font-semibold text-slate-900">{item.title}</p>
                          <label className="mt-3 block text-sm">
                            <span className="mr-2 font-medium text-slate-800">Status:</span>
                            <select
                              className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-sm"
                              value={actionStatuses[item.id] ?? "Not Started"}
                              onChange={(event) =>
                                setActionStatuses((prev) => ({
                                  ...prev,
                                  [item.id]: event.target.value as ExecutionStatus,
                                }))
                              }
                            >
                              <option>Not Started</option>
                              <option>In Progress</option>
                              <option>Complete</option>
                            </select>
                          </label>
                        </article>
                      ))}
                    </div>
                  )}

                  {!isPlanCommitted && (
                    <button
                      type="button"
                      onClick={onCommitPlan}
                      disabled={!selectedActions.length}
                      className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Commit to Plan
                    </button>
                  )}

                  <p className="text-xs text-slate-500">
                    Demo note: this is an AI-supported strategy simulation. In the live product, this layer can be connected to a secure AI API and saved strategy workspace.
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
                  <div className="flex flex-wrap items-center gap-2">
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
                      onClick={onGenerateStrategyPlan}
                      className="rounded-lg bg-[#175f7b] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#124c63]"
                    >
                      Generate AI Strategy Draft
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={onNext}
                    disabled={!canContinue}
                    className="rounded-lg bg-[#175f7b] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#124c63] disabled:cursor-not-allowed disabled:opacity-40"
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
        </div>
      )}
    </>
  );
}