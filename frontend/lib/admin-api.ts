import { cache } from "react";
import { cookies } from "next/headers";
import type {
  AdminSummary,
  Category,
  Coupon,
  CustomerDetail,
  CustomerListQuery,
  CustomerListResult,
  Enquiry,
  EnquiryStatus,
  Order,
  OrderListQuery,
  OrderListResult,
  ProductListQuery,
  ProductListResult,
  StoreSettings,
  SummaryRange,
} from "./types";
import { internalApi } from "./api-origin";

/**
 * Server-to-server calls to the API, with the visitor's session cookie
 * forwarded so the same guard that protects the browser protects this fetch.
 * `internalApi` skips the Next proxy hop and is only ever read on the server.
 */

/**
 * Returns null instead of throwing: an admin screen with a broken API should
 * say "can't reach the API", not blow up the whole route.
 */
async function getJson<T>(path: string): Promise<T | null> {
  const cookieHeader = (await cookies()).toString();

  try {
    const response = await fetch(internalApi(path), {
      headers: { cookie: cookieHeader },
      cache: "no-store",
    });

    if (!response.ok) return null;

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

/** Empty values are dropped so the API sees its own defaults, not `q=`. */
function queryString(values: Record<string, string | number | undefined>): string {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(values)) {
    if (value === undefined || value === "") continue;
    params.set(key, String(value));
  }

  const encoded = params.toString();

  return encoded ? `?${encoded}` : "";
}

/**
 * `cache()` so the sidebar badge and the overview tiles share one request:
 * they render in the same pass and must never disagree with each other.
 */
export const getAdminSummary = cache(
  async (range: SummaryRange = "all"): Promise<AdminSummary | null> => {
    return getJson<AdminSummary>(`/admin/summary${queryString({ range })}`);
  },
);

/** Paged catalogue for the products table; filters match the API query. */
export const getProducts = cache(
  async (query: ProductListQuery = {}): Promise<ProductListResult | null> => {
    return getJson<ProductListResult>(
      `/admin/products${queryString({
        status: query.status,
        category: query.category,
        q: query.q,
        stock: query.stock,
        sort: query.sort,
        page: query.page,
        perPage: query.perPage,
      })}`,
    );
  },
);

export const getEnquiries = cache(
  async (status?: EnquiryStatus): Promise<Enquiry[] | null> => {
    const data = await getJson<{ enquiries: Enquiry[] }>(
      `/admin/enquiries${queryString({ status })}`,
    );

    return data?.enquiries ?? null;
  },
);

export const getOrders = cache(
  async (query: OrderListQuery = {}): Promise<OrderListResult | null> => {
    return getJson<OrderListResult>(
      `/admin/orders${queryString({
        status: query.status,
        q: query.q,
        from: query.from,
        to: query.to,
        sort: query.sort,
        page: query.page,
        perPage: query.perPage,
      })}`,
    );
  },
);

/** One booking with its internal notes; staff-only. */
export const getOrder = cache(async (id: string): Promise<Order | null> => {
  const data = await getJson<{ order: Order }>(`/admin/orders/${id}`);

  return data?.order ?? null;
});

export const getCustomers = cache(
  async (query: CustomerListQuery = {}): Promise<CustomerListResult | null> => {
    return getJson<CustomerListResult>(
      `/admin/customers${queryString({
        q: query.q,
        page: query.page,
        perPage: query.perPage,
      })}`,
    );
  },
);

export const getCustomer = cache(async (id: string): Promise<CustomerDetail | null> => {
  return getJson<CustomerDetail>(`/admin/customers/${id}`);
});

export const getAdminCategories = cache(async (): Promise<Category[] | null> => {
  const data = await getJson<{ categories: Category[] }>("/admin/categories");

  return data?.categories ?? null;
});

export const getAdminCoupons = cache(async (): Promise<Coupon[] | null> => {
  const data = await getJson<{ coupons: Coupon[] }>("/admin/coupons");

  return data?.coupons ?? null;
});

export const getAdminSettings = cache(async (): Promise<StoreSettings | null> => {
  return getJson<StoreSettings>("/admin/settings");
});

export type DatabaseHealth = {
  ok: boolean;
  service: string;
  database: "up" | "down";
  uptimeSeconds: number;
  time: string;
};

/** Live backend + Prisma database readiness check (`SELECT 1`). */
export const getDatabaseHealth = cache(async (): Promise<DatabaseHealth | null> => {
  return getJson<DatabaseHealth>("/health");
});
