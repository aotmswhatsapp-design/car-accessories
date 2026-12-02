import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata: Metadata = {
  title: "Create an account | Hunterz Car Accessories",
  description: "Create a Hunterz account for faster checkout, fitting records and order history.",
};

export default function SignupPage() {
  return (
    <AuthShell
      eyebrow="Join Hunterz"
      title={
        <>
          One account.
          <br />
          Every upgrade.
        </>
      }
      description="Save your vehicle, keep your fitting history in one place and check out in a couple of taps next time."
    >
      <AuthForm mode="signup" next="/" />
    </AuthShell>
  );
}
