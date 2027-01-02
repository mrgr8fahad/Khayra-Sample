"use client";

import { useState } from "react";
import { NoteLink, TextField } from "./controls";
import styles from "./tools.module.css";

const cap = (s: string) => s.replace(/(^|\s)\S/g, (c) => c.toUpperCase());

export default function SearchPreview() {
  const [name, setName] = useState("Sunrise Dental");
  const [service, setService] = useState("dental clinic");
  const [area, setArea] = useState("RS Puram");
  const [picked, setPicked] = useState(0);

  const n = name.trim() || "Your Business";
  const s = service.trim().toLowerCase() || "your service";
  const a = area.trim() || "your area";
  const options = [
    { search: `${s} in ${a}`, title: `${cap(s)} in ${a} | ${n}`, text: `${n} is a ${s} in ${a}. See services, timings and directions, or call to book.` },
    { search: `${s} near me`, title: `${cap(s)} Near You in ${a} | ${n}`, text: `Looking for a ${s} nearby? Find ${n} in ${a}, with a map, parking details and opening hours.` },
    { search: `${s} price`, title: `${cap(s)} Prices in ${a} | ${n}`, text: `What you can expect to pay, what is included and how to get an exact quote from ${n}.` },
    { search: `best ${s} in ${a}`, title: `How to Choose a ${cap(s)} in ${a} | ${n}`, text: `Questions to ask, what to check in reviews, and how ${n} works with first-time customers.` },
  ];
  const now = options[picked];
  const long = now.title.length > 60;

  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <TextField label="Business name" value={name} onChange={setName} />
        <TextField label="What you offer" value={service} onChange={setService} />
        <TextField label="Area" value={area} onChange={setArea} />
      </div>
      <div className={styles.stage}>
        <p className={styles.stageLabel}>Pick a search to see the page it needs</p>
        <div className={styles.searches}>
          {options.map((o, i) => (
            <button key={i} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500 20 20" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" />
              </svg>
              {o.search}
            </button>
          ))}
        </div>
        <div className={styles.result} key={picked} aria-live="polite">
          <span>{n}</span>
          <strong>{now.title}</strong>
          <p>{now.text}</p>
        </div>
        <div className={styles.meter} data-long={long}>
          <span style={{ width: `${Math.min(100, (now.title.length / 75) * 100)}%` }} />
        </div>
        <p className={styles.small}>
          Title: {now.title.length} characters. {long ? "Long titles are often cut short in results, so this one needs trimming." : "Short enough to show in full in most results."}
        </p>
        <NoteLink note={`I'd like help with SEO.\nBusiness: ${n}\nWhat we offer: ${s}\nArea: ${a}\nSearch I want to appear for: ${now.search}`}>
          Ask About This Search
        </NoteLink>
      </div>
    </div>
  );
}
