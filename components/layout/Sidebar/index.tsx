"use client";

import { usePathname } from "next/navigation";
import { MdClose } from "react-icons/md";
import SidebarItem from "./SidebarItem";
import type { NavGroup } from "@/types/navigation";

interface SidebarProps {
  groups: NavGroup[];
  isOpen: boolean;
  isCollapsed: boolean;
  width: number;
  onClose: () => void;
}

export default function Sidebar({
  groups,
  isOpen,
  isCollapsed,
  width,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={[
        "fixed top-0 left-0 z-30 flex h-full shrink-0 flex-col",
        "lg:relative lg:z-auto",
        "bg-[var(--bg-sidebar)] border-r border-[var(--border-color)]",
        "overflow-hidden transition-all duration-300 ease-in-out",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
      ].join(" ")}
      style={{ width: `${width}px` }}
    >
      {/* Logo / Brand */}
      <div
        className={`flex h-16 shrink-0 items-center border-b border-[var(--border-color)] ${
          isCollapsed ? "justify-center px-3" : "gap-2.5 px-4"
        }`}
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-base font-bold text-white shadow-sm">
          G
        </div>
        {!isCollapsed && (
          <>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold leading-tight text-[var(--text-primary)]">
                GoU SDS Portal
              </p>
              <p className="truncate text-[10px] leading-tight text-[var(--text-muted)]">
                Service Delivery Monitoring
              </p>
            </div>
            <button
              className="ml-1 flex h-7 w-7 shrink-0 items-center justify-center rounded text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] lg:hidden"
              onClick={onClose}
              aria-label="Close sidebar"
            >
              <MdClose className="text-xl" />
            </button>
          </>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-4">
        {groups.map((group, idx) => (
          <div key={group.id} className={idx > 0 ? "mt-5" : ""}>
            {group.label && !isCollapsed && (
              <div className="mb-1.5 px-3">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                  {group.label}
                </span>
              </div>
            )}
            {isCollapsed && idx > 0 && (
              <div className="my-2 border-t border-[var(--border-color)]" />
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <SidebarItem
                  key={item.id}
                  item={item}
                  depth={0}
                  isCollapsed={isCollapsed}
                  pathname={pathname}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* User footer */}
      <div
        className={`shrink-0 border-t border-[var(--border-color)] ${
          isCollapsed ? "flex justify-center p-3" : "p-3"
        }`}
      >
        {isCollapsed ? (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
            A
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
              A
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                Admin User
              </p>
              <p className="truncate text-xs text-[var(--text-muted)]">
                admin@sds.go.ug
              </p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
