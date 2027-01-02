"use client";

import Link from "next/link";
import { useId } from "react";
import { saveEnquiryNote } from "@/lib/enquiry-note";
import { ArrowRight } from "../ui";
import styles from "./tools.module.css";

/** Radio buttons styled as pills. */
export function Choices<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: readonly (readonly [T, string])[];
  value: T | null;
  onChange: (value: T) => void;
}) {
  const name = useId();
  return (
    <fieldset className={styles.choices}>
      <legend>{legend}</legend>
      <div>
        {options.map(([key, label]) => (
          <label key={key}>
            <input type="radio" name={name} value={key} checked={value === key} onChange={() => onChange(key)} />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function TextField({
  label,
  value,
  onChange,
  max = 32,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  max?: number;
}) {
  return (
    <label className={styles.field}>
      {label}
      <input value={value} maxLength={max} autoComplete="off" onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

/** Opens the enquiry form with the visitor's result already in the message. */
export function NoteLink({ note, children }: { note: string; children: React.ReactNode }) {
  return (
    <Link href="/#contact" data-interest="Marketing" className="btn btn-primary" onClick={() => saveEnquiryNote(note)}>
      {children} <ArrowRight />
    </Link>
  );
}
