import type { Metadata } from "next";
import Hero from "@/components/main/Hero";
import ScrollUp from "@/components/main/ScrollUp";

export const metadata: Metadata = { title: "Home" };

export default function HomePage() {
  return (
    <>
      <Hero />
      <ScrollUp />
    </>
  );
}
