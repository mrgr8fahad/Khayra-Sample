import { homeFaqs } from "@/data/content";
import styles from "./Faq.module.css";

export default function Faq() {
  return (
    <section id="faq" className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <h2 className="section-title">Common questions</h2>
        <div>
          {homeFaqs.map((f, i) => (
            <details key={f.q} open={i === 0} className={styles.item}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
