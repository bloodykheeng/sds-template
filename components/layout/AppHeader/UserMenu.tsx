"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  MdPerson,
  MdSettings,
  MdLogout,
  MdKeyboardArrowDown,
} from "react-icons/md";

export interface UserMenuProps {
  name?: string;
  email?: string;
  role?: string;
}

export default function UserMenu({
  name = "Admin User",
  email = "admin@sds.go.ug",
  role = "Administrator",
}: UserMenuProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-[var(--sidebar-hover-bg)]"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
          {initials}
        </span>
        <span className="hidden text-left md:block">
          <span className="block text-sm font-medium leading-tight text-[var(--text-primary)]">
            {name}
          </span>
          <span className="block text-xs leading-tight text-[var(--text-muted)]">
            {role}
          </span>
        </span>
        <MdKeyboardArrowDown
          className={`text-[var(--text-muted)] transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 w-56 overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] py-1 shadow-[var(--shadow-md)]">
          <div className="border-b border-[var(--border-color)] px-4 py-3">
            <p className="text-sm font-semibold text-[var(--text-primary)]">{name}</p>
            <p className="truncate text-xs text-[var(--text-muted)]">{email}</p>
          </div>
          <div className="py-1">
            <button className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-[var(--text-secondary)] transition-colors hover:bg-[var(--sidebar-hover-bg)]">
              <MdPerson className="text-lg text-[var(--text-muted)]" />
              My Profile
            </button>
            <button className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-[var(--text-secondary)] transition-colors hover:bg-[var(--sidebar-hover-bg)]">
              <MdSettings className="text-lg text-[var(--text-muted)]" />
              Settings
            </button>
          </div>
          <div className="border-t border-[var(--border-color)] py-1">
            <button
              onClick={() => router.push("/login")}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-500 transition-colors hover:bg-red-50"
            >
              <MdLogout className="text-lg" />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
