import type { Metadata } from "next";
import CeramicAreas from "@/components/ceramic/CeramicAreas";
import CeramicBenefits from "@/components/ceramic/CeramicBenefits";
import CeramicCare from "@/components/ceramic/CeramicCare";
import CeramicCompare from "@/components/ceramic/CeramicCompare";
import CeramicFaq from "@/components/ceramic/CeramicFaq";
import CeramicFit from "@/components/ceramic/CeramicFit";
import CeramicHero from "@/components/ceramic/CeramicHero";
import CeramicIntro from "@/components/ceramic/CeramicIntro";
import CeramicLocal from "@/components/ceramic/CeramicLocal";
import CeramicPrep from "@/components/ceramic/CeramicPrep";
import CeramicProcess from "@/components/ceramic/CeramicProcess";
import CeramicWhat from "@/components/ceramic/CeramicWhat";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/SiteNavbar";

export const metadata: Metadata = {
  title: "Ceramic Coating in Vijayawada | Hunterz Car Accessories",
  description:
    "Professional ceramic coating in Vijayawada for enhanced gloss, hydrophobic protection and easier maintenance. Surface preparation, paint correction where required and precise application at Hunterz Car Accessories.",
  keywords: [
    "ceramic coating in Vijayawada",
    "ceramic coating for cars",
    "car ceramic coating Vijayawada",
    "hydrophobic coating",
    "gloss enhancement",
    "ceramic coating vs PPF",
  ],
  openGraph: {
    title: "Ceramic Coating in Vijayawada — Hunterz Car Accessories",
    description:
      "Deep gloss, hydrophobic protection and easier maintenance with professionally applied ceramic coating in Vijayawada.",
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Ceramic Coating",
  serviceType: "Automotive ceramic coating application",
  description:
    "Professional ceramic coating for cars in Vijayawada, including surface preparation, paint correction where required and precise coating application.",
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
 * Ceramic coating service page. Each block is a self-contained section that
 * carries the shared ink/flame shell, hairline grid and CSS motion language of
 * the home page; the enquiry form arrives with the service preselected.
 */
export default function CeramicCoatingPage() {
  return (
    <>
      <SiteNavbar currentPath="/services/ceramic-coating" />

      <main className="flex-1">
        <CeramicHero />
        <CeramicIntro />
        <CeramicWhat />
        <CeramicBenefits />
        <CeramicAreas />
        <CeramicPrep />
        <CeramicProcess />
        <CeramicCompare />
        <CeramicFit />
        <CeramicCare />
        <CeramicFaq />
        <CeramicLocal />
        <Enquiry defaultService="Ceramic Coating" />
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </>
  );
}
