"use client";

import * as React from "react";
import { AlertCircle, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;

  return (
    <p id={id} className="flex items-start gap-1.5 text-[11px] leading-snug text-destructive">
      <AlertCircle aria-hidden className="mt-px h-3 w-3 shrink-0" />
      {children}
    </p>
  );
}

export function FormBanner({
  tone = "error",
  children,
}: {
  tone?: "error" | "success";
  children: React.ReactNode;
}) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      aria-live="polite"
      className={cn(
        "flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-[12.5px] leading-relaxed",
        tone === "error"
          ? "border-destructive/35 bg-destructive/10 text-red-200"
          : "border-emerald-500/30 bg-emerald-500/10 text-emerald-200",
      )}
    >
      <AlertCircle aria-hidden className="mt-0.5 h-4 w-4 shrink-0 opacity-80" />
      <span>{children}</span>
    </div>
  );
}

export function FieldCheck({ show, children }: { show: boolean; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "flex items-center gap-1.5 text-[11px]",
        show ? "text-emerald-300" : "text-muted-foreground",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "grid h-3.5 w-3.5 place-items-center rounded-full border",
          show ? "border-emerald-400/60 bg-emerald-500/20" : "border-white/15",
        )}
      >
        {show ? <Check className="h-2.5 w-2.5" strokeWidth={3} /> : null}
      </span>
      {children}
    </span>
  );
}
