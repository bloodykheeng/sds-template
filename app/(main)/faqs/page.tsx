import type { Metadata } from "next";
import Faqs from "./Faqs";
import ScrollUp from "@/components/main/ScrollUp";

export const metadata: Metadata = { title: "FAQs" };

export default function FaqsPage() {
  return (
    <>
      <Faqs />
      <ScrollUp />
    </>
  );
}
