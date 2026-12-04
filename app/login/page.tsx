import Link from "next/link";

import GoogleSignInButton from "@/components/google-sign-in-button";

export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
      <section className="max-w-md rounded-box border border-base-300 bg-base-200 p-6 sm:p-8">
        <h1 className="text-4xl">Login</h1>
        <p className="mb-6 mt-3 text-base-content/80">
          Sign in to CommunityCare with your Google account.
        </p>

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
