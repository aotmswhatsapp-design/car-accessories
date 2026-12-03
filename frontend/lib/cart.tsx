"use client";

import { useMemo, useSyncExternalStore } from "react";

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  image: string | null;
  /** Paise. Display only — the API recomputes every price when the booking is placed. */
  price: number;
  fittingCharge: number;
  quantity: number;
  /** Stock cap, or 10 when the product is made to order. */
  maxQuantity: number;
};

const STORAGE_KEY = "hunterz-cart-v1";
const EMPTY: CartItem[] = [];
const MAX_PER_LINE = 10;

/**
 * The cart lives outside React so the navbar badge, the shop grid and the cart
 * page all read the same list without a provider tree. `useSyncExternalStore`
 * is what keeps it hydration-safe: the server and the first client render see
 * an empty cart, then the stored one is read from localStorage.
 */
let items: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;

  return (
    typeof item.productId === "string" &&
    typeof item.slug === "string" &&
    typeof item.name === "string" &&
    typeof item.price === "number" &&
    typeof item.quantity === "number"
  );
}

function normalize(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return EMPTY;

  return raw.filter(isCartItem).map((item) => {
    const maxQuantity =
      typeof item.maxQuantity === "number" && item.maxQuantity > 0
        ? Math.min(Math.round(item.maxQuantity), MAX_PER_LINE)
        : MAX_PER_LINE;

    return {
      productId: item.productId,
      slug: item.slug,
      name: item.name,
      image: typeof item.image === "string" ? item.image : null,
      price: Math.max(0, Math.round(item.price)),
      fittingCharge:
        typeof item.fittingCharge === "number" ? Math.max(0, Math.round(item.fittingCharge)) : 0,
      quantity: Math.min(Math.max(1, Math.round(item.quantity)), maxQuantity),
      maxQuantity,
    };
  });
}

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) items = normalize(JSON.parse(raw));
  } catch {
    items = EMPTY;
  }
}

function emit() {
  for (const listener of listeners) listener();
}

function persist() {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Private mode with storage disabled: the cart simply lasts for this page.
  }
}

function commit(next: CartItem[]) {
  items = next;
  persist();
  emit();
}

function subscribe(listener: () => void) {
  ensureLoaded();
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  ensureLoaded();
  return items;
}

function getServerSnapshot() {
  return EMPTY;
}

function add(incoming: Omit<CartItem, "quantity">, quantity = 1) {
  ensureLoaded();

  const cap = Math.min(Math.max(1, incoming.maxQuantity), MAX_PER_LINE);
  const existing = items.find((item) => item.productId === incoming.productId);

  if (existing) {
    commit(
      items.map((item) =>
        item.productId === incoming.productId
          ? { ...item, ...incoming, quantity: Math.min(item.quantity + quantity, cap) }
          : item,
      ),
    );
    return;
  }

  commit([...items, { ...incoming, quantity: Math.min(Math.max(1, quantity), cap) }]);
}

function setQuantity(productId: string, quantity: number) {
  ensureLoaded();

  commit(
    items.map((item) =>
      item.productId === productId
        ? { ...item, quantity: Math.min(Math.max(1, Math.round(quantity)), item.maxQuantity) }
        : item,
    ),
  );
}

function remove(productId: string) {
  ensureLoaded();
  commit(items.filter((item) => item.productId !== productId));
}

function clear() {
  loaded = true;
  commit(EMPTY);
}

/* Another tab changing the cart should not leave this one stale. */
if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY) return;
    loaded = false;
    ensureLoaded();
    emit();
  });
}

export function useCart() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return useMemo(() => {
    const subtotal = snapshot.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const fitting = snapshot.reduce(
      (sum, item) => sum + item.fittingCharge * item.quantity,
      0,
    );

    return {
      items: snapshot,
      count: snapshot.reduce((sum, item) => sum + item.quantity, 0),
      subtotal,
      fitting,
      total: subtotal + fitting,
      add,
      setQuantity,
      remove,
      clear,
    };
  }, [snapshot]);
}

/** Counted stock caps the line (0 means sold out); made-to-order products allow ten. */
export function cartCap(trackStock: boolean, stock: number): number {
  return trackStock ? Math.min(stock, MAX_PER_LINE) : MAX_PER_LINE;
}
