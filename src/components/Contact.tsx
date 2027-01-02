"use client";

import { sendGTMEvent } from "@next/third-parties/google";
import { useEffect, useRef, useState } from "react";
import { interests } from "@/data/content";
import { ENQUIRY_EVENT, takeEnquiry } from "@/lib/enquiry-note";
import styles from "./Contact.module.css";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [interest, setInterest] = useState<string>(interests[0]);
  const [status, setStatus] = useState<Status>("idle");

  // Buttons marked data-interest preselect the matching option.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLElement>("[data-interest]");
      if (link?.dataset.interest) setInterest(link.dataset.interest);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // A tool result arrives as a draft message. Never overwrite the visitor's own words.
  const message = useRef<HTMLTextAreaElement>(null);
  const lastNote = useRef("");
  useEffect(() => {
    const apply = () => {
      const field = message.current;
      const enquiry = takeEnquiry();
      if (!field || !enquiry) return;
      if (interests.includes(enquiry.interest)) setInterest(enquiry.interest);
      const { note } = enquiry;
      if (!note) return;
      const own = field.value.replace(lastNote.current, "").trim();
      field.value = own ? `${own}\n\n${note}` : note;
      lastNote.current = note;
    };
    apply();
    window.addEventListener(ENQUIRY_EVENT, apply);
    return () => window.removeEventListener(ENQUIRY_EVENT, apply);
  }, []);

  async function onSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(String(res.status));
      sendGTMEvent({ event: "enquiry_submitted", interest });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className={styles.panel}>
          <div>
            <h2>Tell us what you want to grow</h2>
            <p>
              Share a few details and we&rsquo;ll use the call to look at your goals
              and the best place to start.
            </p>
          </div>

          <form className={styles.form} onSubmit={onSubmit}>
            <label>
              Name
              <input name="name" autoComplete="name" maxLength={100} required />
            </label>
            <label>
              Work email
              <input name="email" type="email" autoComplete="email" maxLength={200} required />
            </label>
            <label>
              Phone or WhatsApp
              <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
            </label>
            <label>
              I&rsquo;m interested in
              <select name="interest" value={interest} onChange={(e) => setInterest(e.target.value)}>
                {interests.map((i) => (
                  <option key={i}>{i}</option>
                ))}
              </select>
            </label>
            <label className={styles.full}>
              Message
              <textarea ref={message} name="message" rows={5} maxLength={2000} />
            </label>
            {/* Honeypot: people never see this, bots fill it in. */}
            <input name="company_url" tabIndex={-1} autoComplete="off" aria-hidden="true" className="visually-hidden" />
            <button className={`btn btn-primary ${styles.full}`} disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Book My Free Call"}
            </button>
            <p role="status" className={styles.full}>
              {status === "sent" && "Thank you. Your enquiry has been sent."}
              {status === "error" && "Your enquiry couldn’t be sent. Please try again in a few minutes."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
