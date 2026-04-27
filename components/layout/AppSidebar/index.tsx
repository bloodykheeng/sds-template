"use client";

import { usePathname } from "next/navigation";
import { MdClose } from "react-icons/md";
import SidebarItem from "./SidebarItem";
import { useSidebar } from "@/contexts/SidebarContext";
import type { NavGroup } from "@/types/navigation";

interface AppSidebarProps {
  groups: NavGroup[];
}

export default function AppSidebar({ groups }: AppSidebarProps) {
  const pathname = usePathname();
  const { isMobileOpen, isExpanded, visualWidth, sidebarState, closeMobile, setHovering } =
    useSidebar();

  return (
    <aside
      style={{ "--sidebar-w": `${visualWidth}px` } as React.CSSProperties}
      className={[
        "fixed left-0 top-0 z-30 flex h-full flex-col",
        "w-[260px] lg:w-[var(--sidebar-w)]",
        "overflow-hidden border-r border-(--border-color) bg-(--bg-sidebar)",
        "transition-[width,transform] duration-300 ease-in-out",
        isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
      ].join(" ")}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {/* ── Brand ──────────────────────────────────────────── */}
      <div
        className={`flex h-16 shrink-0 items-center border-b border-(--border-color) ${
          isExpanded ? "gap-3 px-4" : "justify-center px-3"
        }`}
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-[15px] font-bold text-white shadow-sm">
          G
        </div>

        {isExpanded && (
          <>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold leading-tight text-(--text-primary)">
                GoU SDS Portal
              </p>
              <p className="truncate text-[10px] leading-tight text-(--text-muted)">
                Service Delivery Monitoring
              </p>
            </div>
            <button
              onClick={closeMobile}
              aria-label="Close sidebar"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded text-(--text-muted) transition-colors hover:text-(--text-primary) lg:hidden"
            >
              <MdClose className="text-xl" />
            </button>
          </>
        )}
      </div>

      {/* ── State badge (desktop, collapsed only) ──────────── */}
      {!isExpanded && (
        <div className="hidden justify-center pt-2 lg:flex">
          <span className="rounded text-[9px] font-bold uppercase tracking-widest text-(--text-muted)">
            {sidebarState === "hover" ? "HVR" : "DCK"}
          </span>
        </div>
      )}

      {/* ── Navigation ─────────────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto px-2 py-4">
        {groups.map((group, idx) => (
          <div key={group.id} className={idx > 0 ? "mt-5" : ""}>
            {group.label && isExpanded && (
              <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-widest text-(--text-muted)">
                {group.label}
              </p>
            )}
            {!isExpanded && idx > 0 && (
              <hr className="my-2 border-(--border-color)" />
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => (
                <li key={item.id}>
                  <SidebarItem item={item} depth={0} pathname={pathname} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* ── User footer ────────────────────────────────────── */}
      <div
        className={`shrink-0 border-t border-(--border-color) p-3 ${
          isExpanded ? "" : "flex justify-center"
        }`}
      >
        {isExpanded ? (
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
              A
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-(--text-primary)">Admin User</p>
              <p className="truncate text-xs text-(--text-muted)">admin@sds.go.ug</p>
            </div>
          </div>
        ) : (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
            A
          </div>
        )}
      </div>
    </aside>
  );
}
