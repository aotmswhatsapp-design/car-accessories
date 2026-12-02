---
kind: build_system
name: Next.js App Router Build & Dev Tooling
category: build_system
scope:
    - '**'
source_files:
    - frontend/package.json
    - frontend/next.config.ts
    - postcss.config.mjs
    - frontend/tsconfig.json
    - frontend/eslint.config.mjs
    - frontend/.gitignore
---

## What system/approach is used

The project is a Next.js 16 (App Router) marketing site built entirely with the framework's own build pipeline. There is no Makefile, Dockerfile, CI/CD pipeline, or custom shell scripts in this repository — build and development tooling lives exclusively inside `frontend/package.json` and the adjacent TypeScript/ESLint/Tailwind config files.

## Key files and packages

- `frontend/package.json` — declares the four npm scripts (`dev`, `build`, `start`, `lint`) and pins dependencies: Next.js 16.4.6, React 19.3.0, Tailwind CSS v4 via `@tailwindcss/postcss`, PostCSS 8, ESLint 9, Turbopack plugin `@tailwindcss/turbopack`, and TypeScript 5.
- `frontend/next.config.ts` — enables `cacheComponents`, `partialPrefetching`, and registers `@tailwindcss/turbopack` as the loader for `*.css` under the `turbopack.rules` block.
- `postcss.config.mjs` — top-level PostCSS config that wires `@tailwindcss/postcss`.
- `frontend/tsconfig.json` — strict TS config targeting ES2017, `noEmit` (Next handles emit), `moduleResolution: "bundler"`, JSX `react-jsx`, incremental compilation, and an `@/*` path alias resolving to the project root.
- `frontend/eslint.config.mjs` — composes `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`, then overrides default ignores to also skip `.next/**`, `out/**`, `build/**`, and `next-env.d.ts`.
- `frontend/.gitignore` — standard Next.js ignore list.
- `docs/PRD.md` — mentions a future backend scaffold with `docker-compose.yml` and Node 24 + Express 5, but these artifacts are not present in the repo; they appear only as planned items in the PRD.

## Architecture and conventions

- **Build entry points**: all build operations go through npm scripts in `package.json`. There is no top-level Makefile or shell script.
- **Development workflow**: `npm run dev` starts the Next dev server; `npm run lint` runs ESLint against the source tree.
- **Production build**: `npm run build` invokes `next build`; `npm run start` serves the resulting production bundle via `next start`.
- **Styling pipeline**: Tailwind CSS v4 is integrated through `@tailwindcss/postcss` in PostCSS and `@tailwindcss/turbopack` in the Next.js Turbopack rules. The two configs must stay in sync — the PostCSS plugin and the Turbopack loader both target `*.css`.
- **TypeScript**: compiled in-place by Next (`noEmit`, `plugins: [{ name: "next" }]`); generated types live under `.next/types` and `.next/dev/types` and are included via tsconfig.
- **Path aliases**: `@/*` maps to the project root, so imports like `@/components/...` resolve relative to `frontend/`.
- **Deployment guidance** in `frontend/README.md` points at Vercel as the recommended platform and links to Next.js deployment docs; no deployment automation is committed.

## Conventions and constraints

- All build commands are invoked via npm scripts defined in `frontend/package.json` — there are no alternative entry points (Makefile, shell scripts, etc.).
- The TypeScript compiler is configured with `strict: true` and `noEmit: true`; type-checking is delegated to Next.js rather than emitting standalone JS.
- ESLint uses the Next.js recommended configs (`core-web-vitals` + `typescript`) and explicitly extends the default ignore set to include `.next`, `out`, `build`, and `next-env.d.ts`.
- Tailwind CSS v4 is required to be configured in both `postcss.config.mjs` and `next.config.ts` (under `turbopack.rules`); omitting either breaks the CSS pipeline because the Turbopack rule is the one actually used during Next builds.
- The `@/*` path alias is declared in tsconfig and expected to resolve to the `frontend/` directory root.
- No containerization, CI, release tagging, or version-numbering strategy is implemented in this repository; the PRD describes a future backend with `docker-compose.yml` and Node 24, but those files do not exist yet.