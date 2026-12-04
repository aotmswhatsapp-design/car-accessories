"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldCheck, FieldError, FormBanner } from "@/components/ui/field-feedback";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ApiRequestError, apiFetch, safeNextPath } from "@/lib/api";
import { GOOGLE_LINK, readNext, readNotice, useUrlSearch } from "@/lib/auth-client";
import { isStaff, type PublicUser, type Role } from "@/lib/types";
import { cn } from "@/lib/utils";
import { rememberAccount } from "./account-nav";

export type AuthFormProps = {
  mode?: "login" | "signup";
  /** Where to land after a successful sign-in. Must be a same-site path. */
  next?: string;
  /** When set, a signed-in user without one of these roles is signed back out. */
  allowedRoles?: Role[];
  showSignupLink?: boolean;
  showForgotPassword?: boolean;
  className?: string;
};

type Values = { name: string; email: string; password: string };

/**
 * An OAuth round-trip that failed lands back here with `?error=…`, and the
 * navbar's "Sign in" link carries `?next=…` so the visitor returns to the page
 * they were reading — both are read from the URL in `@/lib/auth-client`.
 */
export function AuthForm({
  mode = "login",
  next = "/",
  allowedRoles,
  showSignupLink = true,
  showForgotPassword = true,
  className,
}: AuthFormProps) {
  const router = useRouter();
  const isSignup = mode === "signup";

  const [values, setValues] = React.useState<Values>({ name: "", email: "", password: "" });
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [notice, setNotice] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);
  const [googleEnabled, setGoogleEnabled] = React.useState(false);
  const [revealPassword, setRevealPassword] = React.useState(false);

  // `?next=` in the address bar wins over the page's own default, so the
  // navbar's "Sign in" lands the visitor back on the page they were reading.
  const search = useUrlSearch();
  const rawDestination = safeNextPath(readNext(search) ?? next, "/");
  const destination =
    rawDestination.startsWith("/login") || rawDestination.startsWith("/signup")
      ? "/"
      : rawDestination.split("#")[0] || "/";
  const urlNotice = readNotice(search);
  const banner = notice ?? urlNotice;

  /* The Google button is only offered when the backend has credentials for it. */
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

  const update = (key: keyof Values) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setValues((previous) => ({ ...previous, [key]: value }));
    setFieldErrors((previous) => {
      if (!previous[key]) return previous;
      const { [key]: _removed, ...rest } = previous;
      return rest;
    });
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setFieldErrors({});
    setNotice(null);

    try {
      const body = isSignup
        ? { name: values.name.trim(), email: values.email.trim(), password: values.password }
        : { email: values.email.trim(), password: values.password };

      const { user } = await apiFetch<{ user: PublicUser }>(
        isSignup ? "/auth/signup" : "/auth/login",
        { method: "POST", body: JSON.stringify(body) },
      );

      if (allowedRoles && !allowedRoles.includes(user.role)) {
        // The cookie is already set — clear it so the visitor is not left in a
        // half-authenticated state that the admin guard keeps bouncing.
        await apiFetch("/auth/logout", { method: "POST" }).catch(() => undefined);
        rememberAccount(null);
        setNotice("This account does not have staff access to the admin panel.");
        setPending(false);
        return;
      }

      // Paint the navbar chip before the route changes. The destination's
      // account slot starts as its fallback, which reads this cache; without
      // seeding, it shows the "Sign in" pill this tab cached while signed out
      // until the server streams the user back.
      rememberAccount(user);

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

      setPending(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn("flex flex-col gap-6", className)}
      aria-label={isSignup ? "Create an account" : "Sign in"}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-5"
      >
        <header className="flex flex-col gap-2">
          <h1 className="inline-block w-fit bg-gradient-to-b from-white via-[#f7ede4] to-flame-300 bg-clip-text font-display text-[32px] font-bold uppercase leading-none tracking-[0.02em] text-transparent">
            {isSignup ? "Create Account" : "Welcome Back"}
          </h1>
          <div
            aria-hidden
            className="h-[3px] w-20 rounded-full bg-gradient-to-r from-flame-500 via-flame-300 to-transparent shadow-[0_0_12px_rgba(255,106,18,0.75)]"
          />
          <p className="mt-1 text-[15px] leading-relaxed text-white/70">
            {isSignup
              ? "One account for orders, fitting history and faster checkout."
              : "Log in with your staff account to enter the Admin Panel."}
          </p>
        </header>

        {banner ? <FormBanner>{banner}</FormBanner> : null}

        {googleEnabled ? (
          <>
            <Button
              type="button"
              variant="outline"
              className="h-11 w-full font-medium"
              onClick={() => window.location.assign(GOOGLE_LINK(destination))}
            >
              <svg viewBox="0 0 24 24" aria-hidden className="mr-2 h-4 w-4">
                <path
                  d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                  fill="currentColor"
                />
              </svg>
              Continue with Google
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-[0.28em]">
                <span className="bg-card px-2.5 text-muted-foreground">or</span>
              </div>
            </div>
          </>
        ) : null}

        <div className="grid gap-4">
          {isSignup ? (
            <div className="space-y-2">
              <Label htmlFor="auth-name">Full name</Label>
              <Input
                id="auth-name"
                name="name"
                autoComplete="name"
                placeholder="Ramesh Kumar"
                value={values.name}
                onChange={update("name")}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? "auth-name-error" : undefined}
                disabled={pending}
                required
              />
              <FieldError id="auth-name-error">{fieldErrors.name}</FieldError>
            </div>
          ) : null}

          <div className="space-y-2">
            <Label htmlFor="auth-email" className="text-[13px] font-semibold uppercase tracking-[0.12em] text-flame-300/90">
              Email
            </Label>
            <Input
              id="auth-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="m@example.com"
              value={values.email}
              onChange={update("email")}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "auth-email-error" : undefined}
              disabled={pending}
              required
              className="h-12 rounded-xl border-white/[0.18] bg-black/25 text-[15.5px] backdrop-blur-md focus-visible:border-flame-400/80"
            />
            <FieldError id="auth-email-error">{fieldErrors.email}</FieldError>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="auth-password" className="text-[13px] font-semibold uppercase tracking-[0.12em] text-flame-300/90">
                Password
              </Label>
              {!isSignup && showForgotPassword ? (
                <a
                  href="mailto:hunterzvijaywada@gmail.com?subject=Password%20reset%20request"
                  className="text-[13px] font-medium text-flame-300/90 underline decoration-flame-400/60 underline-offset-4 transition-colors hover:text-flame-200"
                >
                  Forgot password?
                </a>
              ) : null}
            </div>

            <div className="relative">
              <Input
                id="auth-password"
                name="password"
                type={revealPassword ? "text" : "password"}
                autoComplete={isSignup ? "new-password" : "current-password"}
                placeholder={isSignup ? "At least 8 characters" : "Enter your password"}
                value={values.password}
                onChange={update("password")}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={fieldErrors.password ? "auth-password-error" : undefined}
                disabled={pending}
                required
                className="h-12 rounded-xl border-white/[0.18] bg-black/25 pr-11 text-[15.5px] backdrop-blur-md focus-visible:border-flame-400/80"
              />
              <button
                type="button"
                onClick={() => setRevealPassword((value) => !value)}
                aria-label={revealPassword ? "Hide password" : "Show password"}
                aria-pressed={revealPassword}
                className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {revealPassword ? (
                  <EyeOff aria-hidden className="h-4 w-4" />
                ) : (
                  <Eye aria-hidden className="h-4 w-4" />
                )}
              </button>
            </div>

            <FieldError id="auth-password-error">{fieldErrors.password}</FieldError>

            {isSignup ? (
              <FieldCheck show={values.password.length >= 8}>
                At least 8 characters
              </FieldCheck>
            ) : null}
          </div>
        </div>

        <Button
          type="submit"
          className="h-12 w-full rounded-full bg-gradient-to-r from-[#e2540a] via-[#ff6a12] to-[#ff8f45] text-[15px] font-bold uppercase tracking-[0.1em] text-[#0c0a09] shadow-[inset_0_1px_0_rgba(255,240,225,0.45),0_12px_28px_-8px_rgba(255,106,18,0.68)] hover:brightness-110"
          disabled={pending}
        >
          {pending ? (
            <>
              <Loader2 aria-hidden className="h-4 w-4 animate-spin" />
              {isSignup ? "Creating account…" : "Signing in…"}
            </>
          ) : isSignup ? (
            "Create account"
          ) : (
            "Log in"
          )}
        </Button>

        {showSignupLink || isSignup ? (
          <p className="text-center text-[13px] text-muted-foreground">
            {isSignup ? (
              <>
                Already have an account?{" "}
                <Link
                  href={`/login?next=${encodeURIComponent(destination)}`}
                  className="font-semibold text-foreground underline underline-offset-4"
                >
                  Sign in
                </Link>
              </>
            ) : (
              <>
                Don&apos;t have an account?{" "}
                <Link
                  href={`/signup?next=${encodeURIComponent(destination)}`}
                  className="font-semibold text-foreground underline underline-offset-4"
                >
                  Sign up
                </Link>
              </>
            )}
          </p>
        ) : null}
      </motion.div>
    </form>
  );
}

export default AuthForm;
