"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

import { authClient } from "@/lib/auth-client";

const accountLinks = [
  { href: "/create-event", label: "Create Event" },
  { href: "/manage-events", label: "Manage Events" },
  { href: "/joined-events", label: "Joined Events" },
];

export default function AccountMenu() {
  const router = useRouter();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const { data: session, isPending } = authClient.useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [failedImage, setFailedImage] = useState<string | null>(null);

  const user = session?.user;
  const isSignedIn = Boolean(user);

  useEffect(() => {
    if (isPending) {
      return;
    }

    const url = new URL(window.location.href);
    const result = url.searchParams.get("google");

    if (result !== "success" && result !== "error") {
      return;
    }

    url.searchParams.delete("google");

    if (result === "error") {
      url.searchParams.delete("error");
      url.searchParams.delete("error_description");
    }

    window.history.replaceState(null, "", url);

    if (result === "success" && isSignedIn) {
      toast.success("You signed in with Google.");
    } else {
      toast.error("Google sign-in did not complete. Please try again.");
    }
  }, [isPending, isSignedIn]);

  function closeMenu() {
    menuRef.current?.removeAttribute("open");
  }

  async function handleSignOut() {
    if (isSigningOut) {
      return;
    }

    setIsSigningOut(true);
    closeMenu();

    try {
      const { error } = await authClient.signOut();

      if (error) {
        toast.error(error.message || "Could not log out.");
        return;
      }

      toast.success("You logged out.");
      router.replace("/");
    } catch {
      toast.error("Could not reach the sign-in server. Please try again.");
    } finally {
      setIsSigningOut(false);
    }
  }

  if (isPending && !user) {
    return (
      <span role="status" aria-label="Checking your session">
        <span className="loading loading-spinner loading-sm" aria-hidden="true" />
      </span>
    );
  }

  if (!user) {
    return (
      <Link href="/login" className="btn btn-primary btn-sm">
        Login
      </Link>
    );
  }

  const name = user.name.trim() || "Member";
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
  const image =
    user.image && /^https?:\/\//i.test(user.image) ? user.image : null;

  return (
    <>
      <details ref={menuRef} className="dropdown dropdown-end">
        <summary
          aria-label={`${name}'s account menu`}
          title={name}
          className="btn btn-ghost btn-circle btn-sm list-none [&::-webkit-details-marker]:hidden"
        >
          {image && image !== failedImage ? (
            // The profile URL is supplied by the user and loaded by the browser.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt=""
              width={32}
              height={32}
              referrerPolicy="no-referrer"
              onError={() => setFailedImage(image)}
              className="size-8 rounded-full object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="grid size-8 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-content"
            >
              {initials}
            </span>
          )}
        </summary>

        <ul className="menu dropdown-content z-20 mt-2 w-52 rounded-box border border-base-300 bg-base-200 p-2 shadow-sm">
          <li className="menu-title whitespace-normal break-all">{name}</li>

          {accountLinks.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} onClick={closeMenu}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </details>

      <button
        type="button"
        onClick={handleSignOut}
        disabled={isSigningOut}
        className="btn btn-outline btn-sm"
      >
        {isSigningOut ? "Logging out…" : "Logout"}
      </button>
    </>
  );
}
