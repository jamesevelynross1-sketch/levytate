import Link from "next/link";
import { notFound } from "next/navigation";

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
  overview: string;
  deliveryApproach: string;
  bestFor: string[];
  considerations: string[];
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
    overview:
      "QA Ltd is a strong strategic choice for trusts that want to improve digital maturity, data capability, and central team effectiveness through scalable apprenticeship delivery.",
    deliveryApproach:
      "National blended delivery model suited to distributed trust teams, with strong alignment to project-based digital and data learning.",
    bestFor: [
      "Trusts investing in digital and data capability",
      "Central services modernisation",
      "Multi-site rollout where consistency matters",
    ],
    considerations: [
      "Best value is created when digital and data pathways are linked to wider transformation goals",
      "Should be positioned as capability-building, not just programme buying",
    ],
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
    overview:
      "LEEP Skills is best suited to trusts that want to build a stronger internal leadership pipeline and improve the depth of people capability across operational and central teams.",
    deliveryApproach:
      "Blended model with emphasis on leadership behaviours, reflective development, and practical application in the workplace.",
    bestFor: [
      "Middle leadership growth",
      "Manager capability in central teams",
      "Trusts prioritising culture and progression",
    ],
    considerations: [
      "Most effective where employer engagement is strong throughout delivery",
      "Should be aligned to a visible leadership progression pathway",
    ],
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
    overview:
      "Apprentify is a good fit for trusts that want modern digital delivery and a more accessible route into digital and data capability across support and emerging operational roles.",
    deliveryApproach:
      "Predominantly online delivery designed for scale, convenience, and learner engagement across geographically spread employers.",
    bestFor: [
      "Early-stage digital pathways",
      "Scalable online deployment",
      "Trusts seeking modern learner experience",
    ],
    considerations: [
      "Best suited to digitally confident environments",
      "May need stronger internal line-manager support where roles are new or evolving",
    ],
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
    overview:
      "Seed Skills is a strong education-sector match for trusts that want teaching support and SEND capability linked directly to school-facing workforce need.",
    deliveryApproach:
      "Blended model with practical application in education settings, making it well suited to academy-based support roles and trust-wide inclusion priorities.",
    bestFor: [
      "Teaching assistant pathways",
      "SEND capability improvement",
      "Trusts wanting education-specific delivery",
    ],
    considerations: [
      "Most effective where the trust has clearly mapped support-role needs",
      "Best positioned as part of a wider inclusion and workforce strategy",
    ],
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
    overview:
      "HBTC is best suited to regionally concentrated trusts that want a practical, relationship-led provider with local visibility and face-to-face capability.",
    deliveryApproach:
      "Face-to-face and blended delivery with more local employer interaction, useful where trust leaders want visible delivery presence.",
    bestFor: [
      "Regional MATs",
      "In-person engagement",
      "Operational simplicity and local relationships",
    ],
    considerations: [
      "Less naturally suited to national rollout than larger providers",
      "Best used where regional concentration is high",
    ],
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
    overview:
      "RHG Consult is a specialist fit for trusts that want to strengthen procurement, commercial awareness, and wider central business capability.",
    deliveryApproach:
      "Blended delivery focused on professional capability and role alignment, with particular value where central business services maturity is a priority.",
    bestFor: [
      "Procurement pathways",
      "Commercial and business service capability",
      "Strategic central team development",
    ],
    considerations: [
      "More specialist than broad-market providers",
      "Best deployed where procurement or commercial capability is a defined strategic priority",
    ],
  },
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

function MetricCard({
  title,
  value,
  helper,
}: {
  title: string;
  value: string;
  helper: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">{value}</p>
      <p className="mt-2 text-sm text-slate-600">{helper}</p>
    </div>
  );
}

export default async function ProviderProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const provider = providers.find((item) => item.id === id);

  if (!provider) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900">
      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-10">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Link
            href="/providers"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            ← Back to providers
          </Link>
          <a
            href={provider.governmentListingUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-[#175f7b] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#124c63]"
          >
            View government listing
          </a>
          <a
            href={provider.website}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Visit website
          </a>
        </div>

        <section className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                Provider profile
              </p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-900">
                {provider.name}
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
                {provider.overview}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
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
                <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                  UKPRN: {provider.ukprn}
                </span>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 px-5 py-4 text-center shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Fit Score
              </p>
              <p className={`mt-1 text-5xl font-semibold ${getFitScoreClass(provider.fitScore)}`}>
                {provider.fitScore}%
              </p>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            title="Delivery Mode"
            value={provider.deliveryMode}
            helper="Delivery model currently profiled"
          />
          <MetricCard
            title="Region"
            value={provider.region}
            helper="Coverage area shown in this demo profile"
          />
          <MetricCard
            title="Employer Experience"
            value={provider.employerExperience}
            helper="Best interpreted alongside trust fit"
          />
          <MetricCard
            title="Government Listing"
            value="Official provider page"
            helper="Linked via UKPRN to the employer-facing government service"
          />
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6">
            <article className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-[#49a386]/5 p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                Why this provider
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                Strategy fit summary
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-700">{provider.whyMatched}</p>

              <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-5">
                <p className="text-sm font-semibold text-slate-900">Recommended use case</p>
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  {provider.recommendedUseCase}
                </p>
              </div>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                Delivery model
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                Delivery approach
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                {provider.deliveryApproach}
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                Capability areas
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                Standards and strengths
              </h2>

              <div className="mt-5">
                <p className="text-sm font-semibold text-slate-900">Key strengths</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {provider.strengths.map((strength) => (
                    <span
                      key={strength}
                      className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {strength}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <p className="text-sm font-semibold text-slate-900">Standards covered</p>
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

              <div className="mt-5">
                <p className="text-sm font-semibold text-slate-900">Strategic themes</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {provider.strategicThemes.map((theme) => (
                    <span
                      key={theme}
                      className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {theme}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <p className="text-sm font-semibold text-slate-900">Role areas</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {provider.roleAreas.map((role) => (
                    <span
                      key={role}
                      className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>

          <aside className="space-y-6">
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                Best for
              </p>
              <ul className="mt-4 space-y-3">
                {provider.bestFor.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                Considerations
              </p>
              <ul className="mt-4 space-y-3">
                {provider.considerations.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-3xl border border-[#49a386]/20 bg-gradient-to-br from-[#175f7b] to-[#49a386] p-[1px] shadow-lg shadow-[#175f7b]/10">
              <div className="rounded-[22px] bg-white/95 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                  External verification
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Use the official government listing to review the provider’s public apprenticeship
                  profile and validate core provider details during the decision-making process.
                </p>
                <a
                  href={provider.governmentListingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-2xl bg-[#175f7b] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#124c63]"
                >
                  Open government listing
                </a>
              </div>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Demo note
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                In the live product, provider data should be sourced from verified records and
                dynamically enriched by strategy-fit logic, rather than relying on demo-only
                assumptions.
              </p>
            </article>
          </aside>
        </section>
      </div>
    </div>
  );
}