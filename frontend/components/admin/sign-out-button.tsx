"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";

/**
 * Clears the session server-side and then hard-navigates to the login page.
 * `router.replace` keeps the signed-out admin page out of the history stack.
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
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className={className}
      onClick={signOut}
      disabled={pending}
    >
      {pending ? (
        <Loader2 aria-hidden className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <LogOut aria-hidden className="h-3.5 w-3.5" />
      )}
      Sign out
    </Button>
  );
}
