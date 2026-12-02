import { Router } from "express";
import { prisma } from "./lib/prisma";
import { logger } from "./lib/logger";
import { authRouter } from "./modules/auth/auth.routes";
import { uploadsRouter } from "./modules/uploads/uploads.routes";

export const routes = Router();

/**
 * Liveness + readiness in one. The admin login screen calls this to tell the
 * operator whether the API is up or the database is unreachable, which is the
 * single most common cause of "sign in does nothing" in local setup.
 */
routes.get("/health", async (_req, res) => {
  let database: "up" | "down" = "up";

  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch (error) {
    database = "down";
    logger.warn("health check: database unreachable", {
      error: error instanceof Error ? error.message : String(error),
    });
  }

  res.status(database === "up" ? 200 : 503).json({
    ok: database === "up",
    service: "hunterz-api",
    database,
    uptimeSeconds: Math.round(process.uptime()),
    time: new Date().toISOString(),
  });
});

routes.use("/auth", authRouter);

routes.use("/admin/uploads", uploadsRouter);

// Phase 2: /admin/categories, /admin/products, /admin/settings
// Phase 3: /products, /categories      (public catalogue)
// Phase 4: /orders, /payments/webhook
