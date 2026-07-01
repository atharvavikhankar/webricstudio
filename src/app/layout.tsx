import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Webric Studio — React & Next.js Development for Startups",
  description:
    "We build fast, modern web apps and landing pages for startups and businesses. React, Next.js, TypeScript, Tailwind CSS. Available for freelance projects.",
  openGraph: {
    title: "Webric Studio — React & Next.js Development for Startups",
    description:
      "We build fast, modern web apps and landing pages for startups and businesses. Available for freelance projects.",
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

import { SmoothScroll } from "@/components/shared/SmoothScroll";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-[#051A24]">
        <SmoothScroll>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[999] focus:px-4 focus:py-2 focus:bg-white focus:border focus:rounded-lg focus:text-sm focus:font-medium"
          >
            Skip to content
          </a>
          <main id="main-content">{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}

