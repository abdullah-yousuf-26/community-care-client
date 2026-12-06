import CreateEventForm from "@/components/create-event-form";
import { requireMemberSession } from "@/lib/require-member-session";

function tomorrowInDhaka(): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
      .formatToParts(new Date())
      .map(({ type, value }) => [type, value]),
  );

  const date = new Date(`${parts.year}-${parts.month}-${parts.day}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() + 1);

  return date.toISOString().slice(0, 10);
}

export default async function CreateEventPage() {
  await requireMemberSession();

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
      <section className="mx-auto max-w-2xl rounded-box border border-base-300 bg-base-200 p-6 sm:p-8">
        <h1 className="text-4xl">Create Event</h1>
        <p className="mb-6 mt-3 text-base-content/80">
          Share a volunteer opportunity with your community.
        </p>

        <CreateEventForm minimumDate={tomorrowInDhaka()} />
      </section>
    </main>
  );
}
