import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CommunityCare",
  description: "Find and join community volunteer events near you.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="forest-marigold-light"
      className={`${dmSans.variable} ${dmSerifDisplay.variable}`}
    >
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
