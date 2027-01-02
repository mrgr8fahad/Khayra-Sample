"use client";

import Link from "next/link";
import { useState } from "react";
import { servicePageHref } from "@/data/content";
import { servicePages, type ServiceSlug } from "@/data/service-pages";
import { IconBadge } from "../ui";
import { Choices, NoteLink } from "./controls";
import styles from "./tools.module.css";

const goals = [["soon", "Enquiries soon"], ["steady", "Steady growth"], ["trust", "To look more established"], ["ads", "More from my ads"]] as const;
const sites = [["none", "No website"], ["old", "A dated website"], ["good", "A website that works"]] as const;
const buyers = [["near", "People nearby"], ["online", "People anywhere"], ["business", "Other businesses"]] as const;
type Goal = (typeof goals)[number][0];
type Site = (typeof sites)[number][0];
type Buyer = (typeof buyers)[number][0];

function recommend(goal: Goal, site: Site, buyer: Buyer): { slug: ServiceSlug; why: string }[] {
  const main: Record<Goal, { slug: ServiceSlug; why: string }> = {
    soon:
      buyer === "online"
        ? { slug: "performance-marketing", why: "Google and Meta ads together reach people who are searching and people who are browsing." }
        : { slug: "sem", why: "Search ads reach people already looking for what you sell." },
    steady: { slug: "seo", why: buyer === "near" ? "Local search and Google Maps can bring nearby customers month after month." : "Useful pages can keep bringing visitors without a charge for each click." },
    trust: { slug: "branding", why: "A consistent look makes everything else you do more believable." },
    ads: { slug: "performance-marketing", why: "Better tracking and landing pages show where your budget is leaking." },
  };
  const website = { slug: "website-development" as const, why: site === "none" ? "Ads and search need somewhere to send people, so this comes first." : "A slow or dated site loses the visitors you work to get." };
  const social = { slug: "social-media-marketing" as const, why: buyer === "business" ? "LinkedIn posts keep you familiar while buyers decide." : "Regular posts give people a reason to trust you." };
  const first = main[goal];
  if (site === "none") return [website, first];
  if (site === "old") return goal === "trust" ? [first, website] : [website, first];
  return [first, goal === "trust" || goal === "steady" ? social : { slug: "seo" as const, why: "Builds a second source of enquiries, so you rely less on ads." }];
}

export default function ServiceFinder() {
  const [goal, setGoal] = useState<Goal | null>(null);
  const [site, setSite] = useState<Site | null>(null);
  const [buyer, setBuyer] = useState<Buyer | null>(null);
  const answered = [goal, site, buyer].filter(Boolean).length;
  const picks = goal && site && buyer ? recommend(goal, site, buyer) : null;

  return (
    <section className={styles.finder} id="find">
      <div className="container">
        <h2 className="section-title">Not sure where to start?</h2>
        <p className={styles.intro}>Answer three questions and we&rsquo;ll suggest what to do first.</p>
        <div className={styles.split}>
          <div className={styles.controls}>
            <Choices legend="What do you need most?" options={goals} value={goal} onChange={setGoal} />
            <Choices legend="What do you have today?" options={sites} value={site} onChange={setSite} />
            <Choices legend="Who are your customers?" options={buyers} value={buyer} onChange={setBuyer} />
          </div>
          <div className={styles.stage} aria-live="polite">
            {picks ? (
              <>
                {picks.map((p, i) => (
                  <Link key={p.slug} href={servicePageHref(p.slug)} className={styles.pick}>
                    <IconBadge src={servicePages[p.slug].icon} size={52} />
                    <span>
                      <small>{i ? "Then" : "Start with"}</small>
                      <strong>{servicePages[p.slug].name}</strong>
                      <span>{p.why}</span>
                    </span>
                  </Link>
                ))}
                <NoteLink
                  note={`What I need most: ${goals.find((g) => g[0] === goal)![1]}\nWhat I have today: ${sites.find((g) => g[0] === site)![1]}\nMy customers: ${buyers.find((g) => g[0] === buyer)![1]}\nSuggested start: ${servicePages[picks[0].slug].name}`}
                >
                  Talk About This Plan
                </NoteLink>
              </>
            ) : (
              <div className={styles.waiting}>
                <div className={styles.dots} aria-hidden="true">
                  {[0, 1, 2].map((i) => (
                    <span key={i} data-state={i < answered ? "right" : undefined} />
                  ))}
                </div>
                <p className={styles.headline}>Your starting point appears here</p>
                <p>{answered === 0 ? "Pick any answer to begin." : `${3 - answered} more to go.`}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
