import { Router } from "express";
import { Prisma } from "@prisma/client";
import { prisma } from "../../lib/prisma";
import { ApiError } from "../../lib/errors";
import { adminOnly } from "../../middleware/auth";
import { validate, validatedQuery } from "../../middleware/validate";
import {
  productCreateSchema,
  productListQuery,
  productUpdateSchema,
  type ProductCreateInput,
  type ProductListQuery,
  type ProductUpdateInput,
} from "./products.schema";

/** Everything the storefront card needs, and nothing about who created it. */
const publicSelect = {
  id: true,
  slug: true,
  name: true,
  summary: true,
  description: true,
  category: true,
  price: true,
  fittingCharge: true,
  stock: true,
  images: true,
  featured: true,
  createdAt: true,
} satisfies Prisma.ProductSelect;

const adminSelect = {
  ...publicSelect,
  status: true,
  createdById: true,
  updatedAt: true,
} satisfies Prisma.ProductSelect;

function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

/**
 * Two admins naming a product the same thing is normal, not an error — so a
 * taken slug grows a numeric suffix instead of failing the save.
 */
async function uniqueSlug(base: string, ignoreId?: string): Promise<string> {
  const root = base || "product";

  for (let attempt = 1; attempt < 50; attempt += 1) {
    const candidate = attempt === 1 ? root : `${root}-${attempt}`;
    const clash = await prisma.product.findFirst({
      where: { slug: candidate, ...(ignoreId ? { id: { not: ignoreId } } : {}) },
      select: { id: true },
    });

    if (!clash) return candidate;
  }

  return `${root}-${Date.now()}`;
}

/** Columns the client is allowed to move. Anything else in the body is dropped. */
function toWriteData(input: ProductUpdateInput) {
  return {
    ...(input.name !== undefined ? { name: input.name } : {}),
    ...(input.summary !== undefined ? { summary: input.summary ?? null } : {}),
    ...(input.description !== undefined ? { description: input.description ?? null } : {}),
    ...(input.category !== undefined ? { category: input.category ?? null } : {}),
    ...(input.price !== undefined ? { price: input.price } : {}),
    ...(input.fittingCharge !== undefined ? { fittingCharge: input.fittingCharge } : {}),
    ...(input.stock !== undefined ? { stock: input.stock } : {}),
    ...(input.images !== undefined ? { images: input.images } : {}),
    ...(input.status !== undefined ? { status: input.status } : {}),
    ...(input.featured !== undefined ? { featured: input.featured } : {}),
  };
}

/* -------------------------------------------------------------------------- */
/* Public catalogue — /api/v1/products                                        */
/* -------------------------------------------------------------------------- */

export const productsRouter = Router();

/**
 * GET /api/v1/products?limit=12&category=&featured=1
 * Only PUBLISHED rows are ever selectable here.
 */
productsRouter.get("/", validate(productListQuery, "query"), async (req, res) => {
  const query = validatedQuery<ProductListQuery>(req);

  const products = await prisma.product.findMany({
    where: {
      status: "PUBLISHED",
      ...(query.category ? { category: query.category } : {}),
      ...(query.featured === "1" ? { featured: true } : {}),
    },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    take: query.limit,
    select: publicSelect,
  });

  res.json({ products });
});

productsRouter.get("/:slug", async (req, res) => {
  const product = await prisma.product.findFirst({
    where: { slug: req.params.slug, status: "PUBLISHED" },
    select: publicSelect,
  });

  if (!product) throw ApiError.notFound("That product is not available.");

  res.json({ product });
});

/* -------------------------------------------------------------------------- */
/* Admin catalogue — /api/v1/admin/products                                   */
/* -------------------------------------------------------------------------- */

export const adminProductsRouter = Router();

adminProductsRouter.use(adminOnly);

adminProductsRouter.get("/", validate(productListQuery, "query"), async (req, res) => {
  const query = validatedQuery<ProductListQuery>(req);

  const products = await prisma.product.findMany({
    where: {
      ...(query.status ? { status: query.status } : {}),
      ...(query.category ? { category: query.category } : {}),
      ...(query.q
        ? {
            OR: [
              { name: { contains: query.q, mode: "insensitive" as const } },
              { slug: { contains: query.q, mode: "insensitive" as const } },
              { category: { contains: query.q, mode: "insensitive" as const } },
            ],
          }
        : {}),
    },
    orderBy: [{ createdAt: "desc" }],
    take: query.limit,
    select: adminSelect,
  });

  res.json({ products });
});

adminProductsRouter.post("/", validate(productCreateSchema), async (req, res) => {
  const input = req.body as ProductCreateInput;

  const product = await prisma.product.create({
    data: {
      ...toWriteData(input),
      name: input.name,
      price: input.price,
      slug: await uniqueSlug(input.slug ?? slugify(input.name)),
      createdById: req.user?.sub ?? null,
    } as Prisma.ProductUncheckedCreateInput,
    select: adminSelect,
  });

  res.status(201).json({ product });
});

adminProductsRouter.patch("/:id", validate(productUpdateSchema), async (req, res) => {
  const input = req.body as ProductUpdateInput;
  const id = String(req.params.id);

  const existing = await prisma.product.findUnique({
    where: { id },
    select: { id: true, name: true, slug: true },
  });

  if (!existing) throw ApiError.notFound("That product no longer exists.");

  // A slug is only re-derived when the caller sends one, or when the name
  // changes and the slug still matches the old name (i.e. it was auto-made).
  const derived = slugify(input.name ?? existing.name);
  const shouldReslug = input.slug
    ? input.slug !== existing.slug
    : Boolean(input.name) && existing.slug === slugify(existing.name);

  const product = await prisma.product.update({
    where: { id: existing.id },
    data: {
      ...toWriteData(input),
      ...(shouldReslug
        ? { slug: await uniqueSlug(input.slug ?? derived, existing.id) }
        : {}),
    },
    select: adminSelect,
  });

  res.json({ product });
});

adminProductsRouter.delete("/:id", async (req, res) => {
  const id = String(req.params.id);

  const existing = await prisma.product.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!existing) throw ApiError.notFound("That product no longer exists.");

  try {
    await prisma.product.delete({ where: { id: existing.id } });
  } catch (error) {
    // Ordered products must stay in the books; archive instead of deleting.
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2003") {
      throw ApiError.conflict(
        "PRODUCT_IN_USE",
        "This product appears on an order. Archive it instead of deleting.",
      );
    }

    throw error;
  }

  res.status(204).end();
});
