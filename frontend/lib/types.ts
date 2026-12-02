/** Mirrors the `Role` enum in backend/prisma/schema.prisma. */
export type Role = "ADMIN" | "STAFF" | "CUSTOMER";

export type PublicUser = {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  phone: string | null;
  role: Role;
  createdAt: string;
  lastLoginAt: string | null;
};

export const STAFF_ROLES: Role[] = ["ADMIN", "STAFF"];

export function isStaff(user: PublicUser | null | undefined): boolean {
  return Boolean(user && STAFF_ROLES.includes(user.role));
}
