import { benefits } from "@/data/content";
import styles from "./WhyUs.module.css";

export default function WhyUs() {
  return (
    <section id="about" className={styles.section}>
      <div className="container">
        <h2 className="section-title">Why businesses choose Khayra</h2>
        <ul className={styles.list}>
          {benefits.map((b) => (
            <li key={b.title}>
              <h3>{b.title}</h3>
              <p>{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
