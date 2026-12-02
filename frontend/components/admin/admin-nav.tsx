"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const iconProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-4 w-4",
};

type NavItem = {
  label: string;
  href?: string;
  icon: ReactNode;
  /** Rendered as a muted chip when the screen does not exist yet. */
  soon?: boolean;
  badge?: number;
};

/**
 * Sidebar navigation. A client component purely so the active section follows
 * `usePathname()` — with the links rendered on the server, every item either had
 * to look active or none did.
 */
export function AdminNav({
  newEnquiries,
  newOrders,
}: {
  newEnquiries: number;
  newOrders: number;
}) {
  const pathname = usePathname();

  const items: NavItem[] = [
    {
      label: "Overview",
      href: "/admin",
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden {...iconProps}>
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1.2" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.2" />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1.2" />
        </svg>
      ),
    },
    {
      label: "Products",
      href: "/admin/products",
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden {...iconProps}>
          <path d="M12 3.5 20 8v8l-8 4.5L4 16V8l8-4.5Z" />
          <path d="M4 8l8 4.5L20 8M12 12.5V20.5" />
        </svg>
      ),
    },
    {
      label: "Enquiries",
      href: "/admin/enquiries",
      badge: newEnquiries,
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden {...iconProps}>
          <path d="M3.5 6.5h17v11h-17z" />
          <path d="m4 7.5 8 5.5 8-5.5" />
        </svg>
      ),
    },
    {
      label: "Orders",
      href: "/admin/orders",
      badge: newOrders,
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden {...iconProps}>
          <path d="M6 3.5h12v17l-2.4-1.6-1.6 1.6-2-1.6-2 1.6-1.6-1.6L6 20.5v-17Z" />
          <path d="M9 8.5h6M9 12.5h6" />
        </svg>
      ),
    },
    {
      label: "Categories",
      soon: true,
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden {...iconProps}>
          <path d="M4 6.5h16M4 12h16M4 17.5h10" />
        </svg>
      ),
    },
    {
      label: "Settings",
      soon: true,
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden {...iconProps}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3.5v2.2M12 18.3v2.2M20.5 12h-2.2M5.7 12H3.5M18 6l-1.6 1.6M7.6 16.4 6 18M18 18l-1.6-1.6M7.6 7.6 6 6" />
        </svg>
      ),
    },
  ];

  return (
    <nav aria-label="Admin sections" className="px-3 pb-4 lg:px-3">
      <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
        {items.map((item) => {
          if (!item.href) {
            return (
              <li key={item.label} className="shrink-0">
                <span className="flex items-center gap-2.5 rounded-md px-3 py-2.5 text-[12.5px] text-white/30">
                  {item.icon}
                  {item.label}
                  <span className="ml-auto hidden rounded border border-white/10 px-1.5 py-0.5 text-[8px] uppercase tracking-[0.12em] text-white/30 lg:inline">
                    Soon
                  </span>
                </span>
              </li>
            );
          }

          // "/admin" would otherwise match every page as a prefix.
          const active =
            item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);

          return (
            <li key={item.label} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-3 py-2.5 text-[12.5px] font-medium transition-colors duration-200",
                  active
                    ? "bg-flame-500/10 text-flame-200 ring-1 ring-inset ring-flame-500/25"
                    : "text-white/55 hover:bg-white/[0.04] hover:text-white",
                )}
              >
                {item.icon}
                {item.label}
                {item.badge ? (
                  <span className="ml-auto rounded-full bg-flame-500 px-1.5 py-0.5 text-[9px] font-semibold leading-none text-ink-950">
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
