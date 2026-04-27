import {
  MdGroup,
  MdAssignment,
  MdCheckCircle,
  MdPending,
  MdTrendingUp,
  MdTrendingDown,
} from "react-icons/md";

// ── Stat card ────────────────────────────────────────────────────────────────

interface StatCardProps {
  title: string;
  value: string | number;
  change: string;
  trend: "up" | "down" | "neutral";
  icon: React.ReactNode;
  iconBg: string;
}

function StatCard({ title, value, change, trend, icon, iconBg }: StatCardProps) {
  return (
    <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-sm)]">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-[var(--text-muted)]">{title}</p>
          <p className="mt-1 text-[1.75rem] font-bold leading-none tracking-tight text-[var(--text-primary)]">
            {value}
          </p>
          <p
            className={`mt-2 flex items-center gap-1 text-xs font-medium ${
              trend === "up"
                ? "text-emerald-600"
                : trend === "down"
                ? "text-red-500"
                : "text-[var(--text-muted)]"
            }`}
          >
            {trend === "up" && <MdTrendingUp className="text-sm" />}
            {trend === "down" && <MdTrendingDown className="text-sm" />}
            {change}
          </p>
        </div>
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${iconBg}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

// ── Chart placeholder ─────────────────────────────────────────────────────────

function ChartCard({ title }: { title: string }) {
  return (
    <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-sm)]">
      <h3 className="mb-4 text-base font-semibold text-[var(--text-primary)]">{title}</h3>
      <div className="flex h-48 items-center justify-center rounded-lg bg-[var(--bg-page)]">
        <span className="text-sm text-[var(--text-muted)]">Chart coming soon</span>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Dashboard</h1>
        <p className="mt-0.5 text-sm text-[var(--text-muted)]">
          Welcome to the GoU Service Delivery Monitoring and Tracking Tool
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Local Governments"
          value="146"
          change="+2 new this quarter"
          trend="up"
          icon={<MdGroup className="text-2xl text-blue-600" />}
          iconBg="bg-blue-50"
        />
        <StatCard
          title="Active Assessments"
          value="84"
          change="12 pending review"
          trend="neutral"
          icon={<MdAssignment className="text-2xl text-violet-600" />}
          iconBg="bg-violet-50"
        />
        <StatCard
          title="Overall Compliance Rate"
          value="72.4%"
          change="+5.2% vs last quarter"
          trend="up"
          icon={<MdCheckCircle className="text-2xl text-emerald-600" />}
          iconBg="bg-emerald-50"
        />
        <StatCard
          title="Pending Reports"
          value="23"
          change="-8 from last month"
          trend="down"
          icon={<MdPending className="text-2xl text-amber-600" />}
          iconBg="bg-amber-50"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Compliance Trend (Monthly)" />
        <ChartCard title="Assessment Progress by Region" />
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartCard title="Standards Adoption Rate" />
        </div>

        {/* Recent activity */}
        <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-sm)]">
          <h3 className="mb-4 text-base font-semibold text-[var(--text-primary)]">
            Recent Activity
          </h3>
          <ul className="space-y-3">
            {[
              "Kampala District submitted Q2 report",
              "Wakiso compliance assessment completed",
              "3 new standards published",
              "Jinja field visit scheduled",
              "Mbale audit findings uploaded",
            ].map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
