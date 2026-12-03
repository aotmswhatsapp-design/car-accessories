"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href?: string;
  icon: ReactNode;
  /** Rendered as a muted chip when the screen does not exist yet. */
  soon?: boolean;
};

const iconProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-4 w-4",
};

const nav: NavItem[] = [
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
    label: "Orders",
    soon: true,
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

/** Sidebar links. Client-side only so the current section can be highlighted. */
export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin sections" className="px-3 pb-4 lg:px-3">
      <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
        {nav.map((item) => {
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

          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.label} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-3 py-2.5 text-[12.5px] transition-colors",
                  active
                    ? "bg-flame-500/10 font-medium text-flame-200 ring-1 ring-inset ring-flame-500/25"
                    : "text-white/55 hover:bg-white/5 hover:text-white/85",
                )}
              >
                {item.icon}
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default AdminNav;
