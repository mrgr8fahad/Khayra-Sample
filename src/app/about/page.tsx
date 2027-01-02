import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ServiceArt from "@/app/digital-marketing-services/ServiceArt";
import shared from "@/app/digital-marketing-services/page.module.css";
import styles from "@/app/digital-marketing-services/ServicePage.module.css";
import { FitCheck, HardQuestions } from "@/components/tools/AboutTools";
import { EnquiryLink } from "@/components/tools/controls";
import { ArrowRight, IconBadge } from "@/components/ui";
import { about } from "@/data/about";
import { saasServices, servicePageHref, services } from "@/data/content";
import { servicePagesUpdated } from "@/data/service-pages";
import { breadcrumbs, faqSchema, organization, siteUrl } from "@/lib/schema";

const url = `${siteUrl}/about`;

export const metadata: Metadata = {
  title: about.metaTitle,
  description: about.metaDescription,
  alternates: { canonical: "/about" },
  openGraph: { title: about.metaTitle, description: about.metaDescription, type: "website", url: "/about", images: ["/about/opengraph-image.jpg"] },
};

const lines = [
  { title: "Digital marketing", href: "/digital-marketing-services", items: services },
  { title: "SaaS partner services", href: "/saas-partner-services", items: saasServices },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        graph={[
          organization,
          { "@type": "AboutPage", "@id": url, url, name: about.metaTitle, description: about.metaDescription, inLanguage: "en-IN", dateModified: servicePagesUpdated.iso, mainEntity: { "@id": organization["@id"] } },
          breadcrumbs([["Home", siteUrl], ["About Us", url]]),
          faqSchema(url, about.answers.items),
        ]}
      />

      <section className={shared.hero}>
        <div className={`container ${shared.heroGrid}`}>
          <div>
            <nav aria-label="Breadcrumb" className={shared.crumbs}>
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">About Us</span>
            </nav>
            <h1 className={shared.heroTitle}>{about.title}</h1>
            <p className={styles.lead}>{about.lead}</p>
            <div className={shared.actions}>
              <EnquiryLink interest="Both" className="btn btn-primary">
                {about.cta.button} <ArrowRight />
              </EnquiryLink>
              <Link href="#ask" className="btn btn-outline">
                Ask Us Something Hard
              </Link>
            </div>
          </div>
          <ServiceArt slug="about" label="Illustration of businesses and SaaS companies connected through Khayra" />
        </div>
      </section>

      <section className={shared.section}>
        <div className={`container ${styles.answerGrid}`}>
          <div>
            <h2 className="section-title">{about.answer.question}</h2>
            <div className={styles.answerText}>
              {about.answer.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <dl className={styles.facts}>
            {about.answer.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="ask" className={`${shared.section} ${shared.tinted}`}>
        <div className="container">
          <h2 className="section-title">{about.answers.title}</h2>
          <p className={styles.toolIntro}>{about.answers.intro}</p>
          <HardQuestions />
        </div>
      </section>

      <section className={shared.section}>
        <div className="container">
          <h2 className="section-title">{about.beliefs.title}</h2>
          <ul className={`${styles.local} ${styles.beliefs}`}>
            {about.beliefs.items.map((b) => (
              <li key={b.title}>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${shared.section} ${shared.tinted}`}>
        <div className="container">
          <h2 className="section-title">What does Khayra do?</h2>
          <div className={styles.lines}>
            {lines.map((l) => (
              <div key={l.href} className={styles.group}>
                <h3>
                  <Link href={l.href}>{l.title}</Link>
                </h3>
                <ul>
                  {l.items.map((s) => (
                    <li key={s.slug}>
                      <Link href={servicePageHref(s.slug)}>
                        <IconBadge src={s.icon} size={38} /> {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="match" className={shared.section}>
        <div className="container">
          <h2 className="section-title">{about.fit.title}</h2>
          <p className={styles.toolIntro}>{about.fit.intro}</p>
          <FitCheck />
        </div>
      </section>

      <section className={shared.ctaWrap}>
        <div className="container">
          <div className={shared.ctaBanner}>
            <div>
              <h2>{about.cta.title}</h2>
              <p>{about.cta.text}</p>
            </div>
            <div className={shared.ctaButtons}>
              <EnquiryLink interest="Both" className="btn btn-light">
                {about.cta.button} <ArrowRight />
              </EnquiryLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
