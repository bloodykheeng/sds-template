"use client";

import { MdLightMode, MdDarkMode } from "react-icons/md";
import { useTheme } from "@/providers/ThemeProvider";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
      className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-[var(--sidebar-hover-bg)] hover:text-[var(--text-primary)]"
    >
      {isDark ? <MdLightMode className="text-xl" /> : <MdDarkMode className="text-xl" />}
    </button>
  );
}
