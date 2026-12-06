"use client";

import Link from "next/link";
import { useState } from "react";

import type { EventSummary } from "@/lib/public-events";

const eventDateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export default function EventCard({ event }: { event: EventSummary }) {
  const [imageFailed, setImageFailed] = useState(false);
  const dateLabel = eventDateFormat.format(
    new Date(`${event.eventDate}T00:00:00.000Z`),
  );

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-box border border-base-300 bg-base-200">
      <div className="relative aspect-video bg-base-100">
        {imageFailed ? (
          <div className="grid h-full place-items-center px-4 text-sm text-base-content/70">
            Image unavailable
          </div>
        ) : (
          // The event organizer provides the image URL.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={event.thumbnailUrl}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover"
          />
        )}

        <time
          dateTime={event.eventDate}
          className="badge badge-accent absolute left-3 top-3 font-semibold"
        >
          {dateLabel}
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
