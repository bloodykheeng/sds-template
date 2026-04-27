"use client";

import { MdMenu, MdMenuOpen, MdSearch } from "react-icons/md";
import Breadcrumb from "./Breadcrumb";
import ThemeToggle from "./ThemeToggle";
import NotificationBell from "./NotificationBell";
import UserMenu from "./UserMenu";
import type { UserMenuProps } from "./UserMenu";
import { useSidebar } from "@/contexts/SidebarContext";

interface AppHeaderProps {
  notificationCount?: number;
  user?: UserMenuProps;
}

export default function AppHeader({ notificationCount = 3, user }: AppHeaderProps) {
  const { sidebarState, cycleSidebarState, isExpanded, toggleMobile } = useSidebar();

  const stateLabel =
    sidebarState === "expanded" ? "Dock sidebar"
    : sidebarState === "docked"   ? "Hover mode"
    : "Expand sidebar";

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b border-(--border-color) bg-(--bg-nav) px-4">
      {/* Mobile — toggle drawer */}
      <button
        onClick={toggleMobile}
        aria-label="Open menu"
        className="flex h-9 w-9 items-center justify-center rounded-lg text-(--text-secondary) transition-colors hover:bg-(--sidebar-hover-bg) lg:hidden"
      >
        <MdMenu className="text-xl" />
      </button>

      {/* Desktop — cycle expanded → docked → hover */}
      <button
        onClick={cycleSidebarState}
        aria-label={stateLabel}
        title={stateLabel}
        className="hidden h-9 w-9 items-center justify-center rounded-lg text-(--text-secondary) transition-colors hover:bg-(--sidebar-hover-bg) lg:flex"
      >
        {isExpanded
          ? <MdMenu className="text-xl" />
          : <MdMenuOpen className="text-xl" />
        }
      </button>

      {/* Breadcrumb */}
      <div className="hidden min-w-0 flex-1 sm:block">
        <Breadcrumb />
      </div>

      {/* Right actions */}
      <div className="ml-auto flex items-center gap-1">
        <button
          aria-label="Search"
          className="hidden h-9 w-9 items-center justify-center rounded-lg text-(--text-secondary) transition-colors hover:bg-(--sidebar-hover-bg) md:flex"
        >
          <MdSearch className="text-xl" />
        </button>

        <ThemeToggle />
        <NotificationBell count={notificationCount} />

        <div className="mx-1 h-6 w-px bg-(--border-color)" />

        <UserMenu {...user} />
      </div>
    </header>
  );
}
