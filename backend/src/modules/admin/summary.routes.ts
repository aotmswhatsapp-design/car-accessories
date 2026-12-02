import { Router } from "express";
import { prisma } from "../../lib/prisma";
import { adminOnly } from "../../middleware/auth";

/**
 * Counts for the dashboard chrome and the overview cards. One round trip, so
 * the sidebar badge and the stat tiles can never disagree.
 */
export const adminSummaryRouter = Router();

adminSummaryRouter.get("/summary", adminOnly, async (_req, res) => {
  const [productGroups, enquiryGroups, orderGroups, bookedValue] = await Promise.all([
    prisma.product.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.enquiry.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.order.groupBy({ by: ["status"], _count: { _all: true } }),
    // Cancelled bookings are not money; everything else is pipeline.
    prisma.order.aggregate({
      where: { status: { not: "CANCELLED" } },
      _sum: { total: true },
    }),
  ]);

  const products = (status: string) =>
    productGroups.find((group) => group.status === status)?._count._all ?? 0;

  const enquiries = (status: string) =>
    enquiryGroups.find((group) => group.status === status)?._count._all ?? 0;

  const orders = (status: string) =>
    orderGroups.find((group) => group.status === status)?._count._all ?? 0;

  const published = products("PUBLISHED");
  const draft = products("DRAFT");
  const archived = products("ARCHIVED");

  const newEnquiries = enquiries("NEW");
  const newOrders = orders("NEW");

  res.json({
    products: {
      published,
      draft,
      archived,
      total: published + draft + archived,
    },
    enquiries: {
      new: newEnquiries,
      total: enquiryGroups.reduce((sum, group) => sum + group._count._all, 0),
      byStatus: {
        NEW: newEnquiries,
        CONTACTED: enquiries("CONTACTED"),
        QUOTED: enquiries("QUOTED"),
        WON: enquiries("WON"),
        LOST: enquiries("LOST"),
      },
    },
    orders: {
      new: newOrders,
      total: orderGroups.reduce((sum, group) => sum + group._count._all, 0),
      /// Whole rupees are the frontend's job; this is paise.
      value: bookedValue._sum.total ?? 0,
      byStatus: {
        NEW: newOrders,
        CONFIRMED: orders("CONFIRMED"),
        READY: orders("READY"),
        COMPLETED: orders("COMPLETED"),
        CANCELLED: orders("CANCELLED"),
      },
    },
    generatedAt: new Date().toISOString(),
  });
});
