---
kind: external_dependency
name: PostgreSQL 16 database
slug: postgresql-16
category: external_dependency
category_hints:
    - vendor_identity
    - client_constraint
scope:
    - '**'
source_files:
    - docs/PRD.md
---

### Identity and role
PostgreSQL 16 is the persistent store for the backend, accessed through Prisma ORM. All monetary columns are `Int` holding paise (₹1 = 100 paise); no floats anywhere.

### Integration points
- Schema lives in `backend/prisma/schema.prisma` with migrations managed by Prisma.
- A disposable Postgres instance is used for integration tests (Vitest + Supertest).

### Stable usage model
- No local Postgres on the machine is assumed; Docker Compose is the intended path.
- Production must mount a volume or use a managed service so images stored under `uploads/YYYY/MM/` survive redeploy (the StorageAdapter interface exists for swapping to S3 later).