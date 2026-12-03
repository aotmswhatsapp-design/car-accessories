import type { Metadata } from "next";
import { AuthPanel } from "@/components/auth/auth-panel";

export const metadata: Metadata = {
  title: "Create an account | Hunterz Car Accessories",
  description: "Create a Hunterz account for faster checkout, fitting records and order history.",
};

export default function SignupPage() {
  return <AuthPanel mode="signup" />;
}
