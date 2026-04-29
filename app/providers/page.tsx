"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type OfstedGrade = "Outstanding" | "Good" | "Requires Improvement";
type DeliveryMode = "Online" | "Blended" | "Face-to-face" | "National Blended";
type StrategicTheme =
  | "SEND capability"
  | "Leadership pipeline"
  | "Digital skills"
  | "Central services"
  | "Teaching support"
  | "Procurement & business services";

type RoleArea =
  | "Teaching support"
  | "Central operations"
  | "Leadership & management"
  | "Digital & data"
  | "Procurement"
  | "SEND support";

type Provider = {
  id: string;
  name: string;
  ukprn: string;
  website: string;
  governmentListingUrl: string;
  fitScore: number;
  ofsted: OfstedGrade;
  deliveryMode: DeliveryMode;
  region: string;
  strategicThemes: StrategicTheme[];
  roleAreas: RoleArea[];
  strengths: string[];
  standards: string[];
  whyMatched: string;
  recommendedUseCase: string;
  implementationReadiness: "High" | "Medium" | "Low";
  employerExperience: string;
};

const providers: Provider[] = [
  {
    id: "qa",
    name: "QA Ltd",
    ukprn: "10006052",
    website: "https://www.qa.com/",
    governmentListingUrl:
      "https://findapprenticeshiptraining.apprenticeships.education.gov.uk/courses?trainingProvider=10006052",
    fitScore: 95,
    ofsted: "Outstanding",
    deliveryMode: "National Blended",
    region: "National",
    strategicThemes: ["Digital skills", "Central services"],
    roleAreas: ["Digital & data", "Central operations"],
    strengths: [
      "AI and digital skills",
      "Data pathways",
      "Large-scale employer delivery",
      "National capability",
    ],
    standards: [
      "Data Technician Level 3",
      "Data Analyst Level 4",
      "Business Analyst Level 4",
      "Digital support pathways",
    ],
    whyMatched:
      "Strong fit for MATs looking to build digital, data, and central services capability at scale.",
    recommendedUseCase:
      "Best used where the trust wants levy strategy linked to digital transformation, data capability, and central team modernisation.",
    implementationReadiness: "High",
    employerExperience:
      "Extensive employer experience across digital, data, tech, and transformation-led workforce development.",
  },
  {
    id: "leep",
    name: "LEEP Skills",
    ukprn: "10088888",
    website: "https://leepgroup.com/",
    governmentListingUrl:
      "https://findapprenticeshiptraining.apprenticeships.education.gov.uk/courses?trainingProvider=10088888",
    fitScore: 88,
    ofsted: "Good",
    deliveryMode: "Blended",
    region: "National",
    strategicThemes: ["Leadership pipeline", "Central services"],
    roleAreas: ["Leadership & management", "Central operations"],
    strengths: [
      "Leadership development",
      "Coaching culture",
      "People capability",
      "Organisational development",
    ],
    standards: [
      "Team Leader Level 3",
      "Operations Manager Level 5",
      "Coaching Professional Level 5",
    ],
    whyMatched:
      "A strong option where the MAT is focused on leadership progression, people development, and central capability building.",
    recommendedUseCase:
      "Best for trusts wanting to strengthen leadership pipeline, middle management capability, and development culture.",
    implementationReadiness: "High",
    employerExperience:
      "Strong focus on leadership and organisational capability programmes with broad employer applicability.",
  },
  {
    id: "apprentify",
    name: "Apprentify",
    ukprn: "10085577",
    website: "https://www.apprentify.com/",
    governmentListingUrl:
      "https://findapprenticeshiptraining.apprenticeships.education.gov.uk/courses?trainingProvider=10085577",
    fitScore: 90,
    ofsted: "Outstanding",
    deliveryMode: "Online",
    region: "National",
    strategicThemes: ["Digital skills", "Central services"],
    roleAreas: ["Digital & data", "Central operations"],
    strengths: [
      "Modern digital delivery",
      "Data and tech focus",
      "Scalable online learning",
      "High learner engagement",
    ],
    standards: [
      "Data Technician Level 3",
      "Digital support pathways",
      "Digital marketing pathways",
    ],
    whyMatched:
      "Well matched to MATs needing accessible, scalable digital and data programmes for emerging operational needs.",
    recommendedUseCase:
      "Useful where the trust wants a modern, scalable route into digital, data, and early-stage tech capability.",
    implementationReadiness: "High",
    employerExperience:
      "Strong digital apprenticeship focus with delivery designed for modern, distributed workforces.",
  },
  {
    id: "seed",
    name: "Seed Skills",
    ukprn: "10091234",
    website: "https://seed-skills.com/",
    governmentListingUrl:
      "https://findapprenticeshiptraining.apprenticeships.education.gov.uk/courses?trainingProvider=10091234",
    fitScore: 92,
    ofsted: "Good",
    deliveryMode: "Blended",
    region: "North",
    strategicThemes: ["SEND capability", "Teaching support"],
    roleAreas: ["Teaching support", "SEND support"],
    strengths: [
      "Education-focused delivery",
      "Teaching support pathways",
      "SEND relevance",
      "School-facing implementation",
    ],
    standards: [
      "Teaching Assistant Level 3",
      "Support-role pathways",
      "Pastoral and inclusion-aligned delivery",
    ],
    whyMatched:
      "Strong strategic fit for MATs prioritising teaching support, SEND capability, and role-aligned workforce development in schools.",
    recommendedUseCase:
      "Best for trusts wanting practical education-sector delivery aligned to support, inclusion, and academy-level workforce needs.",
    implementationReadiness: "High",
    employerExperience:
      "Education-oriented delivery focus with strong alignment to schools and trust workforce priorities.",
  },
  {
    id: "hbtc",
    name: "HBTC",
    ukprn: "10002145",
    website: "https://www.hbtc.co.uk/",
    governmentListingUrl:
      "https://findapprenticeshiptraining.apprenticeships.education.gov.uk/courses?trainingProvider=10002145",
    fitScore: 82,
    ofsted: "Good",
    deliveryMode: "Face-to-face",
    region: "Yorkshire",
    strategicThemes: ["Teaching support", "Central services"],
    roleAreas: ["Teaching support", "Central operations"],
    strengths: [
      "Regional presence",
      "Employer relationships",
      "Classroom and blended delivery",
      "Practical support roles",
    ],
    standards: [
      "Business Administrator Level 3",
      "Support-role pathways",
      "Teaching Assistant Level 3",
    ],
    whyMatched:
      "Good fit where a MAT wants stronger local delivery, visible employer engagement, and a practical regional provider option.",
    recommendedUseCase:
      "Best for locally concentrated MATs that value proximity, in-person engagement, and operational simplicity.",
    implementationReadiness: "Medium",
    employerExperience:
      "Strong local employer track record with practical delivery strengths across core apprenticeships.",
  },
  {
    id: "rhg",
    name: "RHG Consult",
    ukprn: "10077654",
    website: "https://www.rhgconsult.co.uk/",
    governmentListingUrl:
      "https://findapprenticeshiptraining.apprenticeships.education.gov.uk/courses?trainingProvider=10077654",
    fitScore: 87,
    ofsted: "Good",
    deliveryMode: "Blended",
    region: "National",
    strategicThemes: ["Procurement & business services", "Leadership pipeline"],
    roleAreas: ["Procurement", "Leadership & management"],
    strengths: [
      "Procurement capability",
      "Commercial development",
      "Leadership relevance",
      "Strategic role alignment",
    ],
    standards: [
      "Procurement & Supply Assistant Level 3",
      "Commercial Procurement & Supply Level 4",
      "Leadership pathways",
    ],
    whyMatched:
      "Strong option for MATs needing procurement, commercial, and strategic business services capability in trust central teams.",
    recommendedUseCase:
      "Best used where the trust wants to align levy strategy with procurement maturity, commercial capability, and operational leadership.",
    implementationReadiness: "Medium",
    employerExperience:
      "Specialist focus on procurement and commercial capability with leadership relevance for organisational growth.",
  },
];

const strategicThemeOptions: Array<StrategicTheme | "All"> = [
  "All",
  "SEND capability",
  "Leadership pipeline",
  "Digital skills",
  "Central services",
  "Teaching support",
  "Procurement & business services",
];

const roleAreaOptions: Array<RoleArea | "All"> = [
  "All",
  "Teaching support",
  "Central operations",
  "Leadership & management",
  "Digital & data",
  "Procurement",
  "SEND support",
];

const regionOptions = ["All", "National", "North", "Yorkshire"];
const deliveryModeOptions: Array<DeliveryMode | "All"> = [
  "All",
  "Online",
  "Blended",
  "Face-to-face",
  "National Blended",
];
const ofstedOptions: Array<OfstedGrade | "All"> = [
  "All",
  "Outstanding",
  "Good",
  "Requires Improvement",
];

function getOfstedBadgeClass(grade: OfstedGrade) {
  if (grade === "Outstanding") {
    return "border border-emerald-200 bg-emerald-100 text-emerald-700";
  }
  if (grade === "Good") {
    return "border border-blue-200 bg-blue-100 text-blue-700";
  }
  return "border border-amber-200 bg-amber-100 text-amber-700";
}

function getReadinessBadgeClass(value: Provider["implementationReadiness"]) {
  if (value === "High") {
    return "border border-[#49a386]/20 bg-[#49a386]/10 text-[#175f7b]";
  }
  if (value === "Medium") {
    return "border border-slate-200 bg-slate-100 text-slate-700";
  }
  return "border border-rose-200 bg-rose-100 text-rose-700";
}

function getFitScoreClass(score: number) {
  if (score >= 90) return "text-[#49a386]";
  if (score >= 85) return "text-[#175f7b]";
  return "text-amber-600";
}

function TopMetricCard({
  title,
  value,
  helper,
}: {
  title: string;
  value: string;
  helper: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
      <p className="mt-2 text-sm text-slate-600">{helper}</p>
    </div>
  );
}

function SidebarNavButton({
  label,
  href,
  isActive,
}: {
  label: string;
  href?: string;
  isActive?: boolean;
}) {
  const classes = `group flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition ${
    isActive
      ? "bg-[#175f7b] text-white shadow-lg shadow-[#175f7b]/20"
      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
  }`;

  const content = (
    <>
      <span>{label}</span>
      {isActive ? (
        <span className="h-2.5 w-2.5 rounded-full bg-white/90" aria-hidden />
      ) : (
        <span className="text-slate-400 opacity-0 transition group-hover:opacity-100">→</span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes}>
      {content}
    </button>
  );
}

export default function ProvidersPage() {
  const [selectedTheme, setSelectedTheme] = useState<StrategicTheme | "All">("All");
  const [selectedRoleArea, setSelectedRoleArea] = useState<RoleArea | "All">("All");
  const [selectedRegion, setSelectedRegion] = useState<string>("All");
  const [selectedDeliveryMode, setSelectedDeliveryMode] = useState<DeliveryMode | "All">("All");
  const [selectedOfsted, setSelectedOfsted] = useState<OfstedGrade | "All">("All");
  const [shortlistedProviderIds, setShortlistedProviderIds] = useState<string[]>(["qa", "seed"]);

  const filteredProviders = useMemo(() => {
    return providers.filter((provider) => {
      const matchesTheme =
        selectedTheme === "All" || provider.strategicThemes.includes(selectedTheme);
      const matchesRoleArea =
        selectedRoleArea === "All" || provider.roleAreas.includes(selectedRoleArea);
      const matchesRegion =
        selectedRegion === "All" || provider.region === selectedRegion || provider.region === "National";
      const matchesDeliveryMode =
        selectedDeliveryMode === "All" || provider.deliveryMode === selectedDeliveryMode;
      const matchesOfsted = selectedOfsted === "All" || provider.ofsted === selectedOfsted;

      return (
        matchesTheme &&
        matchesRoleArea &&
        matchesRegion &&
        matchesDeliveryMode &&
        matchesOfsted
      );
    });
  }, [
    selectedTheme,
    selectedRoleArea,
    selectedRegion,
    selectedDeliveryMode,
    selectedOfsted,
  ]);

  const shortlistedProviders = useMemo(() => {
    return providers.filter((provider) => shortlistedProviderIds.includes(provider.id));
  }, [shortlistedProviderIds]);

  const totalProvidersMatched = filteredProviders.length;
  const bestFitProviders = filteredProviders.filter((provider) => provider.fitScore >= 90).length;

  const standardsCovered = useMemo(() => {
    const allStandards = new Set<string>();
    filteredProviders.forEach((provider) => {
      provider.standards.forEach((standard) => allStandards.add(standard));
    });
    return allStandards.size;
  }, [filteredProviders]);

  const implementationReady = filteredProviders.filter(
    (provider) => provider.implementationReadiness === "High"
  ).length;

  const coverageGaps = useMemo(() => {
    const gaps: string[] = [];

    const hasDigital = filteredProviders.some((provider) =>
      provider.strengths.some((strength) =>
        strength.toLowerCase().includes("digital") ||
        strength.toLowerCase().includes("data") ||
        strength.toLowerCase().includes("ai")
      )
    );

    const hasSend = filteredProviders.some((provider) =>
      provider.strategicThemes.includes("SEND capability")
    );

    const hasProcurement = filteredProviders.some((provider) =>
      provider.roleAreas.includes("Procurement")
    );

    if (!hasDigital) gaps.push("Limited digital, data, or AI-focused provider coverage");
    if (!hasSend) gaps.push("No clear SEND-specialist provider currently in filtered results");
    if (!hasProcurement) gaps.push("Procurement and commercial pathways are not currently covered");

    return gaps.length
      ? gaps
      : ["No major coverage gaps identified in the current filtered provider set"];
  }, [filteredProviders]);

  const toggleShortlist = (providerId: string) => {
    setShortlistedProviderIds((prev) =>
      prev.includes(providerId)
        ? prev.filter((id) => id !== providerId)
        : [...prev, providerId]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900">
      <div className="mx-auto flex max-w-[1680px]">
        <aside className="sticky top-0 hidden h-screen w-76 shrink-0 border-r border-slate-200 bg-gradient-to-b from-white via-slate-50 to-slate-100 px-6 py-8 lg:block">
          <div className="mb-10">
            <div className="inline-flex rounded-full border border-[#49a386]/20 bg-[#49a386]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
              Levy Platform
            </div>
            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">
              MATs
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Diagnose, design, and deliver levy strategy with board-ready clarity.
            </p>
          </div>

          <nav className="space-y-2">
            <SidebarNavButton label="Dashboard" href="/" />
            <SidebarNavButton label="MATs" />
            <SidebarNavButton label="Apprenticeships" />
            <SidebarNavButton label="Funding" />
            <SidebarNavButton label="Providers" href="/providers" isActive />
            <SidebarNavButton label="Reports" />
            <SidebarNavButton label="Settings" />
          </nav>

          <div className="mt-8 rounded-3xl border border-[#49a386]/20 bg-gradient-to-br from-[#175f7b] to-[#49a386] p-[1px] shadow-lg shadow-[#175f7b]/10">
            <div className="rounded-[22px] bg-white/95 p-5 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#175f7b]">
                Provider fit insight
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Use provider matching to connect strategy actions to delivery capability,
                quality confidence, and implementation readiness.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Recommended next move
            </p>
            <p className="mt-3 text-sm font-semibold text-slate-900">
              Shortlist 2–3 providers
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Focus on providers that align to your immediate priorities and can support
              trust-wide implementation without unnecessary delivery risk.
            </p>
          </div>
        </aside>

        <main className="flex-1 px-5 py-6 sm:px-8 lg:px-10">
          <header className="mb-8 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                Levy Platform MATs
              </p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-900">
                Provider Matches
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
                Providers aligned to your MAT levy strategy, workforce priorities, and
                delivery needs. This is a strategic fit layer, not just a directory.
              </p>
            </div>

            <div className="rounded-2xl border border-[#49a386]/20 bg-[#49a386]/10 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Current strategy focus
              </p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                Central services, digital capability, SEND, and teaching support
              </p>
            </div>
          </header>

          <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <TopMetricCard
              title="Total Providers Matched"
              value={String(totalProvidersMatched)}
              helper="Based on current filters and demo fit logic"
            />
            <TopMetricCard
              title="Best Fit Providers"
              value={String(bestFitProviders)}
              helper="Providers with strongest alignment to likely trust priorities"
            />
            <TopMetricCard
              title="Standards Covered"
              value={String(standardsCovered)}
              helper="Distinct programmes represented across filtered view"
            />
            <TopMetricCard
              title="Implementation Ready"
              value={String(implementationReady)}
              helper="Providers best positioned for near-term mobilisation"
            />
          </section>

          <section className="mb-6 rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-[#49a386]/5 p-6 shadow-sm">
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                Filter provider matches
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                Refine provider fit by strategy, role area, region, and delivery model
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Narrow the view to surface providers best aligned to the trust’s workforce
                priorities and likely implementation routes.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-slate-700">
                  Strategic Theme
                </span>
                <select
                  value={selectedTheme}
                  onChange={(e) => setSelectedTheme(e.target.value as StrategicTheme | "All")}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none ring-[#175f7b] focus:ring-2"
                >
                  {strategicThemeOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1 block text-sm font-medium text-slate-700">Role Area</span>
                <select
                  value={selectedRoleArea}
                  onChange={(e) => setSelectedRoleArea(e.target.value as RoleArea | "All")}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none ring-[#175f7b] focus:ring-2"
                >
                  {roleAreaOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1 block text-sm font-medium text-slate-700">Region</span>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none ring-[#175f7b] focus:ring-2"
                >
                  {regionOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1 block text-sm font-medium text-slate-700">
                  Delivery Mode
                </span>
                <select
                  value={selectedDeliveryMode}
                  onChange={(e) => setSelectedDeliveryMode(e.target.value as DeliveryMode | "All")}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none ring-[#175f7b] focus:ring-2"
                >
                  {deliveryModeOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1 block text-sm font-medium text-slate-700">
                  Ofsted Grade
                </span>
                <select
                  value={selectedOfsted}
                  onChange={(e) => setSelectedOfsted(e.target.value as OfstedGrade | "All")}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none ring-[#175f7b] focus:ring-2"
                >
                  {ofstedOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.4fr_380px]">
            <div className="space-y-5">
              {filteredProviders.map((provider) => {
                const isShortlisted = shortlistedProviderIds.includes(provider.id);

                return (
                  <article
                    key={provider.id}
                    className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                            {provider.name}
                          </h3>
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${getOfstedBadgeClass(
                              provider.ofsted
                            )}`}
                          >
                            Ofsted: {provider.ofsted}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${getReadinessBadgeClass(
                              provider.implementationReadiness
                            )}`}
                          >
                            {provider.implementationReadiness} readiness
                          </span>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-600">
                          <span>
                            <span className="font-medium text-slate-800">Delivery:</span>{" "}
                            {provider.deliveryMode}
                          </span>
                          <span>
                            <span className="font-medium text-slate-800">Region:</span>{" "}
                            {provider.region}
                          </span>
                          <span>
                            <span className="font-medium text-slate-800">Website:</span>{" "}
                            <a
                              href={provider.website}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[#175f7b] hover:underline"
                            >
                              Visit site
                            </a>
                          </span>
                        </div>
                      </div>

                      <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 px-5 py-4 text-center shadow-sm">
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Fit Score
                        </p>
                        <p className={`mt-1 text-4xl font-semibold ${getFitScoreClass(provider.fitScore)}`}>
                          {provider.fitScore}%
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 grid gap-5 lg:grid-cols-2">
                      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                        <p className="text-sm font-semibold text-slate-900">Why matched</p>
                        <p className="mt-3 text-sm leading-6 text-slate-700">
                          {provider.whyMatched}
                        </p>

                        <p className="mt-5 text-sm font-semibold text-slate-900">
                          Recommended use case
                        </p>
                        <p className="mt-3 text-sm leading-6 text-slate-700">
                          {provider.recommendedUseCase}
                        </p>
                      </div>

                      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                        <p className="text-sm font-semibold text-slate-900">Key strengths</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {provider.strengths.map((strength) => (
                            <span
                              key={strength}
                              className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                            >
                              {strength}
                            </span>
                          ))}
                        </div>

                        <p className="mt-5 text-sm font-semibold text-slate-900">
                          Standards covered
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {provider.standards.map((standard) => (
                            <span
                              key={standard}
                              className="rounded-full border border-[#49a386]/20 bg-[#49a386]/10 px-2.5 py-1 text-xs font-medium text-[#175f7b]"
                            >
                              {standard}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
                      <div className="flex flex-wrap gap-2">
                        {provider.strategicThemes.map((theme) => (
                          <span
                            key={theme}
                            className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                          >
                            {theme}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <Link
                          href={`/providers/${provider.id}`}
                          className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                          View Profile
                        </Link>
                        <a
                          href={provider.governmentListingUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                          Gov Listing
                        </a>
                        <button
                          type="button"
                          onClick={() => toggleShortlist(provider.id)}
                          className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                            isShortlisted
                              ? "bg-[#175f7b] text-white hover:bg-[#124c63]"
                              : "bg-[#49a386] text-white hover:bg-[#3f9178]"
                          }`}
                        >
                          {isShortlisted ? "Shortlisted" : "Shortlist"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}

              {!filteredProviders.length && (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                  <p className="text-xl font-semibold text-slate-900">
                    No providers match these filters
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    Try broadening the filters to reveal more potential provider fits.
                  </p>
                </div>
              )}
            </div>

            <aside className="space-y-5">
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#175f7b]">
                  Shortlist Summary
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Providers currently being considered for strategic delivery alignment.
                </p>

                <div className="mt-4 space-y-3">
                  {shortlistedProviders.length ? (
                    shortlistedProviders.map((provider) => (
                      <div
                        key={provider.id}
                        className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-semibold text-slate-900">{provider.name}</p>
                            <p className="mt-1 text-xs text-slate-600">
                              {provider.deliveryMode} • {provider.region}
                            </p>
                          </div>
                          <span
                            className={`text-sm font-semibold ${getFitScoreClass(provider.fitScore)}`}
                          >
                            {provider.fitScore}%
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
                      No shortlisted providers yet.
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#175f7b]">
                  Coverage Gaps
                </p>
                <ul className="mt-4 space-y-3">
                  {coverageGaps.map((gap) => (
                    <li
                      key={gap}
                      className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700"
                    >
                      {gap}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-[#49a386]/20 bg-gradient-to-br from-[#175f7b] to-[#49a386] p-[1px] shadow-lg shadow-[#175f7b]/10">
                <div className="rounded-[22px] bg-white/95 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#175f7b]">
                    Recommended next step
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-700">
                    Shortlist 2–3 providers that cover your immediate and medium-term
                    strategy actions, then compare delivery fit, education relevance,
                    and implementation readiness.
                  </p>

                  <button
                    type="button"
                    className="mt-5 w-full rounded-2xl bg-[#175f7b] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#124c63]"
                  >
                    Move shortlisted providers into strategy
                  </button>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Product note
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  In the live version, these providers should be dynamically ranked from
                  assessment outputs and backed by real provider data rather than demo scoring.
                </p>
              </div>
            </aside>
          </section>
        </main>
      </div>
    </div>
  );
}