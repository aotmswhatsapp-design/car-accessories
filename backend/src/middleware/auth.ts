import type { RequestHandler } from "express";
import type { Role } from "@prisma/client";
import { ApiError } from "../lib/errors";
import { prisma } from "../lib/prisma";
import { SESSION_COOKIE, verifySession } from "../lib/tokens";

/**
 * Reads the session cookie and re-checks the user against the database.
 *
 * The extra query is deliberate: it means deactivating a user or bumping
 * `tokenVersion` revokes access immediately, instead of leaving a stolen token
 * valid until it expires.
 */
export const loadSession: RequestHandler = async (req, _res, next) => {
  const token = req.cookies?.[SESSION_COOKIE] as string | undefined;

  if (!token) {
    next();
    return;
  }

  try {
    const payload = verifySession(token);
    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
      select: { id: true, role: true, tokenVersion: true, isActive: true },
    });

    if (!user || !user.isActive || user.tokenVersion !== payload.ver) {
      next();
      return;
    }

    req.user = { ...payload, role: user.role };
    next();
  } catch {
    // A malformed or expired cookie is not an error — the request simply
    // continues unauthenticated and `requireAuth` decides what to do.
    next();
  }
};

export const requireAuth: RequestHandler = (req, _res, next) => {
  if (!req.user) {
    next(ApiError.unauthorized());
    return;
  }

  next();
};

/** Guards /admin/*. STAFF cannot reach OWNER-only routes. */
export function requireRole(...roles: Role[]): RequestHandler {
  return (req, _res, next) => {
    if (!req.user) {
      next(ApiError.unauthorized());
      return;
    }

    if (!roles.includes(req.user.role)) {
      next(ApiError.forbidden());
      return;
    }

    next();
  };
}

export const adminOnly = requireRole("ADMIN", "STAFF");
export const ownerOnly = requireRole("ADMIN");
