"use client";

import { useState } from "react";

import { authClient } from "@/lib/auth-client";

export default function GoogleSignInButton() {
  const [isPending, setIsPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleGoogleSignIn() {
    setIsPending(true);
    setErrorMessage("");

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}/`,
      });

      if (error) {
        setErrorMessage(error.message || "Could not sign in with Google.");
      }
    } catch {
      setErrorMessage("Could not reach the sign-in server. Please try again.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        className="btn btn-primary w-full sm:w-auto"
        onClick={handleGoogleSignIn}
        disabled={isPending}
      >
        {isPending ? "Opening Google…" : "Continue with Google"}
      </button>

      {errorMessage && (
        <p role="alert" className="mt-3 text-sm text-error">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
