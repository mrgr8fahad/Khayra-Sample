"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { servicePageHref } from "@/data/content";
import { industries, industryHref } from "@/data/industries";
import { allPages } from "@/data/service-pages";
import { ArrowRight } from "./ui";
import styles from "./Industries.module.css";

export default function Industries() {
  const [current, setCurrent] = useState(0);
  return (
    <section id="industries" className={styles.section}>
      <div className="container">
        <span className="eyebrow">Industries We Serve</span>
        <h2 className="section-title">Choose your industry</h2>

        <div className={styles.grid}>
          <ul className={styles.tiles}>
            {industries.map((ind, i) => (
              <li key={ind.slug}>
                <button type="button" className={styles.tile} aria-pressed={i === current} onClick={() => setCurrent(i)}>
                  <Image src={ind.icon} alt="" width={30} height={30} unoptimized />
                  <span>{ind.name}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className={styles.detail} aria-live="polite">
            {industries.map((ind, i) => (
              <div key={ind.slug} hidden={i !== current} className={styles.panel}>
                <h3>{ind.name}</h3>
                <p>{ind.short}</p>
                <h4>Good places to start</h4>
                <ul>
                  {ind.start.map((slug) => (
                    <li key={slug}>
                      <Link href={servicePageHref(slug)}>
                        {allPages[slug].name} <ArrowRight />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={industryHref(ind.slug)} className={styles.more}>
                  More on {ind.name} <ArrowRight />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
