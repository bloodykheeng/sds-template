'use client';
import Image from "next/image";
import { MdCheckCircle } from "react-icons/md";

import { useRouter } from "nextjs-toploader/app";

const features = [
  "Real-time compliance tracking",
  "Multi-level reporting system",
  "District & sub-county monitoring",
  "Evidence-based field assessments",
  "Standards adoption analytics",
];

export default function BrandingPanel() {

  const router = useRouter();

  return (
    <div
      className={[
        "relative hidden flex-col justify-between overflow-hidden p-10 xl:p-14",
        "lg:flex lg:w-5/12 xl:w-[45%]",
        // Light mode: mid-blue gradient
        "bg-linear-to-br from-blue-700 via-blue-800 to-blue-950",
        // Dark mode: deeper navy → near-black
        "dark:from-blue-950 dark:via-slate-900 dark:to-gray-950",
        // Subtle right border in dark mode
        "border-r border-transparent dark:border-white/5",
      ].join(" ")}
    >
      {/* Decorative background circles */}
      <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/5" />
      <div className="absolute -bottom-24 -left-16 h-96 w-96 rounded-full bg-white/5" />
      <div className="absolute right-10 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-white/5" />

      {/* Government badge */}
      <div className="relative z-10 flex items-center gap-3">
        {/* Coat of Arms — place file at public/coat-of-arms.png */}
        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/15 p-1 shadow backdrop-blur-sm">
          <Image
            src="/logos/coat-of-arms.png"
            alt="Uganda Coat of Arms"
            width={48}
            height={48}
            onClick={() => router.push("/")}
            className="h-full w-full object-contain cursor-pointer"
            priority
          />
        </div>
        <div>
          <p className="text-sm font-bold leading-tight text-white">
            Government of Uganda
          </p>
          <p className="text-xs leading-tight text-blue-300 dark:text-blue-400">
            Ministry of Public Service
          </p>
        </div>
      </div>

      {/* Main copy */}
      <div className="relative z-10 space-y-7">
        <div>
          <h1 className="text-3xl font-extrabold leading-snug text-white xl:text-4xl">
            Service Delivery
            <br />
            Standards Portal
          </h1>
          <p className="mt-3 text-[13px] leading-relaxed text-blue-100/90 dark:text-blue-200/60">
            A simplified online system for monitoring and tracking adoption and
            compliance with Service Delivery Standards across all Local
            Governments.
          </p>
        </div>

        <ul className="space-y-2.5">
          {features.map((f) => (
            <li
              key={f}
              className="flex items-center gap-2.5 text-sm text-blue-100 dark:text-blue-200/70"
            >
              <MdCheckCircle className="shrink-0 text-[15px] text-blue-300 dark:text-blue-500" />
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <p className="relative z-10 text-xs text-blue-400 dark:text-blue-600">
        © 2025 Ministry of Public Service, Uganda. All rights reserved.
      </p>
    </div>
  );
}
