import Link from "next/link";

import EventImage from "@/components/event-image";
import { formatEventDate, type EventSummary } from "@/lib/public-events";

export default function EventCard({ event }: { event: EventSummary }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-box border border-base-300 bg-base-200">
      <div className="relative aspect-video bg-base-100">
        <EventImage src={event.thumbnailUrl} />

        <time
          dateTime={event.eventDate}
          className="badge badge-accent absolute left-3 top-3 font-semibold"
        >
          {formatEventDate(event.eventDate)}
        </time>
      </div>

      <div className="flex flex-1 flex-col items-start p-5">
        <span className="badge badge-outline">{event.eventType}</span>
        <h2 className="mt-3 break-words text-2xl">{event.title}</h2>
        <p className="mb-5 mt-2 break-words text-sm text-base-content/80">
          {event.location}
        </p>

        <Link
          href={`/upcoming-events/${event.id}`}
          className="btn btn-primary mt-auto"
          aria-label={`View event: ${event.title}`}
        >
          View Event
        </Link>
      </div>
    </article>
  );
}
