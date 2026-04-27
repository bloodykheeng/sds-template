import Image from "next/image";
import Link from "next/link";
import { MdArrowForward, MdVerified, MdTrendingUp } from "react-icons/md";

const stats = [
  { value: "135+", label: "Service Delivery\nAreas" },
  { value: "420", label: "Total Service Delivery\nStandards" },
  { value: "146", label: "Votes\n(Local Govts)" },
];

const regions = [
  { name: "Central", pct: 89 },
  { name: "Eastern", pct: 74 },
  { name: "Northern", pct: 61 },
  { name: "Western", pct: 71 },
];

export default function Hero() {
  const compliance = 78;

  return (
    <section className="relative overflow-hidden bg-(--bg-page)">
      {/* ── Background decoration ─────────────────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-64 -top-64 h-[700px] w-[700px] rounded-full bg-blue-600/[0.06] blur-3xl" />
        <div className="absolute -bottom-48 right-0 h-[500px] w-[500px] rounded-full bg-blue-400/[0.06] blur-3xl" />
        {/* Dot grid */}
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.03] dark:opacity-[0.05]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="dot-grid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dot-grid)" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-14 lg:px-10 lg:pb-5 lg:pt-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_460px]">

          {/* ══ Left column ══════════════════════════════════════ */}
          <div className="space-y-8">

            {/* Government badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-(--border-color) bg-(--bg-card) px-4 py-1.5 text-xs font-semibold text-(--text-muted) shadow-sm">
              <MdVerified className="shrink-0 text-sm text-blue-500" />
              Government of Uganda · Ministry of Public Service
            </div>

            {/* Headline */}
            <div>
              <h1 className="text-[2.6rem] font-extrabold leading-[1.12] tracking-tight text-(--text-primary) sm:text-5xl xl:text-6xl">
                Monitor Service
                <br />
                Delivery Standards
                <br />
                <span className="bg-linear-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                  Compliance Nationwide.
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-(--text-muted) md:text-lg">
                A simplified digital platform for tracking adoption and compliance with
                Service Delivery Standards across all Local Governments in Uganda — in
                real time.
              </p>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-0 divide-x divide-(--border-color) overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-card) shadow-sm">
              {stats.map((s) => (
                <div key={s.value} className="flex-1 min-w-[100px] px-5 py-4">
                  <p className="text-2xl font-extrabold text-(--text-primary) xl:text-3xl">
                    {s.value}
                  </p>
                  <p className="mt-0.5 whitespace-pre-line text-[11px] leading-tight text-(--text-muted)">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700 active:scale-95"
              >
                Access Portal
                <MdArrowForward className="text-base" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-(--border-color) bg-(--bg-card) px-6 py-3 text-sm font-semibold text-(--text-primary) transition hover:bg-(--bg-page)"
              >
                Learn More
              </Link>
            </div>

            {/* App store badges */}
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-(--text-muted)">
                Also available on mobile
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#"
                  aria-label="Download on the App Store"
                  className="transition-opacity hover:opacity-80 active:scale-95"
                >
                  <Image
                    src="/app-stores/apple-store.png"
                    alt="Download on the App Store"
                    width={135}
                    height={40}
                  // className="h-10 w-auto"
                  />
                </a>
                <a
                  href="#"
                  aria-label="Get it on Google Play"
                  className="transition-opacity hover:opacity-80 active:scale-95"
                >
                  <Image
                    src="/app-stores/google-play-store.png"
                    alt="Get it on Google Play"
                    width={135}
                    height={40}
                  // className="h-10 w-auto"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* ══ Right column — dashboard card ════════════════════ */}
          <div className="hidden lg:block">
            <div className="relative rounded-3xl border border-(--border-color) bg-(--bg-card) p-6 shadow-2xl shadow-black/10 dark:shadow-black/40">
              {/* Card header */}
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-(--text-primary)">Compliance Overview</p>
                  <p className="text-[11px] text-(--text-muted)">Q1 2025 · All Regions</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-1 text-[11px] font-semibold text-green-700 dark:bg-green-950/40 dark:text-green-400">
                  <MdTrendingUp className="text-sm" />
                  +4.2%
                </span>
              </div>

              {/* Donut / compliance ring */}
              <div className="mb-6 flex items-center gap-5">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                  {/* Ring using SVG */}
                  <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
                    <circle
                      cx="40" cy="40" r="30"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="10"
                      className="text-(--border-color)"
                    />
                    <circle
                      cx="40" cy="40" r="30"
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={`${compliance * 1.885} ${188.5}`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-extrabold text-(--text-primary)">{compliance}%</span>
                    <span className="text-[9px] text-(--text-muted)">avg. rate</span>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                    <span className="text-(--text-secondary)">Compliant — {compliance}%</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="h-2.5 w-2.5 rounded-full bg-(--border-color)" />
                    <span className="text-(--text-secondary)">Pending — {100 - compliance}%</span>
                  </div>
                  <p className="mt-2 text-[11px] text-(--text-muted)">
                    Based on 1,248 field assessments
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="mb-4 h-px bg-(--border-color)" />

              {/* Regions */}
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-(--text-muted)">
                Performance by Region
              </p>
              <div className="space-y-3">
                {regions.map((r) => (
                  <div key={r.name}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-medium text-(--text-secondary)">{r.name}</span>
                      <span className="font-semibold text-(--text-primary)">{r.pct}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-(--border-color)">
                      <div
                        className="h-full rounded-full bg-blue-600 transition-all"
                        style={{ width: `${r.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom stats row */}
              <div className="mt-5 grid grid-cols-3 divide-x divide-(--border-color) overflow-hidden rounded-xl border border-(--border-color) bg-(--bg-page)">
                {[
                  { n: "135+", l: "Areas" },
                  { n: "420", l: "Standards" },
                  { n: "146", l: "Votes" },
                ].map((s) => (
                  <div key={s.l} className="px-3 py-2.5 text-center">
                    <p className="text-base font-extrabold text-(--text-primary)">{s.n}</p>
                    <p className="text-[10px] text-(--text-muted)">{s.l}</p>
                  </div>
                ))}
              </div>

              {/* Decorative corner badge */}
              <div className="absolute -right-3 -top-3 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 shadow-lg ring-2 ring-(--bg-card)">
                <span className="text-[10px] font-bold text-white">UG</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
