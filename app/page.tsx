import AssessmentFlow from "./components/AssessmentFlow";

type NavItem = {
  label: string;
  isActive?: boolean;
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
    { label: "Dashboard", isActive: true },
    { label: "MATs" },
    { label: "Apprenticeships" },
    { label: "Funding" },
    { label: "Providers" },
    { label: "Reports" },
    { label: "Settings" },
  ],
  summaryMetrics: [
    {
      id: "total-mats",
      title: "Total MATs",
      value: "124",
      change: "+6.9% from last month",
      accentClassName: "bg-blue-50 text-blue-700",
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
      accentClassName: "bg-blue-100 text-blue-800",
    },
    {
      id: "funding-available",
      title: "Estimated Funding Available",
      value: "£2.41M",
      change: "£248k newly unlocked",
      accentClassName: "bg-slate-200 text-slate-800",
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
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex max-w-[1600px]">
        <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-slate-200 bg-white/95 px-6 py-8 backdrop-blur lg:block">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Levy Platform
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
              MATs
            </h1>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                  item.isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.label}
                {item.isActive && (
                  <span className="h-2 w-2 rounded-full bg-white/90" aria-hidden />
                )}
              </button>
            ))}
          </nav>

          <div className="mt-8 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
              Performance
            </p>
            <p className="mt-2 text-sm text-slate-700">
              91% of levy funds forecasted to be allocated this quarter.
            </p>
          </div>
        </aside>

        <main className="flex-1 px-5 py-6 sm:px-8 lg:px-10">
          <header className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm backdrop-blur md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Levy Platform MATs
              </p>
              <h2 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
                Dashboard
              </h2>
            </div>
            <div className="w-full max-w-md">
              <label htmlFor="dashboard-search" className="sr-only">
                Search
              </label>
              <input
                id="dashboard-search"
                type="search"
                placeholder="Search MATs, providers, or levy trends..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 outline-none ring-blue-500 transition focus:bg-white focus:ring-2"
              />
            </div>
          </header>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {summaryMetrics.map((metric) => (
              <article
                key={metric.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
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
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">Levy Overview</h3>
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    Last 6 months
                  </span>
                  <AssessmentFlow matName={latestMatSnapshot.matName} />
                </div>
              </div>
              <div className="rounded-xl border border-dashed border-blue-200 bg-gradient-to-b from-blue-50/50 to-white p-5">
                <div className="mb-4 grid grid-cols-6 gap-2">
                  {assessmentAreas.map((area) => (
                    <div key={area.id} className="space-y-2">
                      <div
                        className="mx-auto w-7 rounded-md bg-gradient-to-t from-blue-200 to-blue-500"
                        style={{ height: `${area.utilisationScore}px` }}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  {assessmentAreas.map((area) => (
                    <span key={`${area.id}-month`}>{area.month}</span>
                  ))}
                </div>
              </div>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Priority Actions</h3>
              <ul className="mt-4 space-y-3">
                {priorityRecommendations.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700"
                  >
                    {item.text}
                  </li>
                ))}
              </ul>
            </article>
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-3">
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">Recent Activity</h3>
                <span className="text-xs font-medium text-slate-500">Live updates</span>
              </div>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 px-4 py-3"
                  >
                    <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-blue-500" aria-hidden />
                    <p className="text-sm text-slate-700">{activity.event}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Latest MAT Snapshot</h3>
              <p className="mt-1 text-sm text-slate-500">{latestMatSnapshot.region}</p>
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-800">
                  {latestMatSnapshot.matName}
                </p>
                <dl className="mt-3 space-y-2 text-sm">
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

          <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
                Integration Notes
              </h3>
            </div>
            <p className="text-sm text-slate-600">
              TODO: Keep `getDashboardData()` as the single fetch entry point and swap its mock
              return with Supabase/API-backed data.
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
