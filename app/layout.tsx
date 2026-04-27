import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/providers/ThemeProvider";
import PrimeReactProvider from "@/providers/PrimeReactProvider";
import { PrimeReactToastProvider } from "@/providers/PrimeReactToastProvider";
import TanstackProvider from "@/providers/TanstackProvider";
import { SidebarProvider } from "@/contexts/SidebarContext";

import { cookies } from "next/headers";
import NextJsProgressBar from "@/utils/NextJsProgressBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GoU SDS Portal",
  description:
    "Government of Uganda Service Delivery Standards Monitoring and Tracking Tool",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const getCookie = async () => {
    const cookieStore = await cookies();
    return cookieStore.get("theme");
  };

  const defaultTheme = getCookie();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link
          id="theme-link"
          rel="stylesheet"
          href="/themes/lara-light-blue/theme.css"
        />
      </head>

      <body className="min-h-full flex flex-col">
        <NextJsProgressBar />
        <SidebarProvider>
          <ThemeProvider defaultTheme={defaultTheme}>
            <PrimeReactProvider>
              <PrimeReactToastProvider>
                <TanstackProvider>
                  {children}
                </TanstackProvider>
              </PrimeReactToastProvider>
            </PrimeReactProvider>
          </ThemeProvider>
        </SidebarProvider>
      </body>
    </html>
  );
}
