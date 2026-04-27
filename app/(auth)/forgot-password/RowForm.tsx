"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MdAlternateEmail, MdCheckCircleOutline } from "react-icons/md";

// ── Schema ────────────────────────────────────────────────────────────────────

const schema = z.object({
  email: z.string().email("Please enter a valid email address"),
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

// ── Component ─────────────────────────────────────────────────────────────────

export default function ForgotPasswordRowForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormData) => {
    console.log("Forgot password →", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 px-5 py-6 text-center dark:border-green-900/40 dark:bg-green-900/10">
        <MdCheckCircleOutline className="mx-auto mb-3 text-4xl text-green-600 dark:text-green-400" />
        <p className="text-sm font-semibold text-(--text-primary)">Check your inbox</p>
        <p className="mt-1.5 text-xs text-(--text-muted)">
          We&apos;ve sent a password reset link to{" "}
          <span className="font-medium text-(--text-secondary)">{getValues("email")}</span>.
          The link expires in 30 minutes.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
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

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 active:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending…" : "Send Reset Link"}
      </button>
    </form>
  );
}
