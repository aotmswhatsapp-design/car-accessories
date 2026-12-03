---
kind: logging_system
name: Backend Logging System — Minimal JSON Logger with Request Correlation
category: logging_system
scope:
    - '**'
source_files:
    - backend/src/lib/logger.ts
    - backend/src/middleware/requestLogger.ts
    - backend/src/middleware/errorHandler.ts
    - backend/src/server.ts
---

## Overview

The backend uses a **custom, deliberately minimal logger** (`backend/src/lib/logger.ts`) that writes one JSON line per event to `stdout` or `stderr`. No third-party logging library is installed (none appears in `package.json`); the comment in `logger.ts` explicitly states it was designed for Render/Railway/Fly log collectors and can be swapped for pino when real log querying is needed. The frontend (Next.js) has no equivalent logging system.

## Core Components

- **`backend/src/lib/logger.ts`** — singleton `logger` object exposing `debug`, `info`, `warn`, `error`. Each call serializes `{ level, time, message, ...context }` as a single JSON line.
- **`backend/src/middleware/requestLogger.ts`** — Express middleware that attaches a `requestId` (from `x-request-id` header or generated via `crypto.randomUUID()`) to every request, echoes it back as `res.setHeader("x-request-id", requestId)`, and logs method/path/status/duration on `res.on("finish")`.
- **`backend/src/middleware/errorHandler.ts`** — terminal error handler that logs server-side errors (including stack traces) before returning a uniform `{ error: { code, message, details? } }` payload to clients.
- **`backend/src/server.ts`** — registers process-level handlers for `SIGINT`/`SIGTERM` (graceful shutdown), `unhandledRejection`, and `uncaughtException`, all routed through `logger.error`.

## Level Strategy

```ts
type Level = "debug" | "info" | "warn" | "error";
const LEVEL_ORDER: Record<Level, number> = { debug: 10, info: 20, warn: 30, error: 40 };
const MIN_LEVEL: Level = process.env.NODE_ENV === "production" ? "info" : "debug";
```

- In development (`NODE_ENV !== "production"`): `debug` and above are emitted.
- In production (`NODE_ENV === "production"`): only `info`, `warn`, `error` are emitted; `debug` calls are silently dropped by the `LEVEL_ORDER` check.
- `error` and `warn` lines go to `process.stderr`; everything else goes to `process.stdout`.

## Structured Fields

Every log line carries at least:
- `level` — one of `debug|info|warn|error`
- `time` — ISO-8601 timestamp (`new Date().toISOString()`)
- `message` — human-readable string
- `...context` — caller-supplied key/value pairs spread into the record

Common contextual fields observed across the codebase:
- `requestId` — propagated from the request-scoped UUID (used in `errorHandler`, `auth.routes`, `server.ts`).
- `path`, `method` — HTTP route metadata.
- `status` — response status code (in `requestLogger`).
- `durationMs` — request duration rounded to 0.1 ms precision.
- `code` — application error code (e.g. `INVALID_JSON`, `DUPLICATE`, `INTERNAL_ERROR`).
- `stack` / `message` — attached for unhandled exceptions.

## Usage Pattern

Call sites throughout the backend import the shared `logger` and pass a short string message plus an optional context object:

```ts
logger.info("hunterz api listening", { port, env, corsOrigins, health });
logger.warn("supabase storage delete failed", { objectKey, error: error.message });
logger.error("google oauth failed", { ... });
```

The `prisma/seed.ts` file still uses bare `console.log` for seed output (not routed through `logger`), but all runtime API code uses the structured logger.

## Error Propagation & Client Contract

The `errorHandler` centralizes error shaping. All client-facing errors conform to:
```json
{ "error": { "code": "...", "message": "...", "details?": [...] } }
```
Server-side error details (stack traces, full messages) are logged via `logger.error` but never sent to clients in production (the message is replaced with a generic text when `isProd` is true).

## Process Lifecycle Logging

`server.ts` wires up:
- Startup: `logger.info("hunterz api listening", { port, env, corsOrigins, health })`
- Graceful shutdown: `logger.info("shutting down", { signal })` followed by `prisma.$disconnect()`
- `unhandledRejection`: `logger.error("unhandled promise rejection", { reason, stack })`
- `uncaughtException`: `logger.error("uncaught exception — exiting", { message, stack })` then `process.exit(1)`

## Conventions Observed

- All runtime logging goes through the shared `logger` singleton — no direct `console.log` in business logic.
- Log messages are short strings; extra data is passed as a second `Record<string, unknown>` context argument rather than interpolated into the message.
- Every request is traceable via the `x-request-id` header, which is both set on the response and included in subsequent log lines.
- Production suppresses `debug`-level output automatically via `MIN_LEVEL`.
- Errors and warnings are written to `stderr`; informational/debug lines go to `stdout`, matching container platform conventions.
- The logger is intentionally small and JSON-line-oriented so cloud log collectors can parse it without a parser dependency.