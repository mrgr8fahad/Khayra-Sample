import Link from "next/link";
import styles from "./Paths.module.css";

export default function Paths() {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className="section-title">What do you want to grow?</h2>
        <div className={styles.grid}>
          <div className={styles.card}>
            <h3>I want more customers</h3>
            <p>
              For local businesses, e-commerce brands and service companies that
              need a steady flow of enquiries.
            </p>
            <Link href="/#services" className="btn btn-primary">
              See Marketing Services
            </Link>
          </div>
          <div className={`${styles.card} ${styles.dark}`}>
            <h3>I want to sell my software</h3>
            <p>
              For SaaS founders and software vendors who need a partner to sell,
              launch and onboard.
            </p>
            <Link href="/saas-partner-services" className="btn btn-light">
              See SaaS Partner Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
