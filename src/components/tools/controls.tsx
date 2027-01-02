"use client";

import Link from "next/link";
import { useId } from "react";
import type { Interest } from "@/data/content";
import { saveEnquiry } from "@/lib/enquiry-note";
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
export function NoteLink({ note, interest = "Marketing", children }: { note: string; interest?: Interest; children: React.ReactNode }) {
  return (
    <Link href="/#contact" className="btn btn-primary" onClick={() => saveEnquiry({ note, interest })}>
      {children} <ArrowRight />
    </Link>
  );
}

/** Link to the enquiry form that preselects what the visitor is interested in. */
export function EnquiryLink({ interest, className, children }: { interest: Interest; className?: string; children: React.ReactNode }) {
  return (
    <Link href="/#contact" className={className} onClick={() => saveEnquiry({ interest })}>
      {children}
    </Link>
  );
}

export const num = (v: number, digits = 0) => v.toLocaleString("en-IN", { maximumFractionDigits: digits });
export const inr = (v: number) => `₹${num(v)}`;

export function Slider({ label, value, show, min, max, step, onChange }: { label: string; value: number; show: string; min: number; max: number; step: number; onChange: (v: number) => void }) {
  const id = useId();
  return (
    <div className={styles.slider}>
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{show}</output>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={show} style={{ "--fill": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}
