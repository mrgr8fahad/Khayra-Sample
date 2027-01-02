import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import IndustryTool from "@/components/tools/IndustryTools";
import { EnquiryLink } from "@/components/tools/controls";
import { ArrowRight, IconBadge } from "@/components/ui";
import shared from "@/app/digital-marketing-services/page.module.css";
import page from "@/app/digital-marketing-services/ServicePage.module.css";
import { servicePageHref } from "@/data/content";
import { areaServed } from "@/data/digital-marketing-services";
import { getIndustry, industryHref, type IndustrySlug } from "@/data/industries";
import { toolIntros } from "@/data/industry-tools";
import { allPages, servicePagesUpdated } from "@/data/service-pages";
import { breadcrumbs, faqSchema, organization, siteUrl } from "@/lib/schema";
import styles from "./industries.module.css";

export function industryMetadata(slug: IndustrySlug): Metadata {
  const { metaTitle: title, metaDescription: description } = getIndustry(slug);
  const url = industryHref(slug);
  const images = ["/industries/opengraph-image.jpg"];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, type: "website", url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** Hero picture: the industry's icon, a typical search and what people look for. */
export function IndustryArt({ icon, search, chips }: { icon: string; search: string; chips: string[] }) {
  return (
    <div className={styles.art} aria-hidden="true">
      <div className={styles.artSearch}>
        <svg viewBox="0 0 24 24">
          <path d="M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500 20 20" fill="none" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" />
        </svg>
        {search}
      </div>
      <div className={styles.artIcon}>
        <Image src={icon} alt="" width={104} height={104} unoptimized />
      </div>
      <ul>
        {chips.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </div>
  );
}

export default function IndustryPage({ slug }: { slug: IndustrySlug }) {
  const s = getIndustry(slug);
  const tool = toolIntros[slug];
  const url = `${siteUrl}${industryHref(slug)}`;
  const interest = slug === "technology-saas" ? "Both" : "Marketing";

  return (
    <>
      <JsonLd
        graph={[
          organization,
          { "@type": "WebPage", "@id": url, url, name: s.metaTitle, description: s.metaDescription, inLanguage: "en-IN", dateModified: servicePagesUpdated.iso, mainEntity: { "@id": `${url}#service` } },
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name: `Digital marketing for ${s.name.toLowerCase()}`,
            serviceType: "Digital marketing",
            description: s.metaDescription,
            url,
            provider: { "@id": organization["@id"] },
            audience: { "@type": "BusinessAudience", audienceType: s.name },
            areaServed: { "@type": "City", name: areaServed.city, containedInPlace: { "@type": "State", name: areaServed.region } },
          },
          breadcrumbs([["Home", siteUrl], ["Industries", `${siteUrl}/industries`], [s.name, url]]),
          faqSchema(url, s.faqs),
        ]}
      />

      <section className={shared.hero}>
        <div className={`container ${shared.heroGrid}`}>
          <div>
            <nav aria-label="Breadcrumb" className={`${shared.crumbs} ${page.crumbs}`}>
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/industries">Industries</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{s.name}</span>
            </nav>
            <h1 className={shared.heroTitle}>{s.title}</h1>
            <p className={page.lead}>{s.lead}</p>
            <div className={shared.actions}>
              <EnquiryLink interest={interest} className="btn btn-primary">
                {s.cta.button} <ArrowRight />
              </EnquiryLink>
              <Link href="#try" className="btn btn-outline">
                {tool.link}
              </Link>
            </div>
          </div>
          <IndustryArt icon={s.icon} {...s.art} />
        </div>
      </section>

      <section className={shared.section}>
        <div className={`container ${page.answerGrid}`}>
          <div>
            <h2 className="section-title">{s.answer.question}</h2>
            <div className={page.answerText}>
              {s.answer.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <p className={page.updated}>
              Updated <time dateTime={servicePagesUpdated.iso}>{servicePagesUpdated.label}</time>
            </p>
          </div>
          <dl className={page.facts}>
            {s.answer.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="try" className={`${shared.section} ${page.tool}`}>
        <div className="container">
          <h2 className="section-title">{tool.title}</h2>
          <p className={page.toolIntro}>{tool.intro}</p>
          <IndustryTool slug={slug} />
        </div>
      </section>

      {s.rules && (
        <section id="rules" className={`${shared.section} ${shared.tinted}`}>
          <div className={`container ${styles.rules}`}>
            <div>
              <h2 className="section-title">{s.rules.title}</h2>
              <p>{s.rules.intro}</p>
              <p className={styles.fine}>{s.rules.note}</p>
              {s.rules.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener" className={styles.source}>
                  {l.label} <ArrowRight />
                </a>
              ))}
            </div>
            <ul>
              {s.rules.points.map((p) => (
                <li key={p}>
                  <span className={shared.check} aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className={`${shared.section} ${s.rules ? "" : shared.tinted}`}>
        <div className="container">
          <div className={shared.headRow}>
            <h2 className="section-title">{s.searches.title}</h2>
            <p className={shared.headIntro}>{s.searches.intro}</p>
          </div>
          <div className={shared.tableCard}>
            <table className={`${shared.table} ${page.table}`}>
              <caption className="visually-hidden">{s.searches.title}</caption>
              <thead>
                <tr>
                  <th scope="col">They search</th>
                  <th scope="col">What they want</th>
                  <th scope="col">What you need</th>
                </tr>
              </thead>
              <tbody>
                {s.searches.rows.map(([search, means, need]) => (
                  <tr key={search}>
                    <th scope="row">{search}</th>
                    <td data-label="What they want">{means}</td>
                    <td data-label="What you need">{need}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className={`${shared.section} ${s.rules ? shared.tinted : ""}`}>
        <div className="container">
          <h2 className="section-title">{s.help.title}</h2>
          <ul className={page.related}>
            {s.help.items.map((h) => (
              <li key={h.slug}>
                <Link href={servicePageHref(h.slug)} className={shared.serviceCard}>
                  <IconBadge src={allPages[h.slug].icon} size={46} />
                  <div>
                    <h3>{allPages[h.slug].name}</h3>
                    <p>{h.text}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${shared.section} ${s.rules ? "" : shared.tinted}`}>
        <div className="container">
          <h2 className="section-title">{s.local.title}</h2>
          <ul className={`${page.local} ${styles.local}`}>
            {s.local.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className={`${shared.section} ${s.rules ? shared.tinted : ""}`}>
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

      <section className={shared.ctaWrap}>
        <div className="container">
          <div className={shared.ctaBanner}>
            <div>
              <h2>{s.cta.title}</h2>
              <p>{s.cta.text}</p>
            </div>
            <div className={shared.ctaButtons}>
              <EnquiryLink interest={interest} className="btn btn-light">
                {s.cta.button} <ArrowRight />
              </EnquiryLink>
            </div>
          </div>
          <nav className={styles.others} aria-label="Related industries">
            <span>Related industries</span>
            {s.related.map((r) => (
              <Link key={r} href={industryHref(r)}>
                {getIndustry(r).name}
              </Link>
            ))}
            <Link href="/industries">All industries</Link>
          </nav>
        </div>
      </section>
    </>
  );
}
