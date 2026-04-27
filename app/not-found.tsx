"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { MdArrowBack, MdSearchOff } from "react-icons/md";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-page)] px-4">
      <div className="w-full max-w-md text-center">
        {/* Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <MdSearchOff className="text-4xl" />
        </div>

        {/* 404 */}
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Check the URL or head back to the dashboard.
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Go to Dashboard
          </Link>
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-2.5 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--sidebar-hover-bg)]"
          >
            <MdArrowBack className="text-base" />
            Go back
          </button>
        </div>

        {/* Branding */}
        <p className="mt-12 text-xs text-[var(--text-muted)]">
          GoU SDS Portal &mdash; Service Delivery Monitoring and Tracking Tool
        </p>
      </div>
    </div>
  );
}
