import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";
import ToastProvider from "@/components/toast-provider";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { LIGHT_THEME, restoreThemeScript } from "@/lib/theme";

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
      data-theme={LIGHT_THEME}
      className={`${dmSans.variable} ${dmSerifDisplay.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col antialiased">
        <Script id="restore-communitycare-theme" strategy="beforeInteractive">
          {restoreThemeScript}
        </Script>

        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <ToastProvider />
      </body>
    </html>
  );
}