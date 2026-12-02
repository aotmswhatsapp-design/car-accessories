import type { Metadata } from "next";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/SiteNavbar";
import WheelsBenefits from "@/components/wheels/WheelsBenefits";
import WheelsCare from "@/components/wheels/WheelsCare";
import WheelsCompare from "@/components/wheels/WheelsCompare";
import WheelsFaq from "@/components/wheels/WheelsFaq";
import WheelsFit from "@/components/wheels/WheelsFit";
import WheelsHero from "@/components/wheels/WheelsHero";
import WheelsIntro from "@/components/wheels/WheelsIntro";
import WheelsLocal from "@/components/wheels/WheelsLocal";
import WheelsProcess from "@/components/wheels/WheelsProcess";
import WheelsServices from "@/components/wheels/WheelsServices";
import WheelsStandards from "@/components/wheels/WheelsStandards";
import WheelsWhat from "@/components/wheels/WheelsWhat";

export const metadata: Metadata = {
  title: "Alloy Wheels & Tyres in Vijayawada | Hunterz Car Accessories",
  description:
    "Alloy wheels and tyres in Vijayawada with correct fitment, precision mounting, balancing and alignment. Wheel upgrades and tyre replacement for cars, SUVs and 4x4s at Hunterz Car Accessories.",
  keywords: [
    "alloy wheels in Vijayawada",
    "car tyres Vijayawada",
    "alloy wheel upgrade",
    "tyre replacement Vijayawada",
    "wheel alignment and balancing",
    "alloy wheels for SUV",
  ],
  openGraph: {
    title: "Alloy Wheels & Tyres in Vijayawada — Hunterz Car Accessories",
    description:
      "Sharper stance, confident grip and a balanced ride with alloy wheels and tyres fitted correctly in Vijayawada.",
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Alloy Wheels & Tyres",
  serviceType: "Alloy wheel upgrades, tyre replacement, balancing and alignment",
  description:
    "Alloy wheel and tyre fitment in Vijayawada, including fitment measurement, tyre selection, mounting, balancing and wheel alignment.",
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
 * Alloy wheels and tyres service page. Each block is a self-contained section
 * that carries the shared ink/flame shell, hairline grid and CSS motion language
 * of the home page; the enquiry form arrives with the service preselected.
 */
export default function AlloyWheelsTyresPage() {
  return (
    <>
      <SiteNavbar currentPath="/services/alloy-wheels-tyres" />

      <main className="flex-1">
        <WheelsHero />
        <WheelsIntro />
        <WheelsWhat />
        <WheelsBenefits />
        <WheelsServices />
        <WheelsStandards />
        <WheelsProcess />
        <WheelsCompare />
        <WheelsFit />
        <WheelsCare />
        <WheelsFaq />
        <WheelsLocal />
        <Enquiry defaultService="Alloy Wheels & Tyres" />
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </>
  );
}
