"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./AdminShell.module.css";

const iconProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-5 w-5 shrink-0",
};

type NavItem = {
  label: string;
  href: string;
  icon: ReactNode;
  badge?: number;
  badgeTone?: "flame" | "amber";
};

/**
 * Sidebar navigation across all 8 Admin Panel sections:
 * Admin, Products, Enquiries, Orders, Customers, Categories, Coupons, Settings.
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
      label: "Admin",
      href: "/admin",
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden {...iconProps}>
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.4" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1.4" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.4" />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1.4" />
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
    <nav aria-label="Admin sections" className="px-3.5 pb-4 lg:px-4">
      <p className="mb-2.5 hidden px-3 text-[11px] font-bold uppercase tracking-[0.24em] text-white/45 lg:block">
        Navigation
      </p>
      <ul className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {items.map((item) => {
          const active =
            item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);

          return (
            <li key={item.label} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-semibold tracking-[0.02em] transition-all duration-200",
                  active ? styles.navItemActive : styles.navItemIdle,
                )}
              >
                <span className={active ? "text-flame-300" : "text-white/55"}>{item.icon}</span>
                <span
                  className={cn(
                    active &&
                      "underline decoration-flame-400/85 decoration-2 underline-offset-[5px]",
                  )}
                >
                  {item.label}
                </span>
                {item.badge ? (
                  <span
                    className={cn(
                      "ml-auto rounded-full px-2 py-0.5 text-[11px] font-bold leading-none shadow-sm",
                      item.badgeTone === "amber"
                        ? "bg-amber-400 text-[#12100e]"
                        : "bg-gradient-to-r from-[#ff6a12] to-[#ff8f45] text-[#12100e]",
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
