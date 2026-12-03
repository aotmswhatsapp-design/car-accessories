import path from "node:path";
import type { NextConfig } from "next";

/**
 * The storefront talks to one origin: itself. `/api/v1/*` is proxied to the
 * Express API, which keeps the admin session cookie first-party (so no
 * SameSite=None, no CORS preflight) and means production can put both services
 * behind a single domain without changing a line of client code.
 *
 * The destination is baked in at build time, so it has to be knowable then:
 * `API_PROXY_TARGET` wins when it is set. Otherwise a Vercel build points at
 * the deployed API — Vercel refuses to proxy to a loopback address and answers
 * its own 404 (`X-Vercel-Error: DNS_HOSTNAME_RESOLVED_PRIVATE`), which is what
 * an unset variable used to produce in production — and anything else (local
 * dev) points at the API on this machine.
 */
const LOCAL_API = "http://127.0.0.1:4000";
const DEPLOYED_API = "https://car-accessories-b44s.onrender.com";

const API_PROXY_TARGET =
  process.env.API_PROXY_TARGET ?? (process.env.VERCEL ? DEPLOYED_API : LOCAL_API);

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    // This repo holds two packages (frontend/ and backend/). Without an explicit
    // root, Turbopack walks up and can pick a lockfile from outside the project,
    // which produces a misleading build warning.
    root: path.resolve(process.cwd()),
    rules: {
      // The repo keeps postcss.config.mjs at its root, outside this package, so
      // Tailwind v4 is piped in through the Turbopack loader instead.
      //
      // `as` is deliberately omitted: it overrides the module type, and pinning
      // it to `*.css` turned every *.module.css into a plain global stylesheet
      // (empty class map, unhashed class names). Leaving it off keeps Tailwind
      // processing while CSS Modules stay modules.
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${API_PROXY_TARGET}/api/v1/:path*`,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        // Product photography served from Supabase Storage.
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
