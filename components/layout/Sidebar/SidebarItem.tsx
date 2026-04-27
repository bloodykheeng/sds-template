"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { MdExpandMore, MdExpandLess } from "react-icons/md";
import { getIcon } from "@/lib/iconRegistry";
import type { NavItem } from "@/types/navigation";

function isItemOrChildActive(item: NavItem, pathname: string): boolean {
  if (item.href) {
    return pathname === item.href || pathname.startsWith(item.href + "/");
  }
  return item.children?.some((c) => isItemOrChildActive(c, pathname)) ?? false;
}

interface SidebarItemProps {
  item: NavItem;
  depth: number;
  isCollapsed: boolean;
  pathname: string;
}

export default function SidebarItem({
  item,
  depth,
  isCollapsed,
  pathname,
}: SidebarItemProps) {
  const active = isItemOrChildActive(item, pathname);
  const hasChildren = !!item.children?.length;
  const [expanded, setExpanded] = useState(active && hasChildren);

  useEffect(() => {
    if (active && hasChildren) setExpanded(true);
  }, [pathname, active, hasChildren]);

  const Icon = item.iconName ? getIcon(item.iconName) : undefined;

  const badgeEl = !isCollapsed && item.badge !== undefined && (
    <span
      className={`ml-auto shrink-0 text-[10px] px-1.5 py-0.5 rounded-full font-semibold leading-none ${
        item.badgeVariant === "danger"
          ? "bg-red-100 text-red-600"
          : item.badgeVariant === "warning"
          ? "bg-amber-100 text-amber-700"
          : item.badgeVariant === "success"
          ? "bg-green-100 text-green-700"
          : "bg-blue-100 text-blue-700"
      }`}
    >
      {item.badge}
    </span>
  );

  const itemClass = `
    group relative flex items-center gap-3 w-full rounded-lg py-2 transition-colors duration-150 text-left
    ${isCollapsed && depth === 0 ? "justify-center px-2" : "px-3"}
    ${
      active
        ? "bg-[var(--sidebar-active-bg)] text-[var(--sidebar-active-text)]"
        : "text-[var(--text-secondary)] hover:bg-[var(--sidebar-hover-bg)] hover:text-[var(--text-primary)]"
    }
  `.trim();

  const activeBar = active && depth === 0 && (
    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[var(--sidebar-active-text)] rounded-r-full" />
  );

  const tooltipEl = isCollapsed && depth === 0 && (
    <span className="pointer-events-none absolute left-full ml-2 z-50 whitespace-nowrap rounded-md bg-gray-900 px-2 py-1 text-xs text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
      {item.label}
    </span>
  );

  const innerContent = (
    <>
      {activeBar}
      {depth === 0 && Icon ? (
        <Icon
          className={`shrink-0 text-lg ${
            active ? "text-[var(--sidebar-active-text)]" : "text-[var(--text-muted)]"
          }`}
        />
      ) : depth === 0 ? (
        <span className="shrink-0 w-[18px] h-[18px] rounded bg-[var(--border-color)]" />
      ) : (
        <span
          className={`shrink-0 ml-4 w-1.5 h-1.5 rounded-full ${
            active ? "bg-[var(--sidebar-active-text)]" : "bg-[var(--text-muted)]"
          }`}
        />
      )}

      {(!isCollapsed || depth > 0) && (
        <span className="flex-1 truncate text-sm font-medium">{item.label}</span>
      )}

      {!isCollapsed && badgeEl}

      {!isCollapsed && hasChildren && (
        <span className="ml-auto shrink-0 text-base text-[var(--text-muted)]">
          {expanded ? <MdExpandLess /> : <MdExpandMore />}
        </span>
      )}

      {tooltipEl}
    </>
  );

  if (hasChildren) {
    return (
      <div>
        <button className={itemClass} onClick={() => setExpanded((v) => !v)}>
          {innerContent}
        </button>
        {!isCollapsed && expanded && (
          <div className="mt-0.5 ml-3 border-l border-[var(--border-color)] pl-1">
            {item.children!.map((child) => (
              <SidebarItem
                key={child.id}
                item={child}
                depth={depth + 1}
                isCollapsed={isCollapsed}
                pathname={pathname}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link href={item.href!} className={itemClass}>
      {innerContent}
    </Link>
  );
}
