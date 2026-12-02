import { Router } from "express";
import type { OrderStatus } from "@prisma/client";
import { metaOf } from "../../lib/request";
import { adminOnly } from "../../middleware/auth";
import { validate, validatedQuery } from "../../middleware/validate";
import {
  orderIdParamsSchema,
  orderListQuerySchema,
  updateOrderSchema,
  type UpdateOrderInput,
} from "./orders.schema";
import { listOrders, updateOrderStatus } from "./orders.service";

/** Staff-facing booking queue: what the storefront cart produced. */
export const adminOrdersRouter = Router();

adminOrdersRouter.get(
  "/",
  adminOnly,
  validate(orderListQuerySchema, "query"),
  async (req, res) => {
    const query = validatedQuery<{ status?: OrderStatus; take: number }>(req);
    const orders = await listOrders(query);

    res.json({ orders });
  },
);

adminOrdersRouter.patch(
  "/:id",
  adminOnly,
  validate(orderIdParamsSchema, "params"),
  validate(updateOrderSchema),
  async (req, res) => {
    const { id } = req.params as { id: string };
    const input = req.body as UpdateOrderInput;
    const staffId = req.user?.sub;

    if (!staffId) throw new Error("adminOnly ran without a session");

    const order = await updateOrderStatus(id, input.status, staffId, metaOf(req));

    res.json({ order });
  },
);
