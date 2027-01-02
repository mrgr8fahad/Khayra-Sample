"use client";

import { useState } from "react";
import type { Interest } from "@/data/content";
import { NoteLink } from "./controls";
import styles from "./tools.module.css";

export type Quiz = {
  prompt: string;
  /** Button labels for yes and no. */
  yes: string;
  no: string;
  /** Verdicts when the visitor is wrong, by what the right answer was. */
  missedYes: string;
  missedNo: string;
  rounds: { q: string; yes: boolean; why: string }[];
  perfect: string;
  otherwise: string;
  cta: string;
  note: string;
  interest?: Interest;
};

export default function ChoiceQuiz({ quiz }: { quiz: Quiz }) {
  const { rounds } = quiz;
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [showing, setShowing] = useState(false);
  const i = showing ? answers.length - 1 : answers.length;
  const score = answers.filter((a, k) => a === rounds[k].yes).length;
  const answer = (yes: boolean) => {
    setAnswers([...answers, yes]);
    setShowing(true);
  };

  return (
    <div className={styles.game}>
      <div className={styles.dots} role="img" aria-label={`${answers.length} of ${rounds.length} answered`}>
        {rounds.map((r, k) => (
          <span key={r.q} data-state={k < answers.length ? (answers[k] === r.yes ? "right" : "wrong") : undefined} />
        ))}
      </div>
      {i >= rounds.length ? (
        <div className={styles.gameCard} aria-live="polite">
          <p className={styles.big}>
            {score} of {rounds.length}
          </p>
          <p>{score === rounds.length ? quiz.perfect : quiz.otherwise}</p>
          <div className={styles.row}>
            <NoteLink note={quiz.note} interest={quiz.interest}>
              {quiz.cta}
            </NoteLink>
            <button type="button" className="btn btn-outline" onClick={() => { setAnswers([]); setShowing(false); }}>
              Play Again
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.gameCard} key={i}>
          <p className={styles.stageLabel}>{quiz.prompt}</p>
          <p className={styles.query}>{rounds[i].q}</p>
          {showing ? (
            <div aria-live="polite">
              <p className={styles.verdict} data-right={answers[i] === rounds[i].yes}>
                {answers[i] === rounds[i].yes ? "Good call." : rounds[i].yes ? quiz.missedYes : quiz.missedNo}
              </p>
              <p>{rounds[i].why}</p>
              <button type="button" className="btn btn-primary" onClick={() => setShowing(false)}>
                {answers.length === rounds.length ? "See My Score" : "Next One"}
              </button>
            </div>
          ) : (
            <div className={styles.row}>
              <button type="button" className="btn btn-primary" onClick={() => answer(true)}>
                {quiz.yes}
              </button>
              <button type="button" className="btn btn-outline" onClick={() => answer(false)}>
                {quiz.no}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
