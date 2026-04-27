"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  MdAlternateEmail,
  MdLockOutline,
  MdVisibility,
  MdVisibilityOff,
} from "react-icons/md";

// ── Schema ────────────────────────────────────────────────────────────────────

const schema = z.object({
  credential: z
    .string()
    .min(1, "Email or phone number is required")
    .refine(
      (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ||
        /^\+?[\d\s\-()]{7,15}$/.test(v),
      { message: "Enter a valid email or phone number" }
    ),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});

type FormData = z.infer<typeof schema>;

// ── Helpers ───────────────────────────────────────────────────────────────────

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-500">
      {msg}
    </p>
  );
}

function inputCls(error?: boolean) {
  return [
    "w-full rounded-lg border bg-(--bg-card) py-2.5 text-sm text-(--text-primary)",
    "placeholder:text-(--text-muted) outline-none transition-all",
    error
      ? "border-red-400 focus:border-red-400 focus:ring-2 focus:ring-red-400/20"
      : "border-(--border-color) focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20",
  ].join(" ");
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function LoginRowForm() {
  const router = useRouter();
  const [showPw, setShowPw] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormData) => {
    console.log("Login →", data);
    router.push("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Email / Phone */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-(--text-primary)">
          Email or Phone Number
        </label>
        <div className="relative">
          <MdAlternateEmail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-(--text-muted)" />
          <input
            {...register("credential")}
            type="text"
            placeholder="name@example.com or +256…"
            autoComplete="username"
            className={`${inputCls(!!errors.credential)} pl-9 pr-4`}
          />
        </div>
        <FieldError msg={errors.credential?.message} />
      </div>

      {/* Password */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label className="text-sm font-medium text-(--text-primary)">Password</label>
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <div className="relative">
          <MdLockOutline className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-(--text-muted)" />
          <input
            {...register("password")}
            type={showPw ? "text" : "password"}
            placeholder="Enter your password"
            autoComplete="current-password"
            className={`${inputCls(!!errors.password)} pl-9 pr-10`}
          />
          <button
            type="button"
            onClick={() => setShowPw((v) => !v)}
            aria-label={showPw ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-base text-(--text-muted) transition-colors hover:text-(--text-primary)"
          >
            {showPw ? <MdVisibilityOff /> : <MdVisibility />}
          </button>
        </div>
        <FieldError msg={errors.password?.message} />
      </div>

      {/* Remember me */}
      <label className="flex cursor-pointer items-start gap-2.5">
        <input
          {...register("rememberMe")}
          type="checkbox"
          className="mt-0.5 h-4 w-4 cursor-pointer rounded accent-blue-600 border-(--border-color)"
        />
        <span className="select-none text-sm text-(--text-secondary)">
          Remember me for the next 30 days
        </span>
      </label>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 active:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Signing in…" : "Sign In"}
      </button>
    </form>
  );
}
