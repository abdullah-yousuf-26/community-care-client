import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-base-300 bg-base-200">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 sm:flex-row sm:justify-between sm:px-8">
        <div className="max-w-xs border-l-2 border-accent pl-4">
          <Link href="/" className="font-heading-display text-2xl text-primary">
            CommunityCare
          </Link>
          <p className="mt-2 text-sm leading-relaxed text-base-content/80">
            Find volunteer events and lend a hand in your neighborhood.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            <li>
              <Link href="/" className="hover:text-primary hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/upcoming-events"
                className="hover:text-primary hover:underline"
              >
                Upcoming Events
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
