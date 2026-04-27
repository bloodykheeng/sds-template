export type { NavItem, NavGroup } from "@/types/navigation";

import type { NavGroup } from "@/types/navigation";

export const sdsMenuGroups: NavGroup[] = [
  {
    id: "main",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        href: "/",
        iconName: "dashboard",
      },
    ],
  },
  {
    id: "standards",
    label: "Standards",
    items: [
      {
        id: "sds-library",
        label: "SDS Library",
        iconName: "gavel",
        children: [
          { id: "standards-list", label: "Standards List", href: "/standards/list" },
          { id: "assessment-tools", label: "Assessment Tools", href: "/standards/assessment-tools" },
        ],
      },
      {
        id: "compliance",
        label: "Compliance",
        href: "/compliance",
        iconName: "verified",
      },
    ],
  },
  {
    id: "monitoring",
    label: "Monitoring",
    items: [
      {
        id: "tracking",
        label: "Progress Tracking",
        href: "/monitoring/tracking",
        iconName: "monitor",
      },
      {
        id: "field-visits",
        label: "Field Visits",
        href: "/monitoring/field-visits",
        iconName: "map",
      },
      {
        id: "assessments",
        label: "Assessments",
        href: "/monitoring/assessments",
        iconName: "assessment",
        badge: 12,
        badgeVariant: "warning",
      },
    ],
  },
  {
    id: "local-govts",
    label: "Local Governments",
    items: [
      {
        id: "districts",
        label: "Districts",
        href: "/local-governments/districts",
        iconName: "city",
      },
      {
        id: "subcounties",
        label: "Sub-counties",
        href: "/local-governments/subcounties",
        iconName: "place",
      },
      {
        id: "urban-councils",
        label: "Urban Councils",
        href: "/local-governments/urban-councils",
        iconName: "groups",
      },
    ],
  },
  {
    id: "reports",
    label: "Reports & Analytics",
    items: [
      {
        id: "reports",
        label: "Reports",
        iconName: "chart",
        children: [
          { id: "summary-reports", label: "Summary Reports", href: "/reports/summary" },
          { id: "detailed-analysis", label: "Detailed Analysis", href: "/reports/analysis" },
          { id: "export-data", label: "Export Data", href: "/reports/export" },
        ],
      },
    ],
  },
  {
    id: "administration",
    label: "Administration",
    items: [
      {
        id: "users",
        label: "Users & Roles",
        href: "/admin/users",
        iconName: "people",
      },
      {
        id: "admin-settings",
        label: "Settings",
        href: "/admin/settings",
        iconName: "settings",
      },
      {
        id: "audit",
        label: "Audit Logs",
        href: "/admin/audit",
        iconName: "history",
      },
    ],
  },
];
