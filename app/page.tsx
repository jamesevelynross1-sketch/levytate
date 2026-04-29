import Link from "next/link";
import AssessmentFlow from "./components/AssessmentFlow";

type NavItem = {
  label: string;
  isActive?: boolean;
  href?: string;
};

type SummaryMetric = {
  id: string;
  title: string;
  value: string;
  change: string;
  accentClassName: string;
};

type AssessmentArea = {
  id: string;
  month: string;
  utilisationScore: number;
};

type PriorityRecommendation = {
  id: string;
  text: string;
};

type ActivityItem = {
  id: string;
  event: string;
};

type LatestMatSnapshot = {
  matName: string;
  region: string;
  activeLearners: number;
  utilisationRate: string;
  estimatedFundingAvailable: string;
  nextReviewDate: string;
};

type DashboardData = {
  navItems: NavItem[];
  summaryMetrics: SummaryMetric[];
  assessmentAreas: AssessmentArea[];
  priorityRecommendations: PriorityRecommendation[];
  recentActivity: ActivityItem[];
  latestMatSnapshot: LatestMatSnapshot;
};

// TODO: Replace local mock payload with Supabase/API response mapping.
const dashboardDataMock: DashboardData = {
  navItems: [
    { label: "Dashboard", isActive: true, href: "/" },
    { label: "MATs" },
    { label: "Apprenticeships" },
    { label: "Funding" },
    { label: "Providers", href: "/providers" },
    { label: "Reports" },
    { label: "Settings" },
  ],
  summaryMetrics: [
    {
      id: "total-mats",
      title: "Total MATs",
      value: "124",
      change: "+6.9% from last month",
      accentClassName: "bg-[#49a386]/10 text-[#175f7b]",
    },
    {
      id: "active-apprenticeships",
      title: "Active Apprenticeships",
      value: "3,482",
      change: "+12.4% from last month",
      accentClassName: "bg-slate-100 text-slate-700",
    },
    {
      id: "levy-utilisation",
      title: "Levy Utilisation",
      value: "81.7%",
      change: "+3.2% efficiency gain",
      accentClassName: "bg-[#175f7b]/10 text-[#175f7b]",
    },
    {
      id: "funding-available",
      title: "Estimated Funding Available",
      value: "£2.41M",
      change: "£248k newly unlocked",
      accentClassName: "bg-[#49a386]/15 text-[#175f7b]",
    },
  ],
  assessmentAreas: [
    { id: "nov", month: "Nov", utilisationScore: 54 },
    { id: "dec", month: "Dec", utilisationScore: 68 },
    { id: "jan", month: "Jan", utilisationScore: 63 },
    { id: "feb", month: "Feb", utilisationScore: 79 },
    { id: "mar", month: "Mar", utilisationScore: 74 },
    { id: "apr", month: "Apr", utilisationScore: 88 },
  ],
  priorityRecommendations: [
    {
      id: "provider-agreements",
      text: "Approve 14 pending provider agreements",
    },
    {
      id: "cohort-reviews",
      text: "Review expiring apprenticeship cohorts",
    },
    {
      id: "q2-allocation",
      text: "Confirm Q2 funding allocation strategy",
    },
    {
      id: "levy-claims",
      text: "Resolve 6 unmatched levy claims",
    },
  ],
  recentActivity: [
    {
      id: "drawdown-request",
      event: "North East MAT submitted a new levy drawdown request.",
    },
    {
      id: "contract-renewed",
      event: "Provider contract for Horizon Learning was renewed.",
    },
    {
      id: "funding-alert",
      event: "Funding alert: £120k available for digital apprenticeships.",
    },
    {
      id: "report-generated",
      event: "Performance report generated for West Midlands MAT network.",
    },
  ],
  latestMatSnapshot: {
    matName: "North East MAT Alliance",
    region: "North East",
    activeLearners: 428,
    utilisationRate: "84.2%",
    estimatedFundingAvailable: "£182,000",
    nextReviewDate: "12 May 2026",
  },
};

async function getDashboardData(): Promise<DashboardData> {
  // TODO: Fetch dashboard data from Supabase or internal API endpoint.
  // Keep return type stable so UI code remains unchanged after integration.
  return dashboardDataMock;
}

function NavButton({ item }: { item: NavItem }) {
  const classes = `group flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition ${
    item.isActive
      ? "bg-[#175f7b] text-white shadow-lg shadow-[#175f7b]/20"
      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
  }`;

  const content = (
    <>
      <span>{item.label}</span>
      {item.isActive ? (
        <span className="h-2.5 w-2.5 rounded-full bg-white/90" aria-hidden />
      ) : (
        <span className="opacity-0 transition group-hover:opacity-100 text-slate-400">→</span>
      )}
    </>
  );

  if (item.href) {
    return (
      <Link href={item.href} className={classes}>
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

function ExecutiveMetric({
  label,
  value,
  helper,
  tone = "default",
}: {
  label: string;
  value: string;
  helper: string;
  tone?: "default" | "positive" | "warning";
}) {
  const toneClass =
    tone === "positive"
      ? "text-[#49a386]"
      : tone === "warning"
      ? "text-amber-600"
      : "text-slate-900";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
        {label}
      </p>
      <p className={`mt-2 text-3xl font-semibold tracking-tight ${toneClass}`}>{value}</p>
      <p className="mt-1 text-sm text-slate-600">{helper}</p>
    </div>
  );
}

function ProviderMiniCard({
  name,
  fit,
  useCase,
}: {
  name: string;
  fit: string;
  useCase: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">{name}</p>
          <p className="mt-1 text-sm text-slate-600">{useCase}</p>
        </div>
        <span className="rounded-full border border-[#49a386]/30 bg-[#49a386]/10 px-2.5 py-1 text-xs font-semibold text-[#175f7b]">
          {fit}
        </span>
      </div>
    </div>
  );
}

export default async function Home() {
  const {
    navItems,
    summaryMetrics,
    assessmentAreas,
    priorityRecommendations,
    recentActivity,
    latestMatSnapshot,
  } = await getDashboardData();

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
            {navItems.map((item) => (
              <NavButton key={item.label} item={item} />
            ))}
          </nav>

          <div className="mt-8 rounded-3xl border border-[#49a386]/20 bg-gradient-to-br from-[#175f7b] to-[#49a386] p-[1px] shadow-lg shadow-[#175f7b]/10">
            <div className="rounded-[22px] bg-white/95 p-5 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#175f7b]">
                Performance
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                91% of levy funds forecasted to be allocated this quarter, with strongest
                growth in central services and digital pathways.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Recommended next move
            </p>
            <p className="mt-3 text-sm font-semibold text-slate-900">
              Open Providers
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Review matched providers aligned to central services, digital capability,
              and teaching support priorities.
            </p>
            <Link
              href="/providers"
              className="mt-4 inline-flex rounded-xl bg-[#175f7b] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#124c63]"
            >
              View provider matches
            </Link>
          </div>
        </aside>

        <main className="flex-1 px-5 py-6 sm:px-8 lg:px-10">
          <header className="mb-8 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                Levy Platform MATs
              </p>
              <h2 className="mt-2 text-4xl font-semibold tracking-tight text-slate-900">
                Executive Dashboard
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                A live decision view for levy utilisation, workforce priorities, provider fit,
                and implementation planning across MATs.
              </p>
            </div>
            <div className="w-full max-w-md">
              <label htmlFor="dashboard-search" className="sr-only">
                Search
              </label>
              <input
                id="dashboard-search"
                type="search"
                placeholder="Search MATs, providers, or levy trends..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none ring-[#175f7b] transition focus:bg-white focus:ring-2"
              />
            </div>
          </header>

          <section className="mb-6 rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-[#49a386]/5 p-6 shadow-sm">
            <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                  Levy Position Overview
                </p>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
                  Strategic visibility for {latestMatSnapshot.matName}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                  Current indicators suggest strong momentum, but there is still opportunity to
                  increase levy conversion, reduce funding leakage, and strengthen provider-fit
                  decision making in real time.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <ExecutiveMetric
                    label="Levy Utilisation"
                    value={latestMatSnapshot.utilisationRate}
                    helper="Currently trending positively"
                    tone="positive"
                  />
                  <ExecutiveMetric
                    label="Funding at Risk"
                    value="£240k"
                    helper="Requires action in next cycle"
                    tone="warning"
                  />
                  <ExecutiveMetric
                    label="Pipeline Strength"
                    value="Moderate"
                    helper="Improving, with room to scale"
                  />
                </div>
              </div>

              <div className="rounded-3xl border border-[#175f7b]/10 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#175f7b]">
                  Top Priority Action
                </p>
                <h4 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
                  Increase apprenticeship uptake in central roles
                </h4>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Unlock unused levy value by accelerating uptake across central services,
                  operational teams, and support functions where the trust already has demand.
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Potential impact
                    </p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">+8% utilisation</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Funding protected
                    </p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">£140k</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="rounded-xl bg-[#175f7b] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#124c63]"
                  >
                    View strategy plan
                  </button>
                  <Link
                    href="/providers"
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    Open providers
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {summaryMetrics.map((metric) => (
              <article
                key={metric.id}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="text-sm font-medium text-slate-500">{metric.title}</p>
                <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
                  {metric.value}
                </p>
                <span
                  className={`mt-4 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${metric.accentClassName}`}
                >
                  {metric.change}
                </span>
              </article>
            ))}
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-3">
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">Levy Trends</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Six-month view of utilisation movement across the current trust portfolio.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                    Last 6 months
                  </span>
                  <AssessmentFlow matName={latestMatSnapshot.matName} />
                </div>
              </div>

              <div className="rounded-3xl border border-dashed border-[#49a386]/30 bg-gradient-to-b from-[#175f7b]/5 via-white to-[#49a386]/5 p-6">
                <div className="mb-4 grid grid-cols-6 items-end gap-4">
                  {assessmentAreas.map((area) => (
                    <div key={area.id} className="flex flex-col items-center gap-3">
                      <div className="flex h-32 items-end">
                        <div
                          className="w-10 rounded-t-2xl bg-gradient-to-t from-[#175f7b] to-[#49a386] shadow-md shadow-[#175f7b]/10"
                          style={{ height: `${area.utilisationScore}px` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-500">{area.month}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">Priority Actions</h3>
              <p className="mt-1 text-sm text-slate-600">
                Immediate operational actions requiring attention.
              </p>
              <ul className="mt-4 space-y-3">
                {priorityRecommendations.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700"
                  >
                    {item.text}
                  </li>
                ))}
              </ul>
            </article>
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">Recommended Provider Matches</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Providers aligned to current strategy priorities and delivery needs.
                  </p>
                </div>
                <Link
                  href="/providers"
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  View all providers
                </Link>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <ProviderMiniCard
                  name="Education Growth Partners"
                  fit="94% fit"
                  useCase="Teaching support, SEND capability, trust-wide rollout"
                />
                <ProviderMiniCard
                  name="Digital Horizons Training"
                  fit="89% fit"
                  useCase="Digital skills, MIS roles, data capability"
                />
              </div>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">Latest MAT Snapshot</h3>
              <p className="mt-1 text-sm text-slate-500">{latestMatSnapshot.region}</p>
              <div className="mt-4 rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-5">
                <p className="text-base font-semibold text-slate-800">
                  {latestMatSnapshot.matName}
                </p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-500">Active Learners</dt>
                    <dd className="font-medium text-slate-800">
                      {latestMatSnapshot.activeLearners.toLocaleString()}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-500">Levy Utilisation</dt>
                    <dd className="font-medium text-slate-800">
                      {latestMatSnapshot.utilisationRate}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-500">Funding Available</dt>
                    <dd className="font-medium text-slate-800">
                      {latestMatSnapshot.estimatedFundingAvailable}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-500">Next Review</dt>
                    <dd className="font-medium text-slate-800">
                      {latestMatSnapshot.nextReviewDate}
                    </dd>
                  </div>
                </dl>
              </div>
              {/* TODO: Replace snapshot values with latest MAT record from backend query. */}
            </article>
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-3">
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">Recent Activity</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Live operational updates across current MAT activity.
                  </p>
                </div>
                <span className="rounded-full border border-[#49a386]/20 bg-[#49a386]/10 px-3 py-1 text-xs font-semibold text-[#175f7b]">
                  Live updates
                </span>
              </div>

              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200 px-4 py-4"
                  >
                    <span
                      className="mt-1.5 h-2.5 w-2.5 rounded-full bg-[#49a386]"
                      aria-hidden
                    />
                    <p className="text-sm leading-6 text-slate-700">{activity.event}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">Platform Notes</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                The platform is now structured to support diagnosis, strategy design,
                and provider-fit decision making from one executive view.
              </p>

              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Integration note
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Keep <code>getDashboardData()</code> as the single fetch entry point and swap
                  mock returns with Supabase/API-backed data as the platform matures.
                </p>
              </div>
            </article>
          </section>
        </main>
      </div>
    </div>
  );
}