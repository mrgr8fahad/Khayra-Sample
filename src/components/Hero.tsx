import Link from "next/link";
import { ArrowRight } from "./ui";
import HeroArt from "./HeroArt";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <span className="eyebrow">Digital Marketing and SaaS Partner Services</span>
          <h1 className={styles.title}>
            More leads for your business.{" "}
            <span className="accent">More customers for your software.</span>
          </h1>
          <p className={styles.lead}>
            Khayra runs digital marketing for growing businesses, and sells,
            launches and supports software for SaaS companies.
          </p>

          <div className={styles.actions}>
            <Link href="/#contact" data-interest="Marketing" className="btn btn-primary">
              Get a Free Marketing Review <ArrowRight />
            </Link>
            <Link href="/#contact" data-interest="SaaS Partner Services" className="btn btn-outline">
              Get SaaS Partner Services
            </Link>
          </div>
        </div>

        <div className={styles.visual}>
          <HeroArt />
        </div>
      </div>
    </section>
  );
}
