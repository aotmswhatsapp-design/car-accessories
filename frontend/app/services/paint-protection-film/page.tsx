import type { Metadata } from "next";

import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/SiteNavbar";
import PpfCompare from "@/components/ppf/PpfCompare";
import PpfCoverage from "@/components/ppf/PpfCoverage";
import PpfFaq from "@/components/ppf/PpfFaq";
import PpfFilms from "@/components/ppf/PpfFilms";
import PpfHero from "@/components/ppf/PpfHero";
import PpfPrecision from "@/components/ppf/PpfPrecision";
import PpfProcess from "@/components/ppf/PpfProcess";
import PpfWhy from "@/components/ppf/PpfWhy";

export const metadata: Metadata = {
  title: "PPF in Vijayawada | Paint Protection Film — Hunterz Car Accessories",
  description:
    "Protect your car's original finish from stone chips, road debris, scratches and everyday environmental exposure with professionally installed Paint Protection Film at Hunterz, Vijayawada.",
  keywords: [
    "PPF in Vijayawada",
    "paint protection film Vijayawada",
    "PPF installation",
    "self-healing PPF",
    "front-end PPF",
    "full car PPF",
  ],
  openGraph: {
    title: "Paint Protection Film in Vijayawada — Hunterz Car Accessories",
    description:
      "Premium PPF options, precision installation and complete protection for your car's original finish in Vijayawada.",
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Paint Protection Film (PPF)",
  serviceType: "Paint Protection Film installation",
  description:
    "Professionally installed Paint Protection Film protecting a vehicle's original finish from stone chips, road debris, scratches and environmental exposure.",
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

export default function PaintProtectionFilmPage() {
  return (
    <>
      <SiteNavbar currentPath="/services/paint-protection-film" />
      <main className="flex-1">
        <PpfHero />
        <PpfWhy />
        <PpfCoverage />
        <PpfFilms />
        <PpfPrecision />
        <PpfProcess />
        <PpfCompare />
        <PpfFaq />
        <Enquiry defaultService="Paint Protection Film (PPF)" />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </>
  );
}
