"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LoaderCircle, Lock, Mail, User } from "lucide-react";
import { ApiRequestError, apiFetch, safeNextPath } from "@/lib/api";
import { GOOGLE_LINK, readNext, readNotice, useUrlSearch } from "@/lib/auth-client";
import { isStaff, type PublicUser } from "@/lib/types";
import { rememberAccount } from "./account-nav";

const INPUT =
  "h-12 w-full rounded-xl border border-white/[0.18] bg-black/25 pl-11 pr-4 text-[15.5px] text-white caret-white outline-none backdrop-blur-md transition-all placeholder:text-white/40 hover:border-white/30 focus:border-flame-400/80 focus:bg-black/35 focus:ring-2 focus:ring-flame-500/25 [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff] [&:-webkit-autofill]:shadow-[inset_0_0_0_100px_#232428]";

const FORGOT_PASSWORD =
  "mailto:hunterzvijaywada@gmail.com?subject=Password%20reset%20request";

type Mode = "login" | "signup";
type Pending = "form" | "google" | null;

export function AuthPanel({ mode }: { mode: Mode }) {
  const router = useRouter();
  const isSignup = mode === "signup";

  const search = useUrlSearch();
  const rawDestination = safeNextPath(readNext(search) ?? "/", "/");
  // Never loop back to an auth page or jump to a mid/footer section hash after auth.
  const destination =
    rawDestination.startsWith("/login") || rawDestination.startsWith("/signup")
      ? "/"
      : rawDestination.split("#")[0] || "/";

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [notice, setNotice] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState<Pending>(null);
  const [showPassword, setShowPassword] = React.useState(false);
  const [googleEnabled, setGoogleEnabled] = React.useState(false);

  const banner = notice ?? readNotice(search);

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

      const { user } = await apiFetch<{ user: PublicUser }>(
        isSignup ? "/auth/signup" : "/auth/login",
        {
          method: "POST",
          body: JSON.stringify(body),
        },
      );

      rememberAccount(user);

      // Staff and admin accounts enter the Admin Panel right after sign-in unless
      // they explicitly requested another storefront destination. Jump scroll to top
      // instantaneously before replacing the route so the page always opens at the
      // Hero Navbar rather than restoring a scrolled/footer position.
      const target = isStaff(user) && destination === "/" ? "/admin" : destination;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      router.replace(target, { scroll: true });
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
    <main className="relative isolate flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#1f2023_0%,#292a2e_42%,#242529_76%,#1d1e21_100%)] px-5 py-10 text-white">
      {/* Warm Charcoal Studio Grid + Flame-Orange Glass Refraction Orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:56px_56px]" />
        <div className="absolute -left-24 top-[-10%] h-[420px] w-[420px] rounded-full bg-flame-500/20 blur-[110px]" />
        <div className="absolute -right-24 bottom-[-12%] h-[440px] w-[440px] rounded-full bg-flame-400/15 blur-[120px]" />
      </div>

      <div className="w-full max-w-[440px]">
        <Link href="/" className="mx-auto mb-6 flex w-fit flex-col items-center gap-2">
          <Image
            src="/hunterz-logo.png"
            alt="Hunterz Car Accessories"
            width={882}
            height={784}
            priority
            className="h-14 w-auto object-contain drop-shadow-[0_10px_22px_rgba(255,106,18,0.28)]"
          />
          <span className="font-display text-[12px] font-semibold uppercase tracking-[0.28em] text-flame-300/85">
            Vijayawada Studio
          </span>
        </Link>

        <div className="relative overflow-hidden rounded-[26px] border border-white/[0.18] bg-[linear-gradient(148deg,rgba(255,255,255,0.12)_0%,rgba(255,185,130,0.06)_36%,rgba(30,31,35,0.58)_100%)] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_28px_64px_-22px_rgba(0,0,0,0.72),0_10px_30px_-14px_rgba(255,106,18,0.24)] backdrop-blur-2xl sm:p-9">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-400/75 to-transparent"
          />

          <header className="mb-7 text-center">
            <h1 className="inline-block bg-gradient-to-b from-white via-[#f7ede4] to-flame-300 bg-clip-text font-display text-[30px] font-bold uppercase leading-tight tracking-[0.02em] text-transparent">
              {isSignup ? "Create account" : "Welcome back"}
            </h1>
            <div
              aria-hidden
              className="mx-auto mt-2.5 h-[3px] w-20 rounded-full bg-gradient-to-r from-flame-500 via-flame-300 to-transparent shadow-[0_0_12px_rgba(255,106,18,0.75)]"
            />
            <p className="mt-3 text-[15px] text-white/70">
              {isSignup
                ? "One account for orders, fitting and checkout"
                : "Sign in to access your dashboard & bookings"}
            </p>
          </header>

          {banner ? (
            <p
              role="alert"
              className="mb-5 rounded-xl border border-flame-400/50 bg-flame-500/15 px-4 py-3 text-[13.5px] leading-relaxed text-flame-100 backdrop-blur-md"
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
                  className="mb-2 block pl-1 text-[13px] font-semibold uppercase tracking-[0.12em] text-flame-300/90"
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
                    className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-flame-300/65"
                  />
                </div>
                {fieldErrors.name ? (
                  <p id="auth-name-error" className="mt-1.5 pl-1 text-[12.5px] text-red-300">
                    {fieldErrors.name}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div>
              <label
                htmlFor="auth-email"
                className="mb-2 block pl-1 text-[13px] font-semibold uppercase tracking-[0.12em] text-flame-300/90"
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
                  className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-flame-300/65"
                />
              </div>
              {fieldErrors.email ? (
                <p id="auth-email-error" className="mt-1.5 pl-1 text-[12.5px] text-red-300">
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>

            <div className="mt-4">
              <label
                htmlFor="auth-password"
                className="mb-2 block pl-1 text-[13px] font-semibold uppercase tracking-[0.12em] text-flame-300/90"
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
                  className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-flame-300/65"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-white/60 transition-colors hover:text-flame-300 focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame-400/60"
                >
                  {showPassword ? (
                    <EyeOff className="size-[18px]" />
                  ) : (
                    <Eye className="size-[18px]" />
                  )}
                </button>
              </div>
              {fieldErrors.password ? (
                <p id="auth-password-error" className="mt-1.5 pl-1 text-[12.5px] text-red-300">
                  {fieldErrors.password}
                </p>
              ) : isSignup ? (
                <p
                  id="auth-password-hint"
                  className={`mt-1.5 pl-1 text-[12.5px] ${
                    password.length >= 8 ? "text-emerald-300" : "text-white/45"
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
                  className="rounded-md text-[13.5px] font-medium text-flame-300/90 underline decoration-flame-400/60 decoration-[1.5px] underline-offset-[4px] transition-colors hover:text-flame-200 hover:decoration-flame-300"
                >
                  Forgot password?
                </a>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={pending !== null}
              className="mt-6 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e2540a] via-[#ff6a12] to-[#ff8f45] text-[15.5px] font-bold uppercase tracking-[0.08em] text-[#0c0a09] shadow-[inset_0_1px_0_rgba(255,240,225,0.45),0_12px_28px_-8px_rgba(255,106,18,0.68)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame-300 disabled:cursor-default disabled:opacity-70"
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

            <div className="my-6 flex items-center gap-3 text-[13px] text-white/50">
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
              className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full border border-white/[0.18] bg-white/[0.07] text-[14.5px] font-semibold text-white backdrop-blur-md transition-all hover:border-flame-400/50 hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame-300 disabled:cursor-not-allowed disabled:opacity-45"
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
              <p className="mt-2.5 text-center text-[12px] text-white/45">
                Google sign-in isn&apos;t set up yet.
              </p>
            )}
          </form>
        </div>

        <p className="mt-6 text-center text-[14.5px] text-white/65">
          {isSignup ? "Already have an account? " : "Don't have an account? "}
          <Link
            href={`${isSignup ? "/login" : "/signup"}?next=${encodeURIComponent(destination)}`}
            className="font-semibold text-flame-300 underline decoration-flame-400/75 decoration-2 underline-offset-[5px] hover:text-flame-200"
          >
            {isSignup ? "Sign in" : "Sign up"}
          </Link>
        </p>

        <Link
          href="/"
          className="mt-4 block text-center text-[12.5px] font-semibold uppercase tracking-[0.2em] text-white/60 underline decoration-white/25 underline-offset-[5px] transition-colors hover:text-flame-300 hover:decoration-flame-400"
        >
          Back to store
        </Link>
      </div>
    </main>
  );
}

export default AuthPanel;
