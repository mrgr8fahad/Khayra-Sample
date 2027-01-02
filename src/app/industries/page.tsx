import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import IndustryExplorer from "@/components/tools/IndustryExplorer";
import { EnquiryLink } from "@/components/tools/controls";
import { ArrowRight } from "@/components/ui";
import shared from "@/app/digital-marketing-services/page.module.css";
import page from "@/app/digital-marketing-services/ServicePage.module.css";
import { industries, industriesHub as hub, industryHref } from "@/data/industries";
import { servicePagesUpdated } from "@/data/service-pages";
import { breadcrumbs, faqSchema, organization, siteUrl } from "@/lib/schema";
import { IndustryArt } from "./IndustryPage";

const url = `${siteUrl}/industries`;
const images = ["/industries/opengraph-image.jpg"];

export const metadata: Metadata = {
  title: hub.metaTitle,
  description: hub.metaDescription,
  alternates: { canonical: "/industries" },
  openGraph: { title: hub.metaTitle, description: hub.metaDescription, type: "website", url: "/industries", images },
  twitter: { card: "summary_large_image", title: hub.metaTitle, description: hub.metaDescription, images },
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        graph={[
          organization,
          {
            "@type": "CollectionPage",
            "@id": url,
            url,
            name: hub.metaTitle,
            description: hub.metaDescription,
            inLanguage: "en-IN",
            dateModified: servicePagesUpdated.iso,
            mainEntity: {
              "@type": "ItemList",
              itemListElement: industries.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name, url: `${siteUrl}${industryHref(i.slug)}` })),
            },
          },
          breadcrumbs([["Home", siteUrl], ["Industries", url]]),
          faqSchema(url, hub.faqs),
        ]}
      />

      <section className={shared.hero}>
        <div className={`container ${shared.heroGrid}`}>
          <div>
            <nav aria-label="Breadcrumb" className={shared.crumbs}>
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Industries</span>
            </nav>
            <h1 className={shared.heroTitle}>{hub.title}</h1>
            <p className={page.lead}>{hub.lead}</p>
            <div className={shared.actions}>
              <Link href="#all" className="btn btn-primary">
                Find Your Industry <ArrowRight />
              </Link>
              <EnquiryLink interest="Marketing" className="btn btn-outline">
                {hub.cta.button}
              </EnquiryLink>
            </div>
          </div>
          <IndustryArt icon="/icons/dm/process/strategize.svg" search="who sells this near me" chips={["Clinics", "Factories", "Shops"]} />
        </div>
      </section>

      <section id="all" className={`${shared.section} ${shared.tinted}`}>
        <div className="container">
          <h2 className="section-title">Who are your customers?</h2>
          <IndustryExplorer />
        </div>
      </section>

      <section className={shared.section}>
        <div className="container">
          <h2 className="section-title">{hub.answer.question}</h2>
          <div className={page.answerText}>
            {hub.answer.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className={`${shared.section} ${shared.tinted}`}>
        <div className="container">
          <h2 className="section-title">{hub.differences.title}</h2>
          <ul className={`${page.local} ${page.beliefs}`}>
            {hub.differences.items.map((d) => (
              <li key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className={shared.section}>
        <div className={`container ${shared.faqGrid}`}>
          <h2 className="section-title">Common questions</h2>
          <div className={shared.faqList}>
            {hub.faqs.map((f, i) => (
              <details key={f.q} className={shared.faq} open={i === 0}>
                <summary>
                  <h3>{f.q}</h3>
                  <span className={shared.faqIcon} aria-hidden="true" />
                </summary>
                <div className={shared.faqBody}>
                  <p>{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={shared.ctaWrap}>
        <div className="container">
          <div className={shared.ctaBanner}>
            <div>
              <h2>{hub.cta.title}</h2>
              <p>{hub.cta.text}</p>
            </div>
            <div className={shared.ctaButtons}>
              <EnquiryLink interest="Marketing" className="btn btn-light">
                {hub.cta.button} <ArrowRight />
              </EnquiryLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
