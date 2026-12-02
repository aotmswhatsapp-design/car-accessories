# Contributing Guidelines

<cite>
**Referenced Files in This Document**   
- [package.json](file://frontend/package.json)
- [eslint.config.mjs](file://frontend/eslint.config.mjs)
- [next.config.ts](file://frontend/next.config.ts)
- [README.md](file://frontend/README.md)
- [PRD.md](file://docs/PRD.md)
- [app/layout.tsx](file://frontend/app/layout.tsx)
- [app/page.tsx](file://frontend/app/page.tsx)
- [lib/services.ts](file://frontend/lib/services.ts)
- [components/Navbar.tsx](file://frontend/components/Navbar.tsx)
- [components/accessories/AccessoriesHero.tsx](file://frontend/components/accessories/AccessoriesHero.tsx)
- [components/accessories/AccessoriesIntro.tsx](file://frontend/components/accessories/AccessoriesIntro.tsx)
- [app/services/car-accessories/page.tsx](file://frontend/app/services/car-accessories/page.tsx)
- [verify-nav.mjs](file://frontend/verify-nav.mjs)
- [verify-accessories.mjs](file://frontend/verify-accessories.mjs)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Development Workflow](#development-workflow)
4. [Code Style and Quality Rules](#code-style-and-quality-rules)
5. [Component Creation Patterns](#component-creation-patterns)
6. [Service Page Consistency Guide](#service-page-consistency-guide)
7. [Testing and Verification](#testing-and-verification)
8. [Pull Request Process](#pull-request-process)
9. [Issue Reporting and Feature Requests](#issue-reporting-and-feature-requests)
10. [Commit Message Template](#commit-message-template)
11. [Performance and Accessibility Checklist](#performance-and-accessibility-checklist)
12. [Troubleshooting Guide](#troubleshooting-guide)
13. [Conclusion](#conclusion)

## Introduction
This document is the contributor guide for the Hunterz Car Accessories project. It explains how to develop, review, and ship changes to the Next.js marketing site and its service pages. It also documents the component patterns used across the codebase, the ESLint configuration, the verification scripts, and the expected pull request workflow.

The repository currently contains:
- A Next.js frontend under `frontend/`.
- A product requirements document under `docs/PRD.md` that describes the planned e-commerce extension.
- Service pages for eight categories under `frontend/app/services/*`.
- Shared UI components under `frontend/components/*`.
- Headless Chrome verification scripts under `frontend/verify-*.mjs`.

**Section sources**
- [README.md:1-37](file://frontend/README.md#L1-L37)
- [PRD.md:1-10](file://docs/PRD.md#L1-L10)

## Project Structure
The active development area is the Next.js application. The most important folders for contributors are:

| Area | Responsibility |
|---|---|
| `frontend/app` | Next.js App Router pages, layout, and global styles |
| `frontend/app/services/*` | One folder per service page |
| `frontend/components` | Reusable UI components and per-service section components |
| `frontend/lib` | Shared data and utilities such as service links |
| `frontend/public` | Static assets served by Next.js |
| `frontend/*.mjs` | Headless Chrome verification scripts |
| `frontend/eslint.config.mjs` | ESLint rules |
| `frontend/next.config.ts` | Next.js build and runtime configuration |
| `frontend/package.json` | Scripts, dependencies, and dev dependencies |

```mermaid
graph TB
Root["Repository root"] --> Docs["docs/PRD.md"]
Root --> Frontend["frontend/"]
Frontend --> App["app/"]
Frontend --> Components["components/"]
Frontend --> Lib["lib/"]
Frontend --> Public["public/"]
Frontend --> Verify["verify-*.mjs"]
Frontend --> Config["eslint.config.mjs<br/>next.config.ts<br/>package.json"]
App --> Services["services/*"]
Components --> PerService["accessories/<br/>ceramic/<br/>wheels/<br/>thar/<br/>sound/<br/>ppf/<br/>offroad/<br/>interior"]
```

**Diagram sources**
- [PRD.md:100-124](file://docs/PRD.md#L100-L124)
- [package.json:1-29](file://frontend/package.json#L1-L29)
- [lib/services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

**Section sources**
- [PRD.md:100-124](file://docs/PRD.md#L100-L124)
- [package.json:1-29](file://frontend/package.json#L1-L29)

## Development Workflow
Use the existing Next.js scripts rather than running the server manually.

| Task | Command | Notes |
|---|---|---|
| Start development server | `npm run dev` | Uses Next.js development mode |
| Build production bundle | `npm run build` | Runs the Next.js build |
| Start production server | `npm run start` | Starts the built app |
| Run linter | `npm run lint` | Executes ESLint using the configured rules |

The README confirms the standard Next.js setup and local development URL. Do not change script names without updating this guide and any CI or automation that depends on them.

When working with the planned e-commerce extension described in the PRD, remember that the current repository only contains the marketing frontend. The backend, database, Razorpay integration, admin panel, and shop routes are documented but not present in this workspace snapshot.

**Section sources**
- [README.md:3-19](file://frontend/README.md#L3-L19)
- [package.json:5-10](file://frontend/package.json#L5-L10)
- [PRD.md:66-124](file://docs/PRD.md#L66-L124)

## Code Style and Quality Rules
### ESLint Configuration
The project uses ESLint version 9 with the Next.js configuration presets:
- Core web vitals rules from `eslint-config-next/core-web-vitals`.
- TypeScript rules from `eslint-config-next/typescript`.
- Global ignores for `.next`, `out`, `build`, and generated type files.

Run `npm run lint` before committing. Fix every reported issue unless you intentionally suppress it with a narrowly scoped comment and justification.

### Recommended Contributor Rules
- Prefer functional React components.
- Keep components small and focused on one visual section.
- Use Tailwind utility classes consistently; avoid ad-hoc inline CSS except for animation delays or dynamic values.
- Use semantic HTML and accessibility attributes (`aria-*`, `role`, focus management).
- Avoid hardcoding service URLs in multiple places; use `lib/services.ts` where appropriate.
- Keep text content readable and scannable; reuse headings and structure across service pages.
- Do not add new dependencies without explaining the business reason and maintenance cost.

### Linting and Formatting Expectations
- All TypeScript files should pass strict checks.
- No unused imports or variables.
- No console logs left in production code.
- No hardcoded secrets or environment-specific paths.
- No large components that mix layout, data fetching, animations, and business logic.

**Section sources**
- [eslint.config.mjs:1-19](file://frontend/eslint.config.mjs#L1-L19)
- [package.json:18-27](file://frontend/package.json#L18-L27)

## Component Creation Patterns
The codebase follows a consistent pattern:
- Each service has its own folder under `components/<service>/`.
- Each folder contains a hero, intro, what/benefits/process sections, comparison, fitment, care, FAQ, local information, and sometimes standards or services.
- Page components import these sections and compose them into a full service route.
- Shared components live at `components/` and are reused across pages.

### Example Pattern: Car Accessories
The car accessories page composes many domain-specific sections:
- Hero, intro, what, benefits, services, standards, process, compare, fit, care, FAQ, local.
- It injects an enquiry form preselected for “Car Accessories”.
- It includes metadata and structured data.

```mermaid
flowchart TD
Page["Car Accessories Page"] --> Navbar["Navbar"]
Page --> Main["Main Content"]
Main --> Hero["AccessoriesHero"]
Main --> Intro["AccessoriesIntro"]
Main --> Sections["Domain Sections<br/>Benefits / What / Process / Compare / Fit / Care / FAQ / Local"]
Main --> Enquiry["Enquiry Form"]
Page --> Footer["Footer"]
Page --> Schema["Structured Data"]
```

**Diagram sources**
- [app/services/car-accessories/page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [components/accessories/AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)
- [components/accessories/AccessoriesIntro.tsx:1-158](file://frontend/components/accessories/AccessoriesIntro.tsx#L1-L158)

### Creating a New Section Component
1. Create a new file under the correct service folder, for example `components/<service>/<NewSection>.tsx`.
2. Mark client-side behavior with `"use client"` only when the component uses browser APIs or React state.
3. Use the shared reveal hook when scroll-triggered motion is needed.
4. Follow the existing heading hierarchy and copy tone.
5. Add Tailwind classes instead of custom CSS.
6. Export the component as default.
7. Import it from the corresponding service page.

### Reveal Animation Pattern
Components like `AccessoriesIntro` use `useReveal` to animate elements when they enter the viewport. This keeps entrance animations predictable and reusable.

**Section sources**
- [app/services/car-accessories/page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [components/accessories/AccessoriesIntro.tsx:1-158](file://frontend/components/accessories/AccessoriesIntro.tsx#L1-L158)

## Service Page Consistency Guide
Every service page should follow the same structural contract so navigation, SEO, and user experience remain consistent.

### Required Page Contract
| Requirement | Expected Behavior |
|---|---|
| Layout | Include `Navbar`, `main`, and `Footer` |
| Metadata | Provide title, description, keywords, and Open Graph fields |
| Structured Data | Include JSON-LD describing the service |
| Enquiry Form | Preselect the service name |
| Navigation Entry | Register the route in `lib/services.ts` |
| Visual Language | Use ink/flame theme, grid backgrounds, and consistent spacing |

### Service Link Registry
All eight service categories are defined in `lib/services.ts`. This registry drives both the desktop dropdown and mobile sub-list in the navbar. If you add a new service page, update this file first.

```mermaid
sequenceDiagram
participant User as "Visitor"
participant Navbar as "Navbar"
participant Registry as "lib/services.ts"
participant Route as "Service Page"
User->>Navbar : Hover Services
Navbar->>Registry : Read serviceLinks
Registry-->>Navbar : Array of service entries
Navbar-->>User : Show dropdown
User->>Route : Click service link
Route-->>User : Render page with metadata and structured data
```

**Diagram sources**
- [components/Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [lib/services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [app/services/car-accessories/page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)

### Adding a New Service Page
1. Create `frontend/app/services/<slug>/page.tsx`.
2. Define metadata and JSON-LD.
3. Compose the page from a hero, intro, domain sections, enquiry form, and footer.
4. Add the entry to `lib/services.ts`.
5. Verify the navbar shows the new link.
6. Add a verification script if the page needs automated checks.

**Section sources**
- [lib/services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [components/Navbar.tsx:300-419](file://frontend/components/Navbar.tsx#L300-L419)
- [app/services/car-accessories/page.tsx:18-95](file://frontend/app/services/car-accessories/page.tsx#L18-L95)

## Testing and Verification
The repository uses headless Chrome CDP scripts to verify UI behavior. These scripts launch Chrome, connect via remote debugging, navigate to routes, and write reports alongside the existing report files.

### Existing Verification Scripts
| Script | Purpose |
|---|---|
| `verify-nav.mjs` | Verifies navigation behavior |
| `verify-accessories.mjs` | Verifies the car accessories service route |
| `verify-thar.mjs` | Verifies the Thar mods service route |
| Other `verify-*.mjs` files | Extend the established verification convention |

### Running Verification
1. Start the development server.
2. Launch Chrome with remote debugging enabled.
3. Run the relevant `verify-*.mjs` script.
4. Inspect the generated JSON report.
5. Treat failing assertions as blockers until fixed.

### Writing a New Verification Script
Follow the existing scripts:
- Spawn Chrome with a dedicated profile directory.
- Wait for the debugger endpoint.
- Navigate to the target route.
- Query visible elements using a helper that selects only laid-out nodes.
- Assert presence, text, links, or state.
- Write a JSON report to the repository root.

```mermaid
flowchart TD
Start["Start verify script"] --> LaunchChrome["Launch headless Chrome"]
LaunchChrome --> WaitDebugger["Wait for CDP endpoint"]
WaitDebugger --> ConnectCDP["Connect via WebSocket"]
ConnectCDP --> Navigate["Navigate to route"]
Navigate --> Probe["Query visible DOM elements"]
Probe --> Assert{"Assertions pass?"}
Assert --> |Yes| Report["Write success report"]
Assert --> |No| Fail["Fail and log error details"]
```

**Diagram sources**
- [verify-nav.mjs:1-43](file://frontend/verify-nav.mjs#L1-L43)
- [verify-accessories.mjs:1-50](file://frontend/verify-accessories.mjs#L1-L50)

**Section sources**
- [verify-nav.mjs:1-43](file://frontend/verify-nav.mjs#L1-L43)
- [verify-accessories.mjs:1-50](file://frontend/verify-accessories.mjs#L1-L50)

## Pull Request Process
A pull request should represent one coherent change. Small, focused PRs are easier to review and safer to merge.

### Before Opening a PR
- Run `npm run lint` and fix all issues.
- Ensure the development server starts without errors.
- Update service links if you added or moved a service page.
- Add or update verification scripts for changed UI flows.
- Check metadata and structured data for affected pages.
- Confirm no secrets, credentials, or local-only paths are included.

### PR Description Template
Use this structure in every pull request:

| Field | What to Include |
|---|---|
| Summary | One sentence describing the change |
| Motivation | Why the change is needed |
| Changes | Bullet list of modified files or areas |
| Screenshots | Before/after images for UI changes |
| Verification | Commands and steps to test the change |
| Risks | Any compatibility, performance, or accessibility concerns |
| Related Issues | Links to issues or PRDs |

### Review Checklist
- Does the change follow the component creation patterns?
- Is the service page structure consistent?
- Are navigation entries updated?
- Does ESLint pass?
- Are accessibility attributes reasonable?
- Are there unnecessary dependencies or dead code?
- Does the change break existing verification scripts?

**Section sources**
- [package.json:5-10](file://frontend/package.json#L5-L10)
- [lib/services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [verify-nav.mjs:1-43](file://frontend/verify-nav.mjs#L1-L43)

## Issue Reporting and Feature Requests
Use clear, actionable issue templates so maintainers can reproduce and prioritize work.

### Bug Report Template
| Section | Required Content |
|---|---|
| Title | Short, specific bug description |
| Environment | Browser, device, Next.js version, branch |
| Steps to Reproduce | Numbered steps |
| Expected Behavior | What should happen |
| Actual Behavior | What actually happens |
| Screenshots or Logs | Attach evidence |
| Impact | Who is affected and how often |

### Feature Request Template
| Section | Required Content |
|---|---|
| Title | Clear feature name |
| Problem | Business or user problem being solved |
| Proposed Solution | High-level approach |
| Acceptance Criteria | Measurable conditions for completion |
| Dependencies | Related pages, components, or backend features |
| Risks | Performance, security, accessibility, or scope risks |

### Triage Guidance
- Label bugs by severity: critical, high, medium, low.
- Label features by scope: small enhancement, major feature, platform change.
- Link related issues and PRs.
- Reference `docs/PRD.md` when a feature aligns with the planned e-commerce roadmap.

**Section sources**
- [PRD.md:1-10](file://docs/PRD.md#L1-L10)

## Commit Message Template
Use conventional commit style to keep history readable and automatable.

### Format
```
type(scope): short summary

Longer explanation if needed.

- Change 1
- Change 2

Fixes #ISSUE_NUMBER
```

### Allowed Types
| Type | Meaning |
|---|---|
| `feat` | New feature or page |
| `fix` | Bug fix |
| `style` | Formatting, linting, or non-functional styling changes |
| `refactor` | Internal restructuring without behavior change |
| `docs` | Documentation or PRD updates |
| `test` | Tests or verification scripts |
| `chore` | Dependencies, config, or tooling |

### Examples
- `feat(services): add paint protection film service page`
- `fix(navbar): close services dropdown on Escape key`
- `style(components): normalize tailwind spacing in accessories sections`
- `test(verify): add headless check for alloy wheels route`
- `chore(deps): update eslint and next configs`

**Section sources**
- [package.json:5-10](file://frontend/package.json#L5-L10)

## Performance and Accessibility Checklist
### Performance
- Keep hero and above-the-fold sections lightweight.
- Avoid blocking JavaScript in static sections.
- Use Next.js image optimization correctly.
- Avoid unnecessary re-renders in client components.
- Respect `prefers-reduced-motion`.
- Keep service pages readable within the PRD’s performance goals.

### Accessibility
- Use semantic headings in logical order.
- Provide meaningful labels and alt text.
- Ensure keyboard navigation works for menus and interactive sections.
- Maintain sufficient color contrast.
- Announce state changes for dynamic UI.
- Test with screen readers where possible.

### Next.js Configuration Notes
The current configuration enables component caching and partial prefetching. Admin routes in the planned backend integration must be explicitly dynamic according to the PRD. For the current marketing site, do not disable caching without understanding the trade-off.

**Section sources**
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)
- [PRD.md:457-473](file://docs/PRD.md#L457-L473)
- [PRD.md:514-529](file://docs/PRD.md#L514-L529)

## Troubleshooting Guide
### Lint Fails After Adding a Component
- Run `npm run lint` and inspect the exact file and rule.
- Remove unused imports or variables.
- Avoid inline styles unless required for dynamic values.
- Keep components focused; split large files.

### Navbar Dropdown Does Not Show New Service
- Confirm the new route exists under `app/services`.
- Confirm the entry exists in `lib/services.ts`.
- Check that the navbar reads `serviceLinks`.
- Restart the development server after editing the registry.

### Service Page Looks Inconsistent
- Compare with an existing page such as the car accessories page.
- Ensure metadata, structured data, and enquiry form are present.
- Check that the page composes the expected sections.
- Verify Tailwind tokens and spacing match the shared design language.

### Verification Script Fails
- Confirm the development server is running.
- Confirm Chrome is installed at the path used by the script.
- Ensure the debug port is free.
- Check whether the selector targets a visible element; hidden copies of routes can confuse simple queries.
- Inspect the generated report for assertion details.

**Section sources**
- [eslint.config.mjs:1-19](file://frontend/eslint.config.mjs#L1-L19)
- [lib/services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [app/services/car-accessories/page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [verify-accessories.mjs:1-50](file://frontend/verify-accessories.mjs#L1-L50)

## Conclusion
Contributors should treat the service pages as a family of consistent, accessible, and verifiable pages. Follow the component patterns, register new services centrally, run ESLint, and extend the verification suite when UI behavior changes. When planning larger features, align with `docs/PRD.md` and open a well-scoped pull request with clear motivation, acceptance criteria, and testing steps.