"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LoaderCircle, Lock, Mail, User } from "lucide-react";
import { ApiRequestError, apiFetch, safeNextPath } from "@/lib/api";
import { GOOGLE_LINK, readNext, readNotice, useUrlSearch } from "@/lib/auth-client";
import type { PublicUser } from "@/lib/types";

/**
 * The storefront account card, shared by /login and /signup so the two forms can
 * never drift apart again. It keeps the layout of the glass reference — a
 * centred card, icon-led fields, a reveal toggle, the forgot-password link, the
 * primary action and the "or continue with" divider — but on a flat grey
 * canvas: no shader, no refraction, no blur, no drag, no entrance animation.
 */

const INPUT =
  "h-12 w-full rounded-xl border border-white/12 bg-black/20 pl-11 pr-4 text-[15px] text-white caret-white outline-none transition-colors placeholder:text-white/35 hover:border-white/20 focus:border-white/45 focus:bg-black/25 focus:ring-2 focus:ring-white/10 [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff] [&:-webkit-autofill]:shadow-[inset_0_0_0_100px_#2a2c33]";

const FORGOT_PASSWORD =
  "mailto:hunterzvijaywada@gmail.com?subject=Password%20reset%20request";

type Mode = "login" | "signup";
type Pending = "form" | "google" | null;

export function AuthPanel({ mode }: { mode: Mode }) {
  const router = useRouter();
  const isSignup = mode === "signup";

  const search = useUrlSearch();
  const destination = safeNextPath(readNext(search) ?? "/", "/");

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [notice, setNotice] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState<Pending>(null);
  const [showPassword, setShowPassword] = React.useState(false);
  const [googleEnabled, setGoogleEnabled] = React.useState(false);

  const banner = notice ?? readNotice(search);

  /* Stays false when the API has no Google credentials, so the button is
     rendered in a disabled state instead of sending the visitor to a dead
     OAuth start. */
  React.useEffect(() => {
    let cancelled = false;

    apiFetch<{ google: boolean }>("/auth/providers")
      .then((data) => {
        if (!cancelled) setGoogleEnabled(Boolean(data.google));
      })
      .catch(() => {
        if (!cancelled) setGoogleEnabled(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const update =
    (key: "name" | "email" | "password") => (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;
      if (key === "name") setName(value);
      else if (key === "email") setEmail(value);
      else setPassword(value);

      setFieldErrors((previous) => {
        if (!previous[key]) return previous;
        const rest = { ...previous };
        delete rest[key];
        return rest;
      });
    };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    setPending("form");
    setFieldErrors({});
    setNotice(null);

    try {
      const body = isSignup
        ? { name: name.trim(), email: email.trim(), password }
        : { email: email.trim(), password };

      await apiFetch<{ user: PublicUser }>(isSignup ? "/auth/signup" : "/auth/login", {
        method: "POST",
        body: JSON.stringify(body),
      });

      // Both endpoints set the session cookie, so the visitor lands signed in.
      // Stays pending on purpose: the route is changing, and a spinner is less
      // confusing than a form that briefly looks re-enabled.
      router.replace(destination);
      router.refresh();
    } catch (error) {
      if (error instanceof ApiRequestError) {
        const perField = error.fieldErrors();
        setFieldErrors(perField);
        if (Object.keys(perField).length === 0) setNotice(error.message);
      } else {
        setNotice("Something went wrong. Please try again.");
      }

      setPending(null);
    }
  }

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-[#2c2e34] px-5 py-10 text-white">
      <div className="w-full max-w-[400px]">
        <Link href="/" className="mx-auto mb-6 flex w-fit flex-col items-center gap-2">
          <Image
            src="/hunterz-logo.png"
            alt="Hunterz Car Accessories"
            width={882}
            height={784}
            priority
            className="h-14 w-auto object-contain"
          />
          <span className="font-display text-[11px] uppercase tracking-[0.3em] text-white/45">
            Vijayawada Studio
          </span>
        </Link>

        <div className="rounded-[20px] border border-white/12 bg-[#34373f] p-6 sm:p-9">
          <header className="mb-7 text-center">
            <h1 className="font-display text-[26px] font-semibold uppercase leading-tight tracking-[0.01em]">
              {isSignup ? "Create account" : "Welcome back"}
            </h1>
            <p className="mt-2 text-[14px] text-white/55">
              {isSignup ? "One account for orders, fitting and checkout" : "Sign in to continue"}
            </p>
          </header>

          {banner ? (
            <p
              role="alert"
              className="mb-5 rounded-lg border border-[#e1383f]/45 bg-[#e1383f]/12 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-white/85"
            >
              {banner}
            </p>
          ) : null}

          <form
            onSubmit={onSubmit}
            noValidate
            aria-label={isSignup ? "Create an account" : "Sign in"}
            aria-busy={pending === "form"}
          >
            {isSignup ? (
              <div className="mb-4">
                <label
                  htmlFor="auth-name"
                  className="mb-2 block pl-1 text-[13px] font-medium text-white/75"
                >
                  Full name
                </label>
                <div className="relative">
                  <input
                    id="auth-name"
                    name="name"
                    autoComplete="name"
                    placeholder="Ramesh Kumar"
                    value={name}
                    onChange={update("name")}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? "auth-name-error" : undefined}
                    disabled={pending !== null}
                    required
                    className={INPUT}
                  />
                  <User
                    aria-hidden
                    className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-white/40"
                  />
                </div>
                {fieldErrors.name ? (
                  <p id="auth-name-error" className="mt-1.5 pl-1 text-[11.5px] text-[#ff9a9c]">
                    {fieldErrors.name}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div>
              <label
                htmlFor="auth-email"
                className="mb-2 block pl-1 text-[13px] font-medium text-white/75"
              >
                Email
              </label>
              <div className="relative">
                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={update("email")}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "auth-email-error" : undefined}
                  disabled={pending !== null}
                  required
                  className={INPUT}
                />
                <Mail
                  aria-hidden
                  className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-white/40"
                />
              </div>
              {fieldErrors.email ? (
                <p id="auth-email-error" className="mt-1.5 pl-1 text-[11.5px] text-[#ff9a9c]">
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>

            <div className="mt-4">
              <label
                htmlFor="auth-password"
                className="mb-2 block pl-1 text-[13px] font-medium text-white/75"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  placeholder={isSignup ? "At least 8 characters" : "Your password"}
                  value={password}
                  onChange={update("password")}
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={
                    fieldErrors.password
                      ? "auth-password-error"
                      : isSignup
                        ? "auth-password-hint"
                        : undefined
                  }
                  disabled={pending !== null}
                  required
                  className={`${INPUT} pr-12`}
                />
                <Lock
                  aria-hidden
                  className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-white/40"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-white/50 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  {showPassword ? (
                    <EyeOff className="size-[18px]" />
                  ) : (
                    <Eye className="size-[18px]" />
                  )}
                </button>
              </div>
              {fieldErrors.password ? (
                <p id="auth-password-error" className="mt-1.5 pl-1 text-[11.5px] text-[#ff9a9c]">
                  {fieldErrors.password}
                </p>
              ) : isSignup ? (
                <p
                  id="auth-password-hint"
                  className={`mt-1.5 pl-1 text-[11.5px] ${
                    password.length >= 8 ? "text-[#8ed49a]" : "text-white/35"
                  }`}
                >
                  {password.length >= 8 ? "Good — that's long enough" : "At least 8 characters"}
                </p>
              ) : null}
            </div>

            {!isSignup ? (
              <div className="mt-3 flex justify-end">
                <a
                  href={FORGOT_PASSWORD}
                  className="rounded-md text-[13px] font-medium text-white/65 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                >
                  Forgot password?
                </a>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={pending !== null}
              className="mt-6 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#e1383f] text-[15px] font-semibold text-white transition-colors hover:bg-[#ee4a50] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#34373f] disabled:cursor-default disabled:opacity-70"
            >
              {pending === "form" ? (
                <>
                  <LoaderCircle aria-hidden className="size-[18px] animate-spin" />
                  {isSignup ? "Creating account" : "Signing in"}
                </>
              ) : isSignup ? (
                "Create account"
              ) : (
                "Sign in"
              )}
            </button>

            <div className="my-6 flex items-center gap-3 text-[12.5px] text-white/40">
              <span aria-hidden className="h-px flex-1 bg-white/15" />
              or continue with
              <span aria-hidden className="h-px flex-1 bg-white/15" />
            </div>

            <button
              type="button"
              disabled={pending !== null || !googleEnabled}
              title={
                googleEnabled
                  ? undefined
                  : "Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in backend/.env to enable this"
              }
              onClick={() => {
                setPending("google");
                window.location.assign(GOOGLE_LINK(destination));
              }}
              className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/5 text-[14px] font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-white/5"
            >
              {pending === "google" ? (
                <LoaderCircle aria-hidden className="size-[18px] animate-spin" />
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden className="size-[18px] shrink-0">
                  <path
                    d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                    fill="currentColor"
                  />
                </svg>
              )}
              Continue with Google
            </button>

            {googleEnabled ? null : (
              <p className="mt-2 text-center text-[11px] text-white/35">
                Google sign-in isn&apos;t set up yet.
              </p>
            )}
          </form>
        </div>

        <p className="mt-6 text-center text-[13px] text-white/50">
          {isSignup ? "Already have an account? " : "Don't have an account? "}
          <Link
            href={`${isSignup ? "/login" : "/signup"}?next=${encodeURIComponent(destination)}`}
            className="font-semibold text-white underline underline-offset-4"
          >
            {isSignup ? "Sign in" : "Sign up"}
          </Link>
        </p>

        <Link
          href="/"
          className="mt-4 block text-center text-[10.5px] uppercase tracking-[0.24em] text-white/35 transition-colors hover:text-white/70"
        >
          Back to store
        </Link>
      </div>
    </main>
  );
}

export default AuthPanel;
