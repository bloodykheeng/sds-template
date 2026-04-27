import type { Metadata } from "next";
import ThemeToggle from "@/components/dashboard/layout/AppHeader/ThemeToggle";

export const metadata: Metadata = {
  title: {
    template: "%s | GoU SDS Portal",
    default: "GoU SDS Portal",
  },
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-(--bg-page)">
      {/* Floating theme toggle — visible on all auth pages */}
      <div className="fixed right-4 top-4 z-50">
        <ThemeToggle />
      </div>
      {children}
    </div>
  );
}
