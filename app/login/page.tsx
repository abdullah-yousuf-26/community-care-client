"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";

import GoogleSignInButton from "@/components/google-sign-in-button";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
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
      toast.error(invalidInput?.validationMessage || "Check your email and password.");
      return;
    }

    const fields = new FormData(form);
    const email = String(fields.get("email") ?? "").trim();
    const password = String(fields.get("password") ?? "");

    setIsSubmitting(true);

    try {
      const { error } = await authClient.signIn.email({ email, password });

      if (error) {
        toast.error(error.message || "Could not log in.");
        return;
      }

      toast.success("Welcome back to CommunityCare.");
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
        <h1 className="text-4xl">Login</h1>

        <form onSubmit={handleSubmit} noValidate className="mt-6">
          <fieldset disabled={isSubmitting} className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1 block text-sm font-semibold"
              >
                Email
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                className="input w-full border-base-300 bg-base-100"
                required
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1 block text-sm font-semibold"
              >
                Password
              </label>
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                className="input w-full border-base-300 bg-base-100"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-full">
              {isSubmitting ? "Logging in…" : "Log in"}
            </button>
          </fieldset>
        </form>

        <div className="divider text-sm text-base-content/70">or</div>

        <GoogleSignInButton />

        <p className="mt-6 text-sm">
          New to CommunityCare?{" "}
          <Link href="/register" className="link link-primary font-semibold">
            Create an account
          </Link>
        </p>
      </section>
    </main>
  );
}
