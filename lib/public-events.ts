import "server-only";

export type EventSummary = {
  id: string;
  title: string;
  eventType: string;
  location: string;
  thumbnailUrl: string;
  eventDate: string;
};

export type EventDetails = EventSummary & {
  description: string;
};

const apiOrigin = process.env.API_ORIGIN ?? "http://localhost:5000";

const eventDateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatEventDate(date: string): string {
  return eventDateFormat.format(new Date(`${date}T00:00:00.000Z`));
}

export async function getUpcomingEvents(): Promise<EventSummary[]> {
  const url = new URL("/api/events", apiOrigin);
  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Events request failed with status ${response.status}.`);
  }

  const result: { events: EventSummary[] } = await response.json();
  return result.events;
}

export async function getEventDetails(id: string): Promise<EventDetails | null> {
  const url = new URL(`/api/events/${encodeURIComponent(id)}`, apiOrigin);
  const response = await fetch(url, { cache: "no-store" });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Event details request failed with status ${response.status}.`);
  }

  const result: { event: EventDetails } = await response.json();
  return result.event;
}
