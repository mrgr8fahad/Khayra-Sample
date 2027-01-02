"use client";

import Link from "next/link";
import { useState } from "react";
import { about } from "@/data/about";
import { ArrowRight } from "../ui";
import { NoteLink } from "./controls";
import styles from "./tools.module.css";

/** Questions on one side, the chosen answer on the other. Every answer is in the HTML. */
export function HardQuestions() {
  const [current, setCurrent] = useState(0);
  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <div className={styles.journey}>
          {about.answers.items.map((x, i) => (
            <button key={x.q} type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>
              <strong>{x.q}</strong>
            </button>
          ))}
        </div>
      </div>
      <div className={`${styles.stage} ${styles.center}`} aria-live="polite">
        {about.answers.items.map((x, i) => (
          <div key={x.q} hidden={i !== current} className={styles.answer}>
            <h3>{x.q}</h3>
            <p>{x.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FitCheck() {
  const { good, bad } = about.fit;
  const [ticked, setTicked] = useState<string[]>([]);
  const yes = good.filter((g) => ticked.includes(g)).length;
  const no = bad.filter((g) => ticked.includes(g));
  const [title, text] = no.includes(bad[0])
    ? ["Probably not", "We don't guarantee numbers or rankings. If that is a must, we would disappoint you, and we'd rather say so now."]
    : no.length
      ? ["Nearly. Fix one thing first", "Enquiries lose value when nobody replies. Decide who will answer them, then marketing is worth paying for."]
      : yes >= 3
        ? ["We'd get on well", "That is how we like to work. Tell us what you want to grow."]
        : yes > 0
          ? ["A good start", "Tick anything else that fits, or book a call and we'll work it out together."]
          : ["Your result appears here", "There are no wrong answers."];
  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <ul className={styles.tasks}>
          {[good[0], good[1], bad[0], good[2], bad[1], good[3]].map((t) => (
            <li key={t}>
              <label>
                <input type="checkbox" checked={ticked.includes(t)} onChange={() => setTicked(ticked.includes(t) ? ticked.filter((x) => x !== t) : [...ticked, t])} />
                <span>{t}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>
      <div className={`${styles.stage} ${styles.center}`} aria-live="polite">
        <p className={styles.headline}>{title}</p>
        <p>{text}</p>
        {yes > 0 && !no.length && <NoteLink note={`What matters to me:\n${ticked.map((t) => `- ${t}`).join("\n")}`}>Book a Free Call</NoteLink>}
      </div>
    </div>
  );
}

const sides = [
  { tab: "I run a business", title: "More of the right customers", text: "We help people find you, trust you and get in touch, through search, ads, social media, websites and branding.", href: "/digital-marketing-services", link: "See Marketing Services" },
  { tab: "I run a SaaS company", title: "A partner to sell and support your software", text: "We help you find buyers, run demos, build a partner network and get new customers using the product.", href: "/saas-partner-services", link: "See SaaS Partner Services" },
];

/** Homepage About section: the visitor picks a side. */
export function TwoSides() {
  const [side, setSide] = useState(0);
  return (
    <div>
      <div className={styles.searches} role="group" aria-label="Which describes you?">
        {sides.map((s, i) => (
          <button key={s.tab} type="button" aria-pressed={i === side} onClick={() => setSide(i)}>
            {s.tab}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {sides.map((s, i) => (
          <div key={s.tab} hidden={i !== side} className={`${styles.answer} ${styles.sidePanel}`}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <Link href={s.href} className="btn btn-primary">
              {s.link} <ArrowRight />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
