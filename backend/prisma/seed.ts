import { Prisma } from "@prisma/client";
import { env } from "../src/config/env";
import { prisma } from "../src/lib/prisma";
import { hashPassword } from "../src/lib/password";

/**
 * Idempotent: safe to run repeatedly. It ensures the operator can always get
 * into the admin panel, and it resets nothing else — running it twice must not
 * rewrite real data beyond the seed admin's password.
 */
const DEFAULT_SETTINGS: Record<string, Prisma.InputJsonValue> = {
  "store.name": "Hunterz Car Accessories",
  "store.phone": "+91 99598 95500",
  "store.email": "hunterzvijaywada@gmail.com",
  "store.address": "Siddhartha Nagar, Vijayawada, Andhra Pradesh 520010",
  "store.gstin": "",
  "tax.ratePercent": 18,
  "tax.split": "intra",
  "order.invoicePrefix": "HZ",
  "order.fittingNote":
    "Bring your vehicle to the store for fitting. Our team will confirm your slot on the number you provided.",
};

async function main(): Promise<void> {
  const email = env.SEED_ADMIN_EMAIL.toLowerCase();
  const passwordHash = await hashPassword(env.SEED_ADMIN_PASSWORD);

  const existing = await prisma.user.findUnique({ where: { email } });

  const admin = existing
    ? await prisma.user.update({
        where: { id: existing.id },
        data: { passwordHash, role: "ADMIN", isActive: true },
      })
    : await prisma.user.create({
        data: {
          email,
          name: "Hunterz Admin",
          passwordHash,
          role: "ADMIN",
          emailVerifiedAt: new Date(),
        },
      });

  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    await prisma.setting.upsert({
      where: { key },
      // `update: {}` on purpose — existing values are configuration, not seed data.
      update: {},
      create: { key, value },
    });
  }

  console.log(
    [
      "",
      "Seed complete.",
      `  admin:    ${admin.email} (${existing ? "password reset" : "created"})`,
      `  settings: ${Object.keys(DEFAULT_SETTINGS).length} keys ensured`,
      "",
    ].join("\n"),
  );
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
