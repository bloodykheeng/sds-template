"use client";

import { useState } from "react";
import { MdExpandMore, MdExpandLess } from "react-icons/md";

const faqData = [
  {
    id: "what-is-sds",
    question: "What is the Service Delivery Standards (SDS) Portal?",
    answer:
      "The SDS Portal is a government digital platform designed to monitor and track the adoption and compliance with Service Delivery Standards across all Local Governments in Uganda. It provides real-time dashboards, field assessment tools, and reporting capabilities for Ministry of Public Service officials.",
  },
  {
    id: "who-can-access",
    question: "Who can access the SDS Portal?",
    answer:
      "Access is restricted to authorised government officials, including Ministry of Public Service staff, district and sub-county local government officers, field assessment teams, and designated compliance monitors. Contact your district administrator to request access credentials.",
  },
  {
    id: "compliance-tracking",
    question: "How is compliance tracked across districts?",
    answer:
      "Compliance is tracked through periodic field assessments conducted by authorised officers. Evidence-based data is uploaded to the portal, scored against the relevant standards, and aggregated into district and national compliance scores visible on the dashboard.",
  },
  {
    id: "field-assessments",
    question: "How do field assessments work?",
    answer:
      "Authorised field officers use the portal (or the mobile app) to record on-site observations, upload photographic evidence, and complete standardised assessment checklists. Submissions are reviewed by supervisors before being counted towards official compliance records.",
  },
  {
    id: "mobile-app",
    question: "Is there a mobile application available?",
    answer:
      "Yes. The GoU SDS Portal mobile app is available on both the App Store (iOS) and Google Play (Android). It supports offline data collection, allowing field officers to capture assessments even in areas with limited internet connectivity.",
  },
  {
    id: "forgot-password",
    question: "What should I do if I forget my password?",
    answer:
      "Use the 'Forgot Password' link on the sign-in page. A password reset link will be sent to your registered government email address. If you no longer have access to that email, contact your district system administrator or the Ministry helpdesk.",
  },
  {
    id: "data-security",
    question: "How is data kept secure?",
    answer:
      "All data is encrypted in transit (TLS 1.3) and at rest. Role-based access controls ensure that users can only view data relevant to their authorisation level. The system undergoes regular security audits in line with Uganda's National Information Security Policy.",
  },
  {
    id: "standards-library",
    question: "Where can I find the full list of Service Delivery Standards?",
    answer:
      "The complete SDS Library is available in the Standards section after logging in. It includes all gazetted standards, assessment tools, and guidance notes organised by sector (health, education, water, finance, etc.).",
  },
];

export default function Faqs() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section className="mx-auto max-w-3xl px-6 py-16 lg:px-10 lg:py-24">
      {/* Heading */}
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-(--text-primary) md:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 text-base text-(--text-muted)">
          Everything you need to know about the GoU SDS Portal.
        </p>
      </div>

      {/* Accordion */}
      <div className="space-y-3">
        {faqData.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-card) transition-shadow hover:shadow-sm"
            >
              <button
                onClick={() => toggle(faq.id)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-(--text-primary)"
              >
                <span>{faq.question}</span>
                {isOpen ? (
                  <MdExpandLess className="shrink-0 text-xl text-blue-500" />
                ) : (
                  <MdExpandMore className="shrink-0 text-xl text-(--text-muted)" />
                )}
              </button>
              {isOpen && (
                <div className="border-t border-(--border-color) px-6 pb-5 pt-3 text-sm leading-relaxed text-(--text-secondary)">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Still need help */}
      <div className="mt-14 rounded-2xl bg-blue-600/5 border border-blue-600/15 px-8 py-7 text-center">
        <p className="text-sm font-semibold text-(--text-primary)">Still have questions?</p>
        <p className="mt-1 text-sm text-(--text-muted)">
          Contact the Ministry of Public Service helpdesk at{" "}
          <a
            href="mailto:sds@publicservice.go.ug"
            className="font-medium text-blue-600 hover:underline"
          >
            sds@publicservice.go.ug
          </a>
        </p>
      </div>
    </section>
  );
}
