"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";

import { authClient } from "@/lib/auth-client";

const eventTypes = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Food Distribution",
  "Community Support",
];

const labelClass = "mb-1 block text-sm font-semibold";
const inputClass = "input w-full border-base-300 bg-base-100";

export default function CreateEventForm({ minimumDate }: { minimumDate: string }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const form = event.currentTarget;

    if (!form.checkValidity()) {
      const invalidField = form.querySelector<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >("input:invalid, select:invalid, textarea:invalid");

      invalidField?.focus();
      toast.error(invalidField?.validationMessage || "Check the event fields.");
      return;
    }

    const fields = new FormData(form);
    const eventDetails = Object.fromEntries(fields.entries());

    setIsSubmitting(true);

    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        toast.error("Could not confirm your sign-in. Please log in again.");
        return;
      }

      const response = await fetch("/api/member/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${data.token}`,
        },
        body: JSON.stringify(eventDetails),
      });

      if (!response.ok) {
        const problem = (await response.json().catch(() => null)) as
          | { message?: string }
          | null;

        toast.error(problem?.message || "Could not create the event.");
        return;
      }

      toast.success("Your event was created.");
      router.push("/upcoming-events");
    } catch {
      toast.error("Could not reach the event server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <fieldset
        disabled={isSubmitting}
        className="grid gap-5 sm:grid-cols-2"
      >
        <div className="sm:col-span-2">
          <label htmlFor="event-title" className={labelClass}>Event title</label>
          <input
            id="event-title"
            name="title"
            type="text"
            maxLength={100}
            placeholder="Winter Clothes Distribution"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label htmlFor="event-type" className={labelClass}>Event type</label>
          <select
            id="event-type"
            name="eventType"
            defaultValue=""
            className="select w-full border-base-300 bg-base-100"
            required
          >
            <option value="" disabled>Choose a type</option>
            {eventTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="event-date" className={labelClass}>Event date</label>
          <input
            id="event-date"
            name="eventDate"
            type="date"
            min={minimumDate}
            aria-describedby="event-date-hint"
            className={inputClass}
            required
          />
          <p id="event-date-hint" className="mt-1 text-sm text-base-content/80">
            Choose tomorrow or a later date in Dhaka.
          </p>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="event-location" className={labelClass}>Location</label>
          <input
            id="event-location"
            name="location"
            type="text"
            maxLength={120}
            placeholder="Mirpur 10, Dhaka"
            className={inputClass}
            required
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="event-thumbnail" className={labelClass}>
            Thumbnail image URL
          </label>
          <input
            id="event-thumbnail"
            name="thumbnailUrl"
            type="url"
            maxLength={2048}
            placeholder="https://..."
            className={inputClass}
            required
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="event-description" className={labelClass}>
            Description
          </label>
          <textarea
            id="event-description"
            name="description"
            rows={5}
            maxLength={1200}
            className="textarea w-full border-base-300 bg-base-100"
            placeholder="What will volunteers do at this event?"
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary sm:col-span-2 sm:w-fit"
        >
          {isSubmitting ? "Creating event…" : "Create event"}
        </button>
      </fieldset>
    </form>
  );
}
