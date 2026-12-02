import type { Metadata } from "next";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/SiteNavbar";
import OffroadBenefits from "@/components/offroad/OffroadBenefits";
import OffroadCare from "@/components/offroad/OffroadCare";
import OffroadCompare from "@/components/offroad/OffroadCompare";
import OffroadFaq from "@/components/offroad/OffroadFaq";
import OffroadFit from "@/components/offroad/OffroadFit";
import OffroadHero from "@/components/offroad/OffroadHero";
import OffroadIntro from "@/components/offroad/OffroadIntro";
import OffroadLocal from "@/components/offroad/OffroadLocal";
import OffroadProcess from "@/components/offroad/OffroadProcess";
import OffroadServices from "@/components/offroad/OffroadServices";
import OffroadStandards from "@/components/offroad/OffroadStandards";
import OffroadWhat from "@/components/offroad/OffroadWhat";

export const metadata: Metadata = {
  title: "4x4 Modification in Vijayawada | Hunterz Car Accessories",
  description:
    "4x4 modification in Vijayawada with suspension and lift kits, wheels and tyres, underbody protection, recovery gear and lighting. Off-road builds planned and fitted in-house at Hunterz Car Accessories.",
  keywords: [
    "4x4 modification in Vijayawada",
    "off road modification Vijayawada",
    "4x4 lift kit",
    "Thar modification Vijayawada",
    "SUV off road build",
    "4x4 accessories Vijayawada",
  ],
  openGraph: {
    title: "4x4 Modification in Vijayawada — Hunterz Car Accessories",
    description:
      "Clearance, traction, protection and recovery — a 4x4 build planned around the terrain you actually drive.",
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "4x4 Modification",
  serviceType:
    "4x4 and off-road modification — suspension, wheels and tyres, protection, recovery equipment and lighting",
  description:
    "4x4 modification in Vijayawada, including suspension and lift set-up, wheels and tyres, underbody protection, recovery equipment, lighting and off-road accessories.",
  areaServed: { "@type": "City", name: "Vijayawada" },
  provider: {
    "@type": "AutoRepair",
    name: "Hunterz Car Accessories",
    telephone: "+91-99598-95500",
    email: "hunterzvijaywada@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Siddhartha Nagar",
      addressLocality: "Vijayawada",
      addressRegion: "Andhra Pradesh",
      postalCode: "520010",
      addressCountry: "IN",
    },
  },
};

/**
 * 4x4 modification service page. Each block is a self-contained section that
 * carries the shared ink/flame shell, hairline grid and CSS motion language of
 * the home page; the enquiry form arrives with the service preselected.
 */
export default function FourByFourModificationPage() {
  return (
    <>
      <SiteNavbar currentPath="/services/4x4-modification" />
      <main className="flex-1">
        <OffroadHero />
        <OffroadIntro />
        <OffroadWhat />
        <OffroadBenefits />
        <OffroadServices />
        <OffroadStandards />
        <OffroadProcess />
        <OffroadCompare />
        <OffroadFit />
        <OffroadCare />
        <OffroadFaq />
        <OffroadLocal />
        <Enquiry defaultService="4x4 Modification" />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </>
  );
}
