"use client";

import { useState } from "react";
import { Choices, NoteLink } from "./controls";
import styles from "./tools.module.css";

const buyers = [["near", "People nearby"], ["online", "Shoppers anywhere"], ["business", "Other businesses"]] as const;
const assets = [["product", "Products or results"], ["people", "People and advice"], ["making", "How it is made"]] as const;
const times = [["low", "An hour a week"], ["mid", "A few hours a week"]] as const;
type Buyer = (typeof buyers)[number][0];
type Asset = (typeof assets)[number][0];
type Time = (typeof times)[number][0];

const platforms: Record<Buyer, [string, string, string]> = {
  near: ["Instagram", "Facebook", "People look for photos, timings and recent posts before they visit."],
  online: ["Instagram", "YouTube", "Short videos help people who have never heard of you see the product in use."],
  business: ["LinkedIn", "YouTube", "Buyers look up your people and your process before they agree to a meeting."],
};
const ideas: Record<Asset, [string, string][]> = {
  product: [["Reel", "Before and after, in 15 seconds"], ["Carousel", "Three options and who each suits"], ["Story", "What sold out this week"], ["Post", "A customer’s photo, shared with permission"]],
  people: [["Reel", "One question customers always ask"], ["Carousel", "Five mistakes to avoid before buying"], ["Story", "A poll about a common choice"], ["Post", "Meet the person who will help you"]],
  making: [["Reel", "From raw material to finished piece"], ["Carousel", "How we check quality, step by step"], ["Story", "On the floor this morning"], ["Post", "Why we chose this material"]],
};
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function PlatformPicker() {
  const [buyer, setBuyer] = useState<Buyer>("near");
  const [asset, setAsset] = useState<Asset>("product");
  const [time, setTime] = useState<Time>("low");
  const [first, second, why] = platforms[buyer];
  const slots = time === "low" ? [1, 4] : [0, 2, 3, 5];
  const list = ideas[asset].slice(0, slots.length);

  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <Choices legend="Who buys from you?" options={buyers} value={buyer} onChange={setBuyer} />
        <Choices legend="What can you show?" options={assets} value={asset} onChange={setAsset} />
        <Choices legend="How much time can you give?" options={times} value={time} onChange={setTime} />
      </div>
      <div className={styles.stage} aria-live="polite">
        <p className={styles.headline}>
          Start with {first}
          {time === "mid" && `, then add ${second}`}
        </p>
        <p>{why}</p>
        <ul className={styles.week} key={`${asset}${time}`}>
          {days.map((d, i) => {
            const idea = list[slots.indexOf(i)];
            return (
              <li key={d} data-on={!!idea}>
                <span>{d}</span>
                {idea ? (
                  <p>
                    <strong>{idea[0]}</strong> {idea[1]}
                  </p>
                ) : (
                  <p>No post</p>
                )}
              </li>
            );
          })}
        </ul>
        <NoteLink note={`I'd like help with social media.\nWho buys from us: ${buyers.find((b) => b[0] === buyer)![1]}\nWhat we can show: ${assets.find((b) => b[0] === asset)![1]}\nSuggested start: ${first}`}>
          Build My Calendar With Me
        </NoteLink>
      </div>
    </div>
  );
}
