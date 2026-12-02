import { Suspense, type ReactNode } from "react";
import { AdminChrome } from "@/components/admin/admin-chrome";
import { requireStaff } from "@/lib/auth-server";

/**
 * The guard reads the session cookie, which with `cacheComponents` is request
 * data and therefore cannot be part of the prerendered shell. Putting the gate
 * inside `<Suspense>` is what keeps the rest of the route buildable, and it
 * also means the redirect happens before any admin markup is streamed.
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
    <div className="grid min-h-screen place-items-center bg-background text-foreground">
      <div className="flex flex-col items-center gap-3">
        <span
          aria-hidden
          className="h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-flame-500"
        />
        <p className="text-[10px] uppercase tracking-[0.28em] text-white/30">Checking session</p>
      </div>
    </div>
  );
}
