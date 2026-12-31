import Link from "next/link";
import { marketingServices } from "@/data/content";
import { ArrowRight, IconBadge } from "./ui";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <div className={styles.head}>
          <div>
            <span className="eyebrow">Digital Marketing</span>
            <h2 className="section-title">
              Marketing that brings in enquiries
            </h2>
          </div>
          <p className={styles.intro}>
            Pick one service or combine them. Each campaign is planned around the
            customers you want to reach.
          </p>
        </div>

        <ul className={styles.grid}>
          {marketingServices.map((s) => (
            <li key={s.title}>
              <Link href={s.href} className={styles.card}>
                <IconBadge src={s.icon} size={46} />
                <div className={styles.body}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <ArrowRight className={styles.arrow} />
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/#contact" data-interest="Marketing" className={`btn btn-primary ${styles.cta}`}>
          Get a Free Marketing Review <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
