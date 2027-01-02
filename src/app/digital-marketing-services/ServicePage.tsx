import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { servicePageHref, type Interest } from "@/data/content";
import { areaServed, pageMeta } from "@/data/digital-marketing-services";
import { saasPages } from "@/data/saas-pages";
import { allPages, servicePagesUpdated, type AnySlug } from "@/data/service-pages";
import { breadcrumbs, faqSchema, organization, siteUrl } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { serviceTools } from "@/components/tools";
import { EnquiryLink } from "@/components/tools/controls";
import { ArrowRight, IconBadge } from "@/components/ui";
import ServiceArt from "./ServiceArt";
import shared from "./page.module.css";
import styles from "./ServicePage.module.css";

const SAAS_HUB = "saas-partner-services";

/** Breadcrumb trail above a page: Home, then the section it belongs to. */
function parents(slug: AnySlug): [name: string, href: string][] {
  if (slug === SAAS_HUB) return [["Home", "/"]];
  return slug in saasPages
    ? [["Home", "/"], [saasPages[SAAS_HUB].name, servicePageHref(SAAS_HUB)]]
    : [["Home", "/"], ["Digital Marketing Services", pageMeta.path]];
}

export function serviceMetadata(slug: AnySlug): Metadata {
  const { metaTitle: title, metaDescription: description } = allPages[slug];
  const url = servicePageHref(slug);
  const images = [`${slug in saasPages ? servicePageHref(SAAS_HUB) : pageMeta.path}/opengraph-image.jpg`];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, type: "website", url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

function graph(slug: AnySlug) {
  const s = allPages[slug];
  const url = `${siteUrl}${servicePageHref(slug)}`;
  const saas = slug in saasPages;
  return [
    organization,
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
      name: saas ? s.name : `${s.name} in ${areaServed.city}`,
      serviceType: s.name,
      description: s.metaDescription,
      url,
      provider: { "@id": organization["@id"] },
      areaServed: saas
        ? { "@type": "Country", name: "India" }
        : { "@type": "City", name: areaServed.city, containedInPlace: { "@type": "State", name: areaServed.region } },
      ...(slug === SAAS_HUB && {
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: s.name,
          itemListElement: s.related.map((r) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: allPages[r.slug].name, description: r.why, url: `${siteUrl}${servicePageHref(r.slug)}` },
          })),
        },
      }),
    },
    breadcrumbs([...parents(slug).map(([n, h]): [string, string] => [n, `${siteUrl}${h === "/" ? "" : h}`]), [s.name, url]]),
    faqSchema(url, s.faqs),
  ];
}

export default function ServicePage({ slug }: { slug: AnySlug }) {
  const s = allPages[slug];
  const isHub = slug === SAAS_HUB;
  const interest: Interest = slug in saasPages ? "SaaS Partner Services" : "Marketing";
  const { Tool, ...tool } = serviceTools[slug];
  const related = (
    <section className={`${shared.section} ${shared.tinted}`}>
      <div className="container">
        <h2 className="section-title">{isHub ? "Our SaaS partner services" : "Works well with"}</h2>
        <ul className={styles.related}>
          {s.related.map((r) => (
            <li key={r.slug}>
              <Link href={servicePageHref(r.slug)} className={shared.serviceCard}>
                <IconBadge src={allPages[r.slug].icon} size={46} />
                <div>
                  <h3>{allPages[r.slug].name}</h3>
                  <p>{r.why}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

  return (
    <>
      <JsonLd graph={graph(slug)} />

      <section className={shared.hero}>
        <div className={`container ${shared.heroGrid}`}>
          <div>
            <nav aria-label="Breadcrumb" className={`${shared.crumbs} ${styles.crumbs}`}>
              {parents(slug).map(([name, href]) => (
                <Fragment key={href}>
                  <Link href={href}>{name}</Link>
                  <span aria-hidden="true">/</span>
                </Fragment>
              ))}
              <span aria-current="page">{s.name}</span>
            </nav>
            <h1 className={shared.heroTitle}>{s.title}</h1>
            <p className={styles.lead}>{s.lead}</p>
            <div className={shared.actions}>
              <EnquiryLink interest={interest} className="btn btn-primary">
                {s.cta.button} <ArrowRight />
              </EnquiryLink>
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

      {isHub && related}

      <section id="try" className={`${shared.section} ${isHub ? "" : styles.tool}`}>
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
              <EnquiryLink interest={interest} className={shared.inlineLink}>
                Talk to our team
              </EnquiryLink>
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

      {!isHub && related}

      <section className={shared.ctaWrap} aria-labelledby="final-cta">
        <div className="container">
          <div className={shared.ctaBanner}>
            <div>
              <h2 id="final-cta">{s.cta.title}</h2>
              <p>{s.cta.text}</p>
            </div>
            <div className={shared.ctaButtons}>
              <EnquiryLink interest={interest} className="btn btn-light">
                {s.cta.button} <ArrowRight />
              </EnquiryLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
