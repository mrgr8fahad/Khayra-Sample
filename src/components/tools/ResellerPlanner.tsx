"use client";

import { useState } from "react";
import { NoteLink, Slider, inr, num } from "./controls";
import styles from "./tools.module.css";

export default function ResellerPlanner() {
  const [price, setPrice] = useState(3000);
  const [deals, setDeals] = useState(5);
  const [share, setShare] = useState(20);
  const [lost, setLost] = useState(3);

  const months: number[] = [];
  for (let m = 0, active = 0; m < 12; m++) {
    active = active * (1 - lost / 100) + deals;
    months.push(active * price);
  }
  const total = months.reduce((a, b) => a + b, 0);
  const last = months[11];

  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <Slider label="Monthly price per customer" value={price} show={inr(price)} min={500} max={100000} step={500} onChange={setPrice} />
        <Slider label="New customers each month" value={deals} show={num(deals)} min={1} max={50} step={1} onChange={setDeals} />
        <Slider label="Partner's share" value={share} show={`${share}%`} min={5} max={50} step={1} onChange={setShare} />
        <Slider label="Customers who leave each month" value={lost} show={`${lost}%`} min={0} max={15} step={0.5} onChange={setLost} />
        <p className={styles.small}>The starting numbers are examples, not typical rates.</p>
      </div>
      <div className={styles.stage}>
        <p className={styles.headline}>{inr(last)} a month by month 12</p>
        <div className={styles.columns} role="img" aria-label={`Monthly revenue rises from ${inr(months[0])} in month 1 to ${inr(last)} in month 12`}>
          {months.map((v, i) => (
            <div key={i}>
              <i style={{ height: `${(v / last) * 100}%` }} />
              <span>{i + 1}</span>
            </div>
          ))}
        </div>
        <dl className={styles.stats}>
          <div>
            <dt>First-year sales</dt>
            <dd>{inr(total)}</dd>
          </div>
          <div>
            <dt>Partner earns</dt>
            <dd>{inr((total * share) / 100)}</dd>
          </div>
          <div>
            <dt>You keep</dt>
            <dd>{inr(total * (1 - share / 100))}</dd>
          </div>
        </dl>
        <p className={styles.small}>Assumes the partner&rsquo;s share is paid on every monthly payment. An estimate from your numbers, before tax and running costs.</p>
        <NoteLink interest="SaaS Partner Services" note={`I'm looking for a SaaS sales or reseller partner.\nPrice per customer: ${inr(price)} a month\nTarget: ${deals} new customers a month\nPartner share I had in mind: ${share}%`}>
          Discuss These Terms
        </NoteLink>
      </div>
    </div>
  );
}
