import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Overview | Hunterz Admin",
  robots: { index: false, follow: false },
};

const stats = [
  { label: "Active products", value: "—", note: "Catalogue arrives next" },
  { label: "Orders today", value: "—", note: "Checkout arrives after catalogue" },
  { label: "Pending payments", value: "—", note: "Needs Razorpay keys" },
  { label: "Low stock", value: "—", note: "Tracked per product" },
];

const live = [
  "Staff sign-in with a first-party session cookie",
  "Google sign-in and email + password on one account model",
  "Role checks: ADMIN, STAFF and CUSTOMER",
  "Image upload to Supabase Storage, optimised to WebP on the way in",
  "Requests rate-limited, origin-checked and written to an audit log",
];

const next = [
  "Categories and products with price + fitting charge",
  "Product photos with reorder and pick-a-primary",
  "Public shop, cart and checkout",
  "Razorpay payment and order management",
];

export default function AdminOverviewPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <span className="text-[9px] font-semibold uppercase tracking-[0.32em] text-flame-400">
          Control panel
        </span>
        <h1 className="font-display text-[clamp(1.8rem,3vw,2.4rem)] font-medium uppercase leading-none tracking-[0.01em]">
          Overview
        </h1>
        <p className="max-w-xl text-[13px] leading-relaxed text-muted-foreground">
          You are signed in. The panel below is the foundation everything else attaches to — the
          catalogue, orders and payments plug into this same authenticated shell.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-ink-900/50 p-4 transition-colors hover:border-flame-500/25"
          >
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">
              {stat.label}
            </p>
            <p className="mt-3 font-display text-3xl leading-none text-white/85">{stat.value}</p>
            <p className="mt-2 text-[10px] leading-relaxed text-white/25">{stat.note}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <section className="rounded-xl border border-border bg-ink-900/40 p-5">
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-emerald-300/80">
            Working now
          </h2>
          <ul className="mt-4 space-y-3">
            {live.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-white/65">
                <span
                  aria-hidden
                  className="mt-1.5 grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border border-emerald-400/50 bg-emerald-500/15 text-[8px] text-emerald-300"
                >
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-ink-900/40 p-5">
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-flame-400/80">
            Next up
          </h2>
          <ul className="mt-4 space-y-3">
            {next.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-white/45">
                <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/25" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-xl border border-flame-500/20 bg-flame-500/[0.04] p-5">
        <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-flame-300">
          First run
        </h2>
        <p className="mt-3 max-w-2xl text-[12.5px] leading-relaxed text-white/60">
          The admin account comes from the seed, not from a sign-up form: run{" "}
          <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-[11px] text-flame-200">
            npm run db:seed
          </code>{" "}
          in <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-[11px] text-flame-200">backend/</code>{" "}
          and sign in with the <code className="font-mono text-[11px] text-white/50">SEED_ADMIN_EMAIL</code>{" "}
          and <code className="font-mono text-[11px] text-white/50">SEED_ADMIN_PASSWORD</code> from your{" "}
          <code className="font-mono text-[11px] text-white/50">.env</code>.
        </p>
        <Link
          href="/"
          className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-flame-300 transition-colors hover:text-flame-200"
        >
          Open the storefront <span aria-hidden>↗</span>
        </Link>
      </section>
    </div>
  );
}
