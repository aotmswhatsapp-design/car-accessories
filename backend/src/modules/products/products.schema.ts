import { z } from "zod";
import { env } from "../../config/env";

/**
 * Images must be objects we stored ourselves. Accepting any URL would let an
 * admin paste a foreign host (a tracking pixel, or a link that dies when the
 * other site changes it) into a product card.
 */
const storagePrefix = env.SUPABASE_URL
  ? `${env.SUPABASE_URL.replace(/\/+$/, "")}/storage/v1/object/public/`
  : null;

const imageUrl = z
  .string()
  .trim()
  .url("That image URL is not valid.")
  .max(600)
  .refine(
    (value) => Boolean(storagePrefix) && value.startsWith(storagePrefix as string),
    "Upload images through the product form instead of linking them.",
  );

export const PRODUCT_STATUSES = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const;

/** Shared by create and update: the admin form submits one flat object. */
export const productInputSchema = z
  .object({
    name: z.string().trim().min(2, "Give the product a name.").max(120),
    summary: z.string().trim().max(200, "Keep the summary under 200 characters.").optional(),
    description: z.string().trim().max(4000, "Keep the description under 4000 characters.").optional(),
    category: z.string().trim().max(60, "Keep the category under 60 characters.").optional(),
    /** Paise. The form converts rupees before submitting. */
    price: z
      .number()
      .int("Prices are stored in whole paise.")
      .min(0, "Price cannot be negative.")
      .max(100_000_000, "That price is too large."),
    fittingCharge: z.number().int().min(0).max(10_000_000).default(0),
    stock: z.number().int().min(0).max(100_000).default(0),
    status: z.enum(PRODUCT_STATUSES).default("DRAFT"),
    images: z.array(imageUrl).max(8, "Up to 8 photos per product.").default([]),
  })
  .strict();

export const productUpdateSchema = productInputSchema.partial();

export const productListQuerySchema = z.object({
  status: z.enum(PRODUCT_STATUSES).optional(),
  take: z.coerce.number().int().min(1).max(200).default(100),
});

export const productIdParamsSchema = z.object({
  id: z.string().uuid("Unknown product."),
});

/** Storefront filters. `featured=true` drives the landing-page shop strip. */
export const catalogueQuerySchema = z.object({
  category: z.string().trim().max(60).optional(),
  featured: z.literal("true").optional(),
  take: z.coerce.number().int().min(1).max(60).default(60),
});

export const productSlugParamsSchema = z.object({
  slug: z.string().trim().min(1).max(80),
});

export type ProductInput = z.infer<typeof productInputSchema>;
export type ProductUpdateInput = z.infer<typeof productUpdateSchema>;
