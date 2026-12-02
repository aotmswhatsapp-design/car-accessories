import { Prisma, type Order, type OrderItem, type OrderStatus } from "@prisma/client";
import { randomInt } from "node:crypto";
import { audit, type AuditMeta } from "../../lib/audit";
import { ApiError } from "../../lib/errors";
import { prisma } from "../../lib/prisma";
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
  total: number;
  status: OrderStatus;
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
    total: row.total,
    status: row.status,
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
 */
export async function placeOrder(input: PlaceOrderInput, meta: AuditMeta): Promise<OrderDto> {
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

  for (let attempt = 0; attempt < 6; attempt += 1) {
    try {
      const order = await prisma.order.create({
        data: {
          code: newCode(),
          name: input.name,
          phone: input.phone,
          email: input.email ?? null,
          vehicle: input.vehicle ?? null,
          notes: input.notes ?? null,
          subtotal,
          fitting,
          total: subtotal + fitting,
          items: { create: items },
        },
        include: { items: true },
      });

      await audit("order.placed", meta, {
        detail: { orderId: order.id, code: order.code, total: order.total, items: items.length },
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

export async function updateOrderStatus(
  id: string,
  status: OrderStatus,
  staffId: string,
  meta: AuditMeta,
): Promise<OrderDto> {
  const existing = await prisma.order.findUnique({ where: { id } });

  if (!existing) throw ApiError.notFound("That booking no longer exists.");

  const order = await prisma.order.update({
    where: { id },
    data: { status, handledById: staffId },
    include: { items: true, handledBy: { select: { name: true } } },
  });

  await audit("order.status_changed", meta, {
    userId: staffId,
    detail: { orderId: id, code: order.code, from: existing.status, to: status },
  });

  return toOrderDto(order);
}
