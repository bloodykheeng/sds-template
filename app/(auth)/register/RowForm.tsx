"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  MdPersonOutline,
  MdAlternateEmail,
  MdLockOutline,
  MdVisibility,
  MdVisibilityOff,
} from "react-icons/md";

// ── Schema ────────────────────────────────────────────────────────────────────

const schema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters").max(80),
    email: z.string().email("Please enter a valid email address"),
    password: z
      .string()
      .min(8, "Must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter")
      .regex(/[0-9]/, "Must contain at least one number"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof schema>;

// ── Helpers ───────────────────────────────────────────────────────────────────

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p role="alert" className="mt-1.5 text-xs font-medium text-red-500">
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

function strengthScore(pwd: string): number {
  let s = 0;
  if (pwd.length >= 8) s++;
  if (/[A-Z]/.test(pwd)) s++;
  if (/[0-9]/.test(pwd)) s++;
  if (/[^a-zA-Z0-9]/.test(pwd)) s++;
  return s;
}

const STRENGTH = ["", "Weak", "Fair", "Good", "Strong"] as const;
const STRENGTH_COLOR = [
  "",
  "bg-red-500",
  "bg-amber-500",
  "bg-blue-500",
  "bg-green-500",
] as const;

// ── Component ─────────────────────────────────────────────────────────────────

export default function RegisterRowForm() {
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const pwValue = watch("password", "");
  const score = strengthScore(pwValue);

  const onSubmit = (data: FormData) => {
    console.log("Register →", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {/* Full name */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-(--text-primary)">
          Full Name
        </label>
        <div className="relative">
          <MdPersonOutline className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-(--text-muted)" />
          <input
            {...register("name")}
            type="text"
            placeholder="John Doe"
            autoComplete="name"
            className={`${inputCls(!!errors.name)} pl-9 pr-4`}
          />
        </div>
        <FieldError msg={errors.name?.message} />
      </div>

      {/* Email */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-(--text-primary)">
          Email Address
        </label>
        <div className="relative">
          <MdAlternateEmail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-(--text-muted)" />
          <input
            {...register("email")}
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            className={`${inputCls(!!errors.email)} pl-9 pr-4`}
          />
        </div>
        <FieldError msg={errors.email?.message} />
      </div>

      {/* Password */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-(--text-primary)">
          Password
        </label>
        <div className="relative">
          <MdLockOutline className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-(--text-muted)" />
          <input
            {...register("password")}
            type={showPw ? "text" : "password"}
            placeholder="Create a strong password"
            autoComplete="new-password"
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

        {/* Strength meter */}
        {pwValue.length > 0 && (
          <div className="mt-2">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                    i <= score ? STRENGTH_COLOR[score] : "bg-(--border-color)"
                  }`}
                />
              ))}
            </div>
            <p className="mt-1 text-xs text-(--text-muted)">
              Strength:{" "}
              <span
                className={`font-semibold ${
                  score === 1 ? "text-red-500"
                  : score === 2 ? "text-amber-500"
                  : score === 3 ? "text-blue-500"
                  : score === 4 ? "text-green-600"
                  : ""
                }`}
              >
                {STRENGTH[score]}
              </span>
            </p>
          </div>
        )}
        <FieldError msg={errors.password?.message} />
      </div>

      {/* Confirm password */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-(--text-primary)">
          Confirm Password
        </label>
        <div className="relative">
          <MdLockOutline className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-(--text-muted)" />
          <input
            {...register("confirmPassword")}
            type={showConfirm ? "text" : "password"}
            placeholder="Repeat your password"
            autoComplete="new-password"
            className={`${inputCls(!!errors.confirmPassword)} pl-9 pr-10`}
          />
          <button
            type="button"
            onClick={() => setShowConfirm((v) => !v)}
            aria-label={showConfirm ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-base text-(--text-muted) transition-colors hover:text-(--text-primary)"
          >
            {showConfirm ? <MdVisibilityOff /> : <MdVisibility />}
          </button>
        </div>
        <FieldError msg={errors.confirmPassword?.message} />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 active:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Creating account…" : "Create Account"}
      </button>
    </form>
  );
}
