import Commitment from "@/components/Commitment";
import Enquiry from "@/components/Enquiry";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Herosection from "@/components/Herosection";
import Products from "@/components/Products";
import Reach from "@/components/Reach";
import TrustedBrands from "@/components/TrustedBrands";
import WhyHunterz from "@/components/WhyHunterz";

export default function Home() {
  return (
    <>
      <main className="flex-1">
        <Herosection />
        <Products />
        <TrustedBrands />
        <Experience />
        <WhyHunterz />
        <Commitment />
        <Reach />
        <Enquiry />
      </main>
      <Footer />
    </>
  );
}
