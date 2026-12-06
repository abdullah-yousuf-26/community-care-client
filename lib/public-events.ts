import "server-only";

export type EventSummary = {
  id: string;
  title: string;
  eventType: string;
  location: string;
  thumbnailUrl: string;
  eventDate: string;
};

export async function getUpcomingEvents(): Promise<EventSummary[]> {
  const apiOrigin = process.env.API_ORIGIN ?? "http://localhost:5000";
  const url = new URL("/api/events", apiOrigin);

  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Events request failed with status ${response.status}.`);
  }

  const result: { events: EventSummary[] } = await response.json();
  return result.events;
}
