import type { Role } from "@prisma/client";
import type { SessionUser } from "../lib/tokens";

/**
 * Express's own types do not know about the session we attach in `requireAuth`.
 * Declaring it here keeps `req.user` typed everywhere instead of casting at
 * each call site.
 */
declare global {
  namespace Express {
    interface Request {
      user?: SessionUser;
    }
  }
}

export type { Role };
