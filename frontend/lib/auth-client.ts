"use client";

import * as React from "react";

/** The Google hand-off goes through the first-party proxy, like every API call. */
export const GOOGLE_LINK = (target: string) =>
  `/api/v1/auth/google/start?next=${encodeURIComponent(target)}`;

const NO_SUBSCRIBE = () => () => {};

export function readNotice(search: string): string | null {
  if (!search) return null;

  const params = new URLSearchParams(search);
  const error = params.get("error");
  if (!error) return null;

  return (
    params.get("message") ??
    (error === "google_failed"
      ? "Google sign-in did not complete. Try again, or use your email and password."
      : "Sign-in did not complete. Please try again.")
  );
}

export function readNext(search: string): string | null {
  if (!search) return null;
  return new URLSearchParams(search).get("next");
}

/**
 * An OAuth round-trip that failed lands back here with `?error=…`, and the
 * navbar's "Sign in" link carries `?next=…` so the visitor returns to the page
 * they were reading. But a prerendered page cannot read a query string without
 * becoming dynamic.
 *
 * `useSyncExternalStore` is the primitive for a value that legitimately differs
 * between server and client: the server snapshot is empty and the client
 * snapshot reads the URL, so React reconciles them with no hydration mismatch
 * and without setting state from inside an effect.
 *
 * The query is deliberately left in place. It is already visible in the address
 * bar, and keeping it means the explanation survives a reload instead of
 * vanishing into a silent, message-less form. Navigating to /login without the
 * param clears it as a matter of course.
 */
export function useUrlSearch(): string {
  return React.useSyncExternalStore(
    NO_SUBSCRIBE,
    () => window.location.search,
    () => "",
  );
}
