import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata: Metadata = {
  title: "Staff sign in | Hunterz Admin",
  description: "Hunterz Car Accessories staff control panel.",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <AuthShell
      eyebrow="Admin console"
      title={
        <>
          Run the shop
          <br />
          from one place.
        </>
      }
      description="Upload products, set the price and fitting charge, and manage every order as it comes in."
      points={[
        "Add a product with photos, price and fitting charge",
        "Publish or keep items as drafts until photos are ready",
        "See every paid order and move it through fitting",
      ]}
      footnote={
        <p className="max-w-sm text-[13px] leading-relaxed text-white/60">
          Staff accounts are created by the store owner. If you need access, contact the shop on{" "}
          <a
            href="tel:+919959895500"
            className="font-semibold text-flame-300 underline decoration-flame-400/70 underline-offset-4 hover:text-flame-200"
          >
            +91 99598 95500
          </a>
          .
        </p>
      }
    >
      <AuthForm
        mode="login"
        next="/admin"
        allowedRoles={["ADMIN", "STAFF"]}
        showSignupLink={false}
      />
    </AuthShell>
  );
}
