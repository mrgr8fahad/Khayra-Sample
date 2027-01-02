// Structured data shared by several pages.
import { areaServed } from "@/data/digital-marketing-services";
import { siteUrl } from "./site-url";

export { siteUrl };

export const organization = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "Khayra Technologies",
  alternateName: ["Khayra", "Khayra Tech"],
  url: siteUrl,
  logo: `${siteUrl}/logo/khayra-technologies-logo.png`,
  description: "Digital marketing company and SaaS channel partner based in Coimbatore, Tamil Nadu, India.",
  address: {
    "@type": "PostalAddress",
    addressLocality: areaServed.city,
    addressRegion: areaServed.region,
    addressCountry: areaServed.country,
  },
  knowsAbout: ["Search engine optimization", "Google Ads", "Social media marketing", "Performance marketing", "Website development", "Branding", "SaaS sales", "B2B lead generation", "Channel partner programs", "Customer onboarding"],
};

export const faqSchema = (url: string, faqs: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  "@id": `${url}#faq`,
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbs = (items: [name: string, url: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
});
