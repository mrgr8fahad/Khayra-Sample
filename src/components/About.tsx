import { about } from "@/data/about";
import Link from "next/link";
import { TwoSides } from "./tools/AboutTools";
import { ArrowRight } from "./ui";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <div>
          <span className="eyebrow">About Us</span>
          <h2 className="section-title">One company, two ways to help you grow</h2>
          <p className={styles.lead}>{about.lead}</p>
          <p className={styles.lead}>{about.answer.paragraphs[1]}</p>
          <Link href="/about" className={styles.more}>
            More about Khayra <ArrowRight />
          </Link>
        </div>
        <div className={styles.panel}>
          <TwoSides />
        </div>
      </div>
    </section>
  );
}
