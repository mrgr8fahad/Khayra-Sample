"use client";

import Link from "next/link";
import { useState } from "react";
import { servicePageHref } from "@/data/content";
import { allPages, type SaasSlug } from "@/data/service-pages";
import { ArrowRight, IconBadge } from "../ui";
import { NoteLink } from "./controls";
import styles from "./tools.module.css";

const stages: { stage: string; problem: string; slug: SaasSlug; first: string }[] = [
  { stage: "Get known", problem: "Too few people know we exist", slug: "saas-digital-marketing", first: "Whether your homepage says what the product fixes, and what buyers search for instead." },
  { stage: "Get meetings", problem: "We can't reach decision-makers", slug: "b2b-lead-generation", first: "Your best current customers, and what they have in common." },
  { stage: "Win deals", problem: "Demos don't turn into sales", slug: "saas-sales-reselling", first: "A recent demo and the follow-up after it. The gap is often between the two." },
  { stage: "Expand", problem: "We have no one in new markets", slug: "channel-partner-development", first: "Who already sells to your customers there, and what would make it worth their time." },
  { stage: "Keep customers", problem: "New customers don't get going", slug: "implementation-onboarding", first: "The days between payment and the first useful result." },
];

export default function GrowthFinder() {
  const [current, setCurrent] = useState(0);
  const s = stages[current];
  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <ol className={styles.journey}>
          {stages.map((x, i) => (
            <li key={x.stage}>
              <button type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>
                <strong>{x.stage}</strong>
                <span>{x.problem}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className={styles.stage} aria-live="polite">
        <Link href={servicePageHref(s.slug)} className={styles.pick} key={s.slug}>
          <IconBadge src={allPages[s.slug].icon} size={52} />
          <span>
            <small>The service for this</small>
            <strong>{allPages[s.slug].name}</strong>
            <span>
              Read more <ArrowRight className={styles.inlineArrow} />
            </span>
          </span>
        </Link>
        <p className={styles.headline}>What we would look at first</p>
        <p>{s.first}</p>
        <NoteLink interest="SaaS Partner Services" note={`I run a SaaS company.\nWhere growth is stuck: ${s.problem}\nService: ${allPages[s.slug].name}`}>
          Talk About This
        </NoteLink>
      </div>
    </div>
  );
}
