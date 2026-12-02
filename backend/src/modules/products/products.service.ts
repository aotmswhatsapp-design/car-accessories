import type { Product, ProductStatus } from "@prisma/client";
import { audit, type AuditMeta } from "../../lib/audit";
import { ApiError } from "../../lib/errors";
import { prisma } from "../../lib/prisma";
import { ensureCategory } from "../categories/categories.service";
import type { ProductInput, ProductUpdateInput } from "./products.schema";

export type ProductDto = {
  id: string;
  slug: string;
  name: string;
  summary: string | null;
  description: string | null;
  category: string | null;
  price: number;
  fittingCharge: number;
  stock: number;
  images: string[];
  status: ProductStatus;
  featured: boolean;
  createdBy: string | null;
  createdAt: string;
  updatedAt: string;
};

type ProductRow = Product & { createdBy?: { name: string } | null };

export function toProductDto(row: ProductRow): ProductDto {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    summary: row.summary,
    description: row.description,
    category: row.category,
    price: row.price,
    fittingCharge: row.fittingCharge,
    stock: row.stock,
    images: row.images,
    status: row.status,
    featured: row.featured,
    createdBy: row.createdBy?.name ?? null,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

function slugify(name: string): string {
  return (
    name
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "product"
  );
}

/**
 * Two products called "Floor Mats" must not collide on the unique slug, so the
 * suffix is chosen from one query rather than by retrying inserts.
 */
async function uniqueSlug(name: string): Promise<string> {
  const base = slugify(name);
  const taken = await prisma.product.findMany({
    where: { slug: { startsWith: base } },
    select: { slug: true },
  });

  if (!taken.some((row) => row.slug === base)) return base;

  const used = new Set(taken.map((row) => row.slug));

  for (let suffix = 2; suffix < 200; suffix += 1) {
    const candidate = `${base}-${suffix}`;
    if (!used.has(candidate)) return candidate;
  }

  return `${base}-${Date.now().toString(36)}`;
}

export async function listProducts(filter: {
  status?: ProductStatus | undefined;
  category?: string | undefined;
  featured?: boolean | undefined;
  take: number;
}): Promise<ProductDto[]> {
  const rows = await prisma.product.findMany({
    where: {
      ...(filter.status ? { status: filter.status } : {}),
      ...(filter.category ? { category: filter.category } : {}),
      ...(filter.featured ? { featured: true } : {}),
    },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    take: filter.take,
    include: { createdBy: { select: { name: true } } },
  });

  return rows.map(toProductDto);
}

export async function createProduct(
  input: ProductInput,
  staffId: string,
  meta: AuditMeta,
): Promise<ProductDto> {
  // Typing a category the shop has not used before creates it; the dropdown is
  // a convenience, not a gate.
  if (input.category) await ensureCategory(input.category);

  const product = await prisma.product.create({
    data: {
      slug: await uniqueSlug(input.name),
      name: input.name,
      summary: input.summary ?? null,
      description: input.description ?? null,
      category: input.category ?? null,
      price: input.price,
      fittingCharge: input.fittingCharge,
      stock: input.stock,
      images: input.images,
      status: input.status,
      featured: input.featured,
      createdById: staffId,
    },
    include: { createdBy: { select: { name: true } } },
  });

  await audit("product.created", meta, {
    userId: staffId,
    detail: { productId: product.id, status: product.status },
  });

  return toProductDto(product);
}

/**
 * The slug is deliberately not derived from the edited name: published links
 * must not break because a typo in the title was fixed.
 */
export async function updateProduct(
  id: string,
  input: ProductUpdateInput,
  staffId: string,
  meta: AuditMeta,
): Promise<ProductDto> {
  const existing = await prisma.product.findUnique({ where: { id } });

  if (!existing) throw ApiError.notFound("That product no longer exists.");

  if (input.category) await ensureCategory(input.category);

  const product = await prisma.product.update({
    where: { id },
    data: {
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.summary !== undefined ? { summary: input.summary } : {}),
      ...(input.description !== undefined ? { description: input.description } : {}),
      ...(input.category !== undefined ? { category: input.category } : {}),
      ...(input.price !== undefined ? { price: input.price } : {}),
      ...(input.fittingCharge !== undefined ? { fittingCharge: input.fittingCharge } : {}),
      ...(input.stock !== undefined ? { stock: input.stock } : {}),
      ...(input.images !== undefined ? { images: input.images } : {}),
      ...(input.status !== undefined ? { status: input.status } : {}),
      ...(input.featured !== undefined ? { featured: input.featured } : {}),
    },
    include: { createdBy: { select: { name: true } } },
  });

  await audit("product.updated", meta, {
    userId: staffId,
    detail: { productId: id, status: product.status },
  });

  return toProductDto(product);
}

/**
 * Deletes rows only. The stored WebP objects stay in the bucket: they are
 * cheap, referenced by nothing once the row is gone, and removing them would
 * turn a recoverable mistake into a permanent one.
 *
 * Used by both the single delete and the bulk delete in the products table, so
 * the audit trail reads the same either way.
 */
export async function deleteProducts(
  ids: string[],
  staffId: string,
  meta: AuditMeta,
): Promise<{ deleted: number }> {
  const rows = await prisma.product.findMany({
    where: { id: { in: ids } },
    select: { id: true, name: true },
  });

  if (rows.length === 0) throw ApiError.notFound("Those products no longer exist.");

  const result = await prisma.product.deleteMany({ where: { id: { in: rows.map((row) => row.id) } } });

  await audit(rows.length === 1 ? "product.deleted" : "product.bulk_deleted", meta, {
    userId: staffId,
    detail: {
      count: result.count,
      products: rows.map((row) => ({ id: row.id, name: row.name })),
    },
  });

  return { deleted: result.count };
}

export async function deleteProduct(id: string, staffId: string, meta: AuditMeta): Promise<void> {
  await deleteProducts([id], staffId, meta);
}
