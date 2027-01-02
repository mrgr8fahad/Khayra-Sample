"use client";

import { useState } from "react";
import { NoteLink } from "./controls";
import styles from "./tools.module.css";

const jobs = [
  { job: "Find the buyer", need: "A rule for who gets credit for each lead" },
  { job: "Run the demo", need: "A demo account, a script and product training" },
  { job: "Sign the contract", need: "A price list, a margin and contract terms" },
  { job: "Set up the software", need: "A setup guide and a technical contact" },
  { job: "Give first support", need: "A help guide and a way to pass on hard questions" },
];

function model([find, demo, sign, setup, support]: boolean[]) {
  if (sign && (setup || support)) return ["Full-service reseller", "The partner sells and looks after the customer. Expect to give the highest margin, and to train them well."];
  if (sign) return ["Reseller", "The partner sells to its own customer, and you deliver the product and support."];
  if (demo) return ["Sales agent", "The partner does the selling, and the customer signs with you."];
  if (setup || support) return [find ? "Referral and implementation partner" : "Implementation partner", "You close the sale, and the partner helps the customer start and stay."];
  if (find) return ["Referral partner", "The partner makes the introduction and your team does the rest. This is the simplest model to start with."];
  return ["Direct sales", "You do everything yourself. Hand over at least one job to make it a partnership."];
}

export default function PartnerDesigner() {
  const [partner, setPartner] = useState([true, true, false, false, false]);
  const [name, text] = model(partner);
  const needs = jobs.filter((_, i) => partner[i]);

  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <p className={styles.stageLabel}>Tap a job to hand it over or take it back</p>
        <ul className={styles.jobs}>
          {jobs.map((j, i) => (
            <li key={j.job}>
              <button type="button" role="switch" aria-checked={partner[i]} aria-label={`${j.job}: done by ${partner[i] ? "the partner" : "you"}`} onClick={() => setPartner(partner.map((p, k) => (k === i ? !p : p)))}>
                <span>{j.job}</span>
                <span className={styles.toggle}>
                  <b>You</b>
                  <b>Partner</b>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.stage} aria-live="polite">
        <p className={styles.headline}>{name}</p>
        <p>{text}</p>
        {needs.length > 0 && (
          <div className={styles.sheet}>
            <strong>What you need to prepare</strong>
            <ul>
              {needs.map((n) => (
                <li key={n.job}>{n.need}</li>
              ))}
            </ul>
          </div>
        )}
        <NoteLink interest="SaaS Partner Services" note={`I'd like help building a SaaS partner program.\nModel: ${name}\nThe partner would: ${needs.map((n) => n.job.toLowerCase()).join(", ") || "to be decided"}`}>
          Build This Program
        </NoteLink>
      </div>
    </div>
  );
}
