---
kind: configuration_system
name: Next.js + PostCSS Configuration System
category: configuration_system
scope:
    - '**'
source_files:
    - frontend/next.config.ts
    - postcss.config.mjs
    - frontend/tsconfig.json
    - frontend/package.json
    - frontend/eslint.config.mjs
    - frontend/verify-whatsapp.mjs
    - .gitignore
    - frontend/.gitignore
---

## What system/approach is used

This repository is a Next.js (App Router) marketing site. Runtime and build-time configuration is minimal and follows the standard Next.js conventions — there is no custom configuration loader, no `.env` parsing library, and no feature-flag framework.

The configuration surface consists of:
- `frontend/next.config.ts` — Next.js runtime/build options.
- `postcss.config.mjs` — Tailwind CSS plugin registration.
- `frontend/tsconfig.json` — TypeScript compiler options and path aliases.
- `frontend/package.json` — npm scripts (`dev`, `build`, `start`, `lint`) that drive the toolchain.
- Root `.gitignore` and `frontend/.gitignore` — environment file handling.

## Key files and packages

- `frontend/next.config.ts` — declares `cacheComponents: true`, `partialPrefetching: true`, and a Turbopack rule mapping `*.css` to the `@tailwindcss/turbopack` loader.
- `postcss.config.mjs` — registers the `@tailwindcss/postcss` plugin.
- `frontend/tsconfig.json` — enables `strict`, `noEmit`, `moduleResolution: "bundler"`, `resolveJsonModule`, and defines the `@/*` → `./` path alias.
- `frontend/package.json` — scripts `dev` (`next dev`), `build` (`next build`), `start` (`next start`), `lint` (`eslint`).
- `frontend/eslint.config.mjs` — imports `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`.
- `frontend/verify-whatsapp.mjs` — the only place in the codebase that reads an environment variable at runtime: `process.env.BASE ?? "http://localhost:3000"`.
- Root `.gitignore` — ignores `.env` and `.env.*` but explicitly un-ignores `!.env.example`.
- `frontend/.gitignore` — also ignores `.env*` (including `.vercel`).

## Architecture and conventions

1. **Single-file config per tool.** Each tool owns its own config file in the project root or `frontend/` directory; there is no shared configuration module or central registry.
2. **TypeScript-based Next.js config.** `next.config.ts` uses the typed `NextConfig` interface from `next` rather than a plain JS object.
3. **Turbopack-first for CSS.** The Turbopack rules in `next.config.ts` point directly at `@tailwindcss/turbopack`, indicating development builds are expected to run via Turbopack.
4. **Path alias convention.** `tsconfig.json` maps `@/*` to the repo root, so components import each other with absolute paths like `@/components/...`.
5. **Environment variables are read ad hoc.** There is no env schema, validation, or typed accessor. The only usage found is `process.env.BASE` with a string fallback in `frontend/verify-whatsapp.mjs`. No `NEXT_PUBLIC_` prefixed variables are referenced anywhere in the source tree.
6. **No secrets or feature flags.** There is no `.env` file committed, no secret management, and no feature-flag toggles — the site is static content served by Next.js.
7. **Env files are gitignored.** Both root and `frontend/.gitignore` ignore `.env*`; the root `.gitignore` additionally allows `!.env.example` as a template.

## Conventions and constraints

- Build/runtime options live exclusively in `frontend/next.config.ts` and `postcss.config.mjs`; adding new options should go into these files rather than inline in components.
- Environment variables are consumed directly via `process.env` with explicit fallbacks (see `frontend/verify-whatsapp.mjs` line 9); there is no centralized env reader to extend.
- `NEXT_PUBLIC_`-prefixed variables are not used anywhere in the codebase, so client-side env exposure is not part of this project's pattern.
- `.env` and `.env.*` files must not be committed (enforced by both `.gitignore` files); an example template may be provided via `!.env.example` at the repo root.
- TypeScript strict mode is enforced (`"strict": true` in `tsconfig.json`), so any new config logic written in TS inherits strict type checking.