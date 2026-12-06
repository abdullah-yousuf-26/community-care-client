import Link from "next/link";

export default function EventNotFound() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
      <h1 className="text-4xl">Event not found</h1>
      <p className="mt-3 text-base-content/80">
        This event may have been removed, or the link may be incorrect.
      </p>
      <Link href="/upcoming-events" className="btn btn-primary mt-5">
        Browse Upcoming Events
      </Link>
    </main>
  );
}
