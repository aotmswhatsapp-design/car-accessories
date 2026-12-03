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
  href: string;
  icon: ReactNode;
  badge?: number;
  /** Amber marks a warning (low stock); flame marks work waiting on staff. */
  badgeTone?: "flame" | "amber";
};

/**
 * Sidebar navigation. A client component purely so the active section follows
 * `usePathname()` — with the links rendered on the server, every item either had
 * to look active or none did.
 */
export function AdminNav({
  newEnquiries,
  newOrders,
  lowStock,
}: {
  newEnquiries: number;
  newOrders: number;
  lowStock: number;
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
      badge: lowStock,
      badgeTone: "amber",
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
      label: "Customers",
      href: "/admin/customers",
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden {...iconProps}>
          <circle cx="12" cy="8.2" r="3.4" />
          <path d="M4.8 20.5c.6-3.6 3.6-5.6 7.2-5.6s6.6 2 7.2 5.6" />
        </svg>
      ),
    },
    {
      label: "Categories",
      href: "/admin/categories",
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden {...iconProps}>
          <path d="M4 6.5h16M4 12h16M4 17.5h10" />
        </svg>
      ),
    },
    {
      label: "Coupons",
      href: "/admin/coupons",
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden {...iconProps}>
          <path d="M3.5 8.5V6.5h17v2a2 2 0 0 0 0 4v2h-17v-2a2 2 0 0 0 0-4Z" />
          <path d="M9.5 9.5v5" strokeDasharray="1 2.4" />
        </svg>
      ),
    },
    {
      label: "Settings",
      href: "/admin/settings",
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
                  <span
                    className={cn(
                      "ml-auto rounded-full px-1.5 py-0.5 text-[9px] font-semibold leading-none",
                      item.badgeTone === "amber"
                        ? "bg-amber-400 text-ink-950"
                        : "bg-flame-500 text-ink-950",
                    )}
                  >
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
