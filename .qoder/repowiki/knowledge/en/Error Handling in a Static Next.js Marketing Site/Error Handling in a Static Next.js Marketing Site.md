---
kind: error_handling
name: Error Handling in a Static Next.js Marketing Site
category: error_handling
scope:
    - '**'
source_files:
    - frontend/verify-nav.mjs
    - frontend/verify-accessories.mjs
    - frontend/verify-acc-plates.mjs
    - frontend/verify-sound.mjs
    - frontend/verify-thar.mjs
    - frontend/verify-whatsapp.mjs
    - frontend/lib/services.ts
    - frontend/next.config.ts
---

## Scope

This repository is a Next.js App Router marketing site (`frontend/`) with no server-side API routes, no database layer, and no runtime error-handling framework. The only code that performs asynchronous I/O or can throw is the set of Node.js verification scripts under `frontend/*.mjs`, which launch headless Chrome via the CDP protocol to screenshot and assert page behavior.

The React components are purely presentational — they render static content from props and do not perform network calls, so there is no application-level error handling in the UI layer.

## What system/approach is used

- **No centralized error types.** There is no `errors/` directory, no custom `Error` subclass, no sentinel values, and no error-code enumeration anywhere in the repo.
- **No middleware for errors.** `next.config.ts` contains only cache/prefetch/Turbopack settings; there is no `middleware.ts`, no `error.tsx` global error boundary, and no `unhandledrejection` handler.
- **Ad-hoc try/catch** in the verification scripts. Errors are handled inline where they occur:
  - `waitForDebugger()` retries `fetch('/json/version')` up to 80 times and then `throw new Error("debugger never came up")`.
  - `send(ws, method)` wraps each CDP call in a Promise with a 45-second timeout that rejects with `new Error(\`${method} timed out\`)`.
  - CDP message responses propagate errors by rejecting with `new Error(msg.error.message)`.
  - Cleanup blocks use bare `try { ... } catch {}` around `chrome.kill()`, `fs.rmSync(PROFILE)`, and WebSocket close to ensure teardown proceeds even if one step fails.
  - JSON-LD parsing inside an injected script uses `try { JSON.parse(...) } catch (e) { return "parse-error"; }` to turn parse failures into a sentinel string value rather than crashing the probe.
- **Console error collection.** Each verify script maintains a `consoleErrors: string[]` array and pushes messages from `Runtime.consoleAPICalled` (type `error`) and `Runtime.exceptionThrown` into it; the final report includes this list so test failures surface browser-side errors without aborting the whole run.

## Key files

- `frontend/verify-nav.mjs` — longest example of the pattern: CDP lifecycle, timeout/retry, console error capture, cleanup in `finally`, and a `report` object written to `nav-report.json`.
- `frontend/verify-accessories.mjs`, `frontend/verify-acc-plates.mjs`, `frontend/verify-sound.mjs`, `frontend/verify-thar.mjs`, `frontend/verify-whatsapp.mjs` — same structure reused across service pages.
- `frontend/lib/services.ts` — shared data model (`ServiceLink`); no error paths here.
- `frontend/next.config.ts` — no error-related configuration.

## Architecture and conventions

1. **Verification scripts own their own error surface.** Each `verify-*.mjs` file is self-contained: it spawns Chrome, connects via CDP, runs assertions, writes a JSON report, and tears down resources. Failures bubble as thrown `Error`s to the Node process.
2. **Timeouts are explicit per-call.** Every `send()` invocation gets its own 45-second deadline via `setTimeout`; there is no global timeout policy.
3. **Browser-side exceptions are observed, not rethrown.** The scripts collect `Runtime.exceptionThrown` and `console.error` output into `consoleErrors` and attach them to the report instead of failing the script immediately — this lets a single run surface multiple issues.
4. **Cleanup is best-effort.** All teardown operations live in `finally` blocks with empty `catch` clauses so that a failure in one cleanup step does not prevent subsequent steps (e.g., killing Chrome before deleting the profile).
5. **No user-facing error UI exists.** Since the site renders static pages, there is no need for error boundaries, fallback UI, or error-toasts in the React tree.

## Conventions and constraints

- Observed convention: Node-side failures in verification scripts are represented as plain `Error` instances constructed with a descriptive message string (e.g. `"debugger never came up"`, `"${method} timed out"`).
- Observed convention: Browser-side parse/validation failures are converted to sentinel strings (e.g. `"parse-error"`) rather than propagating exceptions through the evaluated expression.
- Observed convention: Resource cleanup uses `try { ... } catch {}` to make teardown resilient to partial failures.
- No rule is enforced by linting or CI beyond what ESLint's default rules provide; there is no custom rule forbidding bare `catch {}` blocks (and several exist in the verify scripts).
- There is no documented error-handling policy in `docs/PRD.md` or any other source file.