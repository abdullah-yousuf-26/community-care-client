import Link from "next/link";

import ThemeToggle from "@/components/theme-toggle";

export default function SiteHeader() {
  return (
    <header className="border-b border-base-300 bg-base-200">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-x-6 sm:px-8">
        <Link
          href="/"
          className="w-fit font-heading-display text-xl text-primary sm:text-2xl"
        >
          CommunityCare
        </Link>

        <nav
          aria-label="Main navigation"
          className="order-3 col-span-2 border-t border-base-300 pt-3 sm:order-2 sm:col-span-1 sm:border-0 sm:pt-0"
        >
          <Link
            href="/upcoming-events"
            className="text-sm font-semibold hover:text-primary hover:underline"
          >
            Upcoming Events
          </Link>
        </nav>

        <div className="order-2 flex items-center gap-2 sm:order-3">
          <ThemeToggle />
          <Link href="/login" className="btn btn-primary btn-sm">
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}
