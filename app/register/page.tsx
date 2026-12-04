"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";

import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const form = event.currentTarget;

    if (!form.checkValidity()) {
      const invalidInput = form.querySelector<HTMLInputElement>("input:invalid");

      invalidInput?.focus();
      toast.error(invalidInput?.validationMessage || "Check the form fields.");
      return;
    }

    const fields = new FormData(form);
    const name = String(fields.get("name") ?? "").trim();
    const email = String(fields.get("email") ?? "").trim();
    const image = String(fields.get("image") ?? "").trim();
    const password = String(fields.get("password") ?? "");

    if (!name) {
      toast.error("Enter your name.");
      return;
    }

    const imageUrl = URL.canParse(image) ? new URL(image) : null;

    if (
      !imageUrl ||
      (imageUrl.protocol !== "http:" && imageUrl.protocol !== "https:")
    ) {
      toast.error("Enter a photo URL that starts with https:// or http://.");
      return;
    }

    if (
      password.length < 6 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password)
    ) {
      toast.error(
        "Use at least 6 characters, including an uppercase and a lowercase letter.",
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        image,
        password,
      });

      if (error) {
        toast.error(error.message || "Could not create your account.");
        return;
      }

      toast.success("Your CommunityCare account is ready.");
      router.replace("/");
    } catch {
      toast.error("Could not reach the sign-in server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
      <section className="mx-auto max-w-md rounded-box border border-base-300 bg-base-200 p-6 sm:p-8">
        <h1 className="text-4xl">Create your account</h1>
        <p className="mb-6 mt-3 text-base-content/80">
          Join CommunityCare to take part in volunteer events near you.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <fieldset disabled={isSubmitting} className="space-y-4">
            <div>
              <label htmlFor="register-name" className="mb-1 block text-sm font-semibold">
                Name
              </label>
              <input
                id="register-name"
                name="name"
                type="text"
                autoComplete="name"
                className="input w-full border-base-300 bg-base-100"
                required
              />
            </div>

            <div>
              <label htmlFor="register-email" className="mb-1 block text-sm font-semibold">
                Email
              </label>
              <input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                className="input w-full border-base-300 bg-base-100"
                required
              />
            </div>

            <div>
              <label htmlFor="register-image" className="mb-1 block text-sm font-semibold">
                Photo URL
              </label>
              <input
                id="register-image"
                name="image"
                type="url"
                autoComplete="photo"
                placeholder="https://..."
                className="input w-full border-base-300 bg-base-100"
                required
              />
            </div>

            <div>
              <label htmlFor="register-password" className="mb-1 block text-sm font-semibold">
                Password
              </label>
              <input
                id="register-password"
                name="password"
                type="password"
                autoComplete="new-password"
                aria-describedby="register-password-hint"
                maxLength={128}
                className="input w-full border-base-300 bg-base-100"
                required
              />
              <p id="register-password-hint" className="mt-2 text-sm text-base-content/80">
                At least 6 characters, with one uppercase and one lowercase letter.
              </p>
            </div>

            <button type="submit" className="btn btn-primary w-full">
              {isSubmitting ? "Creating account…" : "Create account"}
            </button>
          </fieldset>
        </form>

        <p className="mt-6 text-sm">
          Already have an account?{" "}
          <Link href="/login" className="link link-primary font-semibold">
            Log in
          </Link>
        </p>
      </section>
    </main>
  );
}
