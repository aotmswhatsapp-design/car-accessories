import Commitment from "@/components/Commitment";
import Enquiry from "@/components/Enquiry";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Reach from "@/components/Reach";
import Services from "@/components/Services";
import Statement from "@/components/Statement";
import TrustedBrands from "@/components/TrustedBrands";
import WhyHunterz from "@/components/WhyHunterz";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustedBrands />
        <Experience />
        <Services />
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
