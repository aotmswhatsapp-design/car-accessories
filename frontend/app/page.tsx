import { Suspense } from "react";
import Commitment from "@/components/Commitment";
import Enquiry from "@/components/Enquiry";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import SiteNavbar from "@/components/SiteNavbar";
import Reach from "@/components/Reach";
import Services from "@/components/Services";
import { ShopSection, ShopSectionSkeleton } from "@/components/shop/shop-section";
import Statement from "@/components/Statement";
import TrustedBrands from "@/components/TrustedBrands";
import WhyHunterz from "@/components/WhyHunterz";

export default function Home() {
  return (
    <>
      <SiteNavbar currentPath="/" />
      <main className="flex-1">
        <Hero />
        <TrustedBrands />
        <Experience />
        <Services />
        <Suspense fallback={<ShopSectionSkeleton />}>
          <ShopSection />
        </Suspense>
        <WhyHunterz />
        <Commitment />
        <Reach />
        <Statement />
        <Enquiry />
      </main>
      <Footer />
    </>
  );
}
