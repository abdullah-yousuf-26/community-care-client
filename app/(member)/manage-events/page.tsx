import { requireMemberSession } from "@/lib/require-member-session";

export default async function ManageEventsPage() {
  await requireMemberSession();

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <h1 className="text-4xl">Manage Events</h1>
    </main>
  );
}
