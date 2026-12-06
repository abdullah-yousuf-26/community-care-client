import Link from "next/link";
import { notFound } from "next/navigation";

import EventImage from "@/components/event-image";
import { formatEventDate, getEventDetails } from "@/lib/public-events";

type EventDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EventDetailsPage({ params }: EventDetailsPageProps) {
  const { id } = await params;

  const event = await getEventDetails(id).catch((error: unknown) => {
    console.error("Could not load event details:", error);
    return undefined;
  });

  if (event === null) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <Link href="/upcoming-events" className="link link-primary text-sm font-semibold">
        ← Back to Upcoming Events
      </Link>

      {event === undefined ? (
        <p role="alert" className="mt-6 rounded-box border border-base-300 bg-base-200 p-6">
          We couldn&apos;t load this event right now. Refresh the page to try again.
        </p>
      ) : (
        <article className="mt-6 overflow-hidden rounded-box border border-base-300 bg-base-200">
          <div className="aspect-video bg-base-100">
            <EventImage src={event.thumbnailUrl} />
          </div>

          <div className="p-6 sm:p-8">
            <p className="badge badge-outline">{event.eventType}</p>
            <h1 className="mt-3 break-words text-4xl sm:text-5xl">{event.title}</h1>

            <dl className="mt-6 grid gap-4 border-y border-base-300 py-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-semibold">Date</dt>
                <dd className="mt-1">
                  <time dateTime={event.eventDate} className="badge badge-accent">
                    {formatEventDate(event.eventDate)}
                  </time>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold">Location</dt>
                <dd className="mt-1 break-words">{event.location}</dd>
              </div>
            </dl>

            <section className="mt-6" aria-labelledby="event-description-heading">
              <h2 id="event-description-heading" className="text-2xl">
                About this event
              </h2>
              <p className="mt-3 whitespace-pre-wrap break-words leading-relaxed text-base-content/85">
                {event.description}
              </p>
            </section>
          </div>
        </article>
      )}
    </main>
  );
}
