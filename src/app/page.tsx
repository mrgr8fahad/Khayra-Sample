import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Paths from "@/components/Paths";
import ServiceFinder from "@/components/tools/ServiceFinder";
import Services from "@/components/Services";
import SaasPartner from "@/components/SaasPartner";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import Industries from "@/components/Industries";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Paths />
      <ServiceFinder />
      <Services />
      <SaasPartner />
      <WhyUs />
      <Process />
      <Industries />
      <Faq />
      <Contact />
    </>
  );
}
