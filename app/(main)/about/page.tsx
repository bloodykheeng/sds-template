import type { Metadata } from "next";
import About from "./About";
import ScrollUp from "@/components/main/ScrollUp";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <About />
      <ScrollUp />
    </>
  );
}
