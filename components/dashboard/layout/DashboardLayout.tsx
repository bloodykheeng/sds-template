"use client";

import { useSidebar } from "@/contexts/SidebarContext";
import AppSidebar from "./AppSidebar";
import AppHeader from "./AppHeader";
import { sdsMenuGroups } from "./MenuItems";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isMobileOpen, closeMobile, layoutWidth } = useSidebar();

  return (
    <div className="flex h-screen overflow-hidden bg-(--bg-page)">
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={closeMobile}
        />
      )}

      {/* Desktop space-holder — stays at layoutWidth (70 or 260) so content
          never jumps when hover-mode temporarily widens the sidebar */}
      <div
        className="hidden shrink-0 transition-[width] duration-300 ease-in-out lg:block"
        style={{ width: layoutWidth }}
      />

      <AppSidebar groups={sdsMenuGroups} />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <AppHeader />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
