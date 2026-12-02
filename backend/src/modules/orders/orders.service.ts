import { Prisma, type Order, type OrderItem, type OrderStatus } from "@prisma/client";
import { randomInt } from "node:crypto";
import { audit, type AuditMeta } from "../../lib/audit";
import { ApiError } from "../../lib/errors";
import { prisma } from "../../lib/prisma";
import { priceCoupon, redeemCoupon, releaseCoupon } from "../coupons/coupons.service";
import { getTaxRatePercent } from "../settings/settings.service";
import type { PlaceOrderInput } from "./orders.schema";

export type OrderItemDto = {
  id: string;
  productId: string | null;
  name: string;
  image: string | null;
  price: number;
  fittingCharge: number;
  quantity: number;
};

export type OrderDto = {
  id: string;
  code: string;
  name: string;
  phone: string;
  email: string | null;
  vehicle: string | null;
  notes: string | null;
  subtotal: number;
  fitting: number;
  couponCode: string | null;
  discount: number;
  /** Whole percent applied to this booking when it was placed. */
  taxRate: number;
  tax: number;
  total: number;
  status: OrderStatus;
  /** Units of this booking are currently held out of stock. */
  stockReduced: boolean;
  handledBy: string | null;
  createdAt: string;
  updatedAt: string;
  items: OrderItemDto[];
};

type OrderRow = Order & { items: OrderItem[]; handledBy?: { name: string } | null };

export function toOrderDto(row: OrderRow): OrderDto {
  return {
    id: row.id,
    code: row.code,
    name: row.name,
    phone: row.phone,
    email: row.email,
    vehicle: row.vehicle,
    notes: row.notes,
    subtotal: row.subtotal,
    fitting: row.fitting,
    couponCode: row.couponCode,
    discount: row.discount,
    taxRate: row.taxRate,
    tax: row.tax,
    total: row.total,
    status: row.status,
    stockReduced: row.stockReduced,
    handledBy: row.handledBy?.name ?? null,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
    items: row.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      name: item.name,
      image: item.image,
      price: item.price,
      fittingCharge: item.fittingCharge,
      quantity: item.quantity,
    })),
  };
}

/** No I/L/O/0/1: the code is read out over the phone and typed by hand. */
const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

function newCode(): string {
  let suffix = "";
  for (let index = 0; index < 5; index += 1) {
    suffix += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)];
  }

  return `HZ-${suffix}`;
}

/**
 * Writes the booking. The cart only supplies ids and quantities; every rupee on
 * the order comes from the product rows at this moment, so a tampered request
 * cannot change the total and a later price edit cannot change history.
 *
 * `customerId` is the signed-in shopper: checkout requires an account, and the
 * booking is filed under it so it appears under "My orders".
 */
export async function placeOrder(
  input: PlaceOrderInput,
  meta: AuditMeta,
  customerId: string,
): Promise<OrderDto> {
  const quantities = new Map<string, number>();

  for (const item of input.items) {
    quantities.set(item.productId, (quantities.get(item.productId) ?? 0) + item.quantity);
  }

  const products = await prisma.product.findMany({
    where: { id: { in: [...quantities.keys()] }, status: "PUBLISHED" },
  });

  if (products.length !== quantities.size) {
    throw ApiError.conflict(
      "PRODUCT_UNAVAILABLE",
      "One of the items in your cart is no longer available. Please review the cart and try again.",
    );
  }

  const byId = new Map(products.map((product) => [product.id, product]));

  const items = [...quantities.entries()].map(([productId, quantity]) => {
    const product = byId.get(productId);
    if (!product) throw ApiError.conflict("PRODUCT_UNAVAILABLE", "That product is no longer available.");

    if (product.stock > 0 && quantity > product.stock) {
      throw ApiError.conflict(
        "OUT_OF_STOCK",
        `Only ${product.stock} × ${product.name} left. Please reduce the quantity or call the shop.`,
        [{ field: "items", message: `${product.name}: ${product.stock} in stock.` }],
      );
    }

    return {
      productId: product.id,
      name: product.name,
      image: product.images[0] ?? null,
      price: product.price,
      fittingCharge: product.fittingCharge,
      quantity,
    };
  });

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const fitting = items.reduce((sum, item) => sum + item.fittingCharge * item.quantity, 0);
  const base = subtotal + fitting;

  // The coupon is re-priced here from its own row: the cart only ever sent a
  // code, so a tampered request cannot invent a discount.
  const applied = input.couponCode ? await priceCoupon(input.couponCode, base) : null;
  const discount = applied?.discount ?? 0;

  const taxRate = await getTaxRatePercent();
  const taxable = base - discount;
  const tax = Math.round((taxable * taxRate) / 100);

  for (let attempt = 0; attempt < 6; attempt += 1) {
    try {
      const order = await prisma.$transaction(
        async (tx) => {
          if (applied) await redeemCoupon(tx, applied.id);

          return tx.order.create({
            data: {
              code: newCode(),
              userId: customerId,
              name: input.name,
              phone: input.phone,
              email: input.email ?? null,
              vehicle: input.vehicle ?? null,
              notes: input.notes ?? null,
              subtotal,
              fitting,
              couponCode: applied?.code ?? null,
              discount,
              taxRate,
              tax,
              total: taxable + tax,
              items: { create: items },
            },
            include: { items: true },
          });
        },
        // The API talks to a pooled Postgres over the internet; the default 5s
        // interactive-transaction budget is not enough for two round trips.
        { maxWait: 15_000, timeout: 30_000 },
      );

      await audit("order.placed", meta, {
        detail: {
          orderId: order.id,
          code: order.code,
          total: order.total,
          discount,
          tax,
          items: items.length,
        },
      });

      return toOrderDto(order);
    } catch (error) {
      // Two shoppers can draw the same short code; only that collision retries.
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") continue;
      throw error;
    }
  }

  throw new Error("could not allocate a unique order code");
}

/**
 * The signed-in shopper's own bookings, newest first. Items are included
 * because the account screen prints exactly what was ordered.
 */
export async function listOrdersForCustomer(
  customerId: string,
  take: number,
): Promise<OrderDto[]> {
  const rows = await prisma.order.findMany({
    where: { userId: customerId },
    orderBy: { createdAt: "desc" },
    take,
    include: { items: true },
  });

  return rows.map(toOrderDto);
}

export async function getOrderByCode(code: string): Promise<OrderDto> {
  const order = await prisma.order.findUnique({ where: { code }, include: { items: true } });

  if (!order) throw ApiError.notFound("We could not find that booking. Check the reference and try again.");

  return toOrderDto(order);
}

export async function listOrders(filter: {
  status?: OrderStatus | undefined;
  take: number;
}): Promise<OrderDto[]> {
  const rows = await prisma.order.findMany({
    where: filter.status ? { status: filter.status } : {},
    orderBy: { createdAt: "desc" },
    take: filter.take,
    include: { items: true, handledBy: { select: { name: true } } },
  });

  return rows.map(toOrderDto);
}

/** Statuses that physically hold the booked units out of stock. */
const STOCK_HOLDING: OrderStatus[] = ["CONFIRMED", "READY", "COMPLETED"];

/**
 * Takes the booked units out of stock.
 *
 * A stock of 0 means "not tracked" in this shop — paint protection and ceramic
 * coating are booked, not counted — so those lines are skipped instead of being
 * driven negative. Every line that was counted is flagged, which is what lets a
 * later cancel put back exactly what was removed.
 */
async function holdStock(tx: Prisma.TransactionClient, orderId: string): Promise<void> {
  // The product is joined in rather than fetched per line: every extra round
  // trip counts against the interactive-transaction budget.
  const items = await tx.orderItem.findMany({
    where: { orderId, productId: { not: null } },
    select: {
      id: true,
      productId: true,
      quantity: true,
      product: { select: { name: true, stock: true } },
    },
  });

  for (const item of items) {
    if (!item.productId || !item.product) continue;
    if (item.product.stock === 0) continue;

    if (item.product.stock < item.quantity) {
      throw ApiError.conflict(
        "INSUFFICIENT_STOCK",
        `Only ${item.product.stock} × ${item.product.name} left, but this booking needs ${item.quantity}. Restock the product, then confirm again.`,
      );
    }

    await tx.product.update({
      where: { id: item.productId },
      data: { stock: { decrement: item.quantity } },
    });

    await tx.orderItem.update({ where: { id: item.id }, data: { stockCounted: true } });
  }
}

/** The mirror of `holdStock`: only lines that were actually counted go back. */
async function releaseStock(tx: Prisma.TransactionClient, orderId: string): Promise<void> {
  const items = await tx.orderItem.findMany({
    where: { orderId, stockCounted: true, productId: { not: null } },
    select: { id: true, productId: true, quantity: true },
  });

  for (const item of items) {
    if (!item.productId) continue;

    await tx.product.update({
      where: { id: item.productId },
      data: { stock: { increment: item.quantity } },
    });

    await tx.orderItem.update({ where: { id: item.id }, data: { stockCounted: false } });
  }
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus,
  staffId: string,
  meta: AuditMeta,
): Promise<OrderDto> {
  const existing = await prisma.order.findUnique({ where: { id } });

  if (!existing) throw ApiError.notFound("That booking no longer exists.");

  const nowHoldsStock = STOCK_HOLDING.includes(status);
  const stockChanges = nowHoldsStock !== existing.stockReduced;
  const cancelling = status === "CANCELLED" && existing.status !== "CANCELLED";
  const reopening =
    status !== "CANCELLED" && existing.status === "CANCELLED" && Boolean(existing.couponCode);

  const order = await prisma.$transaction(
    async (tx) => {
      if (stockChanges) {
        if (nowHoldsStock) await holdStock(tx, id);
        else await releaseStock(tx, id);
      }

      // Cancelling frees the coupon use below; re-opening the booking takes it back.
      if (reopening && existing.couponCode) {
        await tx.coupon.updateMany({
          where: { code: existing.couponCode },
          data: { usedCount: { increment: 1 } },
        });
      }

      return tx.order.update({
        where: { id },
        data: { status, handledById: staffId, stockReduced: nowHoldsStock },
        include: { items: true, handledBy: { select: { name: true } } },
      });
    },
    // Confirming a multi-line booking walks each line; against this pooled
    // Postgres the default 5s budget closes the transaction mid-loop.
    { maxWait: 15_000, timeout: 30_000 },
  );

  if (cancelling && existing.couponCode) await releaseCoupon(existing.couponCode);

  await audit("order.status_changed", meta, {
    userId: staffId,
    detail: {
      orderId: id,
      code: order.code,
      from: existing.status,
      to: status,
      stockReduced: order.stockReduced,
    },
  });

  return toOrderDto(order);
}
