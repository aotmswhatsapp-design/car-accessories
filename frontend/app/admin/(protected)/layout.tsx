import { Suspense, type ReactNode } from "react";
import { AdminChrome } from "@/components/admin/admin-chrome";
import { requireStaff } from "@/lib/auth-server";

/**
 * The guard reads the session cookie, which with `cacheComponents` is request
 * data and therefore cannot be part of the prerendered shell. Putting the gate
 * inside `<Suspense>` keeps the rest of the route buildable, and redirects
 * before any admin markup is streamed.
 */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<AdminLoadingShell />}>
      <AdminGate>{children}</AdminGate>
    </Suspense>
  );
}

async function AdminGate({ children }: { children: ReactNode }) {
  const user = await requireStaff("/admin");

  return <AdminChrome user={user}>{children}</AdminChrome>;
}

function AdminLoadingShell() {
  return (
    <div className="grid min-h-screen place-items-center bg-[linear-gradient(180deg,#1f2023_0%,#292a2e_45%,#1d1e21_100%)] text-white">
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-white/[0.16] bg-white/[0.06] px-10 py-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_20px_44px_-18px_rgba(0,0,0,0.6)] backdrop-blur-xl">
        <span
          aria-hidden
          className="h-10 w-10 animate-spin rounded-full border-2 border-white/15 border-t-flame-400"
        />
        <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-flame-300">
          Loading Admin Panel
        </p>
      </div>
    </div>
  );
}
