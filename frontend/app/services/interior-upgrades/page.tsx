import type { Metadata } from "next";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/SiteNavbar";
import InteriorBenefits from "@/components/interior/InteriorBenefits";
import InteriorCare from "@/components/interior/InteriorCare";
import InteriorCompare from "@/components/interior/InteriorCompare";
import InteriorFaq from "@/components/interior/InteriorFaq";
import InteriorFit from "@/components/interior/InteriorFit";
import InteriorHero from "@/components/interior/InteriorHero";
import InteriorIntro from "@/components/interior/InteriorIntro";
import InteriorLocal from "@/components/interior/InteriorLocal";
import InteriorProcess from "@/components/interior/InteriorProcess";
import InteriorServices from "@/components/interior/InteriorServices";
import InteriorStandards from "@/components/interior/InteriorStandards";
import InteriorWhat from "@/components/interior/InteriorWhat";

export const metadata: Metadata = {
  title: "Comfort Interior Upgrades in Vijayawada | Hunterz Car Accessories",
  description:
    "Comfort interior upgrades in Vijayawada — seat covers, re-upholstery, roof lining, floor mats, ambient lighting and trim repair. Measured, cut and fitted in-house at Hunterz Car Accessories.",
  keywords: [
    "interior upgrades in Vijayawada",
    "car interior customization Vijayawada",
    "seat covers Vijayawada",
    "car re-upholstery Vijayawada",
    "ambient lighting for cars",
    "car interior accessories Vijayawada",
  ],
  openGraph: {
    title: "Comfort Interior Upgrades in Vijayawada — Hunterz Car Accessories",
    description:
      "Seats, surfaces and ambient light — an interior upgraded around comfort, with materials and patterns chosen with you.",
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Comfort Interior Upgrades",
  serviceType:
    "Car interior upgrades — seat covers, re-upholstery, roof lining, floor mats, ambient lighting and trim repair",
  description:
    "Comfort interior upgrades in Vijayawada, including tailored seat covers, re-upholstery and foam reshaping, roof lining replacement, floor mats, ambient lighting, trim repair and interior detailing.",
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
 * Comfort interior upgrades service page. Each block is a self-contained
 * section that carries the shared ink/flame shell, hairline grid and CSS motion
 * language of the home page; the enquiry form arrives with the service
 * preselected.
 */
export default function InteriorUpgradesPage() {
  return (
    <>
      <SiteNavbar currentPath="/services/interior-upgrades" />
      <main className="flex-1">
        <InteriorHero />
        <InteriorIntro />
        <InteriorWhat />
        <InteriorBenefits />
        <InteriorServices />
        <InteriorStandards />
        <InteriorProcess />
        <InteriorCompare />
        <InteriorFit />
        <InteriorCare />
        <InteriorFaq />
        <InteriorLocal />
        <Enquiry defaultService="Interior Upgrades" />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </>
  );
}
