import type { Metadata } from "next";
import DashboardLayout from "@/components/dashboard/layout/DashboardLayout";

export const metadata: Metadata = {
  title: "Dashboard | GoU SDS Portal",
  description: "Service Delivery Standards monitoring overview",
};

export default function DashboardRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
