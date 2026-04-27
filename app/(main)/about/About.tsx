import { MdVerified, MdGroups, MdBarChart, MdMap } from "react-icons/md";

const pillars = [
  {
    icon: MdVerified,
    title: "Compliance Monitoring",
    body: "Track real-time adoption and adherence to Service Delivery Standards across all 146 districts and thousands of sub-county units.",
  },
  {
    icon: MdGroups,
    title: "Stakeholder Collaboration",
    body: "Connects Ministry officials, district administrators, field officers, and sub-county staff on a single unified platform.",
  },
  {
    icon: MdBarChart,
    title: "Evidence-Based Reporting",
    body: "Generate detailed analytical reports backed by field-collected evidence, supporting data-driven policy decisions.",
  },
  {
    icon: MdMap,
    title: "Geographic Coverage",
    body: "Geospatial dashboards allow monitoring at national, regional, district, sub-county, and urban council levels.",
  },
];

const timeline = [
  { year: "2021", event: "SDS Framework developed by Ministry of Public Service" },
  { year: "2022", event: "Pilot roll-out in 10 districts across Central and Eastern regions" },
  { year: "2023", event: "National expansion — all 146 districts onboarded" },
  { year: "2024", event: "Mobile app launched for offline field assessments" },
  { year: "2025", event: "Portal v2 released with enhanced analytics and reporting" },
];

export default function About() {
  return (
    <article className="mx-auto max-w-5xl px-6 py-16 lg:px-10 lg:py-24">
      {/* Hero */}
      <div className="mb-16 max-w-3xl">
        <span className="mb-4 inline-block rounded-full border border-(--border-color) bg-(--bg-card) px-3 py-1 text-xs font-semibold uppercase tracking-widest text-(--text-muted)">
          About the Portal
        </span>
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-(--text-primary) md:text-4xl xl:text-5xl">
          Driving Service Delivery
          <span className="block text-blue-600">Standards Compliance</span>
        </h1>
        <p className="mt-5 text-base leading-relaxed text-(--text-muted) md:text-lg">
          The GoU Service Delivery Standards Portal is a digital accountability system
          developed by the Ministry of Public Service, Government of Uganda, to monitor
          and promote consistent, high-quality public service delivery across all Local
          Governments.
        </p>
      </div>

      {/* Mandate */}
      <section className="mb-16 rounded-3xl border border-(--border-color) bg-(--bg-card) p-8 md:p-10">
        <h2 className="mb-4 text-xl font-bold text-(--text-primary)">Our Mandate</h2>
        <p className="text-sm leading-relaxed text-(--text-secondary)">
          Under the Public Service Reform Programme, the Ministry of Public Service is
          mandated to develop, disseminate, and monitor the implementation of Service
          Delivery Standards in all government ministries, departments, agencies, and
          local governments. The SDS Portal operationalises this mandate by providing a
          centralised, evidence-based monitoring system that replaces paper-based
          reporting with real-time digital tracking.
        </p>
      </section>

      {/* Four pillars */}
      <section className="mb-16">
        <h2 className="mb-8 text-xl font-bold text-(--text-primary)">Key Pillars</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {pillars.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="flex gap-4 rounded-2xl border border-(--border-color) bg-(--bg-card) p-6"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600">
                <Icon className="text-2xl" />
              </div>
              <div>
                <h3 className="mb-1 text-sm font-semibold text-(--text-primary)">{title}</h3>
                <p className="text-sm leading-relaxed text-(--text-muted)">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="mb-16">
        <h2 className="mb-8 text-xl font-bold text-(--text-primary)">Journey So Far</h2>
        <div className="relative pl-6 before:absolute before:left-1.5 before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-(--border-color)">
          {timeline.map(({ year, event }) => (
            <div key={year} className="relative mb-7 last:mb-0">
              <span className="absolute -left-[21px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 ring-2 ring-(--bg-page)" />
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600">{year}</p>
              <p className="mt-0.5 text-sm text-(--text-secondary)">{event}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact block */}
      <section className="rounded-3xl bg-blue-600/5 border border-blue-600/15 px-8 py-10 text-center">
        <h2 className="mb-2 text-lg font-bold text-(--text-primary)">Get in Touch</h2>
        <p className="text-sm text-(--text-muted)">
          Ministry of Public Service, Workers House, Plot 1 Pilkington Road, Kampala, Uganda
        </p>
        <p className="mt-1 text-sm text-(--text-muted)">
          Email:{" "}
          <a href="mailto:sds@publicservice.go.ug" className="font-medium text-blue-600 hover:underline">
            sds@publicservice.go.ug
          </a>
          {" "}· Tel: +256 414 250 888
        </p>
      </section>
    </article>
  );
}
