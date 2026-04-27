"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { MdMenu, MdClose } from "react-icons/md";
import ThemeToggle from "@/components/dashboard/layout/AppHeader/ThemeToggle";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "FAQs", href: "/faqs" },
];

export default function MainNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-(--border-color) bg-(--bg-card)/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center px-5 lg:px-10">
        {/* ── Logo ─────────────────────────────────────────────── */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/15 p-0.5 shadow ring-1 ring-blue-600/20">
            <Image
              src="/logos/coat-of-arms.png"
              alt="Uganda Coat of Arms"
              width={32}
              height={32}
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-bold leading-tight text-(--text-primary)">GoU SDS Portal</p>
            <p className="text-[10px] leading-tight text-(--text-muted)">Ministry of Public Service</p>
          </div>
        </Link>

        {/* ── Desktop nav links ─────────────────────────────────── */}
        <nav className="ml-8 hidden items-center gap-0.5 md:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  "relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-(--text-secondary) hover:bg-(--sidebar-hover-bg) hover:text-(--text-primary)",
                ].join(" ")}
              >
                {link.label}
                {active && (
                  <span className="absolute bottom-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-blue-600 dark:bg-blue-400" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* ── Right side ───────────────────────────────────────── */}
        <div className="ml-auto flex items-center gap-1.5">
          <ThemeToggle />

          <Link
            href="/login"
            className="hidden rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-95 sm:block"
          >
            Sign In
          </Link>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-(--text-secondary) transition-colors hover:bg-(--sidebar-hover-bg) md:hidden"
          >
            {open ? <MdClose className="text-xl" /> : <MdMenu className="text-xl" />}
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ─────────────────────────────────────── */}
      {open && (
        <div className="border-t border-(--border-color) bg-(--bg-card) px-5 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={[
                    "flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                    active
                      ? "bg-blue-600/10 font-semibold text-blue-600 dark:text-blue-400"
                      : "text-(--text-secondary) hover:bg-(--sidebar-hover-bg) hover:text-(--text-primary)",
                  ].join(" ")}
                >
                  {active && (
                    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-(--border-color) pt-4">
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="block w-full rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Sign In to Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
