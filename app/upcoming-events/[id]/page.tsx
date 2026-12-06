import Link from "next/link";

export default function EventDetailsPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <h1 className="text-4xl">Event Details</h1>
      <p className="mt-3 text-base-content/80">
        Full event details are coming soon.
      </p>
      <Link href="/upcoming-events" className="btn btn-outline mt-5">
        Back to Upcoming Events
      </Link>
    </main>
  );
}
