import "server-only";

import { headers } from "next/headers";

import type { EventSummary } from "@/lib/public-events";

const apiOrigin = process.env.API_ORIGIN ?? "http://localhost:5000";

export async function getJoinedEvents(): Promise<EventSummary[] | null> {
  const requestHeaders = await headers();
  const cookie = requestHeaders.get("cookie");

  if (!cookie) {
    return null;
  }

  const tokenResponse = await fetch(new URL("/api/auth/token", apiOrigin), {
    headers: { cookie },
    cache: "no-store",
    redirect: "error",
  });

  if (tokenResponse.status === 401) {
    return null;
  }

  if (!tokenResponse.ok) {
    throw new Error(`Could not verify your session (${tokenResponse.status}).`);
  }

  const { token }: { token?: string } = await tokenResponse.json();

  if (!token) {
    throw new Error("The sign-in server did not return a token.");
  }

  const eventsResponse = await fetch(
    new URL("/api/member/events/joined", apiOrigin),
    {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      redirect: "error",
    },
  );

  if (!eventsResponse.ok) {
    throw new Error(`Could not load joined events (${eventsResponse.status}).`);
  }

  const result: { events: EventSummary[] } = await eventsResponse.json();
  return result.events;
}
