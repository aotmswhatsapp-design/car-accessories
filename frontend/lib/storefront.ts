import type { Category, Order, Product } from "./types";
import { internalApi } from "./api-origin";

/**
 * Public catalogue reads for the storefront. Same pattern as the admin reads:
 * talk to the API directly from the server and return `null` rather than throw,
 * so a shop page renders a notice instead of a stack trace when the API is down.
 *
 * Callers must be inside a `<Suspense>` boundary: `no-store` is what keeps a
 * product added in the dashboard visible on the next page load.
 */
async function getJson<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(internalApi(path), { cache: "no-store" });
    if (!response.ok) return null;

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export async function getCatalogue(take = 60): Promise<Product[] | null> {
  const data = await getJson<{ products: Product[] }>(`/products?take=${take}`);

  return data?.products ?? null;
}

/** Category vocabulary for the storefront filter bar. */
export async function getCategories(): Promise<Category[] | null> {
  const data = await getJson<{ categories: Category[] }>("/categories");

  return data?.categories ?? null;
}

export async function getFeaturedProducts(take = 4): Promise<Product[] | null> {
  const data = await getJson<{ products: Product[] }>(`/products?featured=true&take=${take}`);

  return data?.products ?? null;
}

export async function getProduct(slug: string): Promise<Product | null> {
  const data = await getJson<{ product: Product }>(`/products/${encodeURIComponent(slug)}`);

  return data?.product ?? null;
}

export async function getOrder(code: string): Promise<Order | null> {
  const data = await getJson<{ order: Order }>(`/orders/${encodeURIComponent(code)}`);

  return data?.order ?? null;
}
