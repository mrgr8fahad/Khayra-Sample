"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { industries, servicePageHref } from "@/data/content";
import { servicePages } from "@/data/service-pages";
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
              <li key={ind.label}>
                <button type="button" className={styles.tile} aria-pressed={i === current} onClick={() => setCurrent(i)}>
                  <Image src={ind.icon} alt="" width={30} height={30} unoptimized />
                  <span>{ind.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className={styles.detail} aria-live="polite">
            {industries.map((ind, i) => (
              <div key={ind.label} hidden={i !== current} className={styles.panel}>
                <h3>{ind.label}</h3>
                <p>{ind.text}</p>
                <h4>Good places to start</h4>
                <ul>
                  {ind.start.map((slug) => (
                    <li key={slug}>
                      <Link href={servicePageHref(slug)}>
                        {servicePages[slug].name} <ArrowRight />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
