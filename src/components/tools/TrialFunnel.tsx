"use client";

import { useState } from "react";
import { NoteLink, Slider, inr, num } from "./controls";
import styles from "./tools.module.css";

export default function TrialFunnel() {
  const [visits, setVisits] = useState(5000);
  const [signup, setSignup] = useState(4);
  const [active, setActive] = useState(40);
  const [paid, setPaid] = useState(20);
  const [price, setPrice] = useState(1500);

  const customers = (s: number, a: number, p: number) => (visits * s * a * p) / 1e6;
  const now = customers(signup, active, paid);
  const gains = [
    { label: "Visitors who sign up", from: signup, extra: customers(signup + 1, active, paid) - now, fix: "your message, pricing page and sign-up form" },
    { label: "Sign-ups who really use it", from: active, extra: customers(signup, active + 1, paid) - now, fix: "the first session and your trial emails" },
    { label: "Active users who pay", from: paid, extra: customers(signup, active, paid + 1) - now, fix: "follow-up, plans and the upgrade moment" },
  ];
  const best = gains.reduce((a, b) => (b.extra > a.extra ? b : a));

  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <Slider label="Website visitors a month" value={visits} show={num(visits)} min={500} max={100000} step={500} onChange={setVisits} />
        <Slider label="Visitors who sign up" value={signup} show={`${signup}%`} min={0.5} max={20} step={0.5} onChange={setSignup} />
        <Slider label="Sign-ups who really use it" value={active} show={`${active}%`} min={5} max={95} step={1} onChange={setActive} />
        <Slider label="Active users who pay" value={paid} show={`${paid}%`} min={1} max={80} step={1} onChange={setPaid} />
        <Slider label="Monthly price" value={price} show={inr(price)} min={200} max={50000} step={100} onChange={setPrice} />
        <p className={styles.small}>The starting numbers are examples. Use your own.</p>
      </div>
      <div className={styles.stage}>
        <p className={styles.headline}>{num(now, now < 10 ? 1 : 0)} new customers a month</p>
        <p>
          They add {inr(now * price)} in monthly revenue. Here is what <b>one more percentage point</b> at each step would bring:
        </p>
        <ul className={styles.gains}>
          {gains.map((g) => (
            <li key={g.label} data-best={g === best}>
              <span>
                {g.label} ({g.from}% to {g.from + 1}%)
              </span>
              <strong>+{num(g.extra, 1)}</strong>
              <i style={{ width: `${(g.extra / best.extra) * 100}%` }} />
            </li>
          ))}
        </ul>
        <p aria-live="polite">
          A point counts most at <b>{best.label.toLowerCase()}</b>, so look at {best.fix}. Also weigh how hard each point is to win.
        </p>
        <NoteLink interest="SaaS Partner Services" note={`I'd like help with SaaS marketing. My funnel:\nVisitors a month: ${num(visits)}\nVisitors who sign up: ${signup}%\nSign-ups who use it: ${active}%\nActive users who pay: ${paid}%\nMonthly price: ${inr(price)}`}>
          Improve My Funnel
        </NoteLink>
      </div>
    </div>
  );
}
