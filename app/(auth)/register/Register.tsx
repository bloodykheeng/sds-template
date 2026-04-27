import Link from "next/link";
import BrandingPanel from "../BrandingPanel";
import RegisterRowForm from "./RowForm";

export default function Register() {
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

          {/* Heading */}
          <div className="mb-7">
            <h2 className="text-2xl font-bold tracking-tight text-(--text-primary)">
              Create your account
            </h2>
            <p className="mt-1 text-sm text-(--text-muted)">
              Fill in the details below to get started
            </p>
          </div>

          <RegisterRowForm />

          <p className="mt-6 text-center text-sm text-(--text-muted)">
            Already have an account?{" "}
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
