import Link from "next/link";

import EventCard from "@/components/event-card";
import { getUpcomingEvents } from "@/lib/public-events";

export default async function UpcomingEventsPage() {
  const events = await getUpcomingEvents().catch((error: unknown) => {
    console.error("Could not load upcoming events:", error);
    return null;
  });

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
      <header className="mb-8">
        <h1 className="text-4xl sm:text-5xl">Upcoming Events</h1>
        <p className="mt-3 max-w-xl text-base-content/80">
          Find a local volunteer event and give your time to a cause you care about.
        </p>
      </header>

      {events === null ? (
        <p role="alert" className="rounded-box border border-base-300 bg-base-200 p-6">
          We couldn&apos;t load events right now. Refresh the page to try again.
        </p>
      ) : events.length === 0 ? (
        <section className="rounded-box border border-base-300 bg-base-200 p-6">
          <h2 className="text-2xl">No upcoming events yet</h2>
          <p className="mt-2 text-base-content/80">
            Check back soon, or organize an event in your neighborhood.
          </p>
          <Link href="/create-event" className="btn btn-primary mt-5">
            Create Event
          </Link>
        </section>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </main>
  );
}
