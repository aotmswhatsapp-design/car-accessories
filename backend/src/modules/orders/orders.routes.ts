import { Router } from "express";
import { metaOf } from "../../lib/request";
import { orderLimiter, orderLookupLimiter } from "../../middleware/rateLimit";
import { validate } from "../../middleware/validate";
import { orderCodeParamsSchema, placeOrderSchema, type PlaceOrderInput } from "./orders.schema";
import { getOrderByCode, placeOrder } from "./orders.service";

/**
 * Public checkout. No session: anyone with a cart can book, so intake is
 * rate-limited and every price is recomputed server-side.
 */
export const ordersRouter = Router();

ordersRouter.post("/", orderLimiter, validate(placeOrderSchema), async (req, res) => {
  const input = req.body as PlaceOrderInput;
  const order = await placeOrder(input, metaOf(req));

  res.status(201).json({ order });
});

/**
 * The reference is the only thing a customer needs to see their booking, so it
 * doubles as the confirmation URL: `/booking/HZ-7K3M9`.
 */
ordersRouter.get(
  "/:code",
  orderLookupLimiter,
  validate(orderCodeParamsSchema, "params"),
  async (req, res) => {
    const { code } = req.params as { code: string };
    const order = await getOrderByCode(code);

    res.json({ order });
  },
);
