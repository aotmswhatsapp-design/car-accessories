# Tailwind CSS Configuration

<cite>
**Referenced Files in This Document**
- [postcss.config.mjs](file://postcss.config.mjs)
- [globals.css](file://frontend/app/globals.css)
- [package.json](file://frontend/package.json)
- [next.config.ts](file://frontend/next.config.ts)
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
This document explains how Tailwind CSS is configured and integrated in the project, focusing on PostCSS integration, theme customization via CSS custom properties, source directory scanning, color palette system (ink and flame), typography definitions (Geist and Oswald), animation utilities, and best practices for extending the theme consistently. It also provides guidance on using CSS variables in components and organizing custom styles.

## Project Structure
Tailwind is integrated through a single global stylesheet that imports Tailwind and defines the design tokens. The build pipeline uses PostCSS with the Tailwind plugin, and Next.js is configured to use Turbopack for CSS processing during development.

```mermaid
graph TB
A["PostCSS Config<br/>postcss.config.mjs"] --> B["Tailwind Plugin<br/>@tailwindcss/postcss"]
C["Global Styles<br/>frontend/app/globals.css"] --> D["@import tailwindcss"]
C --> E["@source app/components/lib"]
C --> F["@theme tokens<br/>colors, fonts, animations"]
G["Next Config<br/>frontend/next.config.ts"] --> H["Turbopack CSS Loader<br/>@tailwindcss/turbopack"]
I["Package Dependencies<br/>frontend/package.json"] --> J["tailwindcss<br/>@tailwindcss/postcss<br/>postcss"]
```

**Diagram sources**
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)
- [globals.css:1-10](file://frontend/app/globals.css#L1-L10)
- [globals.css:12-48](file://frontend/app/globals.css#L12-L48)
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)
- [package.json:11-27](file://frontend/package.json#L11-L27)

**Section sources**
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)
- [globals.css:1-10](file://frontend/app/globals.css#L1-L10)
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)
- [package.json:11-27](file://frontend/package.json#L11-L27)

## Core Components
- PostCSS integration: The root PostCSS configuration enables the Tailwind PostCSS plugin.
- Global stylesheet: Imports Tailwind, declares explicit source directories, and defines the theme tokens (colors, fonts, animations).
- Next.js configuration: Routes CSS files through the Tailwind Turbopack loader for fast development builds.
- Dependencies: Declares Tailwind, PostCSS, and related packages required for the pipeline.

Key responsibilities:
- Build-time scanning of utility classes from specified source directories.
- Centralized theme tokens exposed as CSS custom properties.
- Animation utilities defined once and reused across components.

**Section sources**
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)
- [globals.css:1-10](file://frontend/app/globals.css#L1-L10)
- [globals.css:12-48](file://frontend/app/globals.css#L12-L48)
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)
- [package.json:11-27](file://frontend/package.json#L11-L27)

## Architecture Overview
The styling architecture centers around a single global stylesheet that acts as the source of truth for Tailwind’s theme tokens. PostCSS processes this file with the Tailwind plugin, while Next.js configures Turbopack to accelerate CSS processing.

```mermaid
sequenceDiagram
participant Dev as "Developer"
participant Next as "Next.js"
participant Turbo as "Turbopack"
participant PostCSS as "PostCSS"
participant TW as "Tailwind Plugin"
participant CSS as "globals.css"
Dev->>Next : Run dev/build
Next->>Turbo : Process *.css
Turbo->>PostCSS : Pipe CSS through plugins
PostCSS->>TW : Apply @tailwindcss/postcss
TW->>CSS : Read @import tailwindcss
TW->>CSS : Scan @source globs
TW-->>Dev : Generated utilities + theme tokens
```

**Diagram sources**
- [next.config.ts:7-14](file://frontend/next.config.ts#L7-L14)
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)
- [globals.css:1-10](file://frontend/app/globals.css#L1-L10)

## Detailed Component Analysis

### PostCSS Integration
- The PostCSS configuration registers the Tailwind PostCSS plugin.
- This ensures all CSS processed by PostCSS (including the global stylesheet) receives Tailwind’s compilation and token generation.

Best practices:
- Keep the PostCSS configuration minimal and centralized.
- Add additional PostCSS plugins only when necessary to avoid build overhead.

**Section sources**
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)

### Theme Customization with CSS Custom Properties
All design tokens are declared inside the `@theme` block in the global stylesheet. Tokens include:
- Colors: ink and flame palettes.
- Fonts: sans and display font stacks referencing Geist and Oswald.
- Animations: reusable keyframes and animation names.

How it works:
- Variables like `--color-ink-*`, `--color-flame-*`, `--font-sans`, `--font-display`, and `--animate-*` are defined under `@theme`.
- Tailwind exposes these as utility classes automatically based on the variable names.

Extending the theme:
- Add new colors by defining new `--color-*` variables under `@theme`.
- Add fonts by defining new `--font-*` variables.
- Add animations by defining new `--animate-*` variables and corresponding `@keyframes`.

Consistency tips:
- Group related tokens together within `@theme`.
- Use semantic naming for colors and fonts to keep them meaningful across the codebase.
- Keep animation timings and easing consistent with the existing motion system.

**Section sources**
- [globals.css:12-48](file://frontend/app/globals.css#L12-L48)
- [globals.css:49-285](file://frontend/app/globals.css#L49-L285)

### Source Directory Scanning Configuration
To ensure utilities are generated for dynamically added files, the global stylesheet explicitly lists source directories using `@source`:
- app
- components
- lib

Why this matters:
- Automatic detection can miss files added after the dev server starts.
- Explicit `@source` declarations guarantee utilities are included in both development and production builds.

Guidelines:
- Add new directories to `@source` when introducing new feature folders.
- Avoid overly broad glob patterns to keep builds fast.

**Section sources**
- [globals.css:3-10](file://frontend/app/globals.css#L3-L10)

### Color Palette System: Ink and Flame
The project defines two cohesive color schemes:
- Ink: dark neutrals used for backgrounds and text contrast.
- Flame: warm accent tones used for highlights and interactive states.

Usage:
- Reference colors via Tailwind utilities derived from the `--color-*` variables.
- Maintain brand consistency by reusing these tokens instead of ad-hoc hex values.

Adding a new color:
- Define a new `--color-*` variable under `@theme`.
- Follow the existing naming convention and scale.

**Section sources**
- [globals.css:13-21](file://frontend/app/globals.css#L13-L21)

### Typography Definitions: Geist and Oswald
Typography tokens map to CSS custom properties:
- Sans-serif stack uses Geist as the primary font.
- Display stack uses Oswald for headings and emphasis.

Implementation:
- Font stacks are defined as `--font-sans` and `--font-display` under `@theme`.
- These variables are applied globally to the body and can be referenced throughout components.

Extending typography:
- Add new `--font-*` variables for additional typefaces.
- Ensure fallbacks are provided for robust rendering.

**Section sources**
- [globals.css:23-24](file://frontend/app/globals.css#L23-L24)
- [globals.css:292-297](file://frontend/app/globals.css#L292-L297)

### Animation Utilities
A rich set of animations is defined under `@theme`, including entrance effects, marquee loops, pulsing indicators, and scroll-driven reveals. Each animation name corresponds to a `--animate-*` variable and its matching `@keyframes` definition.

Key points:
- Animations are centralized and reusable.
- Motion respects accessibility via a reduced-motion media query that disables or shortens animations.

Adding an animation:
- Define a new `--animate-*` variable under `@theme`.
- Provide the corresponding `@keyframes` block.
- Optionally add a utility class if needed beyond the auto-generated animate utilities.

Accessibility:
- Respect user preferences by reducing motion where appropriate.

**Section sources**
- [globals.css:26-48](file://frontend/app/globals.css#L26-L48)
- [globals.css:49-285](file://frontend/app/globals.css#L49-L285)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

### Using CSS Variables in Components
Components can consume theme tokens directly via CSS custom properties:
- Background and foreground colors are exposed as `--background` and `--foreground`.
- Font families are available through `--font-sans` and `--font-display`.

Recommendations:
- Prefer Tailwind utilities for layout and spacing.
- Use CSS variables for brand-specific values and component-level overrides.
- Keep component styles scoped and avoid polluting global scope.

Example usage paths:
- Global variables are applied to the body and selection styles.
- Utility classes derived from `@theme` tokens are used throughout components.

**Section sources**
- [globals.css:287-302](file://frontend/app/globals.css#L287-L302)
- [globals.css:292-297](file://frontend/app/globals.css#L292-L297)

### Best Practices for Organizing Custom Styles
- Centralize theme tokens in the global stylesheet under `@theme`.
- Keep component-specific styles minimal and scoped.
- Reuse animation and color tokens rather than duplicating values.
- Update `@source` whenever adding new directories to ensure utilities are generated.
- Leverage Tailwind utilities for common patterns; reserve custom CSS for unique interactions.

**Section sources**
- [globals.css:1-10](file://frontend/app/globals.css#L1-L10)
- [globals.css:12-48](file://frontend/app/globals.css#L12-L48)

## Dependency Analysis
Tailwind and PostCSS dependencies are declared in the frontend package manifest. The Next.js configuration wires Turbopack to process CSS efficiently during development.

```mermaid
graph LR
Pkg["frontend/package.json"] --> TWC["tailwindcss"]
Pkg --> PC["@tailwindcss/postcss"]
Pkg --> PS["postcss"]
NC["frontend/next.config.ts"] --> TP["@tailwindcss/turbopack"]
PC --> TW["Tailwind Processing"]
TP --> TW
```

**Diagram sources**
- [package.json:11-27](file://frontend/package.json#L11-L27)
- [next.config.ts:7-14](file://frontend/next.config.ts#L7-L14)

**Section sources**
- [package.json:11-27](file://frontend/package.json#L11-L27)
- [next.config.ts:7-14](file://frontend/next.config.ts#L7-L14)

## Performance Considerations
- Explicit `@source` declarations improve reliability but should remain targeted to avoid unnecessary scanning.
- Turbopack accelerates CSS processing in development; keep the PostCSS plugin chain lean.
- Minimize large custom CSS blocks; prefer Tailwind utilities where possible.
- Respect `prefers-reduced-motion` to avoid performance penalties and improve accessibility.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing utilities after adding new files:
  - Ensure the new directory is listed in `@source` in the global stylesheet.
- Utilities not appearing in development:
  - Restart the dev server after modifying `@source` or `@theme`.
- Slow builds:
  - Narrow `@source` globs and avoid redundant custom CSS.
- Animations not respecting accessibility:
  - Verify the reduced-motion media query is present and effective.

**Section sources**
- [globals.css:3-10](file://frontend/app/globals.css#L3-L10)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

## Conclusion
The project’s Tailwind setup is centered around a single global stylesheet that defines theme tokens, scans explicit source directories, and integrates with PostCSS and Next.js Turbopack. By centralizing colors, fonts, and animations under `@theme`, the codebase maintains consistency and extensibility. Following the guidelines here will help you extend the theme safely, reuse utilities effectively, and keep builds performant.

[No sources needed since this section summarizes without analyzing specific files]