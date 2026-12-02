import type { Metadata } from "next";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/SiteNavbar";
import SoundBenefits from "@/components/sound/SoundBenefits";
import SoundCare from "@/components/sound/SoundCare";
import SoundCompare from "@/components/sound/SoundCompare";
import SoundFaq from "@/components/sound/SoundFaq";
import SoundFit from "@/components/sound/SoundFit";
import SoundHero from "@/components/sound/SoundHero";
import SoundIntro from "@/components/sound/SoundIntro";
import SoundLocal from "@/components/sound/SoundLocal";
import SoundProcess from "@/components/sound/SoundProcess";
import SoundStandards from "@/components/sound/SoundStandards";
import SoundWhat from "@/components/sound/SoundWhat";
import SoundZones from "@/components/sound/SoundZones";

export const metadata: Metadata = {
  title: "Sound Proofing in Vijayawada | Car Sound Deadening | Hunterz Car Accessories",
  description:
    "Sound proofing and sound deadening in Vijayawada — door, floor, wheel arch, roof and boot treatment with damping, absorption and sealing. Planned per panel and road tested at Hunterz Car Accessories.",
  keywords: [
    "sound proofing in Vijayawada",
    "car sound proofing Vijayawada",
    "sound deadening Vijayawada",
    "car noise reduction Vijayawada",
    "door damping car Vijayawada",
    "floor sound proofing car",
    "cabin noise reduction",
    "sound proofing near me Vijayawada",
  ],
  openGraph: {
    title: "Sound Proofing in Vijayawada — Car Sound Deadening at Hunterz Car Accessories",
    description:
      "Road roar, tyre hum and panel drumming treated in layers — damping, absorption and sealing, planned per panel in Vijayawada.",
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Sound Proofing & Sound Deadening",
  serviceType:
    "Car sound proofing — door and floor damping, wheel arch and boot treatment, roof and firewall insulation, sealing and road testing",
  description:
    "Sound proofing and sound deadening work in Vijayawada, including panel damping, acoustic absorption, decoupling and sealing across doors, floor pans, wheel arches, roof, boot and firewall, with trim refitted and the car road tested.",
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
 * Sound proofing service page. Each block is a self-contained section that
 * carries the shared ink/flame shell, hairline grid and CSS motion language of
 * the home page; the enquiry form arrives with the service preselected.
 */
export default function SoundProofingPage() {
  return (
    <>
      <SiteNavbar currentPath="/services/sound-proofing" />

      <main className="flex-1">
        <SoundHero />
        <SoundIntro />
        <SoundWhat />
        <SoundBenefits />
        <SoundZones />
        <SoundStandards />
        <SoundProcess />
        <SoundCompare />
        <SoundFit />
        <SoundCare />
        <SoundFaq />
        <SoundLocal />
        <Enquiry defaultService="Sound Proofing" />
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </>
  );
}
