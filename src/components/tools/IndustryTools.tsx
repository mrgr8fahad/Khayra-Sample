"use client";

import { useState } from "react";
import { people, productPage, quizzes } from "@/data/industry-tools";
import type { IndustrySlug } from "@/data/industries";
import ChoiceQuiz from "./ChoiceQuiz";
import { NoteLink, Slider, inr, num } from "./controls";
import styles from "./tools.module.css";

function PeoplePicker({ id }: { id: keyof typeof people }) {
  const { legend, list, cta, note } = people[id];
  const [current, setCurrent] = useState(0);
  const p = list[current];
  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <p className={styles.stageLabel}>{legend}</p>
        <div className={styles.journey}>
          {list.map((x, i) => (
            <button key={x.label} type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>
              <strong>{x.label}</strong>
            </button>
          ))}
        </div>
      </div>
      <div className={styles.stage} aria-live="polite">
        <p className={styles.headline}>What they are thinking</p>
        <ul className={styles.thoughts} key={p.label}>
          {p.asks.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <p>
          <b>Show them first:</b> {p.show}
        </p>
        <NoteLink note={`${note} ${p.label}`}>{cta}</NoteLink>
      </div>
    </div>
  );
}

function ProductPageCheck() {
  const { items } = productPage;
  const [has, setHas] = useState<string[]>([items[0].label, items[3].label]);
  const missing = items.filter((i) => !has.includes(i.label));
  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <p className={styles.stageLabel}>Tick what your main product page already has</p>
        <ul className={styles.tasks}>
          {items.map(({ label }) => (
            <li key={label}>
              <label>
                <input type="checkbox" checked={has.includes(label)} onChange={() => setHas(has.includes(label) ? has.filter((h) => h !== label) : [...has, label])} />
                <span>{label}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.stage} aria-live="polite">
        <p className={styles.headline}>
          {missing.length ? `${has.length} of ${items.length} in place` : "Ready for a serious buyer"}
        </p>
        <div className={styles.meter}>
          <span style={{ width: `${(has.length / items.length) * 100}%` }} />
        </div>
        {missing.length ? (
          <>
            <p>What the gaps cost you:</p>
            <ul className={styles.gapList}>
              {missing.slice(0, 4).map((m) => (
                <li key={m.label}>
                  <strong>{m.label}</strong>
                  {m.without}
                </li>
              ))}
            </ul>
            {missing.length > 4 && <p className={styles.small}>And {missing.length - 4} more.</p>}
          </>
        ) : (
          <p>The next job is getting it found, in the words your buyers use.</p>
        )}
        <NoteLink note={`I'd like help marketing a manufacturing company.\nMissing from our product pages: ${missing.map((m) => m.label.toLowerCase()).join(", ") || "nothing major"}`}>Improve My Product Pages</NoteLink>
      </div>
    </div>
  );
}

function OrderProfit() {
  const [price, setPrice] = useState(1500);
  const [cost, setCost] = useState(700);
  const [ship, setShip] = useState(120);
  const [returns, setReturns] = useState(8);
  const [ad, setAd] = useState(300);
  // A returned order earns nothing and costs delivery both ways; the product goes back to stock.
  const before = (1 - returns / 100) * (price - cost - ship) - (returns / 100) * ship * 2;
  const profit = before - ad;
  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <Slider label="Selling price" value={price} show={inr(price)} min={200} max={20000} step={50} onChange={setPrice} />
        <Slider label="Product cost" value={cost} show={inr(cost)} min={50} max={15000} step={50} onChange={setCost} />
        <Slider label="Packing and delivery" value={ship} show={inr(ship)} min={0} max={1000} step={10} onChange={setShip} />
        <Slider label="Orders returned" value={returns} show={`${returns}%`} min={0} max={50} step={1} onChange={setReturns} />
        <Slider label="Ad cost for each order" value={ad} show={inr(ad)} min={0} max={3000} step={10} onChange={setAd} />
        <p className={styles.small}>The starting numbers are examples. Use your own.</p>
      </div>
      <div className={styles.stage}>
        <p className={styles.headline} aria-live="polite">
          {profit >= 0 ? `You keep ${inr(profit)} on each order` : `You lose ${inr(-profit)} on each order`}
        </p>
        <dl className={styles.stats}>
          <div>
            <dt>Most you can pay in ads</dt>
            <dd>{before > 0 ? inr(before) : "₹0"}</dd>
          </div>
          <div>
            <dt>Return on ad spend now</dt>
            <dd>{ad > 0 ? `${num(price / ad, 1)}x` : "No ads"}</dd>
          </div>
          <div>
            <dt>You break even at</dt>
            <dd>{before > 0 ? `${num(price / before, 1)}x` : "Not possible"}</dd>
          </div>
        </dl>
        <p>
          {before <= 0
            ? "At these numbers you lose money before advertising. Look at price, cost or returns first."
            : profit < 0
              ? "More ads would lose more money. Lower the ad cost, or raise the order value with a bundle."
              : "There is room to grow. Repeat orders need little or no ad spend, so they add the most."}
        </p>
        <p className={styles.small}>Before tax, staff and platform fees. Returned products are assumed to go back into stock, with delivery paid both ways.</p>
        <NoteLink note={`I'd like help with ecommerce marketing. My numbers:\nSelling price: ${inr(price)}\nProduct cost: ${inr(cost)}\nPacking and delivery: ${inr(ship)}\nReturns: ${returns}%\nAd cost per order: ${inr(ad)}`}>Improve My Profit per Order</NoteLink>
      </div>
    </div>
  );
}

function DirectBookings() {
  const [bookings, setBookings] = useState(120);
  const [value, setValue] = useState(3500);
  const [fee, setFee] = useState(18);
  const [move, setMove] = useState(20);
  const [perk, setPerk] = useState(150);
  const moved = (bookings * move) / 100;
  const saved = moved * ((value * fee) / 100 - perk);
  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <Slider label="Bookings a month through apps" value={bookings} show={num(bookings)} min={10} max={1000} step={10} onChange={setBookings} />
        <Slider label="Average booking" value={value} show={inr(value)} min={300} max={20000} step={100} onChange={setValue} />
        <Slider label="App commission" value={fee} show={`${fee}%`} min={5} max={35} step={1} onChange={setFee} />
        <Slider label="Guests who switch to direct" value={move} show={`${move}%`} min={0} max={60} step={5} onChange={setMove} />
        <Slider label="Cost of a perk for booking direct" value={perk} show={inr(perk)} min={0} max={1000} step={10} onChange={setPerk} />
        <p className={styles.small}>The starting numbers are examples. Check your own agreements.</p>
      </div>
      <div className={styles.stage}>
        <p className={styles.headline} aria-live="polite">
          {saved >= 0 ? `You would keep ${inr(saved)} more a month` : `The perk costs ${inr(-saved)} more than it saves`}
        </p>
        <dl className={styles.stats}>
          <div>
            <dt>Commission paid now</dt>
            <dd>{inr((bookings * value * fee) / 100)}</dd>
          </div>
          <div>
            <dt>Direct bookings</dt>
            <dd>{num(moved)}</dd>
          </div>
          <div>
            <dt>Over a year</dt>
            <dd>{inr(saved * 12)}</dd>
          </div>
        </dl>
        <p>Apps still help new guests discover you. The aim is for returning guests to book direct, so you pay for finding them only once.</p>
        <p className={styles.small}>An estimate from your numbers, before tax and payment charges.</p>
        <NoteLink note={`I'd like help getting more direct bookings.\nBookings a month through apps: ${num(bookings)}\nAverage booking: ${inr(value)}\nApp commission: ${fee}%`}>Get More Direct Bookings</NoteLink>
      </div>
    </div>
  );
}

const tools: Record<IndustrySlug, () => React.ReactNode> = {
  healthcare: () => <ChoiceQuiz quiz={quizzes.healthcare} />,
  education: () => <ChoiceQuiz quiz={quizzes.education} />,
  "real-estate": () => <ChoiceQuiz quiz={quizzes["real-estate"]} />,
  ecommerce: OrderProfit,
  manufacturing: ProductPageCheck,
  textiles: () => <PeoplePicker id="textiles" />,
  "technology-saas": () => <PeoplePicker id="technology-saas" />,
  "professional-services": () => <ChoiceQuiz quiz={quizzes["professional-services"]} />,
  hospitality: DirectBookings,
  "home-interiors": () => <ChoiceQuiz quiz={quizzes["home-interiors"]} />,
};

export default function IndustryTool({ slug }: { slug: IndustrySlug }) {
  const Tool = tools[slug];
  return <Tool />;
}
