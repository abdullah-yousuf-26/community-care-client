import { requireMemberSession } from "@/lib/require-member-session";

export default async function JoinedEventsPage() {
  await requireMemberSession();

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <h1 className="text-4xl">Joined Events</h1>
    </main>
  );
}
