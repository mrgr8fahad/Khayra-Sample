"use client";

import { useState } from "react";
import { NoteLink } from "./controls";
import styles from "./tools.module.css";

const rounds = [
  { q: "interior designers in coimbatore", pay: true, why: "They want a designer, in your city. This is the search to win." },
  { q: "interior design course fees", pay: false, why: "A student looking for a course. Add “course” and “fees” as negative keywords." },
  { q: "modular kitchen cost coimbatore", pay: true, why: "Asking about cost usually means a project is planned. Send them to a page that talks about price." },
  { q: "interior designer salary", pay: false, why: "A job seeker. Block “salary” and “jobs”." },
  { q: "3bhk home interior quotation", pay: true, why: "They are asking for a quote. Few searches are closer to a sale." },
  { q: "free interior design app", pay: false, why: "They want to do it themselves, for nothing. Block “free” and “app”." },
];

export default function SearchSorter() {
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [showing, setShowing] = useState(false);
  const i = showing ? answers.length - 1 : answers.length;
  const done = i >= rounds.length;
  const score = answers.filter((a, k) => a === rounds[k].pay).length;
  const answer = (pay: boolean) => {
    setAnswers([...answers, pay]);
    setShowing(true);
  };

  return (
    <div className={styles.game}>
      <div className={styles.dots} role="img" aria-label={`${answers.length} of ${rounds.length} answered`}>
        {rounds.map((r, k) => (
          <span key={r.q} data-state={k < answers.length ? (answers[k] === r.pay ? "right" : "wrong") : undefined} />
        ))}
      </div>
      {done ? (
        <div className={styles.gameCard} aria-live="polite">
          <p className={styles.big}>
            {score} of {rounds.length}
          </p>
          <p>
            {score === rounds.length
              ? "Every click well spent. Real accounts get hundreds of searches like these, and new ones keep appearing."
              : "Each wrong call would have cost you a click or a customer. Real accounts get hundreds of searches like these."}
          </p>
          <div className={styles.row}>
            <NoteLink note="I'd like help with Google Ads, including a look at which searches I should and shouldn't pay for.">Get Help With My Searches</NoteLink>
            <button type="button" className="btn btn-outline" onClick={() => { setAnswers([]); setShowing(false); }}>
              Play Again
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.gameCard} key={i}>
          <p className={styles.stageLabel}>Someone searches for</p>
          <p className={styles.query}>{rounds[i].q}</p>
          {showing ? (
            <div aria-live="polite">
              <p className={styles.verdict} data-right={answers[i] === rounds[i].pay}>
                {answers[i] === rounds[i].pay ? "Good call." : rounds[i].pay ? "You would have missed a customer." : "That click would have been wasted."}
              </p>
              <p>{rounds[i].why}</p>
              <button type="button" className="btn btn-primary" onClick={() => setShowing(false)}>
                {answers.length === rounds.length ? "See My Score" : "Next Search"}
              </button>
            </div>
          ) : (
            <div className={styles.row}>
              <button type="button" className="btn btn-primary" onClick={() => answer(true)}>
                Pay for This Click
              </button>
              <button type="button" className="btn btn-outline" onClick={() => answer(false)}>
                Block It
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
