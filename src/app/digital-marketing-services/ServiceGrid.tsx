"use client";

import { useState } from "react";
import { services } from "@/data/digital-marketing-services";
import { ArrowRight, IconBadge } from "@/components/ui";
import styles from "./page.module.css";

const goals: { label: string; ids: string[] | null }[] = [
  { label: "All services", ids: null },
  { label: "Get found", ids: ["seo", "sem", "content-marketing"] },
  { label: "Get more enquiries", ids: ["sem", "performance-marketing", "website-development"] },
  { label: "Build trust", ids: ["branding", "social-media-marketing", "content-marketing"] },
  { label: "Keep customers", ids: ["email-whatsapp-marketing", "social-media-marketing"] },
];

export default function ServiceGrid() {
  const [goal, setGoal] = useState(0);
  const ids = goals[goal].ids;
  const shown = services.filter((s) => !ids || ids.includes(s.id));
  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filter services by goal">
        {goals.map((g, i) => (
          <button key={g.label} type="button" aria-pressed={i === goal} onClick={() => setGoal(i)}>
            {g.label}
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">
        {shown.length} services shown
      </p>
      <ul className={styles.serviceGrid}>
        {shown.map((s) => (
          <li key={s.id} className={styles.serviceItem}>
            <a href={`#${s.id}`} className={styles.serviceCard}>
              <IconBadge src={s.icon} size={46} />
              <div>
                <h3>{s.name}</h3>
                <p>{s.summary}</p>
                <span className={styles.more}>
                  Learn more <ArrowRight />
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
