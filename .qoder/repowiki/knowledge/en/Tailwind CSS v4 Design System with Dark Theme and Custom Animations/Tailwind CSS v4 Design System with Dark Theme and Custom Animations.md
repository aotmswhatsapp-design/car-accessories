---
kind: frontend_style
name: Tailwind CSS v4 Design System with Dark Theme and Custom Animations
category: frontend_style
scope:
    - '**'
source_files:
    - frontend/app/globals.css
    - postcss.config.mjs
    - frontend/package.json
    - frontend/app/layout.tsx
    - frontend/components/Hero.tsx
    - frontend/components/Navbar.tsx
    - frontend/components/Footer.tsx
    - frontend/components/accessories/AccessoriesHero.tsx
---

## Approach

The site is styled exclusively with **Tailwind CSS v4** (via `@tailwindcss/postcss` plugin) inside a Next.js App Router project. There is no separate CSS framework, component library, or CSS-in-JS runtime — styling lives in Tailwind utility classes applied directly on JSX elements plus a single global stylesheet.

## Key Files

- `frontend/app/globals.css` — the only CSS file; imports Tailwind, declares design tokens, animations, and global rules.
- `postcss.config.mjs` — registers `@tailwindcss/postcss`; no other PostCSS plugins are used.
- `frontend/package.json` — dependencies: `next`, `react`, `tailwindcss ^4.3.3`, `@tailwindcss/postcss ^4.3.5`, `@tailwindcss/turbopack`.
- `frontend/app/layout.tsx` — loads Google Fonts (`Geist`, `Geist_Mono`, `Oswald`) as CSS custom properties and applies base body styles.
- All visual components under `frontend/components/` (e.g. `Hero.tsx`, `Navbar.tsx`, `Services.tsx`, per-service blocks like `accessories/Hero.tsx`, `ceramic/Benefits.tsx`, etc.) compose their appearance purely through Tailwind class strings.

## Architecture and Conventions

### Design Tokens (in `globals.css`)

All colors, fonts, and animations are centralized in a `@theme` block:

- **Color palette**: two named scales — `ink-*` (950..700, dark charcoal/black tones for backgrounds) and `flame-*` (300..600, orange accent). Components reference these via Tailwind's arbitrary opacity syntax (e.g. `bg-flame-500/20`, `border-flame-500/20`).
- **Typography**: `--font-sans` resolves to Geist (with system fallbacks); `--font-display` resolves to Oswald. Both are injected via `next/font/google` variables in `layout.tsx`.
- **Animations**: ~20 named keyframes (`rise`, `fade`, `glow`, `sweep`, `scan`, `orbit`, `floaty`, `marquee`, `pulse-dot`, `drift`, `shimmer`, `curtain`, `car-in`, `tile-glow`, etc.) are declared in `@keyframes` blocks and exposed as `--animate-*` variables so they can be referenced from Tailwind utilities.
- **Custom utilities**: one `@utility text-shimmer` is defined for animated gradient text.

### Global Styles

- Root CSS variables `--background` (#06050a) and `--foreground` (#ffffff) set the page theme.
- `body` uses `antialiased`, `scroll-smooth` (on `<html>`), and the sans font variable.
- `::selection` is branded with the flame accent color.
- Scroll-driven parallax helpers (`.scroll-car`, `.scroll-rings`, `.scroll-grid`, `.scroll-content`) read a JS-written `--sp` custom property to compute transforms.
- A rotating conic-gradient helper `.beam-ring` is used for pill borders and monograms.
- `html { scroll-padding-top: 88px }` accounts for the fixed navbar when anchor-jumping.
- `@media (prefers-reduced-motion: reduce)` zeroes all animation durations/transitions globally.

### Source Scanning

Because Tailwind v4 does not auto-discover dynamically generated classes, `globals.css` explicitly lists scan roots:
```
@source "../app";
@source "../components";
@source "../lib";
```
This ensures utilities added at runtime during dev are included in the build.

### Component Styling Pattern

Components under `components/` follow a consistent shape:
- Each service category (accessories, ceramic, interior, offroad/ppf, sound, thar, wheels) has its own subfolder of section components (Hero, Benefits, Compare, Faq, Fit, Intro, Local, Process, Services, Standards, What).
- Shared layout components live at the top level of `components/` (`Hero.tsx`, `Navbar.tsx`, `Footer.tsx`, `Services.tsx`, `Commitment.tsx`, `Enquiry.tsx`, `Experience.tsx`, `Reach.tsx`, `Statement.tsx`, `TrustedBrands.tsx`, `WhyHunterz.tsx`, `WhatsAppButton.tsx`).
- Styling is done inline via `className="..."` strings composed of Tailwind utilities — no `@apply`, no CSS modules, no SCSS.
- Responsive breakpoints use Tailwind's default scale (`sm:`, `lg:`) with `max-w-7xl` containers and `px-6 lg:px-10` padding patterns.
- The dark theme is pervasive: backgrounds use `bg-ink-950`, text is typically white or light gray, and the flame accent is used sparingly for highlights, glows, and gradients.

### Typography Strategy

- Body text: Geist Sans (loaded via `next/font/google` as `--font-geist-sans`).
- Display/headline text: Oswald (as `--font-oswald`).
- Monospace variant `--font-geist-mono` is loaded but not referenced in `globals.css`'s `--font-sans` alias.

### Responsive Strategy

- Mobile-first Tailwind utilities with `sm:` and `lg:` overrides.
- Fluid spacing via `clamp()` in some places (e.g. `py-[clamp(1rem,3vh,2.5rem)]`).
- Viewport units (`svh`, `vh`) used for hero sizing.
- Fixed 68px navbar height accounted for via `pt-[68px]` and `scroll-padding-top: 88px`.

## Constraints and Rules

- **Single source of truth for styles**: `frontend/app/globals.css` is the only CSS file; there are no other `.css`/`.scss`/`.less` files in the app.
- **No CSS frameworks beyond Tailwind**: no Bootstrap, Chakra, MUI, Radix UI stylesheets, or CSS-in-JS libraries are installed.
- **PostCSS pipeline is minimal**: only `@tailwindcss/postcss` is registered in `postcss.config.mjs`.
- **Design tokens must go through `@theme`**: colors, fonts, and animations are declared in `globals.css` rather than scattered across components.
- **Animation names are exposed as `--animate-*` variables** inside `@theme` so they can be referenced from Tailwind's `animate-*` utilities.
- **Accessibility**: all motion is suppressed under `prefers-reduced-motion: reduce` via a global rule that forces `animation-duration: 0.001ms !important` and `transition-duration: 0.001ms !important`.
- **Component structure convention**: each service page is assembled from a predictable set of section components (Hero, What, Benefits, Process, Care, Compare, Faq, Fit, Local, Services, Standards) grouped by service folder under `components/<service>/`.