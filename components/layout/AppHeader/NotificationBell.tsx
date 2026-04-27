"use client";

import { MdNotificationsNone } from "react-icons/md";

interface NotificationBellProps {
  count?: number;
}

export default function NotificationBell({ count = 0 }: NotificationBellProps) {
  return (
    <button
      aria-label={`Notifications${count > 0 ? ` (${count} unread)` : ""}`}
      className="relative flex h-9 w-9 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-[var(--sidebar-hover-bg)] hover:text-[var(--text-primary)]"
    >
      <MdNotificationsNone className="text-xl" />
      {count > 0 && (
        <span className="absolute right-1.5 top-1.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-red-500 px-0.5 text-[10px] font-bold leading-none text-white">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </button>
  );
}
