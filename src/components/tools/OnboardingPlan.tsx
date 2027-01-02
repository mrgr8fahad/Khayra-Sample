"use client";

import { useState } from "react";
import { Choices, NoteLink } from "./controls";
import styles from "./tools.module.css";

const users = [["few", "Under 10"], ["some", "10 to 50"], ["many", "More than 50"]] as const;
const data = [["none", "None"], ["sheets", "Spreadsheets"], ["system", "An older system"]] as const;
const links = [["none", "Nothing"], ["some", "One or two tools"], ["many", "Several tools"]] as const;
type U = (typeof users)[number][0];
type D = (typeof data)[number][0];
type L = (typeof links)[number][0];
type Step = [task: string, owner: "You" | "Customer" | "Both"];

function plan(u: U, d: D, l: L): Step[] {
  const s: Step[] = [["Agree the goal, a named owner and a go-live date", "Both"], ["Create the account, users and permissions", "You"]];
  if (d !== "none") s.push([d === "sheets" ? "Clean up the spreadsheets" : "Export data from the older system", "Customer"], ["Import a small sample and check it together", "Both"], ["Import everything and get sign-off", "You"]);
  if (l !== "none") s.push([l === "some" ? "Connect the other tools and test them" : "Map every connection, then build and test one at a time", "Both"]);
  if (u === "many") s.push(["Train a few lead users first", "You"], ["Roll out one department at a time", "Both"]);
  else s.push([u === "few" ? "Run one live training session" : "Train each role on its daily tasks", "You"]);
  s.push(["Go live", "Both"], ["Check in after the first week", "You"]);
  return s;
}

export default function OnboardingPlan() {
  const [u, setU] = useState<U>("some");
  const [d, setD] = useState<D>("sheets");
  const [l, setL] = useState<L>("none");
  const [done, setDone] = useState<string[]>([]);
  const steps = plan(u, d, l);
  const count = steps.filter(([t]) => done.includes(t)).length;
  const label = <T extends string>(list: readonly (readonly [T, string])[], v: T) => list.find((x) => x[0] === v)![1];

  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <Choices legend="How many people will use it?" options={users} value={u} onChange={setU} />
        <Choices legend="What data has to move?" options={data} value={d} onChange={setD} />
        <Choices legend="What must it connect to?" options={links} value={l} onChange={setL} />
      </div>
      <div className={styles.stage}>
        <p className={styles.headline} aria-live="polite">
          {count === steps.length ? "Ready for handover" : `${steps.length}-step onboarding plan`}
        </p>
        <div className={styles.meter}>
          <span style={{ width: `${(count / steps.length) * 100}%` }} />
        </div>
        <ul className={styles.tasks}>
          {steps.map(([task, owner]) => (
            <li key={task}>
              <label>
                <input type="checkbox" checked={done.includes(task)} onChange={() => setDone(done.includes(task) ? done.filter((t) => t !== task) : [...done, task])} />
                <span>{task}</span>
                <small>{owner}</small>
              </label>
            </li>
          ))}
        </ul>
        <NoteLink interest="SaaS Partner Services" note={`I'd like help with customer onboarding.\nUsers per customer: ${label(users, u)}\nData to move: ${label(data, d)}\nConnections: ${label(links, l)}`}>
          Get Help With Onboarding
        </NoteLink>
      </div>
    </div>
  );
}
