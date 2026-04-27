import type { Metadata } from "next";
import Link from "next/link";
import MainNav from "@/components/main/MainNav";

export const metadata: Metadata = {
  title: {
    template: "%s | GoU SDS Portal",
    default: "GoU SDS Portal",
  },
  description:
    "Government of Uganda Service Delivery Standards monitoring and compliance portal.",
};

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-(--bg-page)">
      <MainNav />

      <main className="flex-1">{children}</main>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="border-t border-(--border-color) bg-(--bg-card) py-8">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-[11px] font-extrabold text-white">
                G
              </span>
              <p className="text-xs font-semibold text-(--text-muted)">GoU SDS Portal</p>
            </div>
            <p className="text-xs text-(--text-muted)">
              © 2025 Ministry of Public Service, Uganda. All rights reserved.
            </p>
            <div className="flex gap-4 text-xs text-(--text-muted)">
              <Link href="/faqs" className="transition-colors hover:text-(--text-primary)">FAQs</Link>
              <Link href="/about" className="transition-colors hover:text-(--text-primary)">About</Link>
              <Link href="/login" className="transition-colors hover:text-(--text-primary)">Portal Login</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
