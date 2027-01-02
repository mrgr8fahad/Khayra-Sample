import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Paths from "@/components/Paths";
import ServiceFinder from "@/components/tools/ServiceFinder";
import Services from "@/components/Services";
import SaasPartner from "@/components/SaasPartner";
import WhyUs from "@/components/WhyUs";
import About from "@/components/About";
import Industries from "@/components/Industries";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import { homeFaqs } from "@/data/content";
import { faqSchema, organization, siteUrl } from "@/lib/schema";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd
        graph={[
          organization,
          { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "Khayra Technologies", url: siteUrl, inLanguage: "en-IN", publisher: { "@id": organization["@id"] } },
          faqSchema(siteUrl, homeFaqs),
        ]}
      />
      <Hero />
      <Paths />
      <ServiceFinder />
      <Services />
      <SaasPartner />
      <WhyUs />
      <About />
      <Industries />
      <Faq />
      <Contact />
    </>
  );
}
