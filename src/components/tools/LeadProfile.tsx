"use client";

import { useState } from "react";
import { Choices, NoteLink } from "./controls";
import styles from "./tools.module.css";

const industries = [["manufacturing", "Manufacturing"], ["healthcare", "Healthcare"], ["education", "Education"], ["retail", "Retail"]] as const;
const roles = [["owner", "Owner"], ["operations", "Operations head"], ["finance", "Finance head"], ["it", "IT head"]] as const;
const signs = [["hiring", "Hiring quickly"], ["branch", "Opening a new location"], ["sheets", "Running on spreadsheets"]] as const;
type Role = (typeof roles)[number][0];
type Sign = (typeof signs)[number][0];

const cares: Record<Role, { pain: string; ask: string }> = {
  owner: { pain: "it gets harder to see what is going on without calling three people", ask: "Which number do you wish you could see every morning?" },
  operations: { pain: "small delays pile up because nobody sees them early", ask: "Where does work usually get stuck?" },
  finance: { pain: "closing the month takes longer than it should", ask: "Which report takes the most manual work?" },
  it: { pain: "every team adds its own tool and nothing connects", ask: "Which systems would a new tool have to work with?" },
};
const openers: Record<Sign, { subject: string; seen: string }> = {
  hiring: { subject: "Your new openings", seen: "I saw that you are hiring for several roles" },
  branch: { subject: "Your new location", seen: "I read that you are opening a new location" },
  sheets: { subject: "A question about your reports", seen: "Your team mentioned that reports are still kept in spreadsheets" },
};

export default function LeadProfile() {
  const [industry, setIndustry] = useState<(typeof industries)[number][0]>("manufacturing");
  const [role, setRole] = useState<Role>("operations");
  const [sign, setSign] = useState<Sign>("branch");
  const roleLabel = roles.find((r) => r[0] === role)![1];
  const signLabel = signs.find((r) => r[0] === sign)![1].toLowerCase();
  const o = openers[sign];

  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <Choices legend="Which industry?" options={industries} value={industry} onChange={setIndustry} />
        <Choices legend="Who feels the problem?" options={roles} value={role} onChange={setRole} />
        <Choices legend="What shows they may need help now?" options={signs} value={sign} onChange={setSign} />
      </div>
      <div className={styles.stage} aria-live="polite">
        <p className={styles.stageLabel}>
          Look for: {roleLabel}s in {industry}, at companies {sign === "sheets" ? "running on spreadsheets" : signLabel}
        </p>
        <div className={styles.result} key={`${industry}${role}${sign}`}>
          <span>Subject</span>
          <strong>{o.subject}</strong>
          <p>Hi Priya,</p>
          <p>
            {o.seen}. At many {industry} companies, that is when {cares[role].pain}.
          </p>
          <p>Is that true for you, or have you already solved it?</p>
        </div>
        <p>
          <b>First question on the call:</b> {cares[role].ask}
        </p>
        <NoteLink interest="SaaS Partner Services" note={`I'd like help with B2B lead generation.\nIndustry: ${industry}\nDecision-maker: ${roleLabel}\nBuying signal: ${signLabel}`}>
          Find Leads Like This
        </NoteLink>
      </div>
    </div>
  );
}
