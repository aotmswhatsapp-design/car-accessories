import type { Metadata } from "next";
import AccessoriesBenefits from "@/components/accessories/AccessoriesBenefits";
import AccessoriesCare from "@/components/accessories/AccessoriesCare";
import AccessoriesCompare from "@/components/accessories/AccessoriesCompare";
import AccessoriesFaq from "@/components/accessories/AccessoriesFaq";
import AccessoriesFit from "@/components/accessories/AccessoriesFit";
import AccessoriesHero from "@/components/accessories/AccessoriesHero";
import AccessoriesIntro from "@/components/accessories/AccessoriesIntro";
import AccessoriesLocal from "@/components/accessories/AccessoriesLocal";
import AccessoriesProcess from "@/components/accessories/AccessoriesProcess";
import AccessoriesServices from "@/components/accessories/AccessoriesServices";
import AccessoriesStandards from "@/components/accessories/AccessoriesStandards";
import AccessoriesWhat from "@/components/accessories/AccessoriesWhat";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/SiteNavbar";

export const metadata: Metadata = {
  title: "Car Accessories in Vijayawada | Hunterz Car Accessories",
  description:
    "Car accessories in Vijayawada — floor mats, seat covers, cameras and parking sensors, chargers, roof carriers and organisers. Supplied, fitted and tested in-house at Hunterz Car Accessories.",
  keywords: [
    "car accessories in Vijayawada",
    "car accessories shop Vijayawada",
    "seat covers Vijayawada",
    "reverse camera installation Vijayawada",
    "car roof carrier Vijayawada",
    "car accessories fitting",
  ],
  openGraph: {
    title: "Car Accessories in Vijayawada — Hunterz Car Accessories",
    description:
      "Mats, covers, cameras, chargers and carriers chosen for your car — fitted, fused and tested before handover.",
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Car Accessories",
  serviceType:
    "Car accessories supply and fitment — floor mats, seat covers, cameras, parking sensors, chargers, roof carriers and organisers",
  description:
    "Car accessories in Vijayawada, including floor mats and boot liners, seat covers, reverse cameras and parking sensors, chargers and inverters, roof carriers and racks, organisers, shades and mirrors.",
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
 * Car accessories service page. Each block is a self-contained section that
 * carries the shared ink/flame shell, hairline grid and CSS motion language of
 * the home page; the enquiry form arrives with the service preselected.
 */
export default function CarAccessoriesPage() {
  return (
    <>
      <SiteNavbar currentPath="/services/car-accessories" />
      <main className="flex-1">
        <AccessoriesHero />
        <AccessoriesIntro />
        <AccessoriesWhat />
        <AccessoriesBenefits />
        <AccessoriesServices />
        <AccessoriesStandards />
        <AccessoriesProcess />
        <AccessoriesCompare />
        <AccessoriesFit />
        <AccessoriesCare />
        <AccessoriesFaq />
        <AccessoriesLocal />
        <Enquiry defaultService="Car Accessories" />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </>
  );
}
