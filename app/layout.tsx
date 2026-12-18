import type { Metadata } from "next";
import { Inter, Manrope, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import MainNavigationServer from "@/components/MainNavigationServer";
import MainNavigationSkeleton from "@/components/skeletons/MainNavigationSkeleton";
import Footer from "@/components/Footer";
import AssistantWidget from "@/features/assistant/components/AssistantWidget";

const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  style: ["normal", "italic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const headingFont = Manrope({
  variable: "--font-heading",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Room Booking",
  description: "Find and book a meeting room that works for you.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${geistMono.variable} ${headingFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Suspense fallback={<MainNavigationSkeleton />}>
          <MainNavigationServer />
        </Suspense>
        {children}
        <Footer />
        <AssistantWidget />
      </body>
    </html>
  );
}
