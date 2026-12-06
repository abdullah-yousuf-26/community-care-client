"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { authClient } from "@/lib/auth-client";

export default function GoogleSignInButton() {
  const [isPending, setIsPending] = useState(false);

  async function handleGoogleSignIn() {
    if (isPending) {
      return;
    }

    setIsPending(true);

    try {
      const origin = window.location.origin;
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: `${origin}/?google=success`,
        errorCallbackURL: `${origin}/login?google=error`,
      });

      if (error) {
        toast.error(error.message || "Could not sign in with Google.");
      }
    } catch {
      toast.error("Could not reach the sign-in server. Please try again.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <button
      type="button"
      className="btn btn-outline w-full"
      onClick={handleGoogleSignIn}
      disabled={isPending}
    >
      {isPending ? "Opening Google…" : "Continue with Google"}
    </button>
  );
}