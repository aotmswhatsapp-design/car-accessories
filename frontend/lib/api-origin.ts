/**
 * Base URL of the Express API as seen from the machine running Next.
 *
 * Browser requests deliberately stay on this site's own origin and reach the API
 * through the `/api/v1` rewrite in next.config.ts, which keeps the session
 * cookie first-party. Server Components and Route Handlers skip that hop — but
 * `127.0.0.1` is only correct when the API runs on the same machine. A Vercel
 * function cannot open a loopback socket, so a deployed build falls back to the
 * hosted API, mirroring `API_PROXY_TARGET` in next.config.ts.
 *
 * Set `INTERNAL_API_URL` (full base, including the `/api/v1` suffix) to point
 * somewhere else without touching code.
 */
const DEPLOYED_API_ORIGIN = "https://car-accessories-b44s.onrender.com";
const LOCAL_API_ORIGIN = "http://127.0.0.1:4000";

const INTERNAL_API_URL =
  process.env.INTERNAL_API_URL?.replace(/\/+$/, "") ??
  `${process.env.VERCEL ? DEPLOYED_API_ORIGIN : LOCAL_API_ORIGIN}/api/v1`;

/** Build an absolute API URL for a server-side call, e.g. `/auth/me`. */
export function internalApi(path: string): string {
  return `${INTERNAL_API_URL}${path}`;
}
