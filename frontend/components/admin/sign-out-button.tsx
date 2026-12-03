"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, LogOut } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/utils";

/**
 * Clears the session server-side and navigates to the admin login page.
 */
export function SignOutButton({ className }: { className?: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function signOut() {
    setPending(true);

    try {
      await apiFetch("/auth/logout", { method: "POST" });
    } catch {
      // Even if the call fails, drop the client-side session view.
    }

    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={signOut}
      disabled={pending}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-white/[0.16] bg-white/[0.06] px-3.5 py-1.5 text-[12.5px] font-semibold text-white/80 backdrop-blur-md transition-all hover:border-flame-400/55 hover:bg-flame-500/15 hover:text-flame-200 disabled:opacity-50",
        className,
      )}
    >
      {pending ? (
        <Loader2 aria-hidden className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <LogOut aria-hidden className="h-3.5 w-3.5 text-flame-300" />
      )}
      Sign out
    </button>
  );
}
