import type { Metadata } from "next";
import Link from "next/link";
import { servicePageHref } from "@/data/content";
import { areaServed, pageMeta } from "@/data/digital-marketing-services";
import { servicePages, servicePagesUpdated, type ServiceSlug } from "@/data/service-pages";
import { siteUrl } from "@/lib/site-url";
import { serviceTools } from "@/components/tools";
import { ArrowRight, IconBadge } from "@/components/ui";
import ServiceArt from "./ServiceArt";
import shared from "./page.module.css";
import styles from "./ServicePage.module.css";

export function serviceMetadata(slug: ServiceSlug): Metadata {
  const { metaTitle: title, metaDescription: description } = servicePages[slug];
  const url = servicePageHref(slug);
  const images = [`${pageMeta.path}/opengraph-image.jpg`];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, type: "website", url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

function structuredData(slug: ServiceSlug) {
  const s = servicePages[slug];
  const url = `${siteUrl}${servicePageHref(slug)}`;
  const crumb = (position: number, name: string, item: string) => ({ "@type": "ListItem", position, name, item });
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: s.metaTitle,
        description: s.metaDescription,
        inLanguage: "en-IN",
        dateModified: servicePagesUpdated.iso,
        mainEntity: { "@id": `${url}#service` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `${s.name} in ${areaServed.city}`,
        serviceType: s.name,
        description: s.metaDescription,
        url,
        provider: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "Khayra Technologies", alternateName: "Khayra", url: siteUrl },
        areaServed: {
          "@type": "City",
          name: areaServed.city,
          containedInPlace: { "@type": "State", name: areaServed.region },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          crumb(1, "Home", siteUrl),
          crumb(2, "Digital Marketing Services", `${siteUrl}${pageMeta.path}`),
          crumb(3, s.name, url),
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: s.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export default function ServicePage({ slug }: { slug: ServiceSlug }) {
  const s = servicePages[slug];
  const { Tool, ...tool } = serviceTools[slug];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(slug)).replace(/</g, "\\u003c") }}
      />

      <section className={shared.hero}>
        <div className={`container ${shared.heroGrid}`}>
          <div>
            <nav aria-label="Breadcrumb" className={`${shared.crumbs} ${styles.crumbs}`}>
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href={pageMeta.path}>Digital Marketing Services</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{s.name}</span>
            </nav>
            <h1 className={shared.heroTitle}>{s.title}</h1>
            <p className={styles.lead}>{s.lead}</p>
            <div className={shared.actions}>
              <Link href="/#contact" data-interest="Marketing" className="btn btn-primary">
                {s.cta.button} <ArrowRight />
              </Link>
              <Link href="#try" className="btn btn-outline">
                {tool.link}
              </Link>
            </div>
          </div>
          <ServiceArt slug={slug} label={s.artLabel} />
        </div>
      </section>

      <section className={shared.section} aria-labelledby="answer">
        <div className={`container ${styles.answerGrid}`}>
          <div>
            <h2 id="answer" className="section-title">{s.answer.question}</h2>
            <div className={styles.answerText}>
              {s.answer.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <p className={styles.updated}>
              Updated <time dateTime={servicePagesUpdated.iso}>{servicePagesUpdated.label}</time>
            </p>
          </div>
          <dl className={styles.facts}>
            {s.answer.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="try" className={`${shared.section} ${styles.tool}`}>
        <div className="container">
          <h2 className="section-title">{tool.title}</h2>
          <p className={styles.toolIntro}>{tool.intro}</p>
          <Tool />
        </div>
      </section>

      <section className={`${shared.section} ${shared.tinted}`}>
        <div className={`container ${styles.fitGrid}`}>
          <div>
            <h2 className="section-title">{s.fit.title}</h2>
            <ul className={styles.signs}>
              {s.fit.signs.map((t) => (
                <li key={t}>
                  <span className={shared.check} aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <aside className={styles.notYet}>
            <h3>{s.fit.notYetTitle}</h3>
            <p>{s.fit.notYet}</p>
          </aside>
        </div>
      </section>

      <section id="included" className={shared.section}>
        <div className="container">
          <div className={shared.headRow}>
            <h2 className="section-title">{s.includes.title}</h2>
            <p className={shared.headIntro}>{s.includes.intro}</p>
          </div>
          <div className={styles.groups}>
            {s.includes.groups.map((g) => (
              <div key={g.title} className={styles.group}>
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((item) => (
                    <li key={item}>
                      <span className={shared.check} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${shared.section} ${shared.tinted}`}>
        <div className="container">
          <h2 className="section-title">{s.steps.title}</h2>
          <ol className={styles.steps}>
            {s.steps.items.map((step, i) => (
              <li key={step.title}>
                <span className={styles.stepNum} aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={shared.section}>
        <div className="container">
          <div className={shared.headRow}>
            <h2 className="section-title">{s.compare.title}</h2>
            <p className={shared.headIntro}>{s.compare.intro}</p>
          </div>
          <div className={shared.tableCard}>
            <table className={`${shared.table} ${styles.table}`}>
              <caption className="visually-hidden">{s.compare.title}</caption>
              <thead>
                <tr>
                  {s.compare.head.map((h, i) =>
                    h ? (
                      <th key={h} scope="col">
                        {h}
                      </th>
                    ) : (
                      <td key={i} />
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {s.compare.rows.map(([first, ...rest]) => (
                  <tr key={first}>
                    <th scope="row">{first}</th>
                    {rest.map((cell, i) => (
                      <td key={cell} data-label={s.compare.head[i + 1]}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className={`${shared.section} ${shared.tinted}`}>
        <div className="container">
          <div className={shared.headRow}>
            <h2 className="section-title">{s.local.title}</h2>
            <p className={shared.headIntro}>{s.local.intro}</p>
          </div>
          <ul className={styles.local}>
            {s.local.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className={shared.section}>
        <div className={`container ${shared.faqGrid}`}>
          <div>
            <h2 className="section-title">Common questions</h2>
            <p className={shared.faqAside}>
              Can&rsquo;t find your answer?{" "}
              <Link href="/#contact" data-interest="Marketing" className={shared.inlineLink}>
                Talk to our team
              </Link>
              .
            </p>
          </div>
          <div className={shared.faqList}>
            {s.faqs.map((f, i) => (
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

      <section className={`${shared.section} ${shared.tinted}`}>
        <div className="container">
          <h2 className="section-title">Works well with</h2>
          <ul className={styles.related}>
            {s.related.map((r) => (
              <li key={r.slug}>
                <Link href={servicePageHref(r.slug)} className={shared.serviceCard}>
                  <IconBadge src={servicePages[r.slug].icon} size={46} />
                  <div>
                    <h3>{servicePages[r.slug].name}</h3>
                    <p>{r.why}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={shared.ctaWrap} aria-labelledby="final-cta">
        <div className="container">
          <div className={shared.ctaBanner}>
            <div>
              <h2 id="final-cta">{s.cta.title}</h2>
              <p>{s.cta.text}</p>
            </div>
            <div className={shared.ctaButtons}>
              <Link href="/#contact" data-interest="Marketing" className="btn btn-light">
                {s.cta.button} <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
