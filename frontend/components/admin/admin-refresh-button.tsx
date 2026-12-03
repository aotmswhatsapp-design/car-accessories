"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Re-fetches live database records for the current admin screen on demand.
 */
export function AdminRefreshButton({ className }: { className?: string }) {
  const router = useRouter();
  const [isPending, startTransition] = React.useTransition();

  const handleRefresh = () => {
    startTransition(() => {
      router.refresh();
    });
  };

  return (
    <button
      type="button"
      onClick={handleRefresh}
      disabled={isPending}
      aria-label="Refresh live database data"
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/[0.18] bg-white/[0.07] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.11em] text-white/85 backdrop-blur-md transition-all duration-200 hover:border-flame-400/55 hover:bg-flame-500/15 hover:text-flame-200 disabled:opacity-60",
        className,
      )}
    >
      <RefreshCw aria-hidden className={cn("h-3.5 w-3.5 text-flame-300", isPending && "animate-spin")} />
      {isPending ? "Syncing…" : "Refresh DB"}
    </button>
  );
}
