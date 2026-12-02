import rateLimit from "express-rate-limit";
import { ApiError } from "../lib/errors";

/**
 * Behind a proxy (Render, Vercel, Cloudflare) the client IP only resolves
 * correctly when `trust proxy` is set — see app.ts. Without it every request
 * shares one bucket and the first few logins lock out the whole site.
 */
const common = {
  standardHeaders: "draft-7" as const,
  legacyHeaders: false,
  handler: () => {
    throw ApiError.tooMany("Too many attempts. Please wait a few minutes and try again.");
  },
};

/** Sign-in: 10 attempts per 15 minutes per IP. */
export const loginLimiter = rateLimit({
  ...common,
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
});

/** Sign-up: 5 new accounts per hour per IP — plenty for a real shop, hostile to scripts. */
export const signupLimiter = rateLimit({
  ...common,
  windowMs: 60 * 60 * 1000,
  limit: 5,
});

/** OAuth round-trips: enough for a retry, not for enumeration. */
export const oauthLimiter = rateLimit({
  ...common,
  windowMs: 15 * 60 * 1000,
  limit: 20,
});
