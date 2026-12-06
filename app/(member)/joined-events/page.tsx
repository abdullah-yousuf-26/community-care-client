import Link from "next/link";
import { redirect } from "next/navigation";

import EventCard from "@/components/event-card";
import { getJoinedEvents } from "@/lib/joined-events";

export default async function JoinedEventsPage() {
  const events = await getJoinedEvents().catch((error: unknown) => {
    console.error("Could not load joined events:", error);
    return undefined;
  });

  if (events === null) {
    redirect("/login");
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
      <header className="mb-8">
        <h1 className="text-4xl sm:text-5xl">Joined Events</h1>
        <p className="mt-3 max-w-xl text-base-content/80">
          Keep track of the volunteer events you&apos;ve signed up for.
        </p>
      </header>

      {events === undefined ? (
        <p
          role="alert"
          className="rounded-box border border-base-300 bg-base-200 p-6"
        >
          We couldn&apos;t load your events right now. Refresh the page to try again.
        </p>
      ) : events.length === 0 ? (
        <section className="rounded-box border border-base-300 bg-base-200 p-6">
          <h2 className="text-2xl">You haven&apos;t joined any events yet</h2>
          <p className="mt-2 text-base-content/80">
            Browse upcoming events and find one you&apos;d like to take part in.
          </p>
          <Link href="/upcoming-events" className="btn btn-primary mt-5">
            Browse Upcoming Events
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
