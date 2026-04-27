"use client";

import { MdMenu, MdMenuOpen, MdSearch } from "react-icons/md";
import Breadcrumb from "./Breadcrumb";
import ThemeToggle from "./ThemeToggle";
import NotificationBell from "./NotificationBell";
import UserMenu from "./UserMenu";

interface TopNavProps {
  onMenuToggle: () => void;
  onSidebarCollapse: () => void;
  isCollapsed: boolean;
  notificationCount?: number;
}

export default function TopNav({
  onMenuToggle,
  onSidebarCollapse,
  isCollapsed,
  notificationCount = 3,
}: TopNavProps) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-[var(--border-color)] bg-[var(--bg-nav)] px-4">
      {/* Mobile hamburger */}
      <button
        className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-[var(--sidebar-hover-bg)] hover:text-[var(--text-primary)] lg:hidden"
        onClick={onMenuToggle}
        aria-label="Open menu"
      >
        <MdMenu className="text-xl" />
      </button>

      {/* Desktop collapse toggle */}
      <button
        className="hidden h-9 w-9 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-[var(--sidebar-hover-bg)] hover:text-[var(--text-primary)] lg:flex"
        onClick={onSidebarCollapse}
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {isCollapsed ? (
          <MdMenuOpen className="text-xl" />
        ) : (
          <MdMenu className="text-xl" />
        )}
      </button>

      {/* Breadcrumb */}
      <div className="hidden min-w-0 flex-1 sm:block">
        <Breadcrumb />
      </div>

      {/* Right-side actions */}
      <div className="ml-auto flex items-center gap-1">
        <button
          className="hidden h-9 w-9 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-[var(--sidebar-hover-bg)] hover:text-[var(--text-primary)] md:flex"
          aria-label="Search"
        >
          <MdSearch className="text-xl" />
        </button>

        <ThemeToggle />
        <NotificationBell count={notificationCount} />

        <div className="mx-1 h-6 w-px bg-[var(--border-color)]" />

        <UserMenu />
      </div>
    </header>
  );
}
