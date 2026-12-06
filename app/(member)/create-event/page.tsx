import { requireMemberSession } from "@/lib/require-member-session";

export default async function CreateEventPage() {
  await requireMemberSession();

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <h1 className="text-4xl">Create Event</h1>
    </main>
  );
}
