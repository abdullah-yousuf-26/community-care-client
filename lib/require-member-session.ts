import "server-only";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function requireMemberSession() {
  const requestHeaders = await headers();
  const cookie = requestHeaders.get("cookie");

  if (!cookie) {
    redirect("/login");
  }

  const apiOrigin = process.env.API_ORIGIN ?? "http://localhost:5000";
  const sessionUrl = new URL("/api/auth/get-session", apiOrigin);

  const response = await fetch(sessionUrl, {
    headers: { cookie },
    cache: "no-store",
    redirect: "error",
  });

  if (response.status === 401) {
    redirect("/login");
  }

  if (!response.ok) {
    throw new Error("Could not check your session. Please try again.");
  }

  const session: { user?: { id?: string } } | null = await response.json();

  if (!session?.user?.id) {
    redirect("/login");
  }
}
