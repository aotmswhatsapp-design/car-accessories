# Deployment Guide

<cite>
**Referenced Files in This Document**
- [next.config.ts](file://frontend/next.config.ts)
- [package.json](file://frontend/package.json)
- [README.md](file://frontend/README.md)
- [.gitignore](file://frontend/.gitignore)
- [layout.tsx](file://frontend/app/layout.tsx)
- [page.tsx](file://frontend/app/page.tsx)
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
10. [Appendices](#appendices)

## Introduction
This guide provides comprehensive deployment instructions for the Hunterz Car Accessories Next.js application. It covers production build processes, environment variable configuration, hosting platform recommendations (Vercel and Netlify), build optimization settings in next.config.ts, asset handling, static file serving, CI/CD setup, post-deployment verification, troubleshooting, and performance monitoring.

## Project Structure
The project is a Next.js App Router application located under frontend/. Key directories:
- app/: Application pages and layout
- components/: Reusable UI components
- public/: Static assets served at root path
- next.config.ts: Build and runtime configuration
- package.json: Scripts and dependencies

```mermaid
graph TB
A["frontend/"] --> B["app/"]
A --> C["components/"]
A --> D["public/"]
A --> E["next.config.ts"]
A --> F["package.json"]
B --> G["layout.tsx"]
B --> H["page.tsx"]
D --> I["hero-car.png"]
D --> J["hunterz-logo.png"]
D --> K["services/"]
```

**Diagram sources**
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)
- [package.json:1-29](file://frontend/package.json#L1-L29)
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)

**Section sources**
- [package.json:1-29](file://frontend/package.json#L1-L29)
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)

## Core Components
- Build scripts: The project uses Next.js CLI via npm scripts for development, building, and starting the server.
- Configuration: next.config.ts enables component caching, partial prefetching, and Turbopack CSS loader rules.
- Assets: Static images and files are placed under public/ and served at the site root.
- Fonts: Google fonts are optimized using next/font in the root layout.

Key references:
- Scripts and dependencies: [package.json:5-27](file://frontend/package.json#L5-L27)
- Build config: [next.config.ts:3-15](file://frontend/next.config.ts#L3-L15)
- Root layout and metadata: [layout.tsx:21-33](file://frontend/app/layout.tsx#L21-L33)
- Home page composition: [page.tsx:13-31](file://frontend/app/page.tsx#L13-L31)

**Section sources**
- [package.json:5-27](file://frontend/package.json#L5-L27)
- [next.config.ts:3-15](file://frontend/next.config.ts#L3-L15)
- [layout.tsx:21-33](file://frontend/app/layout.tsx#L21-L33)
- [page.tsx:13-31](file://frontend/app/page.tsx#L13-L31)

## Architecture Overview
The application follows the Next.js App Router architecture with server-rendered pages and client components. Static assets are served from public/, and fonts are optimized via next/font. The build process produces an optimized production bundle ready for deployment to Vercel or Netlify.

```mermaid
graph TB
subgraph "Next.js App"
L["Root Layout<br/>metadata + fonts"] --> P["Home Page"]
P --> C1["Navbar"]
P --> C2["Hero"]
P --> C3["Services"]
P --> C4["WhyHunterz"]
P --> C5["Commitment"]
P --> C6["Reach"]
P --> C7["Statement"]
P --> C8["Enquiry"]
end
subgraph "Static Assets"
S1["public/hero-car.png"]
S2["public/hunterz-logo.png"]
S3["public/services/*"]
end
L --> S1
L --> S2
L --> S3
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Detailed Component Analysis

### Build Optimization Settings (next.config.ts)
- cacheComponents: true — Enables component caching to improve rebuild times and runtime performance.
- partialPrefetching: true — Optimizes data fetching by prefetching only what’s necessary.
- turbopack.rules for CSS: Configures Tailwind CSS processing via @tailwindcss/turbopack for faster builds during development and preview.

These options are defined in the Next.js configuration object.

**Section sources**
- [next.config.ts:3-15](file://frontend/next.config.ts#L3-L15)

### Asset Handling and Static File Serving
- Static assets reside in public/ and are served at the site root without transformation.
- Images such as hero-car.png and hunterz-logo.png are referenced directly from public/.
- Services-related assets can be placed under public/services/ and accessed via relative paths.

Best practices:
- Keep large images optimized (WebP/AVIF where possible).
- Avoid placing dynamic data in public/; use API routes or server-side logic instead.

**Section sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)

### Environment Variables Configuration
- No NEXT_PUBLIC_ variables are used in the current codebase.
- .env* files are ignored by default in .gitignore, ensuring secrets are not committed.
- If you add environment variables later, prefix them with NEXT_PUBLIC_ for client access or use server-only variables for backend logic.

Guidelines:
- Use .env.local for local development.
- Configure environment variables in your hosting platform’s dashboard (Vercel/Netlify).
- Never commit .env files to version control.

**Section sources**
- [.gitignore:33-35](file://frontend/.gitignore#L33-L35)

### Production Build Process
- Development: Run the dev server to start the application locally.
- Build: Generate an optimized production build.
- Start: Serve the production build locally for testing.

Scripts are defined in package.json and rely on the Next.js CLI.

**Section sources**
- [package.json:5-10](file://frontend/package.json#L5-L10)

### Hosting Platform Recommendations

#### Vercel
- Recommended for Next.js apps due to native integration and automatic optimizations.
- Connect your repository, set environment variables in the Vercel dashboard, and deploy.
- Build command: next build
- Output directory: .next (default for Next.js)

Steps:
1. Install Vercel CLI or connect GitHub repo.
2. Configure environment variables in Vercel > Settings > Environment Variables.
3. Deploy; Vercel will detect Next.js and run the correct build steps.

[No sources needed since this section provides general guidance]

#### Netlify
- Supports Next.js via build plugins or Docker.
- Build command: next build
- Publish directory: .next
- Set environment variables in Netlify > Site settings > Environment variables.

Steps:
1. Connect repository.
2. Set Build command: next build
3. Set Publish directory: .next
4. Add environment variables in Netlify dashboard.
5. Deploy.

[No sources needed since this section provides general guidance]

### CI/CD Pipeline Setup
Recommended pipeline stages:
- Install dependencies
- Lint (optional)
- Build
- Test (if applicable)
- Deploy

Example flow:
```mermaid
flowchart TD
A["Push to main"] --> B["Install dependencies"]
B --> C["Lint (optional)"]
C --> D["Build (next build)"]
D --> E{"Build success?"}
E --> |Yes| F["Deploy to Vercel/Netlify"]
E --> |No| G["Fail and notify"]
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

### Post-Deployment Verification Steps
- Verify homepage loads and all sections render correctly.
- Check that images from public/ load without 404s.
- Confirm SEO metadata (title, description) is present.
- Validate fonts load correctly and do not block rendering.
- Ensure no console errors related to missing environment variables.

Checklist:
- Open the deployed URL and inspect network tab for failed requests.
- Use browser DevTools to verify resource loading order.
- Run a quick accessibility and performance audit (Lighthouse).

[No sources needed since this section provides general guidance]

## Dependency Analysis
The application depends on Next.js, React, Tailwind CSS, and Turbopack-related packages. The build scripts orchestrate development, building, and serving.

```mermaid
graph LR
P["package.json"] --> N["next"]
P --> R["react"]
P --> RD["react-dom"]
P --> TWC["tailwindcss"]
P --> TP["@tailwindcss/turbopack"]
P --> PC["@tailwindcss/postcss"]
P --> PS["postcss"]
```

**Diagram sources**
- [package.json:11-27](file://frontend/package.json#L11-L27)

**Section sources**
- [package.json:11-27](file://frontend/package.json#L11-L27)

## Performance Considerations
- Leverage cacheComponents and partialPrefetching for faster builds and runtime performance.
- Use Turbopack CSS loader rules for Tailwind to speed up development and previews.
- Optimize images: convert to WebP/AVIF, compress, and consider responsive sizes.
- Minimize third-party libraries and keep dependencies updated.
- Monitor bundle size and tree-shake unused code.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Build fails due to missing dependencies: Ensure node_modules are installed and Node version matches requirements.
- Static assets return 404: Confirm files exist in public/ and paths are correct.
- Fonts not loading: Verify next/font usage and internet access for Google Fonts CDN.
- Environment variables not available: Ensure they are set in the hosting platform’s environment settings and not in client code if they should be server-only.
- Tailwind styles not applied: Confirm Tailwind configuration and that CSS is imported in the layout.

Verification tips:
- Inspect Network tab for failed requests.
- Check browser console for errors.
- Review build logs for warnings or errors.

[No sources needed since this section provides general guidance]

## Conclusion
You now have a complete deployment guide for the Hunterz Car Accessories application. Follow the steps for Vercel or Netlify, configure environment variables securely, optimize assets, and verify your deployment. Use the troubleshooting tips to resolve common issues and monitor performance for a smooth user experience.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Quick Commands
- Development: npm run dev
- Build: npm run build
- Start: npm run start
- Lint: npm run lint

**Section sources**
- [package.json:5-10](file://frontend/package.json#L5-L10)

### README Reference
For additional context and Vercel deployment notes, refer to the project README.

**Section sources**
- [README.md:32-37](file://frontend/README.md#L32-L37)