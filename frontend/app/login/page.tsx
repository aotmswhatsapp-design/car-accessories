import type { Metadata } from "next";
import { AuthPanel } from "@/components/auth/auth-panel";

export const metadata: Metadata = {
  title: "Sign in | Hunterz Car Accessories",
  description: "Sign in to your Hunterz account to track orders and fitting appointments.",
};

export default function LoginPage() {
  return <AuthPanel mode="login" />;
}
