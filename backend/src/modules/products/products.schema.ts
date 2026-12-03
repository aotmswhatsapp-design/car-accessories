import { z } from "zod";

/**
 * Money is Int paise end-to-end — the same rule the Prisma schema states.
 * A rupee figure in the admin form is multiplied by 100 before it gets here.
 */
const paise = z.number().int().min(0, "Cannot be negative.").max(100_000_000, "That is too large.");

export const productStatusField = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]);

export const productCreateSchema = z
  .object({
    name: z.string().trim().min(2, "Enter a product name.").max(120, "That name is too long."),
    /** Blank means "derive from the name"; the route keeps it unique. */
    slug: z
      .string()
      .trim()
      .min(2)
      .max(160)
      .regex(/^[a-z0-9-]+$/, "Use lower-case letters, numbers and dashes only.")
      .optional(),
    summary: z.string().trim().max(240, "Keep the summary under 240 characters.").nullish(),
    description: z.string().trim().max(4000, "Keep the description under 4000 characters.").nullish(),
    category: z.string().trim().max(80).nullish(),
    price: paise,
    fittingCharge: paise.default(0),
    stock: z.number().int().min(0, "Stock cannot be negative.").max(100_000).default(0),
    images: z.array(z.string().trim().min(1).max(600)).max(8, "Use at most 8 images.").default([]),
    status: productStatusField.default("PUBLISHED"),
    featured: z.boolean().default(false),
  })
  .strict();

export const productUpdateSchema = productCreateSchema.partial();

export const productListQuery = z
  .object({
    limit: z.coerce.number().int().min(1).max(60).default(24),
    category: z.string().trim().max(80).optional(),
    featured: z.enum(["1", "0"]).optional(),
    /** Admin list only — the public endpoint always filters on PUBLISHED. */
    status: productStatusField.optional(),
    q: z.string().trim().max(80).optional(),
  })
  .strict();

export type ProductCreateInput = z.infer<typeof productCreateSchema>;
export type ProductUpdateInput = z.infer<typeof productUpdateSchema>;
export type ProductListQuery = z.infer<typeof productListQuery>;
