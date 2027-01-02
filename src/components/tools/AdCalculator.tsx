"use client";

import { useId, useState } from "react";
import { NoteLink } from "./controls";
import styles from "./tools.module.css";

const num = (v: number, digits = 0) => v.toLocaleString("en-IN", { maximumFractionDigits: digits });
const inr = (v: number) => `₹${num(v)}`;

function Slider({ label, value, show, min, max, step, onChange }: { label: string; value: number; show: string; min: number; max: number; step: number; onChange: (v: number) => void }) {
  const id = useId();
  return (
    <div className={styles.slider}>
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{show}</output>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={show} style={{ "--fill": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

export default function AdCalculator() {
  const [budget, setBudget] = useState(50000);
  const [cpc, setCpc] = useState(25);
  const [rate, setRate] = useState(4);
  const [close, setClose] = useState(20);
  const [sale, setSale] = useState(8000);

  const clicks = budget / cpc;
  const leads = (clicks * rate) / 100;
  const customers = (leads * close) / 100;
  const roas = (customers * sale) / budget;
  const bars: [string, number, number][] = [
    ["Visits", clicks, 100],
    ["Leads", leads, Math.max(16, Math.sqrt(rate / 100) * 100)],
    ["Customers", customers, Math.max(10, Math.sqrt((rate * close) / 10000) * 100)],
  ];
  const better = rate + 1;

  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <Slider label="Monthly ad budget" value={budget} show={inr(budget)} min={5000} max={500000} step={5000} onChange={setBudget} />
        <Slider label="Cost per click" value={cpc} show={inr(cpc)} min={2} max={200} step={1} onChange={setCpc} />
        <Slider label="Visitors who enquire" value={rate} show={`${rate}%`} min={0.5} max={15} step={0.5} onChange={setRate} />
        <Slider label="Leads who buy" value={close} show={`${close}%`} min={1} max={60} step={1} onChange={setClose} />
        <Slider label="Average sale" value={sale} show={inr(sale)} min={500} max={200000} step={500} onChange={setSale} />
        <p className={styles.small}>The starting numbers are examples. Move them to match your business.</p>
      </div>
      <div className={styles.stage}>
        <div className={styles.funnel}>
          {bars.map(([label, value, width]) => (
            <div key={label}>
              <span>{label}</span>
              <div>
                <i style={{ width: `${width}%` }} />
              </div>
              <strong>{num(value, value < 10 ? 1 : 0)}</strong>
            </div>
          ))}
        </div>
        <dl className={styles.stats}>
          <div>
            <dt>Cost per lead</dt>
            <dd>{inr(budget / leads)}</dd>
          </div>
          <div>
            <dt>Cost per customer</dt>
            <dd>{inr(budget / customers)}</dd>
          </div>
          <div>
            <dt>Sales per ₹1 of ads</dt>
            <dd>₹{num(roas, 1)}</dd>
          </div>
        </dl>
        <p className={styles.tip}>
          If {better}% of visitors enquired instead of {rate}%, the same budget would bring <strong>{num((clicks * better) / 100)} leads</strong> at{" "}
          <strong>{inr((cpc * 100) / better)}</strong> each.
        </p>
        <p className={styles.small}>An estimate from your numbers, before fees and product costs. It is not a promise of results.</p>
        <NoteLink note={`I'd like help with ad campaigns. My numbers from your calculator:\nMonthly ad budget: ${inr(budget)}\nCost per click: ${inr(cpc)}\nVisitors who enquire: ${rate}%\nLeads who buy: ${close}%\nAverage sale: ${inr(sale)}`}>
          Talk Through My Numbers
        </NoteLink>
      </div>
    </div>
  );
}
