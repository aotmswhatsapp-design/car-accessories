/**
 * Name of the API session cookie.
 *
 * It is deliberately first-party: the browser only ever talks to this origin,
 * because `/api/v1/*` is rewritten to the API in `next.config.ts`. That keeps
 * `SameSite=Lax` usable and removes CORS from the picture.
 *
 * Lives in its own module so the Proxy and the server-side session reader
 * cannot drift apart.
 */
export const SESSION_COOKIE = "hz_session";
