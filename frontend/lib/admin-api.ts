import { cache } from "react";
import { cookies } from "next/headers";
import type {
  AdminSummary,
  Category,
  Coupon,
  Enquiry,
  EnquiryStatus,
  Order,
  OrderStatus,
  Product,
  ProductStatus,
  StoreSettings,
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

/**
 * `cache()` so the sidebar badge and the overview tiles share one request:
 * they render in the same pass and must never disagree with each other.
 */
export const getAdminSummary = cache(async (): Promise<AdminSummary | null> => {
  return getJson<AdminSummary>("/admin/summary");
});

export const getProducts = cache(
  async (status?: ProductStatus): Promise<Product[] | null> => {
    const query = status ? `?status=${status}` : "";
    const data = await getJson<{ products: Product[] }>(`/admin/products${query}`);

    return data?.products ?? null;
  },
);

export const getEnquiries = cache(
  async (status?: EnquiryStatus): Promise<Enquiry[] | null> => {
    const query = status ? `?status=${status}` : "";
    const data = await getJson<{ enquiries: Enquiry[] }>(`/admin/enquiries${query}`);

    return data?.enquiries ?? null;
  },
);

export const getOrders = cache(async (status?: OrderStatus): Promise<Order[] | null> => {
  const query = status ? `?status=${status}` : "";
  const data = await getJson<{ orders: Order[] }>(`/admin/orders${query}`);

  return data?.orders ?? null;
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
