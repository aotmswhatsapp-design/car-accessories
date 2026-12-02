import { Router } from "express";
import type { ProductStatus } from "@prisma/client";
import { metaOf } from "../../lib/request";
import { adminOnly } from "../../middleware/auth";
import { validate, validatedQuery } from "../../middleware/validate";
import {
  productIdParamsSchema,
  productInputSchema,
  productListQuerySchema,
  productUpdateSchema,
  type ProductInput,
  type ProductUpdateInput,
} from "./products.schema";
import {
  createProduct,
  deleteProduct,
  listProducts,
  updateProduct,
} from "./products.service";

/**
 * Product management. Everything here is staff-only and writes to the audit
 * log: this is the screen that changes what customers can buy.
 */
export const adminProductsRouter = Router();

adminProductsRouter.get(
  "/",
  adminOnly,
  validate(productListQuerySchema, "query"),
  async (req, res) => {
    const query = validatedQuery<{ status?: ProductStatus; take: number }>(req);
    const products = await listProducts(query);

    res.json({ products });
  },
);

adminProductsRouter.post("/", adminOnly, validate(productInputSchema), async (req, res) => {
  const input = req.body as ProductInput;
  const staffId = req.user?.sub;

  if (!staffId) throw new Error("adminOnly ran without a session");

  const product = await createProduct(input, staffId, metaOf(req));

  res.status(201).json({ product });
});

adminProductsRouter.patch(
  "/:id",
  adminOnly,
  validate(productIdParamsSchema, "params"),
  validate(productUpdateSchema),
  async (req, res) => {
    const { id } = req.params as { id: string };
    const input = req.body as ProductUpdateInput;
    const staffId = req.user?.sub;

    if (!staffId) throw new Error("adminOnly ran without a session");

    const product = await updateProduct(id, input, staffId, metaOf(req));

    res.json({ product });
  },
);

adminProductsRouter.delete(
  "/:id",
  adminOnly,
  validate(productIdParamsSchema, "params"),
  async (req, res) => {
    const { id } = req.params as { id: string };
    const staffId = req.user?.sub;

    if (!staffId) throw new Error("adminOnly ran without a session");

    await deleteProduct(id, staffId, metaOf(req));

    res.status(204).end();
  },
);
