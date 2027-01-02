"use client";

import { useState } from "react";
import { processSteps } from "@/data/content";
import { IconBadge } from "./ui";
import styles from "./Process.module.css";

export default function Process() {
  const [current, setCurrent] = useState(0);
  return (
    <section id="process" className={styles.section}>
      <div className="container">
        <span className="eyebrow">How We Work</span>
        <h2 className="section-title">Four steps to digital growth</h2>

        <ol className={styles.steps} style={{ "--done": `${(current / (processSteps.length - 1)) * 75}%` } as React.CSSProperties}>
          {processSteps.map((step, i) => (
            <li key={step.title}>
              <button type="button" className={styles.step} aria-expanded={i === current} aria-controls="process-detail" data-past={i <= current} onClick={() => setCurrent(i)}>
                <IconBadge src={step.icon} size={52} className={styles.badge} />
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </button>
            </li>
          ))}
        </ol>

        <div id="process-detail" className={styles.detail} aria-live="polite">
          {processSteps.map((step, i) => (
            <div key={step.title} hidden={i !== current} className={styles.panel}>
              <div>
                <h3>What we do</h3>
                <p>{step.we}</p>
              </div>
              <div>
                <h3>What we need from you</h3>
                <p>{step.you}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
