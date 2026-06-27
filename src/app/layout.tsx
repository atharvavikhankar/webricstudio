import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/shared/SmoothScroll";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter", // keeping variable name to not break existing styles
  display: "swap",
});

export const metadata: Metadata = {
  title: "Webric Studio — React & Next.js Development for Startups",
  description:
    "I build fast, modern web apps and landing pages for startups and businesses. React, Next.js, TypeScript, Tailwind CSS. Available for freelance projects.",
  openGraph: {
    title: "Webric Studio — React & Next.js Development for Startups",
    description:
      "I build fast, modern web apps and landing pages for startups and businesses. Available for freelance projects.",
    url: "https://webric.studio",
    siteName: "Webric Studio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Webric Studio — React & Next.js Development for Startups",
    description:
      "Fast, modern web apps and landing pages for startups and businesses.",
  },
  keywords: [
    "React developer",
    "Next.js developer",
    "freelance web developer",
    "startup landing page",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={font.variable}>
      <body className="antialiased bg-[#FAFAFA] text-[#111827]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[999] focus:px-4 focus:py-2 focus:bg-white focus:border focus:rounded-lg focus:text-sm focus:font-medium"
        >
          Skip to content
        </a>
        <Navbar />
        <SmoothScroll>
          <main id="main-content">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
