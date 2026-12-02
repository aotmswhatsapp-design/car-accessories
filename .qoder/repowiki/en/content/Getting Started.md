# Getting Started

<cite>
**Referenced Files in This Document**
- [package.json](file://frontend/package.json)
- [next.config.ts](file://frontend/next.config.ts)
- [README.md](file://frontend/README.md)
- [AGENTS.md](file://frontend/AGENTS.md)
- [tsconfig.json](file://frontend/tsconfig.json)
- [postcss.config.mjs](file://postcss.config.mjs)
- [PRD.md](file://docs/PRD.md)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)

## Introduction
This guide helps you set up the Hunterz Car Accessories development environment for the Next.js frontend. It covers installation, environment requirements, running the development server with Turbopack, building for production, project structure, key configuration files, and troubleshooting steps to verify a successful setup.

The application is a Next.js 16 marketing site using React, TypeScript, Tailwind CSS v4, and PostCSS. Development uses Turbopack through Next.js. The repository also documents an upcoming e-commerce backend; this getting started guide focuses on the frontend only.

**Section sources**
- [README.md:1-37](file://frontend/README.md#L1-L37)
- [package.json:1-29](file://frontend/package.json#L1-L29)
- [PRD.md:1-10](file://docs/PRD.md#L1-L10)

## Project Structure
The relevant code lives under `frontend/`. Key directories and files include:

- `app/` — Next.js App Router pages and layout.
- `components/` — Reusable UI components grouped by feature (accessories, ceramic, interior, offroad, ppf, sound, thar, wheels).
- `lib/` — Shared utilities such as services.
- `public/` — Static assets.
- `next.config.ts` — Next.js configuration including Turbopack rules.
- `package.json` — Scripts, dependencies, and devDependencies.
- `tsconfig.json` — TypeScript compiler options.
- `eslint.config.mjs` — Linting configuration.
- `verify-*.mjs` — Verification scripts used by the team.

```mermaid
graph TB
A["frontend/"] --> B["app/"]
A --> C["components/"]
A --> D["lib/"]
A --> E["public/"]
A --> F["next.config.ts"]
A --> G["package.json"]
A --> H["tsconfig.json"]
A --> I["eslint.config.mjs"]
A --> J["verify-*.mjs"]
```

**Diagram sources**
- [package.json:1-29](file://frontend/package.json#L1-L29)
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)
- [tsconfig.json:1-35](file://frontend/tsconfig.json#L1-L35)

**Section sources**
- [package.json:1-29](file://frontend/package.json#L1-L29)
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)
- [tsconfig.json:1-35](file://frontend/tsconfig.json#L1-L35)

## Core Components
This section explains the essential runtime pieces you will interact with during setup.

- Next.js 16 app with React 19 and TypeScript.
- Tailwind CSS v4 with PostCSS and the Turbopack loader.
- Development server via `next dev`, which enables Turbopack.
- Build pipeline via `next build` for production output.
- Linting via ESLint configured for Next.js.

Key behaviors:
- Turbopack is enabled through Next.js configuration and Tailwind’s Turbopack loader.
- TypeScript is strict and uses bundler module resolution.
- Path aliases are configured so imports can use `@/*`.

**Section sources**
- [package.json:1-29](file://frontend/package.json#L1-L29)
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)
- [tsconfig.json:1-35](file://frontend/tsconfig.json#L1-L35)
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)

## Architecture Overview
At a high level, your local development workflow runs the Next.js frontend on port 3000. Turbopack accelerates builds and reloads. The PRD describes a future backend that the frontend rewrites to at `/api/v1` and `/media`; this getting started guide does not require the backend to run unless you plan to test those routes.

```mermaid
graph TB
Dev["Developer Machine"] --> Next["Next.js 16 Frontend<br/>Port 3000"]
Next --> Turbopack["Turbopack (dev acceleration)"]
Next --> Tailwind["Tailwind CSS v4 + PostCSS"]
Next --> TS["TypeScript Compiler"]
Next --> Browser["Browser"]
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Detailed Component Analysis

### Installation and Environment Setup
Follow these steps to install dependencies and prepare your environment.

1. Install Node.js
   - Use a recent LTS version compatible with Next.js 16 and TypeScript 5.
   - Verify installation:
     - `node --version`
     - `npm --version`

2. Navigate to the frontend directory
   - `cd frontend`

3. Install dependencies
   - Using npm:
     - `npm install`
   - Using yarn:
     - `yarn install`

4. Optional: Configure environment variables
   - If you plan to call the backend later, create `.env.local` with the internal API URL.
   - For now, the marketing pages work without it.

5. Start the development server
   - `npm run dev` or `yarn dev`
   - Open `http://localhost:3000` in your browser.

Verification checklist:
- The dev server starts without errors.
- The homepage loads at `http://localhost:3000`.
- Hot reloading works when you edit files under `app/` or `components/`.

**Section sources**
- [README.md:1-37](file://frontend/README.md#L1-L37)
- [package.json:1-29](file://frontend/package.json#L1-L29)

### Running the Development Server with Turbopack
Turbopack is enabled automatically when you run the Next.js development server. The configuration wires Tailwind CSS into Turbopack so styles compile quickly.

What happens:
- `next dev` starts the development server.
- Turbopack compiles modules and applies Tailwind CSS via the configured loader.
- Changes trigger fast rebuilds and hot updates.

Tips:
- Keep Tailwind and PostCSS versions aligned with the project’s dependencies.
- If you see style-related issues, ensure PostCSS is processing CSS files through Tailwind.

**Section sources**
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)
- [package.json:1-29](file://frontend/package.json#L1-L29)

### Building for Production
To generate optimized production assets:

- Run the build:
  - `npm run build` or `yarn build`
- Preview the production build locally:
  - `npm run start` or `yarn start`
  - Open `http://localhost:3000`

Notes:
- The build uses Next.js optimizations and outputs a production-ready bundle.
- Turbopack is primarily a development-time accelerator; production builds use Next.js defaults.

**Section sources**
- [package.json:1-29](file://frontend/package.json#L1-L29)
- [README.md:1-37](file://frontend/README.md#L1-L37)

### TypeScript and Path Aliases
TypeScript is configured with strict mode and bundler module resolution. Path aliases allow importing from `@/*` relative to the project root.

Useful checks:
- Ensure all `.ts` and `.tsx` files pass type checking.
- Confirm path aliases resolve correctly in editors and IDEs.

**Section sources**
- [tsconfig.json:1-35](file://frontend/tsconfig.json#L1-L35)

### Tailwind CSS and PostCSS
Tailwind CSS v4 is integrated via PostCSS. The Next.js configuration registers the Tailwind Turbopack loader for CSS files.

Ensure:
- PostCSS processes CSS files.
- Tailwind directives and utilities are available across components.

**Section sources**
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)

### Configuration Files Overview
- `package.json`: Defines scripts (`dev`, `build`, `start`, `lint`) and dependencies.
- `next.config.ts`: Enables component caching, partial prefetching, and Tailwind Turbopack loader.
- `tsconfig.json`: Strict TypeScript settings, bundler module resolution, and path aliases.
- `postcss.config.mjs`: Registers Tailwind PostCSS plugin.
- `AGENTS.md`: Notes about Next.js agent rules and documentation conventions.

**Section sources**
- [package.json:1-29](file://frontend/package.json#L1-L29)
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)
- [tsconfig.json:1-35](file://frontend/tsconfig.json#L1-L35)
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)
- [AGENTS.md:1-10](file://frontend/AGENTS.md#L1-L10)

## Dependency Analysis
The frontend depends on Next.js 16, React 19, TypeScript, Tailwind CSS v4, and PostCSS. Turbopack support comes from the Tailwind Turbopack package.

```mermaid
graph LR
Pkg["package.json"] --> Next["next"]
Pkg --> React["react / react-dom"]
Pkg --> TS["@types/node, @types/react, typescript"]
Pkg --> TW["tailwindcss"]
Pkg --> PostCSS["postcss"]
Pkg --> TWTP["@tailwindcss/turbopack"]
Pkg --> PostCSSPlugin["@tailwindcss/postcss"]
```

**Diagram sources**
- [package.json:1-29](file://frontend/package.json#L1-L29)

**Section sources**
- [package.json:1-29](file://frontend/package.json#L1-L29)

## Performance Considerations
- Use `npm run dev` for fast iteration with Turbopack.
- Use `npm run build` before deployment to generate optimized assets.
- Keep dependencies updated to match the versions declared in `package.json`.
- Avoid heavy client-side logic in initial render paths to keep page load times low.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:

- Dependencies fail to install
  - Clear caches and reinstall:
    - Delete `node_modules` and lock files if necessary.
    - Run `npm install` or `yarn install` again.
  - Ensure Node.js version is compatible with Next.js 16 and TypeScript 5.

- Styles do not apply
  - Confirm PostCSS is processing CSS files.
  - Ensure Tailwind is configured and the Turbopack loader is active.

- TypeScript errors
  - Run the linter and fix reported issues.
  - Check path aliases and import statements.

- Dev server does not start
  - Verify no other process is using port 3000.
  - Check terminal output for missing environment variables or dependency issues.

- Build fails
  - Run `npm run build` and address reported errors.
  - Validate TypeScript and linting configurations.

- Verifying installation
  - Start the dev server and open `http://localhost:3000`.
  - Edit a file and confirm hot reload updates the page.
  - Run `npm run build` and then `npm run start` to preview production output.

**Section sources**
- [README.md:1-37](file://frontend/README.md#L1-L37)
- [package.json:1-29](file://frontend/package.json#L1-L29)
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)
- [tsconfig.json:1-35](file://frontend/tsconfig.json#L1-L35)
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)

## Conclusion
You now have the essentials to set up, run, and build the Hunterz Car Accessories frontend. Use the development server for daily work, the build script for production artifacts, and the troubleshooting tips to resolve common setup issues. When the backend is ready, integrate the API rewrites and environment variables as described in the product requirements document.

[No sources needed since this section summarizes without analyzing specific files]