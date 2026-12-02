import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata: Metadata = {
  title: "Sign in | Hunterz Car Accessories",
  description: "Sign in to your Hunterz account to track orders and fitting appointments.",
};

export default function LoginPage() {
  return (
    <AuthShell
      eyebrow="Your account"
      title={
        <>
          Welcome
          <br />
          back.
        </>
      }
      description="Sign in to see your orders, keep your vehicle details on file and reorder faster."
    >
      <AuthForm mode="login" next="/" showSignupLink />
    </AuthShell>
  );
}
