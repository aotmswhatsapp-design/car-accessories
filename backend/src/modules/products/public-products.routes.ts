import { Router } from "express";
import { prisma } from "../../lib/prisma";
import { validate, validatedQuery } from "../../middleware/validate";
import { catalogueQuerySchema, productSlugParamsSchema } from "./products.schema";
import { toProductDto } from "./products.service";

/**
 * Public catalogue. Only PUBLISHED rows are visible here; drafts and archived
 * products stay inside the admin panel and return 404 on their slug.
 */
export const productsRouter = Router();

productsRouter.get(
  "/",
  validate(catalogueQuerySchema, "query"),
  async (req, res) => {
    const query = validatedQuery<{ category?: string; featured?: "true"; take: number }>(req);

    const products = await prisma.product.findMany({
      where: {
        status: "PUBLISHED",
        ...(query.category ? { category: query.category } : {}),
        ...(query.featured ? { featured: true } : {}),
      },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      take: query.take,
    });

    res.json({ products: products.map(toProductDto) });
  },
);

productsRouter.get(
  "/:slug",
  validate(productSlugParamsSchema, "params"),
  async (req, res) => {
    const { slug } = req.params as { slug: string };

    const product = await prisma.product.findUnique({ where: { slug } });

    if (!product || product.status !== "PUBLISHED") {
      res.status(404).json({
        error: { code: "NOT_FOUND", message: "That product is no longer in the shop." },
      });
      return;
    }

    res.json({ product: toProductDto(product) });
  },
);
