import { cache } from "react";
import { cookies } from "next/headers";
import { internalApi } from "./api-origin";
import type { Order } from "./types";

/**
 * The signed-in shopper's own bookings, read server-side with their session
 * cookie. `GET /orders` refuses anonymous callers, so a null here means either
 * "not signed in" (the caller checks the account first) or "the API is down";
 * both render as a plain notice rather than an error page.
 *
 * `cache()` is the same trick the admin screens use: the hero and the list are
 * in one render pass and must not disagree about how many orders there are.
 */
export const getMyOrders = cache(async (): Promise<Order[] | null> => {
  const cookieHeader = (await cookies()).toString();

  try {
    const response = await fetch(internalApi("/orders?take=50"), {
      headers: { cookie: cookieHeader },
      cache: "no-store",
    });

    if (!response.ok) return null;

    const data = (await response.json()) as { orders?: Order[] };

    return data.orders ?? null;
  } catch {
    return null;
  }
});
