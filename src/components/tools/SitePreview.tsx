"use client";

import { useState } from "react";
import { Choices, NoteLink, TextField } from "./controls";
import styles from "./tools.module.css";

const kinds = [["business", "Business site"], ["store", "Online store"], ["landing", "Landing page"]] as const;
const devices = [["desktop", "Desktop"], ["phone", "Phone"]] as const;
const actions = [["Call us", "Call"], ["WhatsApp us", "WhatsApp"], ["Get a quote", "Ask for a quote"]] as const;
type Kind = (typeof kinds)[number][0];

const content: Record<Kind, { title: string; text: string; blocks: string[]; why: string }> = {
  business: { title: "What you do, in one line", text: "Who you help and where", blocks: ["Services", "Our work", "Visit us"], why: "Visitors want to check you are real, good at it and easy to reach." },
  store: { title: "Your best product, up front", text: "Delivery details and easy returns", blocks: ["Product one", "Product two", "Product three"], why: "Shoppers want to see products, prices and delivery without digging." },
  landing: { title: "One offer, clearly stated", text: "No menu and nothing to distract", blocks: ["Why it helps", "Proof", "Questions"], why: "People arrive from one ad, so the page makes one promise and asks for one thing." },
};

export default function SitePreview() {
  const [name, setName] = useState("Kovai Kitchens");
  const [kind, setKind] = useState<Kind>("business");
  const [device, setDevice] = useState<"desktop" | "phone">("desktop");
  const [action, setAction] = useState<(typeof actions)[number][0]>("Call us");
  const c = content[kind];
  const n = name.trim() || "Your Business";
  const cta = kind === "store" ? "Shop now" : action;

  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <TextField label="Business name" value={name} onChange={setName} max={24} />
        <Choices legend="What are you building?" options={kinds} value={kind} onChange={setKind} />
        {kind !== "store" && <Choices legend="What should visitors do?" options={actions} value={action} onChange={setAction} />}
        <Choices legend="View it on" options={devices} value={device} onChange={setDevice} />
      </div>
      <div className={styles.stage}>
        <div className={styles.mock} data-device={device} aria-label={`Example ${kind} layout for ${n} on a ${device}`} role="group">
          <div className={styles.mockBar}>
            <strong>{n}</strong>
            {kind !== "landing" && <span>{kind === "store" ? "Cart" : "Menu"}</span>}
          </div>
          <div className={styles.mockHero}>
            <div>
              <p>{c.title}</p>
              <span>{c.text}</span>
              <b>{cta}</b>
            </div>
            <i aria-hidden="true" />
          </div>
          <div className={styles.mockBlocks}>
            {c.blocks.map((b) => (
              <div key={b}>
                <i aria-hidden="true" />
                {b}
              </div>
            ))}
          </div>
          {device === "phone" && <div className={styles.mockSticky}>{cta}</div>}
        </div>
        <p>{c.why}</p>
        <NoteLink note={`I'd like a website.\nBusiness: ${n}\nType: ${kinds.find((k) => k[0] === kind)![1]}\nMain action for visitors: ${cta}`}>Plan This Website</NoteLink>
      </div>
    </div>
  );
}
