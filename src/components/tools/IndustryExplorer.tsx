"use client";

import Link from "next/link";
import { useState } from "react";
import { industries, industryHref, type Buyer } from "@/data/industries";
import { ArrowRight, IconBadge } from "../ui";
import styles from "./IndustryExplorer.module.css";

const filters: { key: Buyer | "all" | "rules"; label: string }[] = [
  { key: "all", label: "All industries" },
  { key: "nearby", label: "Customers nearby" },
  { key: "online", label: "Customers anywhere online" },
  { key: "business", label: "Other businesses" },
  { key: "rules", label: "Advertising rules apply" },
];

export default function IndustryExplorer() {
  const [filter, setFilter] = useState<(typeof filters)[number]["key"]>("all");
  const shown = industries.filter((i) => filter === "all" || (filter === "rules" ? !!i.rules : i.buyers.includes(filter)));
  return (
    <>
      <div className={styles.filters} role="group" aria-label="Who are your customers?">
        {filters.map((f) => (
          <button key={f.key} type="button" aria-pressed={f.key === filter} onClick={() => setFilter(f.key)}>
            {f.label}
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">
        {shown.length} industries shown
      </p>
      <ul className={styles.grid}>
        {shown.map((i) => (
          <li key={i.slug}>
            <Link href={industryHref(i.slug)}>
              <IconBadge src={i.icon} size={52} />
              <h3>{i.name}</h3>
              <p>{i.short}</p>
              <span>
                See {i.name} <ArrowRight />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
