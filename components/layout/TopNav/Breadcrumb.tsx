"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MdHome, MdChevronRight } from "react-icons/md";

const routeLabels: Record<string, string> = {
  dashboard: "Dashboard",
  standards: "SDS Library",
  list: "Standards List",
  "assessment-tools": "Assessment Tools",
  compliance: "Compliance",
  monitoring: "Monitoring",
  tracking: "Progress Tracking",
  "field-visits": "Field Visits",
  assessments: "Assessments",
  "local-governments": "Local Governments",
  districts: "Districts",
  subcounties: "Sub-counties",
  "urban-councils": "Urban Councils",
  reports: "Reports",
  summary: "Summary Reports",
  analysis: "Detailed Analysis",
  export: "Export Data",
  admin: "Administration",
  users: "Users & Roles",
  settings: "Settings",
  audit: "Audit Logs",
};

function getLabel(segment: string): string {
  return (
    routeLabels[segment] ??
    segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " ")
  );
}

export default function Breadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm">
      <Link
        href="/"
        className="flex items-center text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
        aria-label="Home"
      >
        <MdHome className="text-[17px]" />
      </Link>

      {segments.map((seg, idx) => {
        const href = "/" + segments.slice(0, idx + 1).join("/");
        const isLast = idx === segments.length - 1;

        return (
          <span key={`${seg}-${idx}`} className="flex items-center gap-1">
            <MdChevronRight className="shrink-0 text-base text-[var(--text-muted)]" />
            {isLast ? (
              <span className="font-semibold text-[var(--text-primary)]">
                {getLabel(seg)}
              </span>
            ) : (
              <Link
                href={href}
                className="text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
              >
                {getLabel(seg)}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
