import Link from "next/link";
import { MdArrowBack } from "react-icons/md";
import BrandingPanel from "../BrandingPanel";
import ForgotPasswordRowForm from "./RowForm";

export default function ForgotPassword() {
  return (
    <div className="flex min-h-screen">
      <BrandingPanel />

      {/* ── Form panel ──────────────────────────────────────── */}
      <div className="flex flex-1 items-center justify-center px-6 py-16 sm:px-10">
        <div className="w-full max-w-[420px]">

          {/* Mobile-only logo */}
          <div className="mb-8 flex flex-col items-center lg:hidden">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-extrabold text-white shadow-lg">
              G
            </div>
            <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-(--text-muted)">
              GoU SDS Portal
            </p>
          </div>

          {/* Back link */}
          <Link
            href="/login"
            className="mb-7 inline-flex items-center gap-1.5 text-sm font-medium text-(--text-muted) transition-colors hover:text-(--text-primary)"
          >
            <MdArrowBack className="text-base" />
            Back to sign in
          </Link>

          {/* Heading */}
          <div className="mb-7">
            <h2 className="text-2xl font-bold tracking-tight text-(--text-primary)">
              Forgot your password?
            </h2>
            <p className="mt-1 text-sm text-(--text-muted)">
              Enter your email address and we&apos;ll send you a link to reset your password.
            </p>
          </div>

          <ForgotPasswordRowForm />

          <p className="mt-6 text-center text-sm text-(--text-muted)">
            Remembered it?{" "}
            <Link
              href="/login"
              className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
