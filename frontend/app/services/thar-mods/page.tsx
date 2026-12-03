import type { Metadata } from "next";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/SiteNavbar";
import TharBenefits from "@/components/thar/TharBenefits";
import TharCare from "@/components/thar/TharCare";
import TharCompare from "@/components/thar/TharCompare";
import TharFaq from "@/components/thar/TharFaq";
import TharFit from "@/components/thar/TharFit";
import TharHero from "@/components/thar/TharHero";
import TharIntro from "@/components/thar/TharIntro";
import TharLocal from "@/components/thar/TharLocal";
import TharProcess from "@/components/thar/TharProcess";
import TharStages from "@/components/thar/TharStages";
import TharStandards from "@/components/thar/TharStandards";
import TharWhat from "@/components/thar/TharWhat";

export const metadata: Metadata = {
  title: "Thar Mods in Vijayawada | Custom Thar Builds | Hunterz Car Accessories",
  description:
    "Thar mods and custom builds in Vijayawada — bumpers and armour, suspension and lift, wheels and tyres, snorkels, auxiliary lighting and storage. Planned, fitted and road tested at Hunterz Car Accessories.",
  keywords: [
    "Thar mods in Vijayawada",
    "Thar modification Vijayawada",
    "custom Thar build",
    "Thar accessories Vijayawada",
    "Thar lift kit",
    "Thar bumper and rock sliders",
    "Thar snorkel fitting",
    "4x4 custom builds Vijayawada",
  ],
  openGraph: {
    title: "Thar Mods in Vijayawada — Custom Builds at Hunterz Car Accessories",
    description:
      "A Thar built around how you use it: measured, staged, fitted and road tested in Vijayawada.",
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Thar Mods & Custom Builds",
  serviceType:
    "Custom Thar builds — bumpers and armour, suspension and lift, wheels and tyres, snorkels, auxiliary lighting, roof racks and storage",
  description:
    "Thar modification and custom build work in Vijayawada, including suspension and lift setup, bumpers, rock sliders and underbody protection, wheel and tyre upgrades, snorkels, auxiliary lighting and load-rated storage.",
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
 * Thar mods / custom builds service page. Each block is a self-contained section
 * that carries the shared ink/flame shell, hairline grid and CSS motion language
 * of the home page; the enquiry form arrives with the service preselected.
 */
export default function TharModsPage() {
  return (
    <>
      <SiteNavbar currentPath="/services/thar-mods" />

      <main className="flex-1">
        <TharHero />
        <TharIntro />
        <TharWhat />
        <TharBenefits />
        <TharStages />
        <TharStandards />
        <TharProcess />
        <TharCompare />
        <TharFit />
        <TharCare />
        <TharFaq />
        <TharLocal />
        <Enquiry defaultService="Thar Mods" />
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </>
  );
}
